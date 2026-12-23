import { useMemo, useState } from 'react';
import ChartCardExport from '../tools/ChartCardExport';

export interface GasCityRow {
  geo: string;
  regular: number;
  premium: number | null;
  diesel: number | null;
  momPct: number | null;
  yoyPct: number | null;
}

interface Props {
  cities: GasCityRow[];
  referenceMonthLabel: string;
  referenceMonth: string;
  tableId: string;
}

type FuelType = 'regular' | 'premium' | 'diesel';

function fmtCents(v: number | null | undefined): string {
  return v != null ? `${v.toFixed(1)}¢/L` : '—';
}

function fmtTank(v: number | null | undefined, litres = 60): string {
  return v != null ? `$${((v / 100) * litres).toFixed(2)}` : '—';
}

function fmtSignedPct(v: number | null | undefined): string {
  if (v == null) return '—';
  return `${v > 0 ? '+' : ''}${v.toFixed(1)}%`;
}

export default function GasPricesTable({
  cities,
  referenceMonthLabel,
  referenceMonth,
  tableId,
}: Props) {
  const [fuel, setFuel] = useState<FuelType>('regular');

  const sorted = useMemo(() => {
    return [...cities]
      .filter((c) => c[fuel] != null)
      .sort((a, b) => (b[fuel] ?? 0) - (a[fuel] ?? 0));
  }, [cities, fuel]);

  const fuelLabel =
    fuel === 'regular'
      ? 'Regular Unleaded'
      : fuel === 'premium'
        ? 'Premium Unleaded'
        : 'Diesel';

  const chartItems = useMemo(
    () =>
      sorted.slice(0, 10).map((c) => {
        const city = c.geo.split(',')[0].trim();
        return {
          label: city,
          value: c[fuel] ?? 0,
          formattedValue: fmtCents(c[fuel]),
        };
      }),
    [sorted, fuel]
  );

  return (
    <div className="space-y-8">
      {/* Fuel Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/50 bg-surface p-4 shadow-sm">
        <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant">
          Fuel Grade (Self-Serve Retail Average)
        </span>
        <div className="flex flex-wrap gap-2">
          {(['regular', 'premium', 'diesel'] as FuelType[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFuel(f)}
              className={`min-h-[40px] rounded-md px-4 py-1.5 font-sans text-xs font-semibold transition-colors ${
                fuel === f
                  ? 'bg-primary text-white'
                  : 'border border-border/60 bg-surface-soft text-on-surface-variant hover:text-primary'
              }`}
            >
              {f === 'regular' ? 'Regular Unleaded' : f === 'premium' ? 'Premium Unleaded' : 'Diesel'}
            </button>
          ))}
        </div>
      </div>

      {/* PNG Chart Card */}
      {chartItems.length >= 3 && (
        <ChartCardExport
          title={`Highest ${fuelLabel} Gas Prices in Canada (${referenceMonthLabel})`}
          subtitle={`Monthly average self-serve retail price (¢/L) · StatCan Table ${tableId}`}
          source={`Statistics Canada, Table ${tableId} (${referenceMonthLabel})`}
          items={chartItems}
          filename={`cdi-gas-prices-${fuel}-${referenceMonth}.png`}
          compact
        />
      )}

      {/* Full Table */}
      <div className="overflow-x-auto rounded-xl border border-border/50 bg-surface shadow-sm">
        <table className="w-full border-collapse text-left font-sans text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-surface-soft text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3 text-right">{fuelLabel}</th>
              <th className="px-4 py-3 text-right">60L Tank Cost</th>
              {fuel === 'regular' && <th className="px-4 py-3 text-right">1-Month</th>}
              {fuel === 'regular' && <th className="px-4 py-3 text-right">1-Year</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {sorted.map((c, idx) => (
              <tr key={c.geo} className="hover:bg-surface-soft/60">
                <td className="px-4 py-3 font-semibold tabular-nums text-on-surface-variant">
                  {idx + 1}
                </td>
                <td className="px-4 py-3 font-semibold text-primary">{c.geo}</td>
                <td className="px-4 py-3 text-right font-bold tabular-nums text-on-surface">
                  {fmtCents(c[fuel])}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                  {fmtTank(c[fuel])}
                </td>
                {fuel === 'regular' && (
                  <td className="px-4 py-3 text-right tabular-nums text-on-surface-variant">
                    {fmtSignedPct(c.momPct)}
                  </td>
                )}
                {fuel === 'regular' && (
                  <td
                    className={`px-4 py-3 text-right font-semibold tabular-nums ${
                      (c.yoyPct ?? 0) > 0 ? 'text-tertiary' : 'text-primary'
                    }`}
                  >
                    {fmtSignedPct(c.yoyPct)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
