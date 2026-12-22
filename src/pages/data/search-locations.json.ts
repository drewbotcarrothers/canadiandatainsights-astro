import type { APIRoute } from 'astro';
import { getSearchIndex } from '../../lib/locations';

export const GET: APIRoute = async () => {
  const index = await getSearchIndex();
  const sorted = index
    .sort((a, b) => (b.pop || 0) - (a.pop || 0))
    .map((item) => ({
      n: item.name,
      p: item.province,
      s: item.slug,
      l:
        item.level === 'Province' || item.level === 'Territory'
          ? item.level
          : item.level === 'Country'
            ? 'Country'
            : '',
    }));

  return new Response(JSON.stringify(sorted), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
