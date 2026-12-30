#!/usr/bin/env node
// Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver, and other participating engines).
// Run after the key file is live on the site. IndexNow fetches it to verify ownership.
//
//   npm run indexnow -- https://canadiandatainsights.com/inflation/
//   npm run indexnow -- --since 2026-11-20
//   npm run indexnow
//   npm run indexnow -- --dry-run
//   npm run indexnow -- --changed-from previous-sitemap.xml --git-base HEAD~1 --wait-live --soft
//
// With no URLs, the source is dist/sitemap.xml when a build is present, otherwise the
// live sitemap. --since keeps entries whose <lastmod> is on or after that YYYY-MM-DD.
// --changed-from keeps URLs that are new or whose <lastmod> changed versus an older sitemap.
// --git-base adds routes touched by files changed since that commit, including release-day
// StatsCan pages whose sitemap lastmod was not bumped.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SITE = 'https://canadiandatainsights.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEY_WAIT_MS = 20 * 60 * 1000;
const POLL_MS = 15 * 1000;
const INDEXNOW_ATTEMPTS = 4;

const INFLATION_PATHS = [
  '/inflation/',
  '/inflation/components/',
  '/inflation/places/',
  '/inflation/food/',
  '/inflation/shelter/',
  '/inflation/wages/',
  '/inflation/groceries/',
  '/inflation/gas-prices/',
  '/inflation/purchasing-power/',
  '/inflation/basket/',
  '/inflation/methodology/',
  '/fr/inflation/',
  '/fr/calculatrices/inflation/',
];

function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const publicDir = path.join(root, 'public');
  for (const file of readdirSync(publicDir)) {
    const match = file.match(/^([a-f0-9]{32})\.txt$/);
    if (match && readFileSync(path.join(publicDir, file), 'utf8').trim() === match[1]) return match[1];
  }
  throw new Error('No IndexNow key file (public/<32 hex chars>.txt containing the key) found.');
}

function parseArgs(argv) {
  const dryRun = argv.includes('--dry-run');
  const waitLive = argv.includes('--wait-live');
  const soft = argv.includes('--soft');
  const allowEmpty = argv.includes('--allow-empty');
  let since = null;
  let changedFrom = null;
  let gitBase = null;
  const urls = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run' || arg === '--wait-live' || arg === '--soft' || arg === '--allow-empty') continue;
    if (arg === '--since' || arg.startsWith('--since=')) {
      const value = arg === '--since' ? argv[++i] : arg.slice('--since='.length);
      if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        throw new Error('--since expects a date YYYY-MM-DD');
      }
      since = value;
      continue;
    }
    if (arg === '--changed-from' || arg.startsWith('--changed-from=')) {
      changedFrom = arg === '--changed-from' ? argv[++i] : arg.slice('--changed-from='.length);
      if (!changedFrom) throw new Error('--changed-from expects a sitemap XML path');
      continue;
    }
    if (arg === '--git-base' || arg.startsWith('--git-base=')) {
      gitBase = arg === '--git-base' ? argv[++i] : arg.slice('--git-base='.length);
      if (!gitBase) throw new Error('--git-base expects a commit SHA or ref');
      continue;
    }
    if (arg.startsWith('-')) throw new Error(`Unknown option ${arg}`);
    urls.push(normalizeUrl(arg));
  }
  if (urls.length > 0 && (since || changedFrom || gitBase)) {
    throw new Error('Pass either a list of URLs or sitemap/git filters, not both.');
  }
  if (since && (changedFrom || gitBase)) {
    throw new Error('Pass --since on its own, or use --changed-from / --git-base.');
  }
  return { dryRun, waitLive, soft, allowEmpty, since, changedFrom, gitBase, urls };
}

function normalizeUrl(value) {
  if (value.startsWith(`${SITE}/`) || value === SITE) return value.endsWith('/') || value === SITE ? value : `${value}/`;
  if (value === '/') return `${SITE}/`;
  if (value.startsWith('/')) return `${SITE}${value.endsWith('/') ? value : `${value}/`}`;
  throw new Error(`URL must be on ${SITE}: ${value}`);
}

async function loadSitemap({ preferLive = false } = {}) {
  const local = path.join(root, 'dist', 'sitemap.xml');
  if (!preferLive && existsSync(local)) return { xml: readFileSync(local, 'utf8'), source: 'dist/sitemap.xml' };
  const res = await fetch(`${SITE}/sitemap.xml`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Could not fetch ${SITE}/sitemap.xml (${res.status})`);
  return { xml: await res.text(), source: `${SITE}/sitemap.xml` };
}

function sitemapEntries(xml) {
  const entries = [];
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    if (!loc || !loc.startsWith(`${SITE}/`)) continue;
    const lastmod = (block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] || '').slice(0, 10);
    entries.push({ loc, lastmod });
  }
  return entries;
}

function urlsFromSitemap(xml, since) {
  return sitemapEntries(xml)
    .filter((entry) => !since || (entry.lastmod && entry.lastmod >= since))
    .map((entry) => entry.loc);
}

function changedUrlsFromSitemaps(currentXml, previousXml) {
  const previous = new Map(sitemapEntries(previousXml).map((entry) => [entry.loc, entry.lastmod]));
  const urls = [];
  for (const entry of sitemapEntries(currentXml)) {
    if (!previous.has(entry.loc) || previous.get(entry.loc) !== entry.lastmod) urls.push(entry.loc);
  }
  return urls;
}

function gitChangedFiles(base) {
  const output = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], {
    cwd: root,
    encoding: 'utf8',
  });
  return output.split('\n').map((line) => line.trim()).filter(Boolean);
}

function pagePathFromFile(file) {
  if (!file.startsWith('src/pages/') || file.endsWith('.ts')) return null;
  let route = file.slice('src/pages'.length).replace(/\.(astro|md|mdx)$/, '');
  if (route.endsWith('/index')) route = route.slice(0, -'/index'.length) || '/';
  if (route.includes('[')) return `${route.slice(0, route.indexOf('['))}`;
  if (route === '') return '/';
  return route.endsWith('/') ? route : `${route}/`;
}

function addPath(target, pagePath, sitemapUrls) {
  const url = pagePath === '/' ? `${SITE}/` : `${SITE}${pagePath}`;
  if (sitemapUrls.has(url)) target.add(url);
}

function addPrefix(target, prefix, sitemapUrls) {
  for (const url of sitemapUrls) {
    if (url === `${SITE}${prefix}` || url.startsWith(`${SITE}${prefix}`)) target.add(url);
  }
}

function urlsFromChangedFiles(files, sitemapUrls) {
  const selected = new Set();
  const add = (pagePath) => addPath(selected, pagePath, sitemapUrls);
  const addAll = (paths) => paths.forEach(add);
  const addGroup = (prefix) => addPrefix(selected, prefix, sitemapUrls);

  for (const file of files) {
    const pagePath = pagePathFromFile(file);
    if (pagePath) {
      if (pagePath.endsWith('/') && pagePath !== '/' && !sitemapUrls.has(`${SITE}${pagePath}`)) addGroup(pagePath);
      else add(pagePath);
      if (pagePath.startsWith('/blog')) addAll(['/', '/blog/', '/fr/']);
    }

    if (file === 'src/lib/blog-data.ts' || file.startsWith('public/images/blog/')) {
      addAll(['/', '/blog/', '/fr/']);
      addGroup('/blog/');
    }

    if (
      file.startsWith('src/data/release/cpi.json') ||
      file.startsWith('src/data/statcan/cpi.json') ||
      file.startsWith('src/data/inflation/') ||
      file.startsWith('src/lib/inflation') ||
      file.startsWith('scripts/inflation/') ||
      file.startsWith('scripts/release-pages/') ||
      file.startsWith('public/data/cpi')
    ) {
      addAll(['/', '/data/', '/data/cpi/', '/cost-of-living/', '/fr/', ...INFLATION_PATHS]);
      if (file.startsWith('src/data/statcan/cpi.json') || file.startsWith('scripts/release-pages/')) {
        addGroup('/location/');
        addGroup('/fr/emplacement/');
      }
    }

    if (file.startsWith('src/data/release/jobs.json') || file.startsWith('public/data/jobs')) {
      addAll(['/', '/data/', '/data/jobs/']);
    }

    if (file.startsWith('src/data/release/housing-starts.json') || file.startsWith('public/data/housing-starts')) {
      addAll(['/', '/data/', '/data/housing-starts/']);
    }

    if (file === 'src/data/statcan/nhpi.json') addAll(['/data/', '/data/home-prices/']);
    if (file === 'src/data/statcan/household-spending.json') {
      addAll(['/cost-of-living/', '/cost-of-living/household-spending/']);
    }
    if (file === 'src/data/statcan/tuition-fees.json') addAll(['/data/', '/data/tuition-fees/']);
    if (file === 'src/data/statcan/life-expectancy.json') addAll(['/data/', '/data/life-expectancy/']);
    if (file === 'src/data/statcan/rates-and-debt.json') addAll(['/data/', '/data/interest-rates/']);
    if (file === 'src/data/statcan/interprovincial-migration.json') addAll(['/data/', '/data/migration/']);
    if (file === 'src/data/statcan/gas-prices.json') addAll(['/inflation/gas-prices/', '/cost-of-living/']);
    if (file === 'src/data/statcan/occupation-wages.json') addGroup('/salaries/');
    if (file === 'src/data/statcan/income-by-age.json') add('/calculators/income-by-age/');
    if (file === 'src/data/statcan/net-worth-by-age.json') add('/calculators/net-worth-by-age/');
    if (file === 'src/data/statcan/food-prices.json') addAll(['/cost-of-living/', '/sources/']);
    if (file === 'src/data/statcan/population-estimates.json') {
      add('/census-2026/');
      addGroup('/rankings/');
    }
    if (file === 'src/data/statcan/population-npr.json') {
      addAll(['/data/', '/data/population/', '/census-2026/']);
    }
    if (
      file === 'src/data/statcan/housing.json' ||
      file === 'src/data/statcan/cmhc-rents.json' ||
      file === 'src/data/statcan/crime-severity-index.json'
    ) {
      addAll(['/cost-of-living/']);
      addGroup('/rankings/');
      addGroup('/location/');
      addGroup('/fr/emplacement/');
    }

    if (
      file === 'Data/locations.csv' ||
      file.startsWith('src/data/location-snapshots/') ||
      file.startsWith('src/pages/location/') ||
      file.startsWith('src/lib/locations')
    ) {
      addAll(['/', '/fr/']);
      addGroup('/location/');
      addGroup('/fr/emplacement/');
    }
  }

  return [...selected];
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchText(url) {
  const res = await fetch(url, { cache: 'no-store', redirect: 'follow' });
  return { res, text: await res.text() };
}

function currentCommitTimeMs() {
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI'], { cwd: root, encoding: 'utf8' }).trim();
    const ms = Date.parse(iso);
    return Number.isNaN(ms) ? null : ms;
  } catch {
    return null;
  }
}

function sitemapFingerprint(xml) {
  return sitemapEntries(xml)
    .map((entry) => `${entry.loc}\t${entry.lastmod}`)
    .sort()
    .join('\n');
}

async function waitForLive(urls, key, currentXml) {
  const deadline = Date.now() + KEY_WAIT_MS;
  const expectedSitemap = sitemapFingerprint(currentXml);
  const commitTimeMs = currentCommitTimeMs();
  const probeUrl = urls[0];
  let lastError = 'live site did not match the new deploy';
  while (Date.now() < deadline) {
    try {
      const keyRes = await fetchText(`${SITE}/${key}.txt`);
      if (!keyRes.res.ok || keyRes.text.trim() !== key) {
        lastError = `IndexNow key file is not live yet (${keyRes.res.status})`;
      } else {
        const sitemap = await loadSitemap({ preferLive: true });
        if (sitemapFingerprint(sitemap.xml) !== expectedSitemap) {
          lastError = 'live sitemap does not match the new build yet';
        } else {
          let page = await fetch(probeUrl, { method: 'HEAD', cache: 'no-store', redirect: 'follow' });
          if (page.status === 405 || page.status === 501) {
            page = await fetch(probeUrl, { method: 'GET', cache: 'no-store', redirect: 'follow' });
          }
          if (!page.ok) {
            lastError = `${probeUrl} is not live yet (${page.status})`;
          } else {
            const lastModified = Date.parse(page.headers.get('last-modified') || '');
            if (commitTimeMs && !Number.isNaN(lastModified) && lastModified + 60_000 < commitTimeMs) {
              lastError = `${probeUrl} still has Last-Modified ${page.headers.get('last-modified')}`;
            } else {
              console.log(`IndexNow: live deploy matches the new sitemap; ${probeUrl} is reachable`);
              return sitemap;
            }
          }
        }
      }
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
    console.log(`IndexNow: waiting for deploy — ${lastError}`);
    await sleep(POLL_MS);
  }
  throw new Error(`Timed out waiting for the live site: ${lastError}`);
}

function isTransientStatus(status) {
  return status === 429 || status >= 500;
}

async function postBatch(payload, batch, soft) {
  let lastError = null;
  for (let attempt = 1; attempt <= INDEXNOW_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ ...payload, urlList: batch }),
      });
      const body = await res.text();
      console.log(`IndexNow: HTTP ${res.status} for ${batch.length} URLs${body ? ` — ${body.slice(0, 300)}` : ''}`);
      // 200 = accepted, 202 = accepted while the key is being verified.
      if (res.status === 200 || res.status === 202) return;
      lastError = new Error(`IndexNow HTTP ${res.status}`);
      if (!isTransientStatus(res.status) || attempt === INDEXNOW_ATTEMPTS) break;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.log(`IndexNow: request failed (${lastError.message})`);
      if (attempt === INDEXNOW_ATTEMPTS) break;
    }
    const delay = 2000 * 2 ** (attempt - 1);
    console.log(`IndexNow: retrying in ${delay / 1000}s`);
    await sleep(delay);
  }
  if (soft) {
    console.log(`IndexNow: giving up after transient errors (${lastError?.message || 'unknown error'})`);
    return;
  }
  throw lastError || new Error('IndexNow submission failed');
}

const { dryRun, waitLive, soft, allowEmpty, since, changedFrom, gitBase, urls: explicitUrls } = parseArgs(
  process.argv.slice(2)
);
const key = findKey();

let urlList = explicitUrls;
let source = 'arguments';
let currentSitemap = null;

if (urlList.length === 0) {
  currentSitemap = await loadSitemap();
  const sitemapUrls = new Set(urlsFromSitemap(currentSitemap.xml, null));
  if (changedFrom || gitBase) {
    const selected = new Set();
    const sources = [];
    if (changedFrom) {
      const previousXml = readFileSync(path.resolve(changedFrom), 'utf8');
      for (const url of changedUrlsFromSitemaps(currentSitemap.xml, previousXml)) selected.add(url);
      sources.push(`changed vs ${changedFrom}`);
    }
    if (gitBase) {
      const files = gitChangedFiles(gitBase);
      for (const url of urlsFromChangedFiles(files, sitemapUrls)) selected.add(url);
      sources.push(`git ${gitBase} (${files.length} files)`);
    }
    urlList = [...selected];
    source = `${currentSitemap.source}; ${sources.join('; ')}`;
  } else {
    source = since ? `${currentSitemap.source} since ${since}` : currentSitemap.source;
    urlList = urlsFromSitemap(currentSitemap.xml, since);
  }
}

if (urlList.length === 0) {
  if (allowEmpty) {
    console.log(`IndexNow: no ${SITE} URLs to submit (${source}).`);
    process.exit(0);
  }
  throw new Error(`No ${SITE} URLs to submit (${source}).`);
}

if (waitLive) {
  if (!currentSitemap) currentSitemap = await loadSitemap();
  await waitForLive(urlList, key, currentSitemap.xml);
}

const host = new URL(SITE).host;
const payload = { host, key, keyLocation: `${SITE}/${key}.txt`, urlList };
console.log(`IndexNow: ${urlList.length} URLs from ${source}`);

if (dryRun) {
  const preview = urlList.length > 5 ? [...urlList.slice(0, 5), `… ${urlList.length - 5} more`] : urlList;
  console.log(JSON.stringify({ ...payload, urlList: preview }, null, 2));
  process.exit(0);
}

// IndexNow accepts up to 10,000 URLs per request.
for (let i = 0; i < urlList.length; i += 10000) {
  const batch = urlList.slice(i, i + 10000);
  await postBatch({ ...payload, urlList: batch }, batch, soft);
}
