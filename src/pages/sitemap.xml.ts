import type { APIRoute } from 'astro';
import { getAllLocations, generateSlug } from '../lib/locations';
import { getStaticComparePairs } from '../lib/compare-pairs';
import { RANKING_DEFINITIONS } from '../lib/rankings';
import wagesRaw from '../data/statcan/occupation-wages.json';
import { blogPosts } from '../lib/blog-data';
import { inflation, inflationPages } from '../lib/inflation';
import { cpiRelease, housingRelease, jobsRelease } from '../lib/release';
import { cpiExtract } from '../lib/geo-links';
import { SITE_URL } from '../lib/seo';

/**
 * Last structural/data update for 2021 Census location profiles and static pages.
 * Bump only when location templates, snapshots, or census datasets actually change
 * so Google does not ignore `<lastmod>` across the sitemap.
 */
const LOCATION_LASTMOD = '2026-12-26';
const STATIC_LASTMOD = '2026-12-26';

function toIsoDate(input: string | undefined, fallback: string): string {
  if (!input) return fallback;
  if (/^\d{4}-\d{2}-\d{2}$/.test(input)) return input;
  const parsed = Date.parse(input);
  if (Number.isNaN(parsed)) return fallback;
  return new Date(parsed).toISOString().slice(0, 10);
}

function maxIsoDate(dates: string[]): string {
  return dates.filter(Boolean).sort().at(-1) ?? STATIC_LASTMOD;
}

export const GET: APIRoute = async () => {
  const cpiDate = toIsoDate(cpiRelease.releaseDate, STATIC_LASTMOD);
  const jobsDate = toIsoDate(jobsRelease.releaseDate, STATIC_LASTMOD);
  const housingDate = toIsoDate(housingRelease.releaseDate, STATIC_LASTMOD);
  const dataHubDate = maxIsoDate([cpiDate, jobsDate, housingDate]);
  const inflationDate = toIsoDate(inflation.releaseDate ?? inflation.retrieved, cpiDate);
  const costOfLivingDate = toIsoDate(cpiExtract.retrieved, cpiDate);

  const blogEntries = blogPosts.map((post) => ({
    path: `/blog/${post.slug}/`,
    lastmod: toIsoDate(post.date, STATIC_LASTMOD),
  }));
  const latestBlogDate = maxIsoDate(blogEntries.map((b) => b.lastmod));
  const homeDate = maxIsoDate([latestBlogDate, dataHubDate, inflationDate, STATIC_LASTMOD]);

  const staticEntries: { path: string; lastmod: string }[] = [
    { path: '/', lastmod: homeDate },
    { path: '/census-2026/', lastmod: STATIC_LASTMOD },
    { path: '/rankings/', lastmod: STATIC_LASTMOD },
    { path: '/salaries/', lastmod: STATIC_LASTMOD },
    { path: '/tools/chart-card/', lastmod: STATIC_LASTMOD },
    { path: '/blog/', lastmod: latestBlogDate },
    { path: '/calculators/income-percentile/', lastmod: STATIC_LASTMOD },
    { path: '/calculators/net-worth-by-age/', lastmod: STATIC_LASTMOD },
    { path: '/calculators/income-by-age/', lastmod: STATIC_LASTMOD },
    { path: '/compare/', lastmod: STATIC_LASTMOD },
    { path: '/cost-of-living/', lastmod: costOfLivingDate },
    { path: '/cost-of-living/household-spending/', lastmod: STATIC_LASTMOD },
    { path: '/data/', lastmod: dataHubDate },
    { path: '/data/cpi/', lastmod: cpiDate },
    { path: '/data/jobs/', lastmod: jobsDate },
    { path: '/data/housing-starts/', lastmod: housingDate },
    { path: '/data/migration/', lastmod: STATIC_LASTMOD },
    { path: '/data/home-prices/', lastmod: STATIC_LASTMOD },
    { path: '/data/tuition-fees/', lastmod: STATIC_LASTMOD },
    { path: '/data/life-expectancy/', lastmod: STATIC_LASTMOD },
    { path: '/data/interest-rates/', lastmod: STATIC_LASTMOD },
    { path: '/data/population/', lastmod: STATIC_LASTMOD },
    { path: '/fr/', lastmod: homeDate },
    { path: '/fr/inflation/', lastmod: inflationDate },
    { path: '/fr/classements/', lastmod: STATIC_LASTMOD },
    { path: '/fr/calculatrices/centile-revenu/', lastmod: STATIC_LASTMOD },
    { path: '/fr/calculatrices/inflation/', lastmod: STATIC_LASTMOD },
    { path: '/author/andrew/', lastmod: STATIC_LASTMOD },
    { path: '/sources/', lastmod: STATIC_LASTMOD },
    { path: '/about/', lastmod: STATIC_LASTMOD },
    { path: '/privacy/', lastmod: STATIC_LASTMOD },
    { path: '/terms/', lastmod: STATIC_LASTMOD },
  ];

  const rankingEntries = RANKING_DEFINITIONS.map((r) => ({
    path: `/rankings/${r.slug}/`,
    lastmod: STATIC_LASTMOD,
  }));

  const salaryEntries = (wagesRaw.occupations as { slug: string }[])
    .filter((o) => o.slug !== 'total-employees-all-occupations')
    .map((o) => ({
      path: `/salaries/${o.slug}/`,
      lastmod: STATIC_LASTMOD,
    }));

  const inflationEntries = inflationPages.map((page) => ({
    path: page.href,
    lastmod: inflationDate,
  }));

  const locations = await getAllLocations();
  const seenSlugs = new Set<string>();
  const locationEntries: { path: string; lastmod: string }[] = [];
  const frLocationEntries: { path: string; lastmod: string }[] = [];
  for (const loc of locations) {
    const slug = generateSlug(loc.GEO_NAME, loc.PROVINCE);
    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    locationEntries.push({ path: `/location/${slug}/`, lastmod: LOCATION_LASTMOD });
    if (loc.GEO_LEVEL === 'Country' || slug === 'quebec' || loc.PROVINCE === 'Quebec') {
      frLocationEntries.push({ path: `/fr/emplacement/${slug}/`, lastmod: STATIC_LASTMOD });
    }
  }

  const compareEntries = getStaticComparePairs()
    .filter((p) => seenSlugs.has(p.slugA) && seenSlugs.has(p.slugB))
    .map((p) => ({ path: `/compare/${p.pair}/`, lastmod: STATIC_LASTMOD }));

  const urls = [
    ...staticEntries,
    ...rankingEntries,
    ...salaryEntries,
    ...inflationEntries,
    ...compareEntries,
    ...blogEntries,
    ...locationEntries,
    ...frLocationEntries,
  ]
    .map(
      ({ path, lastmod }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
