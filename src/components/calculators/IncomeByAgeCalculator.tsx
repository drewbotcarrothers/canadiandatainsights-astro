import { useEffect, useMemo, useState } from 'react';
import { trackEvent } from '../../lib/analytics';

export interface IncomeAgeRow {
  ageGroup: string;
  totalMedian: number | null;
  totalAverage: number | null;
  employmentMedian: number | null;
  employmentAverage: number | null;
}

export interface IncomeAgeGeo {
  geo: string;
  ageGroups: IncomeAgeRow[];
}

interface Props {
  geographies: IncomeAgeGeo[];
  referenceYear: string;
}

const AGE_ORDER = [
  '15 to 24 years',
  '25 to 34 years',
  '35 to 44 years',
  '45 to 54 years',
  '55 to 64 years',
  '65 years and over',
  '25 to 54 years',
  '15 years and over',
];

const PRESETS = [35000, 55000, 75000, 100000, 150000];

function fmtMoney(v: number | null | undefined): string {
  return v != null ? `$${Math.round(v).toLocaleString('en-CA')}` : '—';
}

export default function IncomeByAgeCalculator({ geographies, referenceYear }: Props) {
  const [geo, setGeo] = useState('Canada');
  const [ageGroup, setAgeGroup] = useState('25 to 34 years');
  const [income, setIncome] = useState<number>(65000);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const g = params.get('geo');
    const a = params.get('age');
    const inc = params.get('income');
    if (g && geographies.some((x) => x.geo === g)) setGeo(g);
    if (a && AGE_ORDER.includes(a)) setAgeGroup(a);
    if (inc && !Number.isNaN(Number(inc))) setIncome(Number(inc));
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
      (x): x is IncomeAgeRow => Boolean(x)
    );
  }, [currentGeo]);

  const selectedAge = useMemo(
    () => orderedAges.find((a) => a.ageGroup === ageGroup) ?? orderedAges[0],
    [orderedAges, ageGroup]
  );

  const median = selectedAge?.totalMedian ?? 0;
  const average = selectedAge?.totalAverage ?? 0;
  const diff = income - median;
  const pctOfMed = median > 0 ? Math.round((income / median) * 100) : null;

  const copyShare = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('geo', geo);
    url.searchParams.set('age', ageGroup);
    url.searchParams.set('income', String(income));
    window.history.replaceState(null, '', url.toString());
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      trackEvent('income_by_age_share', { geo, ageGroup });
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-border/50 bg-surface p-5 shadow-sm sm:p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <label
              htmlFor="iba-geo"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Province / Metro Area
            </label>
            <select
              id="iba-geo"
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
              htmlFor="iba-age"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Age Group
            </label>
            <select
              id="iba-age"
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
              htmlFor="iba-income"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Your Annual Individual Income (CAD)
            </label>
            <input
              id="iba-income"
              type="number"
              step={2500}
              value={income}
              onChange={(e) => setIncome(Math.max(0, Number(e.target.value) || 0))}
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
                onClick={() => setIncome(p)}
                className={`rounded-md px-2.5 py-1 font-sans text-xs font-semibold transition-colors ${
                  income === p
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

      {selectedAge && (
        <div className="rounded-xl border border-primary/25 bg-surface p-6 shadow-sm">
          <p className="font-sans text-xs font-bold uppercase tracking-widest text-tertiary">
            {geo} · {selectedAge.ageGroup} · {referenceYear} Statistics Canada
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold text-primary sm:text-3xl">
            {diff >= 0
              ? `${fmtMoney(diff)} above the median (${fmtMoney(median)})`
              : `${fmtMoney(Math.abs(diff))} below the median (${fmtMoney(median)})`}
          </h2>
          {pctOfMed != null && (
            <p className="mt-1.5 font-sans text-sm text-on-surface-variant">
              Your income is <strong>{pctOfMed}%</strong> of the median individual total income for{' '}
              <strong>{selectedAge.ageGroup}</strong> in {geo} (average is{' '}
              <strong>{fmtMoney(average)}</strong>).
            </p>
          )}

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border/40 pt-5 sm:grid-cols-4">
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Median Total Income
              </div>
              <div className="mt-1 font-heading text-xl font-extrabold tabular-nums text-primary">
                {fmtMoney(selectedAge.totalMedian)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Average Total Income
              </div>
              <div className="mt-1 font-heading text-xl font-extrabold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.totalAverage)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Median Employment
              </div>
              <div className="mt-1 font-heading text-xl font-bold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.employmentMedian)}
              </div>
            </div>
            <div>
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Average Employment
              </div>
              <div className="mt-1 font-heading text-xl font-bold tabular-nums text-on-surface">
                {fmtMoney(selectedAge.employmentAverage)}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-border/50 bg-surface shadow-sm">
        <table className="w-full border-collapse text-left font-sans text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-surface-soft text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-4 py-3">Age Group ({geo})</th>
              <th className="px-4 py-3 text-right">Median Total Income</th>
              <th className="px-4 py-3 text-right">Average Total Income</th>
              <th className="px-4 py-3 text-right">Median Employment</th>
              <th className="px-4 py-3 text-right">Average Employment</th>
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
                    {fmtMoney(row.totalMedian)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtMoney(row.totalAverage)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtMoney(row.employmentMedian)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtMoney(row.employmentAverage)}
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
