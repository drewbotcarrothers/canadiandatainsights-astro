import videos from '../data/youtube-videos.json';
import locationVideos from '../data/location-videos.json';
import { SITE_URL, SITE_NAME } from './seo';

export interface VideoMeta {
  name: string;
  description: string;
  uploadDate: string;
  duration: string;
  thumbnailUrl: string;
}

const catalog = videos as Record<string, VideoMeta>;
const byLocation = locationVideos as Record<string, string[]>;

export function getVideo(id: string): VideoMeta | undefined {
  return catalog[id];
}

/** Videos of 65 seconds or less are YouTube Shorts (vertical 9:16). */
export function isShort(id: string): boolean {
  const d = catalog[id]?.duration ?? '';
  return /^PT\d+S$/.test(d) && parseInt(d.slice(2), 10) <= 65;
}

export function videosForLocation(slug: string, legacySlug?: string): string[] {
  return byLocation[slug] ?? (legacySlug ? byLocation[legacySlug] : undefined) ?? [];
}

/** Every YouTube embed id found in a block of HTML, in order, de-duplicated. */
export function embedIdsIn(html: string): string[] {
  const ids: string[] = [];
  for (const m of html.matchAll(/youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{11})/g)) {
    if (!ids.includes(m[1])) ids.push(m[1]);
  }
  return ids;
}

/** schema.org VideoObject for one public CDI YouTube video. */
export function videoObjectJsonLd(id: string, pageUrl: string): Record<string, unknown> | null {
  const v = catalog[id];
  if (!v) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.name,
    description: v.description,
    thumbnailUrl: [v.thumbnailUrl],
    uploadDate: v.uploadDate,
    duration: v.duration,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    url: pageUrl,
    inLanguage: 'en-CA',
    publisher: { '@id': `${SITE_URL}/#organization`, '@type': 'Organization', name: SITE_NAME },
  };
}

export function videoObjectsJsonLd(ids: string[], pageUrl: string): Record<string, unknown>[] {
  return ids.map((id) => videoObjectJsonLd(id, pageUrl)).filter((x): x is Record<string, unknown> => !!x);
}
