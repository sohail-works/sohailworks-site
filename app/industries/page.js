// Industries hub page
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Industries We Serve | SohailWorks",
  description:
    "Websites and GoHighLevel lead follow-up systems for local service businesses, for HVAC, roofing and plumbing companies in the US and UK.",
  alternates: { canonical: "https://www.sohailworks.com/industries" },
  openGraph: {
    title: "Industries We Serve | SohailWorks",
    description:
      "Websites and GoHighLevel lead follow-up systems for local service businesses.",
    url: "https://www.sohailworks.com/industries",
    type: "website",
      images: [
        {
          url: "https://www.sohailworks.com/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "SohailWorks, GoHighLevel Expert, WordPress and Next.js Developer",
        },
      ],
  },
};

const industries = [
  {
    name: "HVAC Companies",
    href: "/hvac-website-design",
    description:
      "HVAC website design with GoHighLevel lead follow-up for missed calls, service bookings, estimates, maintenance plans and reviews.",
    points: ["Missed-call text back", "Service booking", "Maintenance reminders"],
  },
  {
    name: "Plumbing Companies",
    href: "/plumbing-website-design",
    description:
      "Plumbing website design with GoHighLevel lead follow-up for missed calls, estimates, bookings and reviews.",
    points: ["Missed-call text back", "Estimate follow-up", "Review requests"],
  },
  {
    name: "Roofing Companies",
    href: "/roofing-website-design",
    description:
      "Roofing website design with GoHighLevel lead follow-up for inspection requests, missed calls, estimates and reviews.",
    points: ["Inspection booking", "Missed-call text back", "Estimate follow-up"],
  },
];

export default function IndustriesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--primary)]">
        Industries we serve
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-[var(--text-primary)] md:text-6xl">
        Websites and follow-up systems for local service businesses
      </h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-muted)]">
        I help US and UK small businesses turn more enquiries into booked
        clients through GoHighLevel automation and websites that convert.
        Each industry page is built around how that trade wins work, from the
        first call to the booked job.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {industries.map((industry) => (
          <Link
            key={industry.href}
            href={industry.href}
            className="group rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-8 transition-colors hover:border-[var(--primary)]"
          >
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              {industry.name}
            </h2>
            <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
              {industry.description}
            </p>
            <ul className="mt-6 space-y-2">
              {industry.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]"
                >
                  <Check size={16} className="text-[var(--primary)]" />
                  {point}
                </li>
              ))}
            </ul>
            <span className="mt-8 inline-flex items-center gap-2 font-bold text-[var(--primary)]">
              View industry page
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-[var(--border-subtle)] p-8">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          Your industry is not listed yet?
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-[var(--text-muted)]">
          The same system works for other local services: a clear website,
          instant enquiry response, booking reminders and review automation.
          Start with the{" "}
          <Link href="/gohighlevel-expert" className="font-bold text-[var(--primary)]">
            GoHighLevel service
          </Link>{" "}
          or{" "}
          <Link
            href="/wordpress-development-services"
            className="font-bold text-[var(--primary)]"
          >
            WordPress development
          </Link>
          , then book a call to map it to your trade.
        </p>
        <Link
          href="/#contact"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
        >
          Book a free call
          <ArrowRight size={16} />
        </Link>
      </div>

    {/* ── Further reading ── */}
    <section className="pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="max-w-2xl text-[var(--text-secondary)]">New here? Start with <a href="/blog/sohailworks-blog-gohighlevel-wordpress-ai-automation" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">notes on automation, websites and AI follow-up</a>. A local example: <a href="/guides/how-much-do-driving-lessons-cost-in-birmingham" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">what driving lessons cost in Birmingham</a> shows how local cost pages earn enquiries.</p>
      </div>
    </section>
    </main>
  );
}
