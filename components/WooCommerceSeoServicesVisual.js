// WooCommerceSeoServicesVisual: guide hero visual, a monthly SEO report card.
// Different from WooCommerceSeoVisual (Guide 18 product search): this one shows
// what a service delivers each month, not a search result.

import { Search, CheckCircle2, TrendingUp, FileText } from "lucide-react";

const REPORT = [
  { label: "Technical fixes done", value: "14 fixed" },
  { label: "Product pages optimised", value: "32 pages" },
  { label: "New content published", value: "4 guides" },
  { label: "Links earned", value: "6 links" },
];

const TREND = [
  { month: "SEP", clicks: 42 },
  { month: "OCT", clicks: 68 },
  { month: "NOV", clicks: 104 },
  { month: "DEC", clicks: 151 },
];

export function WooCommerceSeoServicesVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>MONTHLY SEO REPORT</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-[var(--primary)]" />
            <span className="text-xs text-[var(--text-secondary)]">
              your woocommerce store
            </span>
            <span className="ml-auto font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
              GOOGLE
            </span>
          </div>
          <ul className="mt-4 space-y-2">
            {REPORT.map((row) => (
              <li
                key={row.label}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316]" />
                  {row.label}
                </span>
                <span className="font-mono text-[11px] font-bold text-[var(--text-primary)]">
                  {row.value}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
                <TrendingUp className="h-3.5 w-3.5 text-[#F97316]" />
                CLICKS FROM SEARCH
              </span>
              <span className="font-mono text-[11px] font-bold text-[#F97316]">
                +259% IN 4 MONTHS
              </span>
            </div>
            <div className="mt-3 flex items-end gap-2">
              {TREND.map((bar) => (
                <div key={bar.month} className="flex flex-1 flex-col items-center gap-1">
                  <span className="font-mono text-[10px] font-bold text-[var(--text-primary)]">
                    {bar.clicks}
                  </span>
                  <div
                    className="w-full rounded-sm bg-[#F97316]"
                    style={{ height: `${bar.clicks * 0.5}px` }}
                  />
                  <span className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 flex items-center gap-2 font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <FileText className="h-3.5 w-3.5 text-[var(--primary)]" />
            WHAT WAS DONE, WHAT CHANGED, WHAT COMES NEXT
          </p>
        </div>
      </div>
    </div>
  );
}
