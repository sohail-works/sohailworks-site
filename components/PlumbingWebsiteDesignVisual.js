// PlumbingWebsiteDesignVisual: emergency call flow hero visual.

import {
  CalendarCheck,
  Check,
  FileText,
  MessageSquareText,
  PhoneMissed,
  Star,
} from "lucide-react";

const Tag = ({ children }) => (
  <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
    {children}
  </span>
);

const CALL_STAGES = [
  { icon: PhoneMissed, label: "Emergency call missed", status: "TEXTED BACK" },
  { icon: MessageSquareText, label: "Caller replies by text", status: "IN ONE INBOX" },
  { icon: CalendarCheck, label: "Job booked", status: "REMINDER SET" },
  { icon: FileText, label: "Estimate followed up", status: "UNTIL ANSWERED" },
  { icon: Star, label: "Review requested", status: "AFTER COMPLETION" },
];

const WEBSITE_CHECKS = [
  { label: "Tap-to-call on every screen", done: true },
  { label: "Service and area pages", done: true },
  { label: "Licence and Gas Safe proof", done: true },
  { label: "Reviews beside the call button", done: false },
];

export function PlumbingWebsiteDesignVisual() {
  return (
    <div
      role="img"
      aria-label="Emergency plumbing call flow from missed call text-back to booked job and review request"
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>PLUMBING WEBSITE, EVERY ENQUIRY FOLLOWED UP</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <PhoneMissed className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-[var(--text-primary)]">
                Missed call in, booked job out
              </p>
              <p className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                WEBSITE, GOHIGHLEVEL, FOLLOW-UP, REVIEWS
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-2">
            {CALL_STAGES.map((stage) => (
              <li
                key={stage.label}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <stage.icon className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                  {stage.label}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                  {stage.status}
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-2">
            {WEBSITE_CHECKS.map((check) => (
              <li
                key={check.label}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <Check
                    className={`h-3.5 w-3.5 shrink-0 ${
                      check.done
                        ? "text-[var(--primary)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  />
                  {check.label}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                  {check.done ? "INCLUDED" : "YOUR PROOF"}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <CalendarCheck className="h-4 w-4 shrink-0 text-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              NO ENQUIRY LEFT WITHOUT A NEXT STEP
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <Tag>PLUMBING / WEBSITE + GOHIGHLEVEL</Tag>
      </div>
    </div>
  );
}
