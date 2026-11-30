// GoHighLevelPricingSummaryVisual: monthly vs annual price summary, Guide 20.

import { Receipt, CircleCheckBig, Clock } from "lucide-react";

const SUMMARY = [
  {
    name: "Starter",
    monthly: "$97",
    annual: "$970",
    save: "$194",
    popular: false,
  },
  {
    name: "Unlimited",
    monthly: "$297",
    annual: "$2,970",
    save: "$594",
    popular: true,
  },
  {
    name: "Founder",
    monthly: "$497",
    annual: "$4,970",
    save: "$994",
    popular: false,
  },
];

export function GoHighLevelPricingSummaryVisual() {
  return (
    <div
      role="img"
      aria-label="GoHighLevel pricing summary: Starter $97 a month or $970 a year, Unlimited $297 a month or $2,970 a year, Founder $497 a month or $4,970 a year"
      title="GoHighLevel pricing summary, monthly vs annual cost"
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>WHAT YOU ACTUALLY PAY</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <Receipt className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                Monthly vs yearly, side by side
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Same three plans, two ways to pay
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-2">
            {SUMMARY.map((plan) => (
              <li
                key={plan.name}
                className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <CircleCheckBig className="h-3 w-3 shrink-0 text-[#F97316]" />
                  {plan.name}
                  {plan.popular && (
                    <span className="rounded-sm bg-[#F97316] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white">
                      POPULAR
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-right">
                    <span className="block font-mono text-xs font-bold text-[var(--text-primary)]">
                      {plan.monthly}/mo
                    </span>
                    <span className="block text-[10px] text-[var(--text-muted)]">
                      {plan.annual}/yr
                    </span>
                  </span>
                  <span className="rounded-sm border border-[#F97316]/60 bg-[#F97316]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#F97316]">
                    SAVE {plan.save}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <Clock className="h-3 w-3 shrink-0 text-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              PAY YEARLY, GET 2 MONTHS FREE
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
          MONTHLY VS ANNUAL
        </span>
      </div>
    </div>
  );
}
