import { getAllLocations, generateSlug, displayName, type LocationData } from './locations';
import housingRaw from '../data/statcan/housing.json';

export interface RankingRow {
  rank: number;
  name: string;
  province: string;
  slug: string | null;
  population: number | null;
  value: number;
  formattedValue: string;
  secondaryLabel?: string;
  secondaryValue?: string;
}

export interface RankingDefinition {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  shortLabel: string;
  category: 'Income & Jobs' | 'Population & Growth' | 'Housing & Rent' | 'Demographics';
  metricLabel: string;
  secondaryHeader?: string;
  unit: 'currency' | 'percent' | 'number' | 'age' | 'monthly_currency';
  sourceCitation: string;
  sourceTableId: string;
  sourceUrl: string;
  methodologyNote: string;
  minPopDefault?: number;
  supportsPopFilter: boolean;
  chartTitle: string;
  chartSubtitle: string;
}

interface HousingGeo {
  geo: string;
  dguid: string;
  households: number;
  owner: number;
  renter: number;
  spendUnder30: number;
  spend30Plus: number;
  renterSpend30Plus: number;
  renterSpendUnder30: number;
  averageShelter: number;
  medianShelter: number;
  ownerMedianShelter: number;
  renterMedianShelter: number;
  renterAverageShelter: number;
  mortgageMedianShelter: number;
}

const housingData = housingRaw as {
  retrieved: string;
  reference: string;
  geographies: HousingGeo[];
};

export const RANKING_DEFINITIONS: RankingDefinition[] = [
  {
    slug: 'highest-income-cities',
    title: 'Highest-Income Cities in Canada',
    seoTitle: 'Highest-Income Cities in Canada: Median Household Income Ranking',
    description:
      'Official Statistics Canada ranking of the highest-income Canadian municipalities by median after-tax household income, with filters by province and city size.',
    shortLabel: 'Highest income',
    category: 'Income & Jobs',
    metricLabel: 'Median Household Income (After-Tax)',
    secondaryHeader: 'Individual Median',
    unit: 'currency',
    sourceCitation: 'Statistics Canada, Census of Population, 2021',
    sourceTableId: '98-10-0057-01',
    sourceUrl: 'https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E',
    methodologyNote:
      'Ranked by 2021 Census median after-tax income of private households. Default view highlights cities with 50,000+ residents; switch the population filter to view all 688 municipalities.',
    minPopDefault: 50000,
    supportsPopFilter: true,
    chartTitle: 'Highest-Income Cities in Canada',
    chartSubtitle: 'Median after-tax household income (cities 50,000+ pop.)',
  },
  {
    slug: 'fastest-growing-cities',
    title: 'Fastest-Growing Cities in Canada',
    seoTitle: 'Fastest-Growing Cities in Canada: Population Growth Ranking',
    description:
      'Which Canadian cities are growing the fastest? Ranked by 5-year Statistics Canada Census population growth rate, filterable by province and population.',
    shortLabel: 'Fastest growing',
    category: 'Population & Growth',
    metricLabel: '5-Year Population Growth',
    secondaryHeader: '2021 Population',
    unit: 'percent',
    sourceCitation: 'Statistics Canada, Census of Population, 2016 & 2021',
    sourceTableId: '98-10-0002-01',
    sourceUrl: 'https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E',
    methodologyNote:
      'Ranked by percentage population change between the 2016 and 2021 Censuses across Canadian census subdivisions. Default view shows cities of 50,000+ residents.',
    minPopDefault: 50000,
    supportsPopFilter: true,
    chartTitle: 'Fastest-Growing Cities in Canada',
    chartSubtitle: '5-year population growth rate (cities 50,000+ pop.)',
  },
  {
    slug: 'largest-cities',
    title: 'Largest Cities in Canada by Population',
    seoTitle: 'Largest Cities in Canada by Population: Complete Municipality List',
    description:
      'Complete Statistics Canada ranking of Canada’s largest municipalities by population, including 5-year growth rates and links to every city profile.',
    shortLabel: 'Largest cities',
    category: 'Population & Growth',
    metricLabel: 'Population (2021 Census)',
    secondaryHeader: '5-Year Growth',
    unit: 'number',
    sourceCitation: 'Statistics Canada, Census of Population, 2021',
    sourceTableId: '98-10-0002-01',
    sourceUrl: 'https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E',
    methodologyNote:
      'Ranked by total population of Census Subdivisions (municipalities). Municipal boundaries differ from metropolitan (CMA) boundaries.',
    minPopDefault: 0,
    supportsPopFilter: true,
    chartTitle: 'Largest Cities in Canada',
    chartSubtitle: 'Total municipal population (Statistics Canada Census)',
  },
  {
    slug: 'most-expensive-rent-cities',
    title: 'Most Expensive Cities for Rent in Canada',
    seoTitle: 'Most Expensive Cities for Rent in Canada: Median Monthly Renter Costs',
    description:
      'Official Statistics Canada ranking of the most expensive Canadian metropolitan areas and cities for renters by median monthly shelter cost.',
    shortLabel: 'Most expensive rent',
    category: 'Housing & Rent',
    metricLabel: 'Median Monthly Renter Shelter Cost',
    secondaryHeader: 'Spending 30%+ on Rent',
    unit: 'monthly_currency',
    sourceCitation: 'Statistics Canada, Census Table 98-10-0253-01',
    sourceTableId: '98-10-0253-01',
    sourceUrl: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810025301',
    methodologyNote:
      'Covers Census Metropolitan Areas (CMAs) and Census Agglomerations (CAs) published in Statistics Canada table 98-10-0253-01. Shelter cost for renters includes rent plus electricity, heat, water, and municipal services where paid by the tenant.',
    supportsPopFilter: false,
    chartTitle: 'Most Expensive Metro Areas for Rent in Canada',
    chartSubtitle: 'Median monthly renter shelter cost (StatCan Table 98-10-0253-01)',
  },
  {
    slug: 'most-affordable-rent-cities',
    title: 'Most Affordable Cities for Rent in Canada',
    seoTitle: 'Most Affordable Cities for Rent in Canada: Lowest Renter Shelter Costs',
    description:
      'Where is rent cheapest in Canada? Official Statistics Canada ranking of Canadian metro areas and cities with the lowest median monthly renter shelter costs.',
    shortLabel: 'Most affordable rent',
    category: 'Housing & Rent',
    metricLabel: 'Median Monthly Renter Shelter Cost',
    secondaryHeader: 'Spending 30%+ on Rent',
    unit: 'monthly_currency',
    sourceCitation: 'Statistics Canada, Census Table 98-10-0253-01',
    sourceTableId: '98-10-0253-01',
    sourceUrl: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810025301',
    methodologyNote:
      'Ranked from lowest to highest median monthly renter shelter cost across all CMAs and CAs in Statistics Canada table 98-10-0253-01.',
    supportsPopFilter: false,
    chartTitle: 'Most Affordable Metro Areas for Rent in Canada',
    chartSubtitle: 'Lowest median monthly renter shelter cost (StatCan 98-10-0253-01)',
  },
  {
    slug: 'highest-housing-burden-cities',
    title: 'Cities with the Highest Housing Cost Burden in Canada',
    seoTitle: 'Highest Housing Cost Burden in Canada: % Spending 30%+ on Shelter',
    description:
      'Which Canadian cities have the highest share of households spending 30% or more of their income on shelter? Official Statistics Canada affordability ranking.',
    shortLabel: 'Housing cost burden',
    category: 'Housing & Rent',
    metricLabel: 'Households Spending 30%+ on Shelter',
    secondaryHeader: 'Median Monthly Shelter',
    unit: 'percent',
    sourceCitation: 'Statistics Canada, Census Table 98-10-0252-01',
    sourceTableId: '98-10-0252-01',
    sourceUrl: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810025201',
    methodologyNote:
      'Share of private households spending 30% or more of total income on shelter costs (CMHC core affordability threshold), calculated from published counts in StatCan table 98-10-0252-01.',
    supportsPopFilter: false,
    chartTitle: 'Highest Housing Cost Burden in Canada',
    chartSubtitle: '% of households spending 30%+ of income on shelter (StatCan 98-10-0252-01)',
  },
  {
    slug: 'youngest-cities',
    title: 'Youngest Cities in Canada',
    seoTitle: 'Youngest Cities in Canada: Lowest Median Age Ranking',
    description:
      'Statistics Canada ranking of the youngest Canadian cities by median age, highlighting growing family and university communities.',
    shortLabel: 'Youngest cities',
    category: 'Demographics',
    metricLabel: 'Median Age',
    secondaryHeader: 'Population',
    unit: 'age',
    sourceCitation: 'Statistics Canada, Census of Population, 2021',
    sourceTableId: '98-10-0020-01',
    sourceUrl: 'https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E',
    methodologyNote:
      'Ranked from lowest to highest median age across Canadian municipalities. Default view shows cities of 50,000+ residents.',
    minPopDefault: 50000,
    supportsPopFilter: true,
    chartTitle: 'Youngest Cities in Canada',
    chartSubtitle: 'Lowest median age in years (cities 50,000+ pop.)',
  },
  {
    slug: 'oldest-cities',
    title: 'Oldest Cities in Canada',
    seoTitle: 'Oldest Cities in Canada: Highest Median Age & Retirement Communities',
    description:
      'Statistics Canada ranking of Canadian municipalities with the highest median age, highlighting retirement hubs and aging communities.',
    shortLabel: 'Oldest cities',
    category: 'Demographics',
    metricLabel: 'Median Age',
    secondaryHeader: 'Population',
    unit: 'age',
    sourceCitation: 'Statistics Canada, Census of Population, 2021',
    sourceTableId: '98-10-0020-01',
    sourceUrl: 'https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E',
    methodologyNote:
      'Ranked from highest to lowest median age across Canadian municipalities. Default view shows cities of 50,000+ residents; toggle to All Municipalities to see smaller retirement towns.',
    minPopDefault: 50000,
    supportsPopFilter: true,
    chartTitle: 'Oldest Cities in Canada',
    chartSubtitle: 'Highest median age in years (cities 50,000+ pop.)',
  },
  {
    slug: 'highest-employment-rate-cities',
    title: 'Cities with the Highest Employment Rate in Canada',
    seoTitle: 'Highest Employment Rate Cities in Canada: Labour Force Ranking',
    description:
      'Official Statistics Canada ranking of Canadian municipalities with the highest employment rates among working-age residents.',
    shortLabel: 'Highest employment',
    category: 'Income & Jobs',
    metricLabel: 'Employment Rate',
    secondaryHeader: 'Unemployment Rate',
    unit: 'percent',
    sourceCitation: 'Statistics Canada, Census of Population, 2021',
    sourceTableId: '98-10-0448-01',
    sourceUrl: 'https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E',
    methodologyNote:
      'Employment rate is the percentage of the population aged 15 and over who were employed during the Census reference week. Default view shows cities with 50,000+ residents.',
    minPopDefault: 50000,
    supportsPopFilter: true,
    chartTitle: 'Highest Employment Rate Cities in Canada',
    chartSubtitle: 'Employment rate % among population 15+ (cities 50,000+ pop.)',
  },
  {
    slug: 'most-bilingual-cities',
    title: 'Most Bilingual Cities in Canada',
    seoTitle: 'Most Bilingual Cities in Canada: English & French Knowledge Ranking',
    description:
      'Which Canadian cities have the highest share of English–French bilingual residents? Ranked from official Statistics Canada Census language data.',
    shortLabel: 'Most bilingual',
    category: 'Demographics',
    metricLabel: 'English & French Bilingual Share',
    secondaryHeader: 'Bilingual Residents',
    unit: 'percent',
    sourceCitation: 'Statistics Canada, Census of Population, 2021',
    sourceTableId: '98-10-0169-01',
    sourceUrl: 'https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E',
    methodologyNote:
      'Share of residents reporting knowledge of both English and French, calculated from published counts (`LANG_KNOWLEDGE_EN_AND_FR / LANG_KNOWLEDGE_TOTAL`).',
    minPopDefault: 50000,
    supportsPopFilter: true,
    chartTitle: 'Most Bilingual Cities in Canada',
    chartSubtitle: '% of residents speaking both English & French (cities 50,000+ pop.)',
  },
];

const PROV_ABBR_TO_FULL: Record<string, string> = {
  'N.L.': 'Newfoundland and Labrador',
  'P.E.I.': 'Prince Edward Island',
  'N.S.': 'Nova Scotia',
  'N.B.': 'New Brunswick',
  'Que.': 'Quebec',
  'Ont.': 'Ontario',
  'Man.': 'Manitoba',
  'Sask.': 'Saskatchewan',
  'Alta.': 'Alberta',
  'B.C.': 'British Columbia',
  'Y.T.': 'Yukon',
  'N.W.T.': 'Northwest Territories',
  'Nvt.': 'Nunavut',
  'Ont./Que.': 'Ontario',
  'Alta./Sask.': 'Alberta',
  'N.B./Que.': 'New Brunswick',
};

function fmtCurrency(n: number): string {
  return `$${Math.round(n).toLocaleString('en-CA')}`;
}

function fmtMonthly(n: number): string {
  return `$${Math.round(n).toLocaleString('en-CA')}/mo`;
}

function fmtPercent(n: number, signed = false): string {
  const sign = signed && n > 0 ? '+' : '';
  return `${sign}${n.toFixed(1)}%`;
}

function parseHousingGeo(geo: string): { cleanName: string; province: string; isCmaOrCa: boolean } {
  const isCmaOrCa = geo.includes('(CMA)') || geo.includes('(CA)');
  const m = geo.match(/^(.+?)\s*\((?:CMA|CA)\),\s*(.+)$/);
  if (!m) return { cleanName: geo, province: '', isCmaOrCa: false };
  const cleanName = m[1].trim();
  const rawProv = m[2].trim();
  const province = PROV_ABBR_TO_FULL[rawProv] ?? rawProv;
  return { cleanName, province, isCmaOrCa };
}

function findMatchingLocationSlug(
  cleanName: string,
  province: string,
  locationsByNameProv: Map<string, string>,
  locationsByName: Map<string, string>
): string | null {
  const primary = cleanName.split(/\s*-\s*/)[0].trim();
  const keyProv = `${primary.toLowerCase()}|${province.toLowerCase()}`;
  if (locationsByNameProv.has(keyProv)) return locationsByNameProv.get(keyProv)!;
  if (locationsByName.has(primary.toLowerCase())) return locationsByName.get(primary.toLowerCase())!;
  return null;
}

export function getRankingDefinition(slug: string): RankingDefinition | undefined {
  return RANKING_DEFINITIONS.find((r) => r.slug === slug);
}

export async function getRankingRows(slug: string): Promise<RankingRow[]> {
  const allLocations = await getAllLocations();
  const cities = allLocations.filter((l) => l.GEO_LEVEL === 'Census subdivision');

  const locationsByNameProv = new Map<string, string>();
  const locationsByName = new Map<string, string>();
  for (const l of cities) {
    const s = generateSlug(l.GEO_NAME, l.PROVINCE);
    const dn = displayName(l.GEO_NAME).toLowerCase();
    const prov = String(l.PROVINCE || '').toLowerCase();
    if (!locationsByNameProv.has(`${dn}|${prov}`)) locationsByNameProv.set(`${dn}|${prov}`, s);
    if (!locationsByName.has(dn)) locationsByName.set(dn, s);
  }

  const mapCity = (
    list: LocationData[],
    getValue: (l: LocationData) => number | null | undefined,
    formatVal: (v: number) => string,
    ascending = false,
    getSecondary?: (l: LocationData) => string | undefined
  ): RankingRow[] => {
    const items = list
      .map((l) => ({ loc: l, val: getValue(l) }))
      .filter((x): x is { loc: LocationData; val: number } => x.val != null && Number.isFinite(x.val))
      .sort((a, b) => (ascending ? a.val - b.val : b.val - a.val));

    return items.map(({ loc, val }, idx) => ({
      rank: idx + 1,
      name: displayName(loc.GEO_NAME),
      province: String(loc.PROVINCE || ''),
      slug: generateSlug(loc.GEO_NAME, loc.PROVINCE),
      population: loc.POP_2021 ?? null,
      value: val,
      formattedValue: formatVal(val),
      secondaryValue: getSecondary ? getSecondary(loc) : undefined,
    }));
  };

  switch (slug) {
    case 'highest-income-cities':
      return mapCity(
        cities,
        (l) => l.HH_INCOME_MEDIAN_AFTER_TAX as number | null,
        fmtCurrency,
        false,
        (l) =>
          l.INCOME_MEDIAN_AFTER_TAX != null
            ? fmtCurrency(l.INCOME_MEDIAN_AFTER_TAX as number)
            : '—'
      );

    case 'fastest-growing-cities':
      return mapCity(
        cities,
        (l) => l.POP_CHANGE_PCT as number | null,
        (v) => fmtPercent(v, true),
        false,
        (l) => (l.POP_2021 != null ? l.POP_2021.toLocaleString('en-CA') : '—')
      );

    case 'largest-cities':
      return mapCity(
        cities,
        (l) => l.POP_2021 as number | null,
        (v) => Math.round(v).toLocaleString('en-CA'),
        false,
        (l) => (l.POP_CHANGE_PCT != null ? fmtPercent(l.POP_CHANGE_PCT as number, true) : '—')
      );

    case 'youngest-cities':
      return mapCity(
        cities,
        (l) => l.POP_MEDIAN_AGE as number | null,
        (v) => `${v.toFixed(1)} yrs`,
        true,
        (l) => (l.POP_2021 != null ? l.POP_2021.toLocaleString('en-CA') : '—')
      );

    case 'oldest-cities':
      return mapCity(
        cities,
        (l) => l.POP_MEDIAN_AGE as number | null,
        (v) => `${v.toFixed(1)} yrs`,
        false,
        (l) => (l.POP_2021 != null ? l.POP_2021.toLocaleString('en-CA') : '—')
      );

    case 'highest-employment-rate-cities':
      return mapCity(
        cities,
        (l) => l.LABOUR_EMPLOYMENT_RATE as number | null,
        (v) => fmtPercent(v),
        false,
        (l) =>
          l.LABOUR_UNEMPLOYMENT_RATE != null
            ? fmtPercent(l.LABOUR_UNEMPLOYMENT_RATE as number)
            : '—'
      );

    case 'most-bilingual-cities':
      return mapCity(
        cities,
        (l) => {
          const both = l.LANG_KNOWLEDGE_EN_AND_FR as number | null;
          const total = l.LANG_KNOWLEDGE_TOTAL as number | null;
          if (!both || !total || total <= 0) return null;
          return (both / total) * 100;
        },
        (v) => fmtPercent(v),
        false,
        (l) =>
          l.LANG_KNOWLEDGE_EN_AND_FR != null
            ? Math.round(l.LANG_KNOWLEDGE_EN_AND_FR as number).toLocaleString('en-CA')
            : '—'
      );

    case 'most-expensive-rent-cities':
    case 'most-affordable-rent-cities': {
      const ascending = slug === 'most-affordable-rent-cities';
      const rows = housingData.geographies
        .map((g) => ({ g, meta: parseHousingGeo(g.geo) }))
        .filter((x) => x.meta.isCmaOrCa && x.g.renterMedianShelter > 0)
        .sort((a, b) =>
          ascending
            ? a.g.renterMedianShelter - b.g.renterMedianShelter
            : b.g.renterMedianShelter - a.g.renterMedianShelter
        );

      return rows.map(({ g, meta }, idx) => {
        const renterDenom = (g.renterSpendUnder30 || 0) + (g.renterSpend30Plus || 0);
        const burdenPct = renterDenom > 0 ? (g.renterSpend30Plus / renterDenom) * 100 : null;
        return {
          rank: idx + 1,
          name: meta.cleanName,
          province: meta.province,
          slug: findMatchingLocationSlug(
            meta.cleanName,
            meta.province,
            locationsByNameProv,
            locationsByName
          ),
          population: g.households,
          value: g.renterMedianShelter,
          formattedValue: fmtMonthly(g.renterMedianShelter),
          secondaryValue: burdenPct != null ? fmtPercent(burdenPct) : '—',
        };
      });
    }

    case 'highest-housing-burden-cities': {
      const rows = housingData.geographies
        .map((g) => {
          const meta = parseHousingGeo(g.geo);
          const denom = (g.spendUnder30 || 0) + (g.spend30Plus || 0);
          const pct30 = denom > 0 ? (g.spend30Plus / denom) * 100 : null;
          return { g, meta, pct30 };
        })
        .filter((x): x is { g: HousingGeo; meta: ReturnType<typeof parseHousingGeo>; pct30: number } =>
          x.meta.isCmaOrCa && x.pct30 != null
        )
        .sort((a, b) => b.pct30 - a.pct30);

      return rows.map(({ g, meta, pct30 }, idx) => ({
        rank: idx + 1,
        name: meta.cleanName,
        province: meta.province,
        slug: findMatchingLocationSlug(
          meta.cleanName,
          meta.province,
          locationsByNameProv,
          locationsByName
        ),
        population: g.households,
        value: pct30,
        formattedValue: fmtPercent(pct30),
        secondaryValue: g.medianShelter > 0 ? fmtMonthly(g.medianShelter) : '—',
      }));
    }

    default:
      return [];
  }
}
