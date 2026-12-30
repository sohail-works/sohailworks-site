// ─── Blog sidebar ───
import { recommendedBlogItems } from "@/lib/blog-posts";
import { LeadLink } from "@/components/LeadLink";

export default function BlogSidebar() {
  return (
    <aside className="space-y-6 lg:sticky lg:top-24">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6">
        <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-muted)]">
          FREE STRATEGY CALL
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
          Want to book a free call?
        </h2>
        <p className="mt-3 text-[var(--text-secondary)]">
          Need a website, GoHighLevel system or follow-up automation that
          turns enquiries into booked clients? Book a free call and I will map
          the next step with you.
        </p>
        <LeadLink
          placement="blog-sidebar"
          kind="call"
          label="Book a Free Call"
          className="mt-5 block rounded-full bg-[#F97316] px-5 py-3 text-center font-medium text-white transition-colors hover:bg-[#6E73BE]"
        />
        <LeadLink
          placement="blog-sidebar"
          kind="whatsapp"
          href="https://wa.me/447512281222?text=Hi%20Sohail%2C%20I%20need%20help%20with%20my%20website%20or%20GoHighLevel%20system."
          label="WhatsApp Me"
          className="mt-3 block rounded-full border border-[var(--border-subtle)] px-5 py-3 text-center font-medium text-[var(--text-primary)] transition-colors hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
        />
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6">
        <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          More to Read
        </h2>
        <div className="mt-5 space-y-5">
          {recommendedBlogItems.map((item) => (
            <article key={item.href} className="flex gap-4">
              <a href={item.href} className="shrink-0">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width="96"
                  height="72"
                  className="h-[72px] w-24 rounded-xl object-cover"
                />
              </a>
              <div>
                <h3 className="font-medium leading-snug text-[var(--text-primary)]">
                  <a href={item.href} className="transition-colors hover:text-[#F97316]">{item.title}</a>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </aside>
  );
}
