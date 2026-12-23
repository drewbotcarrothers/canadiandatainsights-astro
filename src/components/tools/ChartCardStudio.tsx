import { useMemo, useState } from 'react';
import ChartCardExport, { type ChartCardItem } from './ChartCardExport';

export interface StudioDataset {
  slug: string;
  label: string;
  chartTitle: string;
  chartSubtitle: string;
  sourceCitation: string;
  supportsPopFilter: boolean;
  defaultMinPop: number;
  rows: {
    name: string;
    province: string;
    population: number | null;
    value: number;
    formattedValue: string;
  }[];
}

interface Props {
  datasets: StudioDataset[];
}

export default function ChartCardStudio({ datasets }: Props) {
  const [selectedSlug, setSelectedSlug] = useState(datasets[0]?.slug ?? '');
  const [province, setProvince] = useState('ALL');
  const [minPop, setMinPop] = useState<number>(datasets[0]?.defaultMinPop ?? 50000);
  const [customTitle, setCustomTitle] = useState('');

  const dataset = useMemo(
    () => datasets.find((d) => d.slug === selectedSlug) ?? datasets[0],
    [datasets, selectedSlug]
  );

  const provinces = useMemo(() => {
    const s = new Set<string>();
    for (const r of dataset?.rows ?? []) {
      if (r.province) s.add(r.province);
    }
    return Array.from(s).sort();
  }, [dataset]);

  const items: ChartCardItem[] = useMemo(() => {
    if (!dataset) return [];
    return dataset.rows
      .filter((r) => {
        if (province !== 'ALL' && r.province !== province) return false;
        if (dataset.supportsPopFilter && minPop > 0 && (r.population ?? 0) < minPop) return false;
        return true;
      })
      .slice(0, 10)
      .map((r) => ({
        label: r.name,
        sublabel: r.province ? r.province.slice(0, 2).toUpperCase() : undefined,
        value: r.value,
        formattedValue: r.formattedValue,
      }));
  }, [dataset, province, minPop]);

  if (!dataset) return null;

  const finalTitle = customTitle.trim() || dataset.chartTitle;
  const subParts = [dataset.chartSubtitle];
  if (province !== 'ALL') subParts.push(province);
  if (dataset.supportsPopFilter && minPop > 0) subParts.push(`${minPop.toLocaleString('en-CA')}+ pop.`);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border/50 bg-surface p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="studio-metric"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Dataset / Metric
            </label>
            <select
              id="studio-metric"
              value={selectedSlug}
              onChange={(e) => {
                const next = datasets.find((d) => d.slug === e.target.value);
                setSelectedSlug(e.target.value);
                setProvince('ALL');
                setMinPop(next?.defaultMinPop ?? 0);
                setCustomTitle('');
              }}
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              {datasets.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="studio-province"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Province
            </label>
            <select
              id="studio-province"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="ALL">All of Canada</option>
              {provinces.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="studio-pop"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Minimum Population
            </label>
            <select
              id="studio-pop"
              value={minPop}
              disabled={!dataset.supportsPopFilter}
              onChange={(e) => setMinPop(Number(e.target.value))}
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface disabled:opacity-50 focus:border-primary focus:outline-none"
            >
              <option value={0}>All municipalities</option>
              <option value={10000}>10,000+ residents</option>
              <option value={50000}>50,000+ residents</option>
              <option value={100000}>100,000+ residents</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="studio-title"
              className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant"
            >
              Custom Headline (Optional)
            </label>
            <input
              id="studio-title"
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder={dataset.chartTitle}
              className="min-h-[42px] w-full rounded-md border border-border/60 bg-surface-soft px-3 py-2 font-sans text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      {items.length > 0 ? (
        <ChartCardExport
          title={finalTitle}
          subtitle={subParts.join(' · ')}
          source={dataset.sourceCitation}
          items={items}
          filename={`cdi-${dataset.slug}-${province.toLowerCase().replace(/\s+/g, '-')}.png`}
        />
      ) : (
        <div className="rounded-xl border border-dashed border-border/60 bg-surface-soft p-10 text-center font-sans text-sm text-on-surface-variant">
          No municipalities match this province + population filter. Lower the minimum population threshold.
        </div>
      )}
    </div>
  );
}
