import cmhcRentsRaw from '../data/statcan/cmhc-rents.json';
import crimeRaw from '../data/statcan/crime-severity-index.json';
import popEstRaw from '../data/statcan/population-estimates.json';

interface RentEntry {
  geo: string;
  bachelor: number | null;
  oneBed: number | null;
  twoBed: number | null;
  threeBed: number | null;
  twoBedYoyPct: number | null;
}

interface CrimeEntry {
  geo: string;
  csi: number;
  violentCsi: number | null;
  nonViolentCsi: number | null;
  yoyPct: number | null;
}

interface PopEstEntry {
  geo: string;
  population: number;
  previousPopulation: number | null;
  yoyPct: number | null;
}

export interface CityLiveStats {
  rent?: {
    referenceYear: string;
    tableId: string;
    sourceUrl: string;
    geoLabel: string;
    bachelor: number | null;
    oneBed: number | null;
    twoBed: number | null;
    threeBed: number | null;
    twoBedYoyPct: number | null;
  };
  crime?: {
    referenceYear: string;
    tableId: string;
    sourceUrl: string;
    geoLabel: string;
    csi: number;
    violentCsi: number | null;
    nonViolentCsi: number | null;
    yoyPct: number | null;
  };
  population?: {
    referenceYear: string;
    tableId: string;
    sourceUrl: string;
    geoLabel: string;
    population: number;
    yoyPct: number | null;
  };
}

function norm(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const cmhc = cmhcRentsRaw as {
  referenceYear: string;
  tableId: string;
  sourceUrl: string;
  geographies: RentEntry[];
};

const crime = crimeRaw as {
  referenceYear: string;
  tableId: string;
  sourceUrl: string;
  geographies: CrimeEntry[];
};

const popEst = popEstRaw as {
  referenceYear: string;
  tableId: string;
  sourceUrl: string;
  geographies: PopEstEntry[];
};

const rentByNameProv = new Map<string, RentEntry>();
for (const g of cmhc.geographies) {
  if (g.geo.includes(' part,')) continue;
  const parts = g.geo.split(',').map((s) => s.trim());
  const prov = parts.length > 1 ? parts[parts.length - 1] : '';
  const cityPart = parts.slice(0, -1).join(', ') || g.geo;
  const primaryCity = cityPart.split(/\s*-\s*/)[0].trim();
  for (const p of prov.split('/')) {
    const k1 = `${norm(cityPart)}|${norm(p)}`;
    const k2 = `${norm(primaryCity)}|${norm(p)}`;
    if (!rentByNameProv.has(k1)) rentByNameProv.set(k1, g);
    if (!rentByNameProv.has(k2)) rentByNameProv.set(k2, g);
  }
}

const crimeByNameProv = new Map<string, CrimeEntry>();
const crimeByProvince = new Map<string, CrimeEntry>();
for (const g of crime.geographies) {
  const stripped = g.geo.replace(/\s*\[[^\]]+\]\s*$/, '').trim();
  if (stripped.includes(' part')) continue;
  if (!stripped.includes(',')) {
    crimeByProvince.set(norm(stripped), g);
    continue;
  }
  const parts = stripped.split(',').map((s) => s.trim());
  const prov = parts.length > 1 ? parts[parts.length - 1] : '';
  const cityPart = parts.slice(0, -1).join(', ');
  const primaryCity = cityPart.split(/\s*-\s*/)[0].trim();
  for (const p of prov.split('/')) {
    const k1 = `${norm(cityPart)}|${norm(p)}`;
    const k2 = `${norm(primaryCity)}|${norm(p)}`;
    if (!crimeByNameProv.has(k1)) crimeByNameProv.set(k1, g);
    if (!crimeByNameProv.has(k2)) crimeByNameProv.set(k2, g);
  }
}

const popByNameProv = new Map<string, PopEstEntry>();
const popByExact = new Map<string, PopEstEntry>();
for (const g of popEst.geographies) {
  if (g.geo === 'Canada') {
    popByExact.set('canada', g);
    continue;
  }
  if (g.geo.includes(' part,') || g.geo.startsWith('All ') || g.geo.startsWith('Area outside')) {
    continue;
  }
  const m = g.geo.match(/^(.+?)\s*\((?:CMA|CA)\),\s*(.+)$/);
  if (!m) continue;
  const cityPart = m[1].trim();
  const prov = m[2].trim();
  const primaryCity = cityPart.split(/\s*-\s*/)[0].trim();
  for (const p of prov.split('/')) {
    const k1 = `${norm(cityPart)}|${norm(p)}`;
    const k2 = `${norm(primaryCity)}|${norm(p)}`;
    if (!popByNameProv.has(k1)) popByNameProv.set(k1, g);
    if (!popByNameProv.has(k2)) popByNameProv.set(k2, g);
  }
}

/**
 * Look up published 2025/2026 StatCan / CMHC stats for a location profile.
 * Never fabricates figures — returns only fields present in official tables.
 */
export function getCityLiveStats(
  displayName: string,
  province: string | undefined,
  isProvinceOrTerritory: boolean,
  isCountry: boolean
): CityLiveStats {
  const out: CityLiveStats = {};
  const nName = norm(displayName);
  const nProv = norm(province || '');

  if (isCountry) {
    const p = popByExact.get('canada');
    if (p) {
      out.population = {
        referenceYear: popEst.referenceYear,
        tableId: popEst.tableId,
        sourceUrl: popEst.sourceUrl,
        geoLabel: 'Canada',
        population: p.population,
        yoyPct: p.yoyPct,
      };
    }
    const c = crimeByProvince.get('canada');
    if (c) {
      out.crime = {
        referenceYear: crime.referenceYear,
        tableId: crime.tableId,
        sourceUrl: crime.sourceUrl,
        geoLabel: 'Canada',
        csi: c.csi,
        violentCsi: c.violentCsi,
        nonViolentCsi: c.nonViolentCsi,
        yoyPct: c.yoyPct,
      };
    }
    return out;
  }

  if (isProvinceOrTerritory) {
    const c = crimeByProvince.get(nName);
    if (c) {
      out.crime = {
        referenceYear: crime.referenceYear,
        tableId: crime.tableId,
        sourceUrl: crime.sourceUrl,
        geoLabel: c.geo.replace(/\s*\[[^\]]+\]\s*$/, '').trim(),
        csi: c.csi,
        violentCsi: c.violentCsi,
        nonViolentCsi: c.nonViolentCsi,
        yoyPct: c.yoyPct,
      };
    }
    return out;
  }

  // City / Census Subdivision lookup
  const key = `${nName}|${nProv}`;
  const r = rentByNameProv.get(key);
  if (r && (r.twoBed != null || r.oneBed != null)) {
    out.rent = {
      referenceYear: cmhc.referenceYear,
      tableId: cmhc.tableId,
      sourceUrl: cmhc.sourceUrl,
      geoLabel: r.geo,
      bachelor: r.bachelor,
      oneBed: r.oneBed,
      twoBed: r.twoBed,
      threeBed: r.threeBed,
      twoBedYoyPct: r.twoBedYoyPct,
    };
  }

  const c = crimeByNameProv.get(key);
  if (c) {
    out.crime = {
      referenceYear: crime.referenceYear,
      tableId: crime.tableId,
      sourceUrl: crime.sourceUrl,
      geoLabel: c.geo.replace(/\s*\[[^\]]+\]\s*$/, '').trim(),
      csi: c.csi,
      violentCsi: c.violentCsi,
      nonViolentCsi: c.nonViolentCsi,
      yoyPct: c.yoyPct,
    };
  }

  const p = popByNameProv.get(key);
  if (p) {
    out.population = {
      referenceYear: popEst.referenceYear,
      tableId: popEst.tableId,
      sourceUrl: popEst.sourceUrl,
      geoLabel: p.geo,
      population: p.population,
      yoyPct: p.yoyPct,
    };
  }

  return out;
}
