import { useEffect, useMemo, useState } from 'react';

export interface IncomeLocationRow {
  s: string;
  n: string;
  p: string;
  l: string;
  im: number;
  ia: number;
  ib: number[];
  hm: number;
  ha: number;
  hb: number[];
}

interface BracketDef {
  label: string;
  min: number;
  max: number | null;
}

const IND_BRACKETS: BracketDef[] = [
  { label: 'Under $10k', min: 0, max: 10000 },
  { label: '$10k–$20k', min: 10000, max: 20000 },
  { label: '$20k–$30k', min: 20000, max: 30000 },
  { label: '$30k–$40k', min: 30000, max: 40000 },
  { label: '$40k–$50k', min: 40000, max: 50000 },
  { label: '$50k–$60k', min: 50000, max: 60000 },
  { label: '$60k–$70k', min: 60000, max: 70000 },
  { label: '$70k–$80k', min: 70000, max: 80000 },
  { label: '$80k–$90k', min: 80000, max: 90000 },
  { label: '$90k–$100k', min: 90000, max: 100000 },
  { label: '$100k+', min: 100000, max: null },
];

const HH_BRACKETS: BracketDef[] = [
  { label: 'Under $5k', min: 0, max: 5000 },
  { label: '$5k–$10k', min: 5000, max: 10000 },
  { label: '$10k–$15k', min: 10000, max: 15000 },
  { label: '$15k–$20k', min: 15000, max: 20000 },
  { label: '$20k–$25k', min: 20000, max: 25000 },
  { label: '$25k–$30k', min: 25000, max: 30000 },
  { label: '$30k–$35k', min: 30000, max: 35000 },
  { label: '$35k–$40k', min: 35000, max: 40000 },
  { label: '$40k–$45k', min: 40000, max: 45000 },
  { label: '$45k–$50k', min: 45000, max: 50000 },
  { label: '$50k–$60k', min: 50000, max: 60000 },
  { label: '$60k–$70k', min: 60000, max: 70000 },
  { label: '$70k–$80k', min: 70000, max: 80000 },
  { label: '$80k–$90k', min: 80000, max: 90000 },
  { label: '$90k–$100k', min: 90000, max: 100000 },
  { label: '$100k–$125k', min: 100000, max: 125000 },
  { label: '$125k–$150k', min: 125000, max: 150000 },
  { label: '$150k–$200k', min: 150000, max: 200000 },
  { label: '$200k+', min: 200000, max: null },
];

type Mode = 'individual' | 'household';

interface PercentileResult {
  total: number;
  bracketIndex: number;
  isTopOpenBracket: boolean;
  topBracketSharePct: number;
  percentile: number;
  topPercent: number;
}

function computePercentile(
  income: number,
  counts: number[],
  brackets: BracketDef[]
): PercentileResult | null {
  const total = counts.reduce((acc, c) => acc + c, 0);
  if (total <= 0 || !Number.isFinite(income) || income < 0) return null;

  let below = 0;
  for (let i = 0; i < brackets.length; i++) {
    const b = brackets[i];
    const count = counts[i] ?? 0;
    if (b.max == null) {
      const topShare = (count / total) * 100;
      const pct = Math.min(99.9, (below / total) * 100);
      return {
        total,
        bracketIndex: i,
        isTopOpenBracket: true,
        topBracketSharePct: topShare,
        percentile: pct,
        topPercent: Math.max(0.1, topShare),
      };
    }
    if (income < b.max) {
      const span = b.max - b.min;
      const frac = span > 0 ? Math.max(0, Math.min(1, (income - b.min) / span)) : 0;
      const pct = ((below + count * frac) / total) * 100;
      return {
        total,
        bracketIndex: i,
        isTopOpenBracket: false,
        topBracketSharePct: (counts[counts.length - 1] / total) * 100,
        percentile: pct,
        topPercent: Math.max(0.1, 100 - pct),
      };
    }
    below += count;
  }
  return null;
}

function fmtMoney(n: number): string {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(n);
}

function fmtNum(n: number): string {
  return new Intl.NumberFormat('en-CA').format(n);
}

function norm(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export default function IncomePercentileCalculator() {
  const [rows, setRows] = useState<IncomeLocationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>('individual');
  const [incomeText, setIncomeText] = useState('75000');
  const [selectedSlug, setSelectedSlug] = useState('canada');
  const [filterText, setFilterText] = useState('');
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pLoc = params.get('loc');
    const pMode = params.get('mode');
    const pIncome = params.get('income');
    if (pLoc) setSelectedSlug(pLoc);
    if (pMode === 'household' || pMode === 'individual') setMode(pMode);
    if (pIncome && /^\d+$/.test(pIncome)) setIncomeText(pIncome);

    let cancelled = false;
    fetch('/data/income-distributions.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Could not load income data (${res.status})`);
        return res.json();
      })
      .then((data: IncomeLocationRow[]) => {
        if (!cancelled) {
          setRows(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load data');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const canadaRow = useMemo(() => rows.find((r) => r.s === 'canada') ?? null, [rows]);
  const selectedRow = useMemo(
    () => rows.find((r) => r.s === selectedSlug) ?? canadaRow,
    [rows, selectedSlug, canadaRow]
  );

  const filteredOptions = useMemo(() => {
    const q = norm(filterText.trim());
    if (!q) return rows.slice(0, 80);
    return rows
      .filter((r) => norm(r.n).includes(q) || norm(r.p).includes(q))
      .slice(0, 80);
  }, [rows, filterText]);

  const income = Number(incomeText.replace(/[^0-9.]/g, ''));
  const brackets = mode === 'individual' ? IND_BRACKETS : HH_BRACKETS;
  const counts = selectedRow ? (mode === 'individual' ? selectedRow.ib : selectedRow.hb) : [];
  const median = selectedRow ? (mode === 'individual' ? selectedRow.im : selectedRow.hm) : 0;
  const average = selectedRow ? (mode === 'individual' ? selectedRow.ia : selectedRow.ha) : 0;

  const locResult = useMemo(
    () => (selectedRow ? computePercentile(income, counts, brackets) : null),
    [selectedRow, income, counts, brackets]
  );

  const canadaResult = useMemo(() => {
    if (!canadaRow) return null;
    const cCounts = mode === 'individual' ? canadaRow.ib : canadaRow.hb;
    return computePercentile(income, cCounts, brackets);
  }, [canadaRow, income, mode, brackets]);

  const maxCount = useMemo(() => Math.max(...counts, 1), [counts]);

  const presets =
    mode === 'individual'
      ? [40000, 60000, 80000, 100000, 150000]
      : [60000, 90000, 120000, 160000, 220000];

  function copySummary() {
    if (!selectedRow || !locResult) return;
    const unit = mode === 'individual' ? 'individual earners' : 'households';
    const rankLine = locResult.isTopOpenBracket
      ? `in the top ${locResult.topBracketSharePct.toFixed(1)}% of ${unit} (${brackets[brackets.length - 1].label})`
      : `higher than ~${locResult.percentile.toFixed(1)}% of ${unit} (top ${locResult.topPercent.toFixed(1)}%)`;
    const url = `${window.location.origin}/calculators/income-percentile/?loc=${selectedRow.s}&mode=${mode}&income=${Math.round(income)}`;
    const text = `A pre-tax ${mode} income of ${fmtMoney(income)} in ${selectedRow.n} is ${rankLine} — Statistics Canada 2021 Census via Canadian Data Insights: ${url}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedLabel('Copied summary + link');
      setTimeout(() => setCopiedLabel(null), 2200);
    });
  }

  if (loading) {
    return (
      <div class="rounded-xl border border-border/40 bg-surface p-6 text-sm text-on-surface-variant">
        Loading Statistics Canada income distributions for 702 communities...
      </div>
    );
  }

  if (error || !selectedRow) {
    return (
      <div class="rounded-xl border border-border/40 bg-surface p-6 text-sm text-tertiary">
        {error ?? 'Income distribution data is unavailable.'}
      </div>
    );
  }

  const unitLabel = mode === 'individual' ? 'individual earners' : 'households';
  const topBoundLabel = mode === 'individual' ? '$100,000+' : '$200,000+';
  const vsMedianPct = median > 0 && Number.isFinite(income) ? ((income - median) / median) * 100 : null;

  return (
    <div class="space-y-6">
      <form
        class="rounded-xl border border-border/40 bg-surface p-5 shadow-sm sm:p-6"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* Mode Toggle */}
        <div class="mb-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('individual');
              if (income === 120000) setIncomeText('75000');
            }}
            class={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              mode === 'individual'
                ? 'bg-primary text-white'
                : 'border border-border bg-surface-soft text-on-surface-variant hover:text-primary'
            }`}
          >
            Individual income
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('household');
              if (income === 75000) setIncomeText('120000');
            }}
            class={`min-h-[44px] rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
              mode === 'household'
                ? 'bg-primary text-white'
                : 'border border-border bg-surface-soft text-on-surface-variant hover:text-primary'
            }`}
          >
            Household income (up to $200k+)
          </button>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          {/* Income Input */}
          <div>
            <label class="block font-sans text-sm font-semibold text-on-surface" htmlFor="income-input">
              Annual pre-tax {mode} income (CAD)
            </label>
            <input
              id="income-input"
              type="number"
              inputMode="numeric"
              min="0"
              step="1000"
              value={incomeText}
              onChange={(e) => setIncomeText(e.target.value)}
              class="mt-2 min-h-[44px] w-full rounded-md border border-border bg-background px-3 text-base font-medium text-on-surface"
            />
            <div class="mt-2.5 flex flex-wrap gap-1.5">
              {presets.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setIncomeText(String(val))}
                  class="rounded border border-border/70 bg-surface-soft px-2.5 py-1 text-xs font-medium text-primary hover:border-primary/50 hover:bg-primary/5"
                >
                  {fmtMoney(val)}
                </button>
              ))}
            </div>
          </div>

          {/* Location Selector */}
          <div>
            <label class="block font-sans text-sm font-semibold text-on-surface" htmlFor="loc-filter">
              City, province, or Canada (702 places)
            </label>
            <input
              id="loc-filter"
              type="search"
              placeholder="Filter places (e.g., Toronto, Calgary, Ontario)..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              class="mt-2 min-h-[40px] w-full rounded-md border border-border bg-background px-3 text-sm text-on-surface"
            />
            <select
              aria-label="Select Canadian location"
              value={selectedRow.s}
              onChange={(e) => setSelectedSlug(e.target.value)}
              class="mt-2 min-h-[44px] w-full rounded-md border border-border bg-background px-3 text-sm font-medium text-on-surface"
            >
              {!filteredOptions.some((r) => r.s === selectedRow.s) && (
                <option value={selectedRow.s}>
                  {selectedRow.n}
                  {selectedRow.p && !selectedRow.l ? `, ${selectedRow.p}` : ''}
                </option>
              )}
              {filteredOptions.map((r) => (
                <option key={r.s} value={r.s}>
                  {r.n}
                  {r.l ? ` (${r.l})` : r.p ? `, ${r.p}` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      {/* Result Cards */}
      {locResult && (
        <div class="rounded-xl border border-primary/20 bg-surface p-5 shadow-sm sm:p-6" aria-live="polite">
          <div class="grid gap-4 sm:grid-cols-3">
            <div class="rounded-lg bg-surface-soft p-4">
              <p class="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Rank in {selectedRow.n}
              </p>
              <p class="mt-1.5 font-heading text-3xl font-bold text-tertiary">
                {locResult.isTopOpenBracket
                  ? `Top ${locResult.topBracketSharePct.toFixed(1)}%`
                  : `Top ${locResult.topPercent.toFixed(1)}%`}
              </p>
              <p class="mt-1 text-xs text-on-surface-variant">
                {locResult.isTopOpenBracket
                  ? `In the ${topBoundLabel} published bracket`
                  : `Higher than ~${locResult.percentile.toFixed(1)}% of ${unitLabel}`}
              </p>
            </div>

            <div class="rounded-lg bg-surface-soft p-4">
              <p class="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Median vs. Average ({selectedRow.n})
              </p>
              <p class="mt-1.5 font-heading text-2xl font-bold text-primary">
                {median > 0 ? fmtMoney(median) : '—'}
              </p>
              <p class="mt-1 text-xs text-on-surface-variant">
                Median pre-tax · Avg {average > 0 ? fmtMoney(average) : '—'}
                {vsMedianPct != null && (
                  <span class="block font-medium text-on-surface">
                    {vsMedianPct >= 0
                      ? `+${vsMedianPct.toFixed(0)}% above median`
                      : `${vsMedianPct.toFixed(0)}% below median`}
                  </span>
                )}
              </p>
            </div>

            <div class="rounded-lg bg-surface-soft p-4">
              <p class="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Rank in Canada overall
              </p>
              <p class="mt-1.5 font-heading text-3xl font-bold text-primary">
                {canadaResult
                  ? canadaResult.isTopOpenBracket
                    ? `Top ${canadaResult.topBracketSharePct.toFixed(1)}%`
                    : `Top ${canadaResult.topPercent.toFixed(1)}%`
                  : '—'}
              </p>
              <p class="mt-1 text-xs text-on-surface-variant">
                {canadaResult
                  ? canadaResult.isTopOpenBracket
                    ? `National ${topBoundLabel} share`
                    : `Higher than ~${canadaResult.percentile.toFixed(1)}% nationally`
                  : ''}
              </p>
            </div>
          </div>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex min-h-[40px] items-center rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary/90"
            >
              {copiedLabel ?? 'Copy shareable result'}
            </button>
            <a
              href={`/location/${selectedRow.s}/#incomes`}
              class="inline-flex min-h-[40px] items-center rounded-md border border-primary/30 px-4 py-2 text-xs font-semibold text-primary no-underline hover:bg-primary/5"
            >
              Full {selectedRow.n} income profile →
            </a>
          </div>

          {/* Official Bracket Distribution */}
          <div class="mt-6 border-t border-border/30 pt-5">
            <h2 class="font-heading text-lg font-bold text-primary">
              {selectedRow.n} {mode === 'individual' ? 'individual' : 'household'} income distribution ({fmtNum(locResult.total)} total)
            </h2>
            <p class="mt-1 text-xs text-on-surface-variant">
              Your bracket ({brackets[locResult.bracketIndex].label}) is highlighted in red. Source: Statistics Canada, 2021 Census.
            </p>
            <div class="mt-4 space-y-2">
              {brackets.map((b, i) => {
                const count = counts[i] ?? 0;
                const widthPct = maxCount > 0 ? (count / maxCount) * 100 : 0;
                const sharePct = locResult.total > 0 ? (count / locResult.total) * 100 : 0;
                const isMine = i === locResult.bracketIndex;
                return (
                  <div key={b.label} class="grid grid-cols-[96px_1fr_92px] items-center gap-2 text-xs sm:grid-cols-[110px_1fr_110px]">
                    <span class={`truncate ${isMine ? 'font-bold text-tertiary' : 'text-on-surface-variant'}`}>
                      {b.label}
                    </span>
                    <div class="h-4 overflow-hidden rounded bg-surface-soft">
                      <div
                        class={`h-full rounded ${isMine ? 'bg-tertiary' : 'bg-primary/70'}`}
                        style={{ width: `${Math.max(widthPct, count > 0 ? 1 : 0)}%` }}
                      />
                    </div>
                    <span class={`text-right tabular-nums ${isMine ? 'font-bold text-tertiary' : 'text-on-surface-variant'}`}>
                      {sharePct.toFixed(1)}% ({fmtNum(count)})
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
