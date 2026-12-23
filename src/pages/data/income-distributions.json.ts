import type { APIRoute } from 'astro';
import { displayName, generateSlug, getAllLocations } from '../../lib/locations';

const IND_COLS = [
  'INCOME_DIST_UNDER_10K',
  'INCOME_DIST_10K_20K',
  'INCOME_DIST_20K_30K',
  'INCOME_DIST_30K_40K',
  'INCOME_DIST_40K_50K',
  'INCOME_DIST_50K_60K',
  'INCOME_DIST_60K_70K',
  'INCOME_DIST_70K_80K',
  'INCOME_DIST_80K_90K',
  'INCOME_DIST_90K_100K',
  'INCOME_DIST_100K_PLUS',
] as const;

const HH_COLS = [
  'HH_INCOME_DIST_UNDER_5K',
  'HH_INCOME_DIST_5K_10K',
  'HH_INCOME_DIST_10K_15K',
  'HH_INCOME_DIST_15K_20K',
  'HH_INCOME_DIST_20K_25K',
  'HH_INCOME_DIST_25K_30K',
  'HH_INCOME_DIST_30K_35K',
  'HH_INCOME_DIST_35K_40K',
  'HH_INCOME_DIST_40K_45K',
  'HH_INCOME_DIST_45K_50K',
  'HH_INCOME_DIST_50K_60K',
  'HH_INCOME_DIST_60K_70K',
  'HH_INCOME_DIST_70K_80K',
  'HH_INCOME_DIST_80K_90K',
  'HH_INCOME_DIST_90K_100K',
  'HH_INCOME_DIST_100K_125K',
  'HH_INCOME_DIST_125K_150K',
  'HH_INCOME_DIST_150K_200K',
  'HH_INCOME_DIST_200K_PLUS',
] as const;

function num(val: unknown): number {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
}

export const GET: APIRoute = async () => {
  const locations = await getAllLocations();
  const rows = [...locations]
    .sort((a, b) => (b.POP_2021 || 0) - (a.POP_2021 || 0))
    .map((loc) => ({
      s: generateSlug(loc.GEO_NAME, loc.PROVINCE),
      n: displayName(loc.GEO_NAME),
      p: (loc.PROVINCE as string) || '',
      l:
        loc.GEO_LEVEL === 'Country' ||
        loc.GEO_LEVEL === 'Province' ||
        loc.GEO_LEVEL === 'Territory'
          ? loc.GEO_LEVEL
          : '',
      im: num(loc.INCOME_MEDIAN_TOTAL),
      ia: num(loc.INCOME_AVG_TOTAL),
      ib: IND_COLS.map((col) => num(loc[col])),
      hm: num(loc.HH_INCOME_MEDIAN_TOTAL),
      ha: num(loc.HH_INCOME_AVG_TOTAL),
      hb: HH_COLS.map((col) => num(loc[col])),
    }));

  return new Response(JSON.stringify(rows), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
