// WooCommerceCostVisual: guide hero visual, same family as GoHighLevelPricingVisual.

import { ShoppingCart, CircleCheckBig } from "lucide-react";

const TIERS = [
  { name: "DIY setup", price: "$500-$2,000", note: "Your own time", popular: false },
  { name: "Small store", price: "$2,000-$5,000", note: "Freelancer build", popular: true },
  { name: "Custom store", price: "$5,000-$15,000", note: "Professional build", popular: false },
  { name: "Advanced", price: "$15,000+", note: "Complex or enterprise", popular: false },
];

export function WooCommerceCostVisual() {
  return (
    <div
      role="img"
      aria-label="WooCommerce website cost tiers: DIY $500 to $2,000, small store $2,000 to $5,000, custom store $5,000 to $15,000, advanced $15,000 and up"
      title="WooCommerce website cost tiers, DIY to advanced"
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>FOUR BUDGET TIERS</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                The plugin is free, the build is not
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Hosting, design and developer time set the price
              </p>
            </div>
            <span className="ml-auto rounded-md border border-[#F97316]/60 bg-[#F97316]/10 px-2 py-1 font-mono text-[10px] font-bold text-[#F97316]">
              USD
            </span>
          </div>
          <ul className="mt-5 space-y-2">
            {TIERS.map((tier) => (
              <li
                key={tier.name}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <CircleCheckBig className="h-3 w-3 text-[#F97316]" />
                  {tier.name}
                  <span className="text-[var(--text-muted)]">
                    {tier.note}
                  </span>
                </span>
                <span className="flex items-center gap-2">
                  {tier.popular && (
                    <span className="rounded-sm bg-[#F97316] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white">
                      MOST COMMON
                    </span>
                  )}
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    {tier.price}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              PLUS $500-$3,000 A YEAR IN RUNNING COSTS
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
          WOOCOMMERCE / COST
        </span>
      </div>
    </div>
  );
}
