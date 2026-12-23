import { useMemo, useState } from 'react';
import type { RankingRow } from '../../lib/rankings';
import ChartCardExport from '../tools/ChartCardExport';

interface Props {
  rows: RankingRow[];
  metricLabel: string;
  secondaryHeader?: string;
  supportsPopFilter: boolean;
  defaultMinPop?: number;
  chartTitle: string;
  chartSubtitle: string;
  sourceCitation: string;
  slug: string;
}

const POP_THRESHOLDS = [
  { label: 'All cities', value: 0 },
  { label: '10,000+', value: 10000 },
  { label: '50,000+', value: 50000 },
  { label: '100,000+', value: 100000 },
];

export default function RankingTable({
  rows,
  metricLabel,
  secondaryHeader,
  supportsPopFilter,
  defaultMinPop = 0,
  chartTitle,
  chartSubtitle,
  sourceCitation,
  slug,
}: Props) {
  const [province, setProvince] = useState<string>('ALL');
  const [minPop, setMinPop] = useState<number>(supportsPopFilter ? defaultMinPop : 0);
  const [query, setQuery] = useState<string>('');
  const [showAll, setShowAll] = useState<boolean>(false);

  const provinces = useMemo(() => {
    const set = new Set<string>();
    for (const r of rows) {
      if (r.province) set.add(r.province);
    }
    return Array.from(set).sort();
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (province !== 'ALL' && r.province !== province) return false;
      if (supportsPopFilter && minPop > 0 && (r.population ?? 0) < minPop) return false;
      if (q && !r.name.toLowerCase().includes(q) && !r.province.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [rows, province, minPop, query, supportsPopFilter]);

  const visible = showAll ? filtered : filtered.slice(0, 50);

  const chartItems = useMemo(
    () =>
      filtered.slice(0, 10).map((r) => ({
        label: r.name,
        sublabel: r.province ? r.province.slice(0, 2).toUpperCase() : undefined,
        value: r.value,
        formattedValue: r.formattedValue,
      })),
    [filtered]
  );

  const dynamicSubtitle = useMemo(() => {
    const parts: string[] = [chartSubtitle];
    if (province !== 'ALL') parts.push(province);
    if (supportsPopFilter && minPop > 0) parts.push(`${minPop.toLocaleString('en-CA')}+ pop.`);
    return parts.join(' · ');
  }, [chartSubtitle, province, minPop, supportsPopFilter]);

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="rounded-xl border border-border/50 bg-surface p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label
              htmlFor="ranking-province"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Province / Territory
            </label>
            <select
              id="ranking-province"
              value={province}
              onChange={(e) => {
                setProvince(e.target.value);
                setShowAll(false);
              }}
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="ALL">All of Canada ({rows.length})</option>
              {provinces.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {supportsPopFilter ? (
            <div>
              <span className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Minimum Population
              </span>
              <div className="flex flex-wrap gap-1.5">
                {POP_THRESHOLDS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => {
                      setMinPop(t.value);
                      setShowAll(false);
                    }}
                    className={`min-h-[42px] rounded-md px-3 py-1.5 font-sans text-xs font-semibold transition-colors ${
                      minPop === t.value
                        ? 'bg-primary text-white'
                        : 'border border-border/60 bg-surface-soft text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-end">
              <p className="font-sans text-xs text-on-surface-variant">
                Showing {filtered.length} Statistics Canada Census Metropolitan Areas &amp; Agglomerations.
              </p>
            </div>
          )}

          <div>
            <label
              htmlFor="ranking-search"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Filter by city
            </label>
            <input
              id="ranking-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Toronto, Calgary, Halifax..."
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Shareable Top 10 Chart Card */}
      {chartItems.length >= 3 && (
        <ChartCardExport
          title={chartTitle}
          subtitle={dynamicSubtitle}
          source={sourceCitation}
          items={chartItems}
          filename={`cdi-${slug}.png`}
          compact
        />
      )}

      {/* Ranked Table */}
      <div className="overflow-x-auto rounded-xl border border-border/50 bg-surface shadow-sm">
        <table className="w-full border-collapse text-left font-sans text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-surface-soft text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">City / Metro</th>
              <th className="px-4 py-3">Province</th>
              <th className="px-4 py-3 text-right">{metricLabel}</th>
              {secondaryHeader && <th className="px-4 py-3 text-right">{secondaryHeader}</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {visible.map((row, i) => (
              <tr key={`${row.name}-${row.province}-${i}`} className="hover:bg-surface-soft/60">
                <td className="px-4 py-3 font-semibold tabular-nums text-on-surface-variant">
                  {i + 1}
                </td>
                <td className="px-4 py-3 font-medium text-primary">
                  {row.slug ? (
                    <a
                      href={`/location/${row.slug}/`}
                      className="font-semibold text-primary no-underline hover:underline"
                    >
                      {row.name}
                    </a>
                  ) : (
                    <span>{row.name}</span>
                  )}
                </td>
                <td className="px-4 py-3 text-on-surface-variant">{row.province || '—'}</td>
                <td className="px-4 py-3 text-right font-bold tabular-nums text-on-surface">
                  {row.formattedValue}
                </td>
                {secondaryHeader && (
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {row.secondaryValue ?? '—'}
                  </td>
                )}
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={secondaryHeader ? 5 : 4} className="px-4 py-8 text-center text-on-surface-variant">
                  No matching cities found for the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > 50 && !showAll && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="min-h-[44px] rounded-md border border-primary/40 bg-surface px-6 py-2.5 font-sans text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            Show all {filtered.length} results
          </button>
        </div>
      )}
    </div>
  );
}
