import { useEffect, useMemo, useState } from 'react';
import { indexRatio, purchasingPower, totalChangePercent } from '../../lib/inflation-calc';

interface YearPoint {
  year: number;
  index: number;
}

interface Props {
  years: YearPoint[];
  todayIndex: number;
  todayLabel: string;
  defaultYear: number;
}

const PRESETS = [
  { label: '$100 in 2000', amount: '100', year: '2000' },
  { label: '$100 in 1990', amount: '100', year: '1990' },
  { label: '$100 in 1980', amount: '100', year: '1980' },
  { label: '$75k salary in 2019', amount: '75000', year: '2019' },
  { label: '$50k salary in 2015', amount: '50000', year: '2015' },
];

function money(num: number): string {
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

function unsignedPercent(num: number): string {
  return new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.abs(num));
}

function indexText(num: number): string {
  return new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(num);
}

function ratioText(num: number): string {
  return new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export default function PurchasingPower({ years, todayIndex, todayLabel, defaultYear }: Props) {
  const [amountText, setAmountText] = useState('100');
  const [yearText, setYearText] = useState(String(defaultYear));
  const [currentAmountText, setCurrentAmountText] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pAmount = params.get('amount');
    const pYear = params.get('year');
    if (pAmount && /^\d+(\.\d+)?$/.test(pAmount)) setAmountText(pAmount);
    if (pYear && /^\d{4}$/.test(pYear)) setYearText(pYear);
  }, []);

  const result = useMemo(() => {
    const amount = Number(amountText);
    const year = Number(yearText);
    const point = years.find((item) => item.year === year);
    if (!point) return { error: 'Choose a year from the annual Consumer Price Index.' };
    const today = purchasingPower(amount, point.index, todayIndex);
    const change = totalChangePercent(point.index, todayIndex);
    const ratio = indexRatio(point.index, todayIndex);
    if (today == null || change == null || ratio == null) {
      return { error: 'Enter a dollar amount greater than zero.' };
    }
    const changeText =
      change === 0
        ? 'unchanged'
        : change > 0
          ? `up ${unsignedPercent(change)}%`
          : `down ${unsignedPercent(change)}%`;

    let raiseSentence: string | null = null;
    const currentAmount = Number(currentAmountText);
    if (currentAmountText.trim() !== '' && Number.isFinite(currentAmount) && currentAmount > 0) {
      const diff = currentAmount - today;
      const realPct = ((currentAmount / today) - 1) * 100;
      if (Math.abs(diff) < 0.01) {
        raiseSentence = `Your current amount of ${money(currentAmount)} matches inflation almost exactly.`;
      } else if (diff > 0) {
        raiseSentence = `Your current amount of ${money(currentAmount)} beats inflation by ${money(diff)} (+${unsignedPercent(realPct)}% in real purchasing power).`;
      } else {
        raiseSentence = `Your current amount of ${money(currentAmount)} trails inflation by ${money(Math.abs(diff))} (-${unsignedPercent(realPct)}% in real purchasing power).`;
      }
    }

    return {
      error: null,
      sentence: `${money(amount)} from ${year} has the purchasing power of ${money(today)} in ${todayLabel}. The price level is ${changeText} between the ${year} annual average index (${indexText(point.index)}) and the ${todayLabel} index (${indexText(todayIndex)}). That later index is ${ratioText(ratio)} times the ${year} index.`,
      today,
      change,
      raiseSentence,
    };
  }, [amountText, yearText, currentAmountText, years, todayIndex, todayLabel]);

  return (
    <form class="rounded-xl border border-border/40 bg-surface p-5 shadow-sm sm:p-6" onSubmit={(event) => event.preventDefault()}>
      <div class="mb-4 flex flex-wrap gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setAmountText(preset.amount);
              setYearText(preset.year);
            }}
            class="rounded border border-border/70 bg-surface-soft px-2.5 py-1 text-xs font-medium text-primary hover:border-primary/50 hover:bg-primary/5"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block font-sans text-sm font-semibold text-on-surface">
          Amount in the earlier year (CAD)
          <input
            class="mt-2 min-h-[44px] w-full rounded-md border border-border bg-background px-3 text-base text-on-surface"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            type="number"
            value={amountText}
            onChange={(event) => setAmountText(event.target.value)}
          />
        </label>
        <label class="block font-sans text-sm font-semibold text-on-surface">
          Earlier year (1915–{years[years.length - 1]?.year})
          <select
            class="mt-2 min-h-[44px] w-full rounded-md border border-border bg-background px-3 text-base text-on-surface"
            value={yearText}
            onChange={(event) => setYearText(event.target.value)}
          >
            {[...years].reverse().map((item) => (
              <option key={item.year} value={item.year}>
                {item.year}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div class="mt-4">
        <label class="block font-sans text-sm font-semibold text-on-surface">
          Optional: compare to your current salary or amount today (Did my raise beat inflation?)
          <input
            class="mt-2 min-h-[44px] w-full rounded-md border border-border bg-background px-3 text-base text-on-surface"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            type="number"
            placeholder="Leave blank, or enter today's amount..."
            value={currentAmountText}
            onChange={(event) => setCurrentAmountText(event.target.value)}
          />
        </label>
      </div>

      <div class="mt-5 rounded-lg bg-surface-soft p-4" aria-live="polite">
        {result.error ? (
          <p class="font-sans text-sm text-tertiary">{result.error}</p>
        ) : (
          <>
            <p class="font-heading text-2xl font-bold text-primary">
              {money(result.today!)} <span class="text-sm font-medium text-on-surface-variant">in {todayLabel} dollars</span>
            </p>
            <p class="mt-2 font-sans text-sm leading-relaxed text-on-surface">
              {result.sentence}
            </p>
            {result.raiseSentence && (
              <p class="mt-2 font-sans text-sm font-semibold text-tertiary">
                {result.raiseSentence}
              </p>
            )}
          </>
        )}
      </div>

      <p class="mt-3 font-sans text-xs leading-relaxed text-on-surface-variant">
        The earlier year uses the published annual average all-items index. Today uses the latest monthly
        all-items index. Both are 2002=100. Dollars are rounded half away from zero to the cent.
      </p>
    </form>
  );
}
