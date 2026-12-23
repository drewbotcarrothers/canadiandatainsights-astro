import { useEffect, useMemo, useState } from 'react';
import { trackEvent } from '../../lib/analytics';

export interface NetWorthAgeRow {
  ageGroup: string;
  netWorthMedian: number | null;
  netWorthAverage: number | null;
  assetsMedian: number | null;
  debtMedian: number | null;
  homeMedian: number | null;
  mortgageMedian: number | null;
  tfsaMedian: number | null;
  rrspMedian: number | null;
}

export interface NetWorthGeo {
  geo: string;
  ageGroups: NetWorthAgeRow[];
}

interface Props {
  geographies: NetWorthGeo[];
  referenceYear: string;
}

const AGE_ORDER = [
  'Under 35 years',
  '35 to 44 years',
  '45 to 54 years',
  '55 to 64 years',
  '65 years and older',
  'All ages',
];

const PRESETS = [50000, 150000, 350000, 600000, 1000000];

function fmtMoney(v: number | null | undefined): string {
  if (v == null) return '—';
  const sign = v < 0 ? '-' : '';
  return `${sign}$${Math.round(Math.abs(v)).toLocaleString('en-CA')}`;
}

export default function NetWorthByAgeCalculator({ geographies, referenceYear }: Props) {
  const [geo, setGeo] = useState('Canada');
  const [ageGroup, setAgeGroup] = useState('35 to 44 years');
  const [userNw, setUserNw] = useState<number>(250000);
  const [copied, setCopied] = useState(false);

  // Hydrate from ?geo=&age=&nw=
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const g = params.get('geo');
    const a = params.get('age');
    const n = params.get('nw');
    if (g && geographies.some((x) => x.geo === g)) setGeo(g);
    if (a && AGE_ORDER.includes(a)) setAgeGroup(a);
    if (n && !Number.isNaN(Number(n))) setUserNw(Number(n));
  }, [geographies]);

  const sortedGeos = useMemo(() => {
    const list = [...geographies];
    list.sort((a, b) => {
      if (a.geo === 'Canada') return -1;
      if (b.geo === 'Canada') return 1;
      return a.geo.localeCompare(b.geo);
    });
    return list;
  }, [geographies]);

  const currentGeo = useMemo(
    () => sortedGeos.find((g) => g.geo === geo) ?? sortedGeos[0],
    [sortedGeos, geo]
  );

  const orderedAges = useMemo(() => {
    if (!currentGeo) return [];
    return AGE_ORDER.map((label) => currentGeo.ageGroups.find((a) => a.ageGroup === label)).filter(
      (x): x is NetWorthAgeRow => Boolean(x)
    );
  }, [currentGeo]);

  const selectedAge = useMemo(
    () => orderedAges.find((a) => a.ageGroup === ageGroup) ?? orderedAges[0],
    [orderedAges, ageGroup]
  );

  const median = selectedAge?.netWorthMedian ?? 0;
  const average = selectedAge?.netWorthAverage ?? 0;
  const diffMedian = userNw - median;
  const pctVsMedian = median > 0 ? Math.round((userNw / median) * 100) : null;

  const copyShare = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('geo', geo);
    url.searchParams.set('age', ageGroup);
    url.searchParams.set('nw', String(userNw));
    window.history.replaceState(null, '', url.toString());
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      trackEvent('net_worth_calc_share', { geo, ageGroup });
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="space-y-8">
      {/* Inputs */}
      <div className="rounded-xl border border-border/50 bg-surface p-5 shadow-sm sm:p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <label
              htmlFor="nw-geo"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Region / Metro Area
            </label>
            <select
              id="nw-geo"
              value={geo}
              onChange={(e) => setGeo(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              {sortedGeos.map((g) => (
                <option key={g.geo} value={g.geo}>
                  {g.geo}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="nw-age"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Age Group
            </label>
            <select
              id="nw-age"
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              {orderedAges.map((a) => (
                <option key={a.ageGroup} value={a.ageGroup}>
                  {a.ageGroup}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="nw-amount"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Your Household Net Worth (CAD)
            </label>
            <input
              id="nw-amount"
              type="number"
              step={10000}
              value={userNw}
              onChange={(e) => setUserNw(Number(e.target.value) || 0)}
              className="min-h-[44px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm font-semibold text-on-surface focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setUserNw(p)}
                className={`rounded-md px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
                  userNw === p
                    ? 'bg-primary text-white'
                    : 'border border-border/60 bg-surface-soft text-on-surface-variant hover:text-primary'
                }`}
              >
                {fmtMoney(p)}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={copyShare}
            className="min-h-[38px] rounded-md bg-primary px-4 py-1.5 font-sans text-xs font-semibold text-white hover:bg-primary/90"
          >
            {copied ? 'Link copied!' : 'Copy share link'}
          </button>
        </div>
      </div>

      {/* Results Summary */}
      {selectedAge && (
        <div className="rounded-xl border border-primary/25 bg-surface p-6 shadow-sm">
          <p className="font-sans text-xs font-bold uppercase tracking-widest text-tertiary">
            {geo} · {selectedAge.ageGroup} · Survey of Financial Security ({referenceYear})
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold text-primary sm:text-3xl">
            {diffMedian >= 0
              ? `${fmtMoney(diffMedian)} above the median (${fmtMoney(median)})`
              : `${fmtMoney(Math.abs(diffMedian))} below the median (${fmtMoney(median)})`}
          </h2>
          {pctVsMedian != null && (
            <p className="mt-1.5 font-sans text-sm text-on-surface-variant">
              Your net worth is <strong>{pctVsMedian}%</strong> of the median household net worth for{' '}
              <strong>{selectedAge.ageGroup}</strong> in {geo} (average is{' '}
              <strong>{fmtMoney(average)}</strong>).
            </p>
          )}

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border/40 pt-5 sm:grid-cols-3 lg:grid-cols-6">
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Median Net Worth
              </div>
              <div className="mt-1 font-heading text-lg font-extrabold tabular-nums text-primary">
                {fmtMoney(selectedAge.netWorthMedian)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Average Net Worth
              </div>
              <div className="mt-1 font-heading text-lg font-extrabold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.netWorthAverage)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Median TFSA
              </div>
              <div className="mt-1 font-heading text-lg font-bold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.tfsaMedian)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Median RRSP
              </div>
              <div className="mt-1 font-heading text-lg font-bold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.rrspMedian)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Median Home Value
              </div>
              <div className="mt-1 font-heading text-lg font-bold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.homeMedian)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Median Total Debt
              </div>
              <div className="mt-1 font-heading text-lg font-bold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.debtMedian)}
              </div>
            </div>
          </div>
          <p className="mt-3 font-sans text-[11px] text-on-surface-variant">
            Note: TFSA, RRSP, Home Value, and Debt medians are among households holding that specific asset or
            debt (Statistics Canada definition).
          </p>
        </div>
      )}

      {/* Full Age Table for Selected Geo */}
      <div className="overflow-x-auto rounded-xl border border-border/50 bg-surface shadow-sm">
        <table className="w-full border-collapse text-left font-sans text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-surface-soft text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-4 py-3">Age Group ({geo})</th>
              <th className="px-4 py-3 text-right">Median Net Worth</th>
              <th className="px-4 py-3 text-right">Average Net Worth</th>
              <th className="px-4 py-3 text-right">Median TFSA</th>
              <th className="px-4 py-3 text-right">Median RRSP</th>
              <th className="px-4 py-3 text-right">Median Debt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {orderedAges.map((row) => {
              const active = row.ageGroup === selectedAge?.ageGroup;
              return (
                <tr
                  key={row.ageGroup}
                  onClick={() => setAgeGroup(row.ageGroup)}
                  className={`cursor-pointer transition-colors ${
                    active ? 'bg-primary/10 font-semibold' : 'hover:bg-surface-soft/60'
                  }`}
                >
                  <td className="px-4 py-3 text-primary">{row.ageGroup}</td>
                  <td className="px-4 py-3 text-right font-bold tabular-nums text-on-surface">
                    {fmtMoney(row.netWorthMedian)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtMoney(row.netWorthAverage)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtMoney(row.tfsaMedian)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtMoney(row.rrspMedian)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtMoney(row.debtMedian)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
