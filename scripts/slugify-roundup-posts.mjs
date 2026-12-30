#!/usr/bin/env node
/**
 * Converts throwaway date-based blog slugs (`canadian-news-roundup-YYYY-MM-DD`) in
 * `src/lib/blog-data.ts` into concise, keyword-rich SEO slugs, rewrites internal
 * `/blog/canadian-news-roundup-.../` links to the new canonical slugs, and appends
 * idempotent 301 redirect rules to `public/.htaccess`.
 *
 * Usage:
 *   node scripts/slugify-roundup-posts.mjs --dry-run
 *   node scripts/slugify-roundup-posts.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogPath = path.join(root, 'src', 'lib', 'blog-data.ts');
const htaccessPath = path.join(root, 'public', '.htaccess');
const dryRun = process.argv.includes('--dry-run');

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'but', 'by', 'for', 'from',
  'had', 'has', 'have', 'her', 'his', 'how', 'in', 'into', 'is', 'it', 'its',
  'just', 'more', 'most', 'not', 'of', 'on', 'or', 'our', 'out', 'over', 'some',
  'still', 'than', 'that', 'the', 'their', 'them', 'there', 'they', 'this', 'to',
  'up', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'why', 'will',
  'with', 'you', 'your',
]);

function titleToKeywordSlug(title, oldSlug, usedSlugs) {
  const yearMatch = oldSlug.match(/(\d{4})-\d{2}-\d{2}$/);
  const year = yearMatch ? yearMatch[1] : '2026';

  const normalized = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\bu\.s\.a?\b/g, 'us')
    .replace(/(\d),(\d)/g, '$1$2')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const rawWords = normalized.split(/\s+/).filter(Boolean);
  const kept = [];
  for (const w of rawWords) {
    if (kept.length >= 7) break;
    if (STOP_WORDS.has(w) && kept.length > 0) continue;
    if (kept.join('-').length + w.length + 1 > 52) break;
    kept.push(w);
  }
  const DANGLING = new Set(['after', 'before', 'far', 'through', 'across', 'sit', 'leaving', 'since', 'above', 'below', 'while']);
  while (kept.length > 3 && DANGLING.has(kept[kept.length - 1])) {
    kept.pop();
  }

  let base = kept.join('-') || oldSlug;
  if (!base.includes(year)) {
    base = `${base}-${year}`;
  }

  let candidate = base;
  let n = 2;
  while (usedSlugs.has(candidate)) {
    candidate = `${base}-${n++}`;
  }
  usedSlugs.add(candidate);
  return candidate;
}

let blogSrc = fs.readFileSync(blogPath, 'utf8');

// Collect all existing slugs to prevent collisions
const usedSlugs = new Set();
for (const m of blogSrc.matchAll(/slug:\s*["']([^"']+)["']/g)) {
  usedSlugs.add(m[1]);
}

// Match each roundup post (title followed closely by slug: "canadian-news-roundup-...")
const entryRe = /title:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')\s*,\s*\n(\s*)slug:\s*(["'])(canadian-news-roundup-[^"']+)\3/g;
const mappings = [];

for (const m of blogSrc.matchAll(entryRe)) {
  const rawTitleLiteral = m[1];
  const oldSlug = m[4];
  let titleText;
  try {
    titleText = rawTitleLiteral.startsWith('"')
      ? JSON.parse(rawTitleLiteral)
      : rawTitleLiteral.slice(1, -1).replace(/\\'/g, "'");
  } catch {
    titleText = rawTitleLiteral.slice(1, -1);
  }
  const newSlug = titleToKeywordSlug(titleText, oldSlug, usedSlugs);
  mappings.push({ oldSlug, newSlug, title: titleText });
}

if (mappings.length === 0) {
  console.log('No canadian-news-roundup-* slugs found.');
  process.exit(0);
}

console.log(`Found ${mappings.length} roundup slugs to convert:`);
for (const { oldSlug, newSlug } of mappings.slice(0, 12)) {
  console.log(`  ${oldSlug} -> ${newSlug}`);
}
if (mappings.length > 12) {
  console.log(`  ... and ${mappings.length - 12} more`);
}

if (dryRun) {
  process.exit(0);
}

// 1. Replace slugs and internal /blog/<oldSlug>/ links in blog-data.ts
for (const { oldSlug, newSlug } of mappings) {
  blogSrc = blogSrc.replaceAll(`slug: "${oldSlug}"`, `slug: "${newSlug}"`);
  blogSrc = blogSrc.replaceAll(`slug: '${oldSlug}'`, `slug: '${newSlug}'`);
  blogSrc = blogSrc.replaceAll(`/blog/${oldSlug}/`, `/blog/${newSlug}/`);
  blogSrc = blogSrc.replaceAll(`/blog/${oldSlug}"`, `/blog/${newSlug}/"`);
  blogSrc = blogSrc.replaceAll(`/blog/${oldSlug}'`, `/blog/${newSlug}/'`);
}
fs.writeFileSync(blogPath, blogSrc, 'utf8');

// 2. Append idempotent 301 redirect rules to public/.htaccess
let htaccess = fs.existsSync(htaccessPath) ? fs.readFileSync(htaccessPath, 'utf8') : '';
const newRules = [];
for (const { oldSlug, newSlug } of mappings) {
  const marker = `^blog/${oldSlug}/?$`;
  if (!htaccess.includes(marker)) {
    newRules.push(`RewriteRule ^blog/${oldSlug}/?$ /blog/${newSlug}/ [R=301,L]`);
  }
}

if (newRules.length > 0) {
  const block = `\n# 301 redirects from legacy date-based roundup blog slugs to keyword slugs\n${newRules.join('\n')}\n`;
  // Insert right after RewriteEngine On if present, else append
  if (htaccess.includes('RewriteEngine On')) {
    htaccess = htaccess.replace('RewriteEngine On', `RewriteEngine On\n${block}`);
  } else {
    htaccess += block;
  }
  fs.writeFileSync(htaccessPath, htaccess, 'utf8');
}

console.log(`Updated ${mappings.length} slugs in blog-data.ts and added ${newRules.length} 301 rules to public/.htaccess.`);
