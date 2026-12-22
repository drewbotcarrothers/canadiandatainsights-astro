import type { APIRoute } from 'astro';
import { blogPosts } from '../lib/blog-data';
import { SITE_NAME, SITE_URL } from '../lib/seo';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseDateMs(dateStr: string): number {
  const parsed = Date.parse(dateStr);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export const GET: APIRoute = async () => {
  const sorted = [...blogPosts]
    .sort((a, b) => parseDateMs(b.date) - parseDateMs(a.date))
    .slice(0, 50);

  const lastBuildDate =
    sorted.length > 0 && parseDateMs(sorted[0].date) > 0
      ? new Date(parseDateMs(sorted[0].date)).toUTCString()
      : new Date().toUTCString();

  const items = sorted
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slug}/`;
      const ms = parseDateMs(post.date);
      const pubDate = ms > 0 ? new Date(ms).toUTCString() : lastBuildDate;
      const category = post.category ? `\n      <category>${escapeXml(post.category)}</category>` : '';
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>${category}
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Canadian economic, inflation, housing, and census data insights sourced from Statistics Canada.</description>
    <language>en-ca</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
