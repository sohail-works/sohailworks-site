// PlumbingFollowUpSequenceVisual: example follow-up timeline visual.

const STEPS = [
  { label: "Enquiry", detail: "Call, form or message" },
  { label: "Instant reply", detail: "Text and email sent" },
  { label: "Estimate", detail: "Follow-up until answered" },
  { label: "Booked job", detail: "Reminder before visit" },
  { label: "Review", detail: "Requested after completion" },
];

export function PlumbingFollowUpSequenceVisual() {
  return (
    <figure
      role="img"
      aria-label="Example plumbing follow-up sequence from enquiry to instant reply, estimate follow-up, booked job and review request"
      className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
    >
      <figcaption className="font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
        EXAMPLE FOLLOW-UP SEQUENCE
      </figcaption>
      <img
        src="/images/plumbing-follow-up-sequence-timeline.svg"
        alt="Example plumbing follow-up sequence timeline for enquiries and estimates"
        width="1200"
        height="630"
        loading="lazy"
        className="mt-5 w-full rounded-xl"
      />
      <ol className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {STEPS.map((step) => (
          <li key={step.label}>
            <p className="font-display text-sm font-bold text-[var(--text-primary)]">
              {step.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
