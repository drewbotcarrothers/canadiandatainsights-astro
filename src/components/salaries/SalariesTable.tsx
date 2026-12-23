import { useMemo, useState } from 'react';
import ChartCardExport from '../tools/ChartCardExport';

export interface OccupationRow {
  slug: string;
  name: string;
  noc: string;
  canada: {
    medianHourly: number | null;
    avgHourly: number | null;
    medianWeekly: number | null;
    avgWeekly: number | null;
    yoyMedianPct: number | null;
  };
  provinces: Record<string, { medianHourly: number | null; avgHourly: number | null }>;
}

interface Props {
  occupations: OccupationRow[];
  referenceYear: string;
  tableId: string;
}

const PROVINCE_LIST = [
  'Canada',
  'Alberta',
  'British Columbia',
  'Manitoba',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Nova Scotia',
  'Ontario',
  'Prince Edward Island',
  'Quebec',
  'Saskatchewan',
];

function fmtHourly(v: number | null | undefined): string {
  return v != null ? `$${v.toFixed(2)}/hr` : '—';
}

function fmtAnnualFromWeekly(w: number | null | undefined, h: number | null | undefined): string {
  if (w != null) return `$${Math.round(w * 52).toLocaleString('en-CA')}`;
  if (h != null) return `$${Math.round(h * 1950).toLocaleString('en-CA')}`;
  return '—';
}

export default function SalariesTable({ occupations, referenceYear, tableId }: Props) {
  const [geo, setGeo] = useState('Canada');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return occupations
      .filter((o) => o.slug !== 'total-employees-all-occupations')
      .map((o) => {
        const med =
          geo === 'Canada' ? o.canada.medianHourly : (o.provinces[geo]?.medianHourly ?? null);
        const avg = geo === 'Canada' ? o.canada.avgHourly : (o.provinces[geo]?.avgHourly ?? null);
        const weekly = geo === 'Canada' ? o.canada.medianWeekly : null;
        return {
          ...o,
          medianHourly: med,
          avgHourly: avg,
          medianWeekly: weekly,
        };
      })
      .filter((o) => o.medianHourly != null)
      .filter((o) => !q || o.name.toLowerCase().includes(q) || o.noc.toLowerCase().includes(q))
      .sort((a, b) => (b.medianHourly ?? 0) - (a.medianHourly ?? 0));
  }, [occupations, geo, query]);

  const chartItems = useMemo(
    () =>
      rows.slice(0, 10).map((r) => ({
        label: r.name.length > 34 ? `${r.name.slice(0, 32)}…` : r.name,
        value: r.medianHourly ?? 0,
        formattedValue: fmtHourly(r.medianHourly),
      })),
    [rows]
  );

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-border/50 bg-surface p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="salary-geo"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Region / Province
            </label>
            <select
              id="salary-geo"
              value={geo}
              onChange={(e) => setGeo(e.target.value)}
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              {PROVINCE_LIST.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="salary-search"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Search occupation or NOC code
            </label>
            <input
              id="salary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. nursing, engineering, trades, finance..."
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      {chartItems.length >= 3 && (
        <ChartCardExport
          title={`Highest-Paying Occupations in ${geo} (${referenceYear})`}
          subtitle={`Median hourly wage rate · Statistics Canada Table ${tableId}`}
          source={`Statistics Canada, Table ${tableId} (${referenceYear})`}
          items={chartItems}
          filename={`cdi-salaries-${geo.toLowerCase().replace(/\s+/g, '-')}-${referenceYear}.png`}
          compact
        />
      )}

      <div className="overflow-x-auto rounded-xl border border-border/50 bg-surface shadow-sm">
        <table className="w-full border-collapse text-left font-sans text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-surface-soft text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Occupation (NOC)</th>
              <th className="px-4 py-3 text-right">Median Hourly</th>
              <th className="px-4 py-3 text-right">Average Hourly</th>
              <th className="px-4 py-3 text-right">Est. Annual (FT)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {rows.map((r, i) => (
              <tr key={r.slug} className="hover:bg-surface-soft/60">
                <td className="px-4 py-3 font-semibold tabular-nums text-on-surface-variant">
                  {i + 1}
                </td>
                <td className="px-4 py-3">
                  <a
                    href={`/salaries/${r.slug}/`}
                    className="font-semibold text-primary no-underline hover:underline"
                  >
                    {r.name}
                  </a>
                  {r.noc && (
                    <span className="ml-2 rounded bg-surface-soft px-1.5 py-0.5 text-[11px] text-on-surface-variant">
                      NOC {r.noc}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right font-bold tabular-nums text-on-surface">
                  {fmtHourly(r.medianHourly)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                  {fmtHourly(r.avgHourly)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                  {fmtAnnualFromWeekly(r.medianWeekly, r.medianHourly)}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-on-surface-variant">
                  No occupations match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
