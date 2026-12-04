// AiStudioVisual: guide hero visual, same family as AiChatbotsVisual.

import { Sparkles, Check } from "lucide-react";

const Tag = ({ children }) => (
  <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
    {children}
  </span>
);

const STUDIO_CHECKS = [
  { label: "Form connected to the CRM", done: true },
  { label: "Calendar connected", done: true },
  { label: "Published on your domain", done: true },
  { label: "Code synced to GitHub", done: false },
];

export function AiStudioVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>AI STUDIO, PROMPT TO PAGE</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-[var(--text-primary)]">
                Describe it, it builds it
              </p>
              <p className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                PROMPT, BUILD, PUBLISH
              </p>
            </div>
          </div>
          <div className="mt-5 rounded-md border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-2">
            <p className="text-xs leading-relaxed text-[var(--text-primary)]">
              Build a landing page for a roofing company in Dallas, with a
              quote form and a book a call button.
            </p>
          </div>
          <p className="mt-4 text-center font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
            ONE PROMPT LATER
          </p>
          <div className="mt-3 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <div className="flex items-center gap-1.5 border-b border-[var(--border-subtle)] px-3 py-2">
              <span className="size-2 rounded-full bg-[#F97316]/60" />
              <span className="size-2 rounded-full bg-[var(--border-subtle)]" />
              <span className="size-2 rounded-full bg-[var(--border-subtle)]" />
              <span className="ml-2 font-mono text-[9px] tracking-wider text-[var(--text-muted)]">
                YOURSITE.COM
              </span>
            </div>
            <div className="space-y-2 px-3 py-3">
              <div className="h-3 w-3/4 rounded-sm bg-[#F97316]/70" />
              <div className="h-2 w-1/2 rounded-sm bg-[var(--border-subtle)]" />
              <div className="h-2 w-2/3 rounded-sm bg-[var(--border-subtle)]" />
              <div className="flex gap-2 pt-1">
                <span className="rounded-md bg-[#F97316] px-3 py-1.5 text-[10px] font-medium text-white">
                  Get a Quote
                </span>
                <span className="rounded-md border border-[var(--border-subtle)] px-3 py-1.5 text-[10px] font-medium text-[var(--text-secondary)]">
                  Book a Call
                </span>
              </div>
            </div>
          </div>
          <ul className="mt-5 space-y-2">
            {STUDIO_CHECKS.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <Check
                    className={`h-3.5 w-3.5 shrink-0 ${
                      item.done
                        ? "text-[var(--primary)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  />
                  {item.label}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                  {item.done ? "DONE" : "NEXT"}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <Sparkles className="h-4 w-4 shrink-0 text-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              LANDING PAGE, BUILT FROM ONE PROMPT
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <Tag>GOHIGHLEVEL / AI STUDIO</Tag>
      </div>
    </div>
  );
}
