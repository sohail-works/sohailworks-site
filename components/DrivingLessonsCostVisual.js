// DrivingLessonsCostVisual: guide hero visual, same family as GoHighLevelPricingVisual.

import { CreditCard, CircleCheckBig } from "lucide-react";

const COSTS = [
  { label: "45 hours of lessons at £37/hr", amount: "£1,665" },
  { label: "Theory test", amount: "£23" },
  { label: "Practical test (weekday)", amount: "£62" },
  { label: "Provisional licence (online)", amount: "£34" },
];

export function DrivingLessonsCostVisual() {
  return (
    <div
      role="img"
      aria-label="Total cost to pass a driving test in Birmingham: about £1,780 manual, £1,870 automatic"
      title="Driving lesson cost in Birmingham, total cost to pass"
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>TOTAL TO PASS</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                About £1,780 to pass, manual
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Lessons, tests and licence, all in
              </p>
            </div>
            <span className="ml-auto rounded-md border border-[#F97316]/60 bg-[#F97316]/10 px-2 py-1 font-mono text-[10px] font-bold text-[#F97316]">
              £/PASS
            </span>
          </div>
          <ul className="mt-5 space-y-2">
            {COSTS.map((row) => (
              <li
                key={row.label}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <CircleCheckBig className="h-3 w-3 text-[#F97316]" />
                  {row.label}
                </span>
                <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                  {row.amount}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              AUTOMATIC: ABOUT £1,870 TO PASS
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
          BIRMINGHAM / DRIVING LESSONS
        </span>
      </div>
    </div>
  );
}
