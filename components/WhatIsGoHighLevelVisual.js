// WhatIsGoHighLevelVisual: guide hero visual, same family as GoHighLevelPricingVisual.

import {
  Layers,
  Users,
  Globe,
  CalendarCheck,
  Mail,
  Workflow,
  Bot,
} from "lucide-react";

const PARTS = [
  { icon: Users, name: "CRM and pipelines", note: "Every lead in one place" },
  { icon: Globe, name: "Funnels and websites", note: "Pages that capture leads" },
  { icon: CalendarCheck, name: "Calendars and bookings", note: "Appointments without the back and forth" },
  { icon: Mail, name: "Email and SMS", note: "Follow-up that sends itself" },
  { icon: Workflow, name: "Workflow automation", note: "The chasing, done for you" },
  { icon: Bot, name: "AI tools", note: "Replies, calls and booking" },
];

export function WhatIsGoHighLevelVisual() {
  return (
    <div
      role="img"
      aria-label="GoHighLevel in one picture: CRM, funnels, calendars, email and SMS, automation and AI in one platform"
      title="What is GoHighLevel, one platform"
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>ONE PLATFORM</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                Everything in one place
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                No more six tools and six bills
              </p>
            </div>
            <span className="ml-auto rounded-md border border-[#F97316]/60 bg-[#F97316]/10 px-2 py-1 font-mono text-[10px] font-bold text-[#F97316]">
              ALL-IN-ONE
            </span>
          </div>
          <ul className="mt-5 space-y-2">
            {PARTS.map((part) => (
              <li
                key={part.name}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <part.icon className="h-3 w-3 shrink-0 text-[#F97316]" />
                  {part.name}
                </span>
                <span className="text-right text-[11px] text-[var(--text-muted)]">
                  {part.note}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              REPLACES 6 SEPARATE TOOLS
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
          GOHIGHLEVEL / WHAT IS IT
        </span>
      </div>
    </div>
  );
}
