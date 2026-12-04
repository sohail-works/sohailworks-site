// AiEmployeeVisual: guide hero visual, same family as AiChatbotsVisual.

import { CalendarCheck, Check, PhoneCall } from "lucide-react";

const Tag = ({ children }) => (
  <span className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
    {children}
  </span>
);

const CALL = [
  {
    from: "caller",
    text: "Hi, do you have anything tomorrow morning?",
  },
  {
    from: "ai",
    text: "Yes, 10:00 and 11:30 are open. Shall I book 10:00 for you?",
  },
  {
    from: "caller",
    text: "10:00 works. My name is Sarah.",
  },
  {
    from: "ai",
    text: "Booked for tomorrow at 10:00, Sarah. I will text you the confirmation and a reminder.",
  },
];

const CALL_FEATURES = [
  { label: "Answers every call", done: true },
  { label: "Books from the real calendar", done: true },
  { label: "Texts the confirmation", done: true },
  { label: "Hands over to a person", done: false },
];

export function AiEmployeeVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-subtle)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
            <span>AI EMPLOYEE, ANSWERING YOUR PHONE</span>
            <span className="size-1.5 rounded-full bg-[var(--primary)]" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
              <PhoneCall className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-[var(--text-primary)]">
                Answered, booked, confirmed
              </p>
              <p className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                VOICE AI, CALENDAR, SMS, FOLLOW UP
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-2">
            {CALL.map((msg, index) => (
              <li
                key={`${msg.from}-${index}`}
                className={`flex ${
                  msg.from === "caller" ? "justify-end" : "justify-start"
                }`}
              >
                <span
                  className={`max-w-[85%] rounded-md border px-3 py-2 text-xs leading-relaxed ${
                    msg.from === "caller"
                      ? "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                      : "border-[#F97316]/30 bg-[#F97316]/10 text-[var(--text-primary)]"
                  }`}
                >
                  {msg.text}
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-2">
            {CALL_FEATURES.map((feature) => (
              <li
                key={feature.label}
                className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
              >
                <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <Check
                    className={`h-3.5 w-3.5 shrink-0 ${
                      feature.done
                        ? "text-[var(--primary)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  />
                  {feature.label}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[var(--text-muted)]">
                  {feature.done ? "DONE" : "NEXT"}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-[#6E73BE]/60 bg-[#6E73BE]/10 px-3 py-2">
            <CalendarCheck className="h-4 w-4 shrink-0 text-[#6E73BE]" />
            <span className="font-mono text-[10px] tracking-wider text-[var(--text-primary)]">
              INCOMING CALL 09:42, BOOKED BY 09:44
            </span>
          </div>
        </div>
      </div>
      <div className="absolute -top-3 right-4">
        <Tag>GOHIGHLEVEL / AI EMPLOYEE</Tag>
      </div>
    </div>
  );
}
