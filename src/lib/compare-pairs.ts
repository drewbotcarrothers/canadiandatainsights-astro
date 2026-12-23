export interface ComparePairDef {
  pair: string;
  slugA: string;
  slugB: string;
  kind: 'province' | 'city';
}

export const PROVINCE_SLUGS = [
  'ontario',
  'quebec',
  'british-columbia',
  'alberta',
  'manitoba',
  'saskatchewan',
  'nova-scotia',
  'new-brunswick',
  'newfoundland-and-labrador',
  'prince-edward-island',
] as const;

export const TOP_CITY_SLUGS = [
  'toronto',
  'montreal',
  'calgary',
  'ottawa',
  'edmonton',
  'winnipeg',
  'mississauga',
  'vancouver',
  'brampton',
  'hamilton',
  'surrey',
  'quebec-city',
  'halifax',
  'laval',
  'london',
  'markham',
] as const;

let cachedPairs: ComparePairDef[] | null = null;

/**
 * Generates 165 canonical static comparison pairs:
 * - 45 province-vs-province pairs (all 10 provinces)
 * - 120 city-vs-city pairs (top 16 largest Canadian cities)
 */
export function getStaticComparePairs(): ComparePairDef[] {
  if (cachedPairs) return cachedPairs;
  const pairs: ComparePairDef[] = [];

  for (let i = 0; i < PROVINCE_SLUGS.length; i++) {
    for (let j = i + 1; j < PROVINCE_SLUGS.length; j++) {
      const slugA = PROVINCE_SLUGS[i];
      const slugB = PROVINCE_SLUGS[j];
      pairs.push({
        pair: `${slugA}-vs-${slugB}`,
        slugA,
        slugB,
        kind: 'province',
      });
    }
  }

  for (let i = 0; i < TOP_CITY_SLUGS.length; i++) {
    for (let j = i + 1; j < TOP_CITY_SLUGS.length; j++) {
      const slugA = TOP_CITY_SLUGS[i];
      const slugB = TOP_CITY_SLUGS[j];
      pairs.push({
        pair: `${slugA}-vs-${slugB}`,
        slugA,
        slugB,
        kind: 'city',
      });
    }
  }

  cachedPairs = pairs;
  return pairs;
}

export function getComparePairsForSlug(slug: string, limit = 6): ComparePairDef[] {
  return getStaticComparePairs()
    .filter((p) => p.slugA === slug || p.slugB === slug)
    .slice(0, limit);
}

export const FEATURED_COMPARE_PAIRS: string[] = [
  'toronto-vs-vancouver',
  'toronto-vs-calgary',
  'toronto-vs-montreal',
  'calgary-vs-edmonton',
  'calgary-vs-vancouver',
  'toronto-vs-ottawa',
  'ottawa-vs-halifax',
  'mississauga-vs-brampton',
  'montreal-vs-quebec-city',
  'edmonton-vs-winnipeg',
  'ontario-vs-alberta',
  'ontario-vs-british-columbia',
  'ontario-vs-quebec',
  'british-columbia-vs-alberta',
  'ontario-vs-nova-scotia',
  'manitoba-vs-saskatchewan',
];
