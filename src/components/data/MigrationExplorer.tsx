import { useMemo, useState } from 'react';
import ChartCardExport from '../tools/ChartCardExport';

export interface ProvinceMigration {
  province: string;
  inMigrants12m: number;
  outMigrants12m: number;
  net12m: number;
  prevNet12m: number | null;
  netLatestQuarter: number;
  topOrigins: { province: string; count: number }[];
  topDestinations: { province: string; count: number }[];
}

export interface MigrationCorridor {
  origin: string;
  destination: string;
  movedToDest: number;
  movedToOrigin: number;
  netFlow: number;
}

interface Props {
  provinces: ProvinceMigration[];
  corridors: MigrationCorridor[];
  latestQuarter: string;
  tableId: string;
}

function fmtSigned(n: number | null | undefined): string {
  if (n == null) return '—';
  const sign = n > 0 ? '+' : '';
  return `${sign}${Math.round(n).toLocaleString('en-CA')}`;
}

export default function MigrationExplorer({
  provinces,
  corridors,
  latestQuarter,
  tableId,
}: Props) {
  const [selectedProv, setSelectedProv] = useState<string>(provinces[0]?.province ?? 'Alberta');

  const active = useMemo(
    () => provinces.find((p) => p.province === selectedProv) ?? provinces[0],
    [provinces, selectedProv]
  );

  const corridorChartItems = useMemo(
    () =>
      corridors.slice(0, 10).map((c) => ({
        label: `${c.origin} → ${c.destination}`,
        value: c.netFlow,
        formattedValue: `+${c.netFlow.toLocaleString('en-CA')}`,
      })),
    [corridors]
  );

  return (
    <div className="space-y-10">
      {/* Interactive Province Flow Explorer */}
      {active && (
        <div className="rounded-xl border border-primary/25 bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/40 pb-4">
            <div>
              <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-tertiary">
                Province Flow Explorer · Rolling 12 Months (through {latestQuarter})
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-primary">
                Who is moving to &amp; from {active.province}?
              </h2>
            </div>
            <div>
              <label htmlFor="mig-prov" className="sr-only">
                Select province or territory
              </label>
              <select
                id="mig-prov"
                value={selectedProv}
                onChange={(e) => setSelectedProv(e.target.value)}
                className="min-h-[42px] rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm font-semibold text-primary focus:border-primary focus:outline-none"
              >
                {provinces.map((p) => (
                  <option key={p.province} value={p.province}>
                    {p.province} ({fmtSigned(p.net12m)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-surface-soft p-4">
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Net Interprovincial (12m)
              </div>
              <div
                className={`mt-1 font-heading text-3xl font-extrabold tabular-nums ${
                  active.net12m >= 0 ? 'text-primary' : 'text-tertiary'
                }`}
              >
                {fmtSigned(active.net12m)}
              </div>
            </div>
            <div className="rounded-lg bg-surface-soft p-4">
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Moved In (12m)
              </div>
              <div className="mt-1 font-heading text-3xl font-extrabold tabular-nums text-on-surface">
                {active.inMigrants12m.toLocaleString('en-CA')}
              </div>
            </div>
            <div className="rounded-lg bg-surface-soft p-4">
              <div className="font-sans text-[11px] uppercase tracking-wider text-on-surface-variant">
                Moved Out (12m)
              </div>
              <div className="mt-1 font-heading text-3xl font-extrabold tabular-nums text-on-surface">
                {active.outMigrants12m.toLocaleString('en-CA')}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-heading text-base font-bold text-primary">
                Top Origins Moving Into {active.province}
              </h3>
              <ul className="space-y-2 font-sans text-sm">
                {active.topOrigins.map((o) => (
                  <li
                    key={o.province}
                    className="flex items-center justify-between rounded-md border border-border/30 bg-surface-soft/50 px-3 py-2"
                  >
                    <span className="font-medium text-on-surface">{o.province}</span>
                    <span className="font-bold tabular-nums text-primary">
                      {o.count.toLocaleString('en-CA')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-heading text-base font-bold text-primary">
                Top Destinations People Left {active.province} For
              </h3>
              <ul className="space-y-2 font-sans text-sm">
                {active.topDestinations.map((d) => (
                  <li
                    key={d.province}
                    className="flex items-center justify-between rounded-md border border-border/30 bg-surface-soft/50 px-3 py-2"
                  >
                    <span className="font-medium text-on-surface">{d.province}</span>
                    <span className="font-bold tabular-nums text-on-surface-variant">
                      {d.count.toLocaleString('en-CA')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Shareable Chart Card of Top Bilateral Net Corridors */}
      {corridorChartItems.length >= 3 && (
        <ChartCardExport
          title="Top Interprovincial Migration Corridors in Canada"
          subtitle={`Net 12-month migration flow (through ${latestQuarter}) · StatCan Table ${tableId}`}
          source={`Statistics Canada, Table ${tableId}`}
          items={corridorChartItems}
          filename={`cdi-interprovincial-migration-${latestQuarter}.png`}
          compact
        />
      )}

      {/* All 13 Provinces & Territories Table */}
      <div>
        <h2 className="mb-4 font-heading text-2xl font-bold text-primary">
          Net Interprovincial Migration by Province &amp; Territory
        </h2>
        <div className="overflow-x-auto rounded-xl border border-border/50 bg-surface shadow-sm">
          <table className="w-full border-collapse text-left font-sans text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-surface-soft text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="px-4 py-3">Province / Territory</th>
                <th className="px-4 py-3 text-right">Net (12 Months)</th>
                <th className="px-4 py-3 text-right">In-Migrants</th>
                <th className="px-4 py-3 text-right">Out-Migrants</th>
                <th className="px-4 py-3 text-right">Prior 12m Net</th>
                <th className="px-4 py-3 text-right">Latest Quarter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {provinces.map((p) => (
                <tr
                  key={p.province}
                  onClick={() => setSelectedProv(p.province)}
                  className={`cursor-pointer transition-colors ${
                    p.province === selectedProv ? 'bg-primary/10' : 'hover:bg-surface-soft/60'
                  }`}
                >
                  <td className="px-4 py-3 font-semibold text-primary">{p.province}</td>
                  <td
                    className={`px-4 py-3 text-right font-bold tabular-nums ${
                      p.net12m >= 0 ? 'text-primary' : 'text-tertiary'
                    }`}
                  >
                    {fmtSigned(p.net12m)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {p.inMigrants12m.toLocaleString('en-CA')}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {p.outMigrants12m.toLocaleString('en-CA')}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtSigned(p.prevNet12m)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtSigned(p.netLatestQuarter)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Bilateral Corridors Table */}
      <div>
        <h2 className="mb-4 font-heading text-2xl font-bold text-primary">
          Largest Interprovincial Migration Corridors (12 Months)
        </h2>
        <div className="overflow-x-auto rounded-xl border border-border/50 bg-surface shadow-sm">
          <table className="w-full border-collapse text-left font-sans text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-surface-soft text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Corridor (Net Direction)</th>
                <th className="px-4 py-3 text-right">Net Flow</th>
                <th className="px-4 py-3 text-right">Origin → Dest</th>
                <th className="px-4 py-3 text-right">Dest → Origin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {corridors.slice(0, 15).map((c, i) => (
                <tr key={`${c.origin}-${c.destination}`} className="hover:bg-surface-soft/60">
                  <td className="px-4 py-3 font-semibold tabular-nums text-on-surface-variant">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3 font-semibold text-primary">
                    {c.origin} → {c.destination}
                  </td>
                  <td className="px-4 py-3 text-right font-bold tabular-nums text-primary">
                    +{c.netFlow.toLocaleString('en-CA')}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {c.movedToDest.toLocaleString('en-CA')}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {c.movedToOrigin.toLocaleString('en-CA')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
