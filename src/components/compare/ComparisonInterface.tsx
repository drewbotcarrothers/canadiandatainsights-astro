import { useEffect, useState } from 'react';
import type { CompareLocation } from '../../lib/locations';
import { formatNumber, formatCurrency, cn } from '../../lib/utils';
import { trackEvent } from '../../lib/analytics';
import WorkProfileCompare from './WorkProfileCompare';
import { getStaticComparePairs } from '../../lib/compare-pairs';

const STATIC_PAIR_SET = new Set(getStaticComparePairs().map((p) => p.pair));

export default function ComparisonInterface() {
  const [locations, setLocations] = useState<CompareLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [geoLevel, setGeoLevel] = useState<string>('Province');
  const [locA, setLocA] = useState<CompareLocation | null>(null);
  const [locB, setLocB] = useState<CompareLocation | null>(null);
  const [compareStartSent, setCompareStartSent] = useState(false);
  const [compareCompleteSent, setCompareCompleteSent] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/data/compare-locations.json');
        if (!res.ok) throw new Error(`Failed to load compare data (${res.status})`);
        const data = (await res.json()) as CompareLocation[];
        if (!cancelled) {
          setLocations(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load compare data');
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredLocations = locations.filter((loc) => loc.GEO_LEVEL === geoLevel);
  const geoLevels = Array.from(new Set(locations.map((loc) => loc.GEO_LEVEL)));

  const fireCompareStart = (detail: Record<string, string | number | boolean | undefined>) => {
    if (compareStartSent) return;
    setCompareStartSent(true);
    trackEvent('compare_start', {
      page_path: '/compare/',
      ...detail,
    });
  };

  const handleGeoLevelChange = (level: string) => {
    setGeoLevel(level);
    setLocA(null);
    setLocB(null);
    setCompareCompleteSent(false);
    fireCompareStart({ geo_level: level, step: 'geo_level' });
  };

  const selectLocA = (code: string) => {
    const next = filteredLocations.find((l) => String(l.ALT_GEO_CODE) === code) || null;
    setLocA(next);
    setCompareCompleteSent(false);
    if (next) {
      fireCompareStart({
        geo_level: geoLevel,
        step: 'location_a',
        location_a: next.GEO_NAME,
      });
    }
  };

  const selectLocB = (code: string) => {
    const next = filteredLocations.find((l) => String(l.ALT_GEO_CODE) === code) || null;
    setLocB(next);
    setCompareCompleteSent(false);
    if (next) {
      fireCompareStart({
        geo_level: geoLevel,
        step: 'location_b',
        location_b: next.GEO_NAME,
      });
    }
  };

  useEffect(() => {
    if (!locA || !locB || compareCompleteSent) return;
    setCompareCompleteSent(true);
    trackEvent('compare_complete', {
      page_path: '/compare/',
      geo_level: geoLevel,
      location_a: locA.GEO_NAME,
      location_b: locB.GEO_NAME,
    });
  }, [locA, locB, geoLevel, compareCompleteSent]);

  // Hydrate selections from ?a=<slug|code>&b=<slug|code> once data has loaded.
  const [urlHydrated, setUrlHydrated] = useState(false);
  useEffect(() => {
    if (loading || urlHydrated || locations.length === 0) return;
    setUrlHydrated(true);
    const params = new URLSearchParams(window.location.search);
    const find = (key: string) => {
      const v = params.get(key);
      if (!v) return null;
      return (
        locations.find((l) => l.slug === v) ||
        locations.find((l) => String(l.ALT_GEO_CODE) === v) ||
        null
      );
    };
    const a = find('a');
    const b = find('b');
    const level = a?.GEO_LEVEL || b?.GEO_LEVEL;
    if (!level) return;
    setGeoLevel(level);
    if (a && a.GEO_LEVEL === level) setLocA(a);
    if (b && b.GEO_LEVEL === level) setLocB(b);
  }, [loading, locations, urlHydrated]);

  // Keep the URL shareable as selections change.
  useEffect(() => {
    if (!urlHydrated) return;
    const params = new URLSearchParams(window.location.search);
    const key = (l: CompareLocation) => l.slug || String(l.ALT_GEO_CODE);
    if (locA) params.set('a', key(locA));
    else params.delete('a');
    if (locB) params.set('b', key(locB));
    else params.delete('b');
    const qs = params.toString();
    const next = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', next);
  }, [locA, locB, urlHydrated]);

  const [copied, setCopied] = useState(false);
  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      trackEvent('compare_share', { page_path: '/compare/' });
    } catch {
      /* clipboard unavailable */
    }
  };

  const staticPair = (() => {
    if (!locA?.slug || !locB?.slug) return null;
    const p1 = `${locA.slug}-vs-${locB.slug}`;
    const p2 = `${locB.slug}-vs-${locA.slug}`;
    return STATIC_PAIR_SET.has(p1) ? p1 : STATIC_PAIR_SET.has(p2) ? p2 : null;
  })();

  const renderDataRow = (
    label: string,
    valueA: string | number | null | undefined,
    valueB: string | number | null | undefined,
    higherIsBetter = true,
    numA?: number | null,
    numB?: number | null
  ) => {
    const displayA = valueA == null || valueA === '' || Number.isNaN(valueA) ? '—' : valueA;
    const displayB = valueB == null || valueB === '' || Number.isNaN(valueB) ? '—' : valueB;

    let cleanA = numA;
    if (cleanA === undefined && valueA != null && displayA !== '—') {
      cleanA =
        typeof valueA === 'string'
          ? parseFloat(valueA.replace(/[^0-9.-]+/g, ''))
          : (valueA as number);
    }
    let cleanB = numB;
    if (cleanB === undefined && valueB != null && displayB !== '—') {
      cleanB =
        typeof valueB === 'string'
          ? parseFloat(valueB.replace(/[^0-9.-]+/g, ''))
          : (valueB as number);
    }

    const isAHigher =
      cleanA != null &&
      cleanB != null &&
      !Number.isNaN(cleanA) &&
      !Number.isNaN(cleanB) &&
      cleanA > cleanB;
    const isBHigher =
      cleanA != null &&
      cleanB != null &&
      !Number.isNaN(cleanA) &&
      !Number.isNaN(cleanB) &&
      cleanB > cleanA;

    return (
      <div className="grid grid-cols-2 border-b border-border/20 py-3">
        <div className="flex flex-col gap-1 pr-4">
          <span className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">
            {label}
          </span>
          <span
            className={cn(
              'truncate font-heading text-base font-bold sm:text-lg',
              isAHigher ? (higherIsBetter ? 'text-primary' : 'text-tertiary') : 'text-on-surface'
            )}
          >
            {displayA}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1 border-l border-border/20 pl-4 text-right">
          <span className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant">
            {label}
          </span>
          <span
            className={cn(
              'truncate font-heading text-base font-bold sm:text-lg',
              isBHigher ? (higherIsBetter ? 'text-primary' : 'text-tertiary') : 'text-on-surface'
            )}
          >
            {displayB}
          </span>
        </div>
      </div>
    );
  };

  const pct = (part: number | null | undefined, total: number | null | undefined) => {
    if (!part || !total || total === 0) return null;
    return (part / total) * 100;
  };
  const formatPctStr = (val: number | null) => (val != null ? `${val.toFixed(1)}%` : '—');
  const formatCombined = (
    val: number | null | undefined,
    total: number | null | undefined
  ) => {
    if (val == null) return null;
    const pctVal = pct(val, total);
    return pctVal != null ? `${formatNumber(val)} (${pctVal.toFixed(1)}%)` : formatNumber(val);
  };

  if (loading) {
    return (
      <div className="rounded-md border border-dashed border-border/40 bg-surface-soft py-20 text-center">
        <p className="font-sans font-medium text-on-surface-variant">Loading comparison data…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-dashed border-tertiary/40 bg-surface-soft py-20 text-center">
        <p className="font-sans font-medium text-tertiary">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Selector Interface */}
      <div className="rounded-md border border-border/40 bg-surface p-4 shadow-sm sm:p-6 md:p-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-bold uppercase tracking-widest text-primary">
              Select Level
            </label>
            <select
              className="w-full min-h-[44px] rounded-md border-none bg-surface-soft p-3 font-sans text-base outline-none ring-1 ring-border/40 focus:ring-primary/40"
              value={geoLevel}
              onChange={(e) => handleGeoLevelChange(e.target.value)}
            >
              {geoLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-bold uppercase tracking-widest text-primary">
              Location A
            </label>
            <select
              className="w-full min-h-[44px] rounded-md border-none bg-surface-soft p-3 font-sans text-base outline-none ring-1 ring-border/40 focus:ring-primary/40"
              value={locA?.ALT_GEO_CODE ?? ''}
              onChange={(e) => selectLocA(e.target.value)}
            >
              <option value="">Select Location...</option>
              {filteredLocations.map((loc) => (
                <option key={String(loc.ALT_GEO_CODE)} value={String(loc.ALT_GEO_CODE)}>
                  {loc.GEO_NAME}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-bold uppercase tracking-widest text-primary">
              Location B
            </label>
            <select
              className="w-full min-h-[44px] rounded-md border-none bg-surface-soft p-3 font-sans text-base outline-none ring-1 ring-border/40 focus:ring-primary/40"
              value={locB?.ALT_GEO_CODE ?? ''}
              onChange={(e) => selectLocB(e.target.value)}
            >
              <option value="">Select Location...</option>
              {filteredLocations.map((loc) => (
                <option key={String(loc.ALT_GEO_CODE)} value={String(loc.ALT_GEO_CODE)}>
                  {loc.GEO_NAME}
                </option>
              ))}
            </select>
          </div>
        </div>
        {locA && locB && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/30 pt-4 font-sans text-sm">
            <button
              type="button"
              onClick={copyShareLink}
              className="min-h-[40px] rounded-md bg-primary px-4 py-2 font-semibold text-white hover:opacity-90"
            >
              {copied ? 'Link copied!' : 'Copy share link'}
            </button>
            {staticPair && (
              <a
                href={`/compare/${staticPair}/`}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Read the full {locA.GEO_NAME.split(',')[0]} vs {locB.GEO_NAME.split(',')[0]} breakdown →
              </a>
            )}
          </div>
        )}
      </div>

      {/* Comparison Results */}
      {locA && locB ? (
        <div className="space-y-16">
          <div className="sticky top-14 z-10 flex items-end justify-between gap-2 border-b-2 border-primary/20 bg-background/95 py-3 backdrop-blur-sm sm:top-16 sm:gap-0 sm:pb-4 sm:pt-4">
            <div className="flex flex-1 flex-col">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Primary Context
              </span>
              <h2 className="truncate pr-2 font-heading text-xl font-bold text-primary md:text-3xl">
                {locA.GEO_NAME.split(',')[0]}
              </h2>
            </div>
            <div className="shrink-0 rounded-full bg-surface-soft px-2 py-1 font-heading text-[10px] font-bold uppercase tracking-widest text-primary sm:px-4 sm:text-xs">
              VS
            </div>
            <div className="flex flex-1 flex-col items-end text-right">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Secondary Context
              </span>
              <h2 className="truncate pl-2 font-heading text-xl font-bold text-primary md:text-3xl">
                {locB.GEO_NAME.split(',')[0]}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
            {/* Left Column */}
            <div className="space-y-12">
              <div>
                <h3 className="accent-bar mb-6 pl-6 font-heading text-[10px] font-bold uppercase tracking-wider text-primary">
                  Population
                </h3>
                <div className="rounded-xl border border-border/30 bg-surface p-6">
                  {renderDataRow(
                    'Total Population (2021)',
                    formatNumber(locA.POP_2021),
                    formatNumber(locB.POP_2021),
                    true,
                    locA.POP_2021,
                    locB.POP_2021
                  )}
                  {renderDataRow(
                    'Population Growth',
                    formatPctStr(locA.POP_CHANGE_PCT ?? null),
                    formatPctStr(locB.POP_CHANGE_PCT ?? null),
                    true,
                    locA.POP_CHANGE_PCT,
                    locB.POP_CHANGE_PCT
                  )}
                  {renderDataRow(
                    'Growth Rank',
                    locA.RANK_POP_GROWTH ? `#${locA.RANK_POP_GROWTH}` : null,
                    locB.RANK_POP_GROWTH ? `#${locB.RANK_POP_GROWTH}` : null,
                    false,
                    locA.RANK_POP_GROWTH,
                    locB.RANK_POP_GROWTH
                  )}
                  {renderDataRow('Average Age', locA.POP_AVG_AGE, locB.POP_AVG_AGE, false)}
                  {renderDataRow('Median Age', locA.POP_MEDIAN_AGE, locB.POP_MEDIAN_AGE, false)}
                  {renderDataRow(
                    'Age Rank',
                    locA.RANK_AVG_AGE ? `#${locA.RANK_AVG_AGE}` : null,
                    locB.RANK_AVG_AGE ? `#${locB.RANK_AVG_AGE}` : null,
                    false,
                    locA.RANK_AVG_AGE,
                    locB.RANK_AVG_AGE
                  )}
                  {renderDataRow(
                    'Male %',
                    formatPctStr(locA.POP_MALE_PCT ?? null),
                    formatPctStr(locB.POP_MALE_PCT ?? null),
                    true,
                    locA.POP_MALE_PCT,
                    locB.POP_MALE_PCT
                  )}
                  {renderDataRow(
                    'Female %',
                    formatPctStr(locA.POP_FEMALE_PCT ?? null),
                    formatPctStr(locB.POP_FEMALE_PCT ?? null),
                    true,
                    locA.POP_FEMALE_PCT,
                    locB.POP_FEMALE_PCT
                  )}
                  {renderDataRow(
                    'M:F Ratio',
                    locA.POP_MALE_TO_FEMALE_RATIO?.toFixed(3),
                    locB.POP_MALE_TO_FEMALE_RATIO?.toFixed(3),
                    true,
                    locA.POP_MALE_TO_FEMALE_RATIO,
                    locB.POP_MALE_TO_FEMALE_RATIO
                  )}
                </div>
              </div>

              <div>
                <h3 className="accent-bar mb-6 pl-6 font-heading text-[10px] font-bold uppercase tracking-wider text-primary">
                  Households
                </h3>
                <div className="rounded-xl border border-border/30 bg-surface p-6">
                  {renderDataRow('Avg Household Size', locA.HH_AVG_SIZE, locB.HH_AVG_SIZE, true)}
                  {renderDataRow(
                    'Total Dwellings',
                    formatNumber(locA.TOTAL_PRIVATE_DWELLINGS),
                    formatNumber(locB.TOTAL_PRIVATE_DWELLINGS),
                    true,
                    locA.TOTAL_PRIVATE_DWELLINGS,
                    locB.TOTAL_PRIVATE_DWELLINGS
                  )}
                  {renderDataRow(
                    '1 Person %',
                    formatPctStr(pct(locA.HH_SIZE_1_PERSON, locA.HH_SIZE_TOTAL)),
                    formatPctStr(pct(locB.HH_SIZE_1_PERSON, locB.HH_SIZE_TOTAL)),
                    true,
                    pct(locA.HH_SIZE_1_PERSON, locA.HH_SIZE_TOTAL),
                    pct(locB.HH_SIZE_1_PERSON, locB.HH_SIZE_TOTAL)
                  )}
                  {renderDataRow(
                    '2 Persons %',
                    formatPctStr(pct(locA.HH_SIZE_2_PERSONS, locA.HH_SIZE_TOTAL)),
                    formatPctStr(pct(locB.HH_SIZE_2_PERSONS, locB.HH_SIZE_TOTAL)),
                    true,
                    pct(locA.HH_SIZE_2_PERSONS, locA.HH_SIZE_TOTAL),
                    pct(locB.HH_SIZE_2_PERSONS, locB.HH_SIZE_TOTAL)
                  )}
                  {renderDataRow(
                    '3+ Persons %',
                    formatPctStr(
                      pct(
                        (locA.HH_SIZE_3_PERSONS || 0) +
                          (locA.HH_SIZE_4_PERSONS || 0) +
                          (locA.HH_SIZE_5_PLUS_PERSONS || 0),
                        locA.HH_SIZE_TOTAL
                      )
                    ),
                    formatPctStr(
                      pct(
                        (locB.HH_SIZE_3_PERSONS || 0) +
                          (locB.HH_SIZE_4_PERSONS || 0) +
                          (locB.HH_SIZE_5_PLUS_PERSONS || 0),
                        locB.HH_SIZE_TOTAL
                      )
                    ),
                    true,
                    pct(
                      (locA.HH_SIZE_3_PERSONS || 0) +
                        (locA.HH_SIZE_4_PERSONS || 0) +
                        (locA.HH_SIZE_5_PLUS_PERSONS || 0),
                      locA.HH_SIZE_TOTAL
                    ),
                    pct(
                      (locB.HH_SIZE_3_PERSONS || 0) +
                        (locB.HH_SIZE_4_PERSONS || 0) +
                        (locB.HH_SIZE_5_PLUS_PERSONS || 0),
                      locB.HH_SIZE_TOTAL
                    )
                  )}
                  {renderDataRow(
                    'Couples w/ Children %',
                    formatPctStr(pct(locA.HH_TYPE_COUPLE_WITH_CHILDREN, locA.HH_TYPE_TOTAL)),
                    formatPctStr(pct(locB.HH_TYPE_COUPLE_WITH_CHILDREN, locB.HH_TYPE_TOTAL)),
                    true,
                    pct(locA.HH_TYPE_COUPLE_WITH_CHILDREN, locA.HH_TYPE_TOTAL),
                    pct(locB.HH_TYPE_COUPLE_WITH_CHILDREN, locB.HH_TYPE_TOTAL)
                  )}
                  {renderDataRow(
                    'One-parent Families %',
                    formatPctStr(pct(locA.HH_TYPE_ONE_PARENT, locA.HH_TYPE_TOTAL)),
                    formatPctStr(pct(locB.HH_TYPE_ONE_PARENT, locB.HH_TYPE_TOTAL)),
                    true,
                    pct(locA.HH_TYPE_ONE_PARENT, locA.HH_TYPE_TOTAL),
                    pct(locB.HH_TYPE_ONE_PARENT, locB.HH_TYPE_TOTAL)
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-12">
              <div>
                <h3 className="accent-bar mb-6 pl-6 font-heading text-[10px] font-bold uppercase tracking-wider text-primary">
                  Incomes
                </h3>
                <div className="rounded-xl border border-border/30 bg-surface p-6">
                  {renderDataRow(
                    'Avg Income (HH)',
                    formatCurrency(locA.HH_INCOME_AVG_AFTER_TAX),
                    formatCurrency(locB.HH_INCOME_AVG_AFTER_TAX),
                    true,
                    locA.HH_INCOME_AVG_AFTER_TAX,
                    locB.HH_INCOME_AVG_AFTER_TAX
                  )}
                  {renderDataRow(
                    'Median Income (HH)',
                    formatCurrency(locA.HH_INCOME_MEDIAN_AFTER_TAX),
                    formatCurrency(locB.HH_INCOME_MEDIAN_AFTER_TAX),
                    true,
                    locA.HH_INCOME_MEDIAN_AFTER_TAX,
                    locB.HH_INCOME_MEDIAN_AFTER_TAX
                  )}
                  {renderDataRow(
                    'Avg Individual Income',
                    formatCurrency(locA.INCOME_AVG_AFTER_TAX),
                    formatCurrency(locB.INCOME_AVG_AFTER_TAX),
                    true,
                    locA.INCOME_AVG_AFTER_TAX,
                    locB.INCOME_AVG_AFTER_TAX
                  )}
                  {renderDataRow(
                    'Median Ind. Income',
                    formatCurrency(locA.INCOME_MEDIAN_AFTER_TAX),
                    formatCurrency(locB.INCOME_MEDIAN_AFTER_TAX),
                    true,
                    locA.INCOME_MEDIAN_AFTER_TAX,
                    locB.INCOME_MEDIAN_AFTER_TAX
                  )}
                  {renderDataRow(
                    'Income Rank',
                    locA.RANK_HH_INCOME ? `#${locA.RANK_HH_INCOME}` : null,
                    locB.RANK_HH_INCOME ? `#${locB.RANK_HH_INCOME}` : null,
                    false,
                    locA.RANK_HH_INCOME,
                    locB.RANK_HH_INCOME
                  )}
                  {renderDataRow(
                    'Market Income %',
                    formatPctStr(locA.INCOME_COMP_MARKET_PCT ?? null),
                    formatPctStr(locB.INCOME_COMP_MARKET_PCT ?? null),
                    true,
                    locA.INCOME_COMP_MARKET_PCT,
                    locB.INCOME_COMP_MARKET_PCT
                  )}
                  {renderDataRow(
                    'Employment Income %',
                    formatPctStr(locA.INCOME_COMP_EMPLOYMENT_PCT ?? null),
                    formatPctStr(locB.INCOME_COMP_EMPLOYMENT_PCT ?? null),
                    true,
                    locA.INCOME_COMP_EMPLOYMENT_PCT,
                    locB.INCOME_COMP_EMPLOYMENT_PCT
                  )}
                  {renderDataRow(
                    'Govt Transfers %',
                    formatPctStr(locA.INCOME_COMP_GOVT_TRANSFERS_PCT ?? null),
                    formatPctStr(locB.INCOME_COMP_GOVT_TRANSFERS_PCT ?? null),
                    false,
                    locA.INCOME_COMP_GOVT_TRANSFERS_PCT,
                    locB.INCOME_COMP_GOVT_TRANSFERS_PCT
                  )}
                </div>
              </div>

              <div>
                <h3 className="accent-bar mb-6 pl-6 font-heading text-[10px] font-bold uppercase tracking-wider text-primary">
                  Employment
                </h3>
                <div className="rounded-xl border border-border/30 bg-surface p-6">
                  {renderDataRow(
                    'Employment Rate',
                    formatPctStr(locA.LABOUR_EMPLOYMENT_RATE ?? null),
                    formatPctStr(locB.LABOUR_EMPLOYMENT_RATE ?? null),
                    true,
                    locA.LABOUR_EMPLOYMENT_RATE,
                    locB.LABOUR_EMPLOYMENT_RATE
                  )}
                  {renderDataRow(
                    'Unemployment Rate',
                    formatPctStr(locA.LABOUR_UNEMPLOYMENT_RATE ?? null),
                    formatPctStr(locB.LABOUR_UNEMPLOYMENT_RATE ?? null),
                    false,
                    locA.LABOUR_UNEMPLOYMENT_RATE,
                    locB.LABOUR_UNEMPLOYMENT_RATE
                  )}
                  {renderDataRow(
                    'Total Labour Force',
                    formatNumber(locA.LABOUR_IN_FORCE),
                    formatNumber(locB.LABOUR_IN_FORCE),
                    true,
                    locA.LABOUR_IN_FORCE,
                    locB.LABOUR_IN_FORCE
                  )}
                  {renderDataRow(
                    'Overall Low-Income %',
                    formatPctStr(locA.LOW_INCOME_PCT ?? null),
                    formatPctStr(locB.LOW_INCOME_PCT ?? null),
                    false,
                    locA.LOW_INCOME_PCT,
                    locB.LOW_INCOME_PCT
                  )}
                  {renderDataRow(
                    'Child (0-17) Low-Income %',
                    formatPctStr(locA.LOW_INCOME_0_17_PCT ?? null),
                    formatPctStr(locB.LOW_INCOME_0_17_PCT ?? null),
                    false,
                    locA.LOW_INCOME_0_17_PCT,
                    locB.LOW_INCOME_0_17_PCT
                  )}
                  {renderDataRow(
                    'Senior (65+) Low-Income %',
                    formatPctStr(locA.LOW_INCOME_65_PLUS_PCT ?? null),
                    formatPctStr(locB.LOW_INCOME_65_PLUS_PCT ?? null),
                    false,
                    locA.LOW_INCOME_65_PLUS_PCT,
                    locB.LOW_INCOME_65_PLUS_PCT
                  )}
                </div>
              </div>

              <div>
                <h3 className="accent-bar mb-6 pl-6 font-heading text-[10px] font-bold uppercase tracking-wider text-primary">
                  Languages
                </h3>
                <div className="rounded-xl border border-border/30 bg-surface p-6">
                  {renderDataRow(
                    'English Only',
                    formatCombined(locA.LANG_KNOWLEDGE_EN_ONLY, locA.LANG_KNOWLEDGE_TOTAL),
                    formatCombined(locB.LANG_KNOWLEDGE_EN_ONLY, locB.LANG_KNOWLEDGE_TOTAL),
                    true,
                    pct(locA.LANG_KNOWLEDGE_EN_ONLY, locA.LANG_KNOWLEDGE_TOTAL),
                    pct(locB.LANG_KNOWLEDGE_EN_ONLY, locB.LANG_KNOWLEDGE_TOTAL)
                  )}
                  {renderDataRow(
                    'French Only',
                    formatCombined(locA.LANG_KNOWLEDGE_FR_ONLY, locA.LANG_KNOWLEDGE_TOTAL),
                    formatCombined(locB.LANG_KNOWLEDGE_FR_ONLY, locB.LANG_KNOWLEDGE_TOTAL),
                    true,
                    pct(locA.LANG_KNOWLEDGE_FR_ONLY, locA.LANG_KNOWLEDGE_TOTAL),
                    pct(locB.LANG_KNOWLEDGE_FR_ONLY, locB.LANG_KNOWLEDGE_TOTAL)
                  )}
                  {renderDataRow(
                    'English & French',
                    formatCombined(locA.LANG_KNOWLEDGE_EN_AND_FR, locA.LANG_KNOWLEDGE_TOTAL),
                    formatCombined(locB.LANG_KNOWLEDGE_EN_AND_FR, locB.LANG_KNOWLEDGE_TOTAL),
                    true,
                    pct(locA.LANG_KNOWLEDGE_EN_AND_FR, locA.LANG_KNOWLEDGE_TOTAL),
                    pct(locB.LANG_KNOWLEDGE_EN_AND_FR, locB.LANG_KNOWLEDGE_TOTAL)
                  )}
                  {renderDataRow(
                    'Neither',
                    formatCombined(locA.LANG_KNOWLEDGE_NEITHER, locA.LANG_KNOWLEDGE_TOTAL),
                    formatCombined(locB.LANG_KNOWLEDGE_NEITHER, locB.LANG_KNOWLEDGE_TOTAL),
                    false,
                    pct(locA.LANG_KNOWLEDGE_NEITHER, locA.LANG_KNOWLEDGE_TOTAL),
                    pct(locB.LANG_KNOWLEDGE_NEITHER, locB.LANG_KNOWLEDGE_TOTAL)
                  )}
                  <div className="border-b border-border/10 py-2"></div>
                  {renderDataRow(
                    'Mother Tongue EN',
                    formatCombined(locA.MOTHER_TONGUE_EN, locA.MOTHER_TONGUE_TOTAL),
                    formatCombined(locB.MOTHER_TONGUE_EN, locB.MOTHER_TONGUE_TOTAL),
                    true,
                    pct(locA.MOTHER_TONGUE_EN, locA.MOTHER_TONGUE_TOTAL),
                    pct(locB.MOTHER_TONGUE_EN, locB.MOTHER_TONGUE_TOTAL)
                  )}
                  {renderDataRow(
                    'Mother Tongue FR',
                    formatCombined(locA.MOTHER_TONGUE_FR, locA.MOTHER_TONGUE_TOTAL),
                    formatCombined(locB.MOTHER_TONGUE_FR, locB.MOTHER_TONGUE_TOTAL),
                    true,
                    pct(locA.MOTHER_TONGUE_FR, locA.MOTHER_TONGUE_TOTAL),
                    pct(locB.MOTHER_TONGUE_FR, locB.MOTHER_TONGUE_TOTAL)
                  )}
                  {renderDataRow(
                    'Non-official',
                    formatCombined(locA.MOTHER_TONGUE_NON_OFFICIAL, locA.MOTHER_TONGUE_TOTAL),
                    formatCombined(locB.MOTHER_TONGUE_NON_OFFICIAL, locB.MOTHER_TONGUE_TOTAL),
                    true,
                    pct(locA.MOTHER_TONGUE_NON_OFFICIAL, locA.MOTHER_TONGUE_TOTAL),
                    pct(locB.MOTHER_TONGUE_NON_OFFICIAL, locB.MOTHER_TONGUE_TOTAL)
                  )}
                </div>
              </div>
            </div>
          </div>
          <WorkProfileCompare locA={locA} locB={locB} />
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-border/40 bg-surface-soft py-20 text-center">
          <p className="font-sans font-medium text-on-surface-variant">
            Please select two locations above to visualize side-by-side data.
          </p>
        </div>
      )}
    </div>
  );
}
