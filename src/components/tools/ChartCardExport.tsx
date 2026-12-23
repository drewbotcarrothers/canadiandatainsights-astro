import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../../lib/analytics';

export interface ChartCardItem {
  label: string;
  sublabel?: string;
  value: number;
  formattedValue: string;
}

interface Props {
  title: string;
  subtitle: string;
  source: string;
  items: ChartCardItem[];
  filename?: string;
  compact?: boolean;
}

export default function ChartCardExport({
  title,
  subtitle,
  source,
  items,
  filename = 'canadian-data-insights-chart.png',
  compact = false,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [aspect, setAspect] = useState<'landscape' | 'square'>('landscape');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const topItems = items.slice(0, 10);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || topItems.length === 0) return;

    const width = aspect === 'landscape' ? 1200 : 1080;
    const height = aspect === 'landscape' ? 675 : 1080;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#F7F8FA';
    ctx.fillRect(0, 0, width, height);

    // Top crimson accent bar
    ctx.fillStyle = '#B91C1C';
    ctx.fillRect(0, 0, width, 10);

    // Outer subtle card
    const pad = 48;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(pad, pad, width - pad * 2, height - pad * 2, 16);
    ctx.fill();
    ctx.stroke();

    const innerLeft = pad + 40;
    const innerRight = width - pad - 40;
    const innerWidth = innerRight - innerLeft;

    // Kicker
    ctx.fillStyle = '#B91C1C';
    ctx.font = '700 15px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('CANADIAN DATA INSIGHTS · OFFICIAL STATISTICS CANADA DATA', innerLeft, pad + 46);

    // Title
    ctx.fillStyle = '#0F2942';
    ctx.font = '800 34px Georgia, "Times New Roman", serif';
    ctx.fillText(title, innerLeft, pad + 90, innerWidth);

    // Subtitle
    ctx.fillStyle = '#475569';
    ctx.font = '400 18px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(subtitle, innerLeft, pad + 122, innerWidth);

    // Divider
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(innerLeft, pad + 142);
    ctx.lineTo(innerRight, pad + 142);
    ctx.stroke();

    // Chart area
    const chartTop = pad + 168;
    const footerHeight = 68;
    const chartBottom = height - pad - footerHeight;
    const chartHeight = chartBottom - chartTop;
    const rowCount = topItems.length;
    const rowStep = chartHeight / Math.max(rowCount, 1);
    const barHeight = Math.min(28, Math.max(16, rowStep * 0.54));

    const labelColWidth = aspect === 'landscape' ? 270 : 250;
    const valueColWidth = 120;
    const barStartX = innerLeft + labelColWidth + 16;
    const maxBarWidth = innerWidth - labelColWidth - valueColWidth - 32;

    const maxVal = Math.max(...topItems.map((i) => Math.abs(i.value)), 1);

    topItems.forEach((item, idx) => {
      const yCenter = chartTop + idx * rowStep + rowStep / 2;

      // Rank badge
      ctx.fillStyle = idx < 3 ? '#B91C1C' : '#64748B';
      ctx.font = '700 15px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${idx + 1}.`, innerLeft, yCenter);

      // City label
      ctx.fillStyle = '#0F172A';
      ctx.font = idx === 0 ? '700 17px system-ui, -apple-system, sans-serif' : '600 16px system-ui, -apple-system, sans-serif';
      const fullLabel = item.sublabel ? `${item.label}, ${item.sublabel}` : item.label;
      ctx.fillText(fullLabel, innerLeft + 30, yCenter, labelColWidth - 34);

      // Bar track
      ctx.fillStyle = '#F1F5F9';
      ctx.beginPath();
      ctx.roundRect(barStartX, yCenter - barHeight / 2, maxBarWidth, barHeight, 6);
      ctx.fill();

      // Bar fill
      const ratio = Math.max(0.04, Math.abs(item.value) / maxVal);
      const barW = Math.max(8, ratio * maxBarWidth);
      ctx.fillStyle = idx === 0 ? '#B91C1C' : idx < 3 ? '#1E3A5F' : '#3B6790';
      ctx.beginPath();
      ctx.roundRect(barStartX, yCenter - barHeight / 2, barW, barHeight, 6);
      ctx.fill();

      // Value text
      ctx.fillStyle = '#0F2942';
      ctx.font = '700 16px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(item.formattedValue, innerRight, yCenter, valueColWidth);
    });

    // Footer divider
    const footerTop = height - pad - footerHeight + 10;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(innerLeft, footerTop);
    ctx.lineTo(innerRight, footerTop);
    ctx.stroke();

    // Footer left: Source
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#64748B';
    ctx.font = '500 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Source: ${source}`, innerLeft, footerTop + 30, innerWidth - 260);

    // Footer right: Brand URL
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0F2942';
    ctx.font = '700 15px system-ui, -apple-system, sans-serif';
    ctx.fillText('canadiandatainsights.com', innerRight, footerTop + 30);
  }, [title, subtitle, source, aspect, topItems]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
    trackEvent('chart_card_download', { title, aspect });
  };

  const handleCopy = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setCopyError(false);
    try {
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob || typeof ClipboardItem === 'undefined') {
        setCopyError(true);
        return;
      }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      trackEvent('chart_card_copy', { title, aspect });
    } catch {
      setCopyError(true);
    }
  };

  if (topItems.length === 0) return null;

  return (
    <div className="rounded-xl border border-border/50 bg-surface p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-bold text-primary">
            {compact ? 'Shareable Chart Card (PNG)' : title}
          </h3>
          <p className="font-sans text-xs text-on-surface-variant">
            Export a clean, source-cited PNG for Reddit, X, LinkedIn, or slides.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-md border border-border/60 bg-surface-soft p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setAspect('landscape')}
              className={`rounded px-2.5 py-1 font-medium transition-colors ${
                aspect === 'landscape'
                  ? 'bg-primary text-white'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              16:9
            </button>
            <button
              type="button"
              onClick={() => setAspect('square')}
              className={`rounded px-2.5 py-1 font-medium transition-colors ${
                aspect === 'square'
                  ? 'bg-primary text-white'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              1:1
            </button>
          </div>
          <button
            type="button"
            onClick={handleDownload}
            className="min-h-[38px] rounded-md bg-primary px-3.5 py-1.5 font-sans text-xs font-semibold text-white transition-colors hover:bg-primary/90"
          >
            Download PNG
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[38px] rounded-md border border-primary/40 bg-surface px-3.5 py-1.5 font-sans text-xs font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            {copied ? 'Copied!' : 'Copy image'}
          </button>
        </div>
      </div>

      {copyError && (
        <p className="mb-3 font-sans text-xs text-tertiary">
          Your browser blocked direct image copy — use Download PNG instead.
        </p>
      )}

      <div className="overflow-hidden rounded-lg border border-border/30 bg-surface-soft">
        <canvas
          ref={canvasRef}
          className={`mx-auto block h-auto w-full ${aspect === 'square' ? 'max-w-[560px]' : 'max-w-full'}`}
        />
      </div>
    </div>
  );
}
