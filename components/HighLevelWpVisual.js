// HighLevelWpVisual: guide hero visual, same family as WpLocalSeoVisual.

import { Gauge, CircleCheckBig, TriangleAlert } from "lucide-react";

const SPEED_ROWS = [
  { label: "Hosting", status: "Good", ok: true },
  { label: "Theme", status: "Light", ok: true },
  { label: "Caching", status: "On", ok: true },
  { label: "Plugins", status: "24 active", ok: false },
];

export function HighLevelWpVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>SPEED CHECK</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <Gauge className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                Loads fast on a phone
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Same platform, different build
              </p>
            </div>
            <span className="ml-auto rounded-md border border-[#F97316]/60 bg-[#F97316]/10 px-2 py-1 font-mono text-[10px] font-bold text-[#F97316]">
              FAST
            </span>
          </div>
          <div className="mt-5">
            <div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
              <div className="h-full w-3/4 rounded-full bg-[#F97316]" />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
              <span>SLOW</span>
              <span>FAST</span>
            </div>
          </div>
          <ul className="mt-4 space-y-2">
            {SPEED_ROWS.map((row) => (
              <li
                key={row.label}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="text-xs text-[var(--text-secondary)]">
                  {row.label}
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                  {row.ok ? (
                    <CircleCheckBig className="h-3 w-3 text-[#F97316]" />
                  ) : (
                    <TriangleAlert className="h-3 w-3 text-[#6E73BE]" />
                  )}
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              SPEED IS A BUILD CHOICE, NOT A PLATFORM LIMIT
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
          HIGHLEVEL / WORDPRESS
        </span>
      </div>
    </div>
  );
}
