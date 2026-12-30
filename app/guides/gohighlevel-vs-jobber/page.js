// CTR update held
// Route unchanged
// Approval before publish

import dynamic from "next/dynamic";
import { GHLvsJobberVisual } from "@/components/GHLvsJobberVisual";
import FaqAccordion from "@/components/FaqAccordion";
import { LeadLink } from "@/components/LeadLink";
import {
  Scale,
  Phone,
  Workflow,
  Star,
  CalendarCheck,
  Receipt,
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  title: "GoHighLevel vs Jobber 2027: Pricing, Verdict | SohailWorks",
  description:
    "GoHighLevel vs Jobber: $97/mo follow-up vs $29/mo yearly scheduling. Compare Housecall Pro and verdict.",
  alternates: {
    canonical: "https://www.sohailworks.com/guides/gohighlevel-vs-jobber",
  },
  openGraph: {
    title: "GoHighLevel vs Jobber 2027: Pricing, Verdict | SohailWorks",
    description:
      "GoHighLevel vs Jobber: $97/mo follow-up vs $29/mo yearly scheduling. Compare Housecall Pro and verdict.",
    url: "https://www.sohailworks.com/guides/gohighlevel-vs-jobber",
    siteName: "SohailWorks",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "GoHighLevel vs Jobber 2027: Pricing, Verdict | SohailWorks",
    description:
      "GoHighLevel vs Jobber: $97/mo follow-up vs $29/mo yearly scheduling. Compare Housecall Pro and verdict.",
  },
};

const GUIDE_FAQS = [
  {
    q: "Is GoHighLevel better than Jobber?",
    a: "GoHighLevel is better for winning work: missed-call text-back, lead follow-up, funnels and review requests. Jobber and Housecall Pro are better for running work: scheduling, dispatch, quotes, invoices and payments. Pick by your bottleneck, or run both.",
  },
  {
    q: "What can I use to follow up with leads if I don't have a CRM?",
    a: "For a handful of leads, use a spreadsheet with contact details, source, status and next follow-up date, plus phone reminders. When follow-up needs to happen automatically by text and email, use GoHighLevel for the pipeline, lead follow up, missed-call text-back and review requests.",
  },
  {
    q: "How much do GoHighLevel, Jobber and Housecall Pro cost?",
    a: "Checked on 29 December 2026, GoHighLevel Starter is $97 a month plus usage. Jobber Core is $29 a month billed yearly or $49 month to month for one user. Housecall Pro Basic is $59 a month billed yearly or $79 month to month for one user.",
  },
  {
    q: "Do I need to replace Jobber or Housecall Pro to use GoHighLevel?",
    a: "No. Run GoHighLevel beside Jobber or Housecall Pro: GoHighLevel owns lead follow-up, and the field service tool owns scheduling and invoicing. Jobber also has a native two-way client sync with GoHighLevel.",
  },
  {
    q: "Can GoHighLevel replace Jobber or Housecall Pro?",
    a: "Only for simple operations. GoHighLevel has calendars, estimates, invoices and payments, but Jobber and Housecall Pro are stronger for crew scheduling, dispatch and job management.",
  },
  {
    q: "Which one should I pick first?",
    a: "If leads go cold, start with GoHighLevel. If scheduling and invoicing are the mess, start with Jobber or Housecall Pro. If both leak, run both and give each tool one clear job.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "GoHighLevel vs Jobber 2027: Pricing and Verdict",
    description:
      "GoHighLevel vs Jobber: $97/mo follow-up vs $29/mo yearly scheduling. Compare Housecall Pro and verdict.",
    author: {
      "@type": "Person",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
    },
    publisher: {
      "@type": "Person",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
    },
    mainEntityOfPage:
      "https://www.sohailworks.com/guides/gohighlevel-vs-jobber",
    dateModified: "2026-12-30",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.sohailworks.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "GoHighLevel Expert",
        item: "https://www.sohailworks.com/gohighlevel-expert",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "GoHighLevel vs Jobber and Housecall Pro",
        item: "https://www.sohailworks.com/guides/gohighlevel-vs-jobber",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GUIDE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  },
];

// Page data
const WHAT_EACH_DOES = [
  {
    icon: Phone,
    num: "01",
    title: "GoHighLevel: the missed call gets a text back",
    desc: "When a call is missed at 7pm, GoHighLevel can text the caller back automatically and log them as a lead. That is the job it is built for: catching the lead before it calls someone else.",
    good: "GoHighLevel does this best: the reply that goes out while you are still on the job.",
  },
  {
    icon: Workflow,
    num: "02",
    title: "GoHighLevel: follow-up that runs by itself",
    desc: "Workflows can chase leads by text and email until they reply or book. No spreadsheet, no sticky notes, no remembering to call back. The pipeline shows you every lead and where it sits.",
    good: "GoHighLevel does this best: follow-up that never depends on your memory.",
  },
  {
    icon: Star,
    num: "03",
    title: "GoHighLevel: reviews get asked for",
    desc: "After the job is done, GoHighLevel asks for the review automatically, while the customer is still happy. Reviews build up without you having to remember to ask.",
    good: "GoHighLevel does this best: the review request that goes out on time, every time.",
  },
  {
    icon: CalendarCheck,
    num: "04",
    title: "Jobber and Housecall Pro: scheduling",
    desc: "Jobber and Housecall Pro are built for the job itself: who goes where, at what time, with what equipment. Scheduling, dispatch and the day plan live here.",
    good: "Jobber and Housecall Pro do this best: the schedule that keeps the team on track.",
  },
  {
    icon: Receipt,
    num: "05",
    title: "Jobber and Housecall Pro: invoicing",
    desc: "Quotes, invoices and payments for the job are what Jobber and Housecall Pro are built for. The job is done, the invoice goes out, the payment comes in.",
    good: "Jobber and Housecall Pro do this best: invoicing that follows the job, not the lead.",
  },
];

const WHEN_TO_USE = [
  {
    icon: Scale,
    num: "01",
    title: "Use GoHighLevel alone",
    desc: "Your jobs are simple, your team is small, and scheduling already works fine on a calendar. What is broken is the follow-up: missed calls, cold leads, no reviews. GoHighLevel alone fixes that.",
  },
  {
    icon: Workflow,
    num: "02",
    title: "Run both together",
    desc: "Jobber or Housecall Pro already runs your scheduling and invoicing well, and you do not want to move it. Add GoHighLevel next to it for missed calls, follow-up and reviews. Most growing owners end up here.",
  },
  {
    icon: CalendarCheck,
    num: "03",
    title: "Keep Jobber or Housecall Pro only",
    desc: "Your leads already get answered and followed up, and scheduling is the only mess. Fix the schedule first. When missed calls start costing you jobs, add GoHighLevel then.",
  },
];

const CHECK_BEFORE_SWITCH = [
  {
    num: "1",
    title: "Your contacts move cleanly",
    desc: "With Jobber, the native integration syncs client details both ways. The historic import runs once from a start date you choose, so pick that date carefully.",
  },
  {
    num: "2",
    title: "Your pipelines match how you work",
    desc: "The new pipeline should follow how your business actually works, not how the old tool was set up.",
  },
  {
    num: "3",
    title: "Your follow-up keeps running",
    desc: "The missed-call text-back and follow-up sequences are live before anything old is switched off. Decide which tool owns quote follow-up so customers do not get duplicate texts.",
  },
  {
    num: "4",
    title: "Your team knows where leads sit",
    desc: "Everyone who answers the phone can see the pipeline, the texts sent, and what needs a reply.",
  },
];

const PLUMBER_EXAMPLE_STEPS = [
  {
    title: "Missed call",
    desc: "Create or update one enquiry in the pipeline and assign a callback to the office, with an owner on every card.",
  },
  {
    title: "Follow-up",
    desc: "Notify the owner. If a reply by text is appropriate, ask for the job type and area. Repeat calls update the existing task instead of creating duplicates.",
  },
  {
    title: "Reply or booking",
    desc: "A reply stops the automated reminders. The office confirms urgent requests directly and keeps booked work in the existing scheduler.",
  },
];

const COMPARISON_ROWS = [
  {
    label: "Best for",
    gohighlevel: "Winning leads and following up",
    jobber: "Running scheduled jobs",
    housecall: "Running field service teams",
  },
  {
    label: "Starting price",
    gohighlevel: "$97/mo Starter, plus usage",
    jobber: "$29/mo Core billed yearly, 1 user",
    housecall: "$59/mo Basic billed yearly, 1 user",
  },
  {
    label: "Month to month",
    gohighlevel: "$97/mo Starter, plus usage",
    jobber: "$49/mo Core, 1 user",
    housecall: "$79/mo Basic, 1 user",
  },
  {
    label: "Users",
    gohighlevel: "Unlimited contacts and users",
    jobber: "1 on Core; extra users $29/mo each",
    housecall: "1 on Basic, 5 on Essentials, 8 on MAX",
  },
  {
    label: "Lead follow-up",
    gohighlevel: "Missed-call text-back, workflows and pipeline",
    jobber: "Quote follow-up from Connect; two-way SMS on Grow",
    housecall: "Online booking and review management",
  },
  {
    label: "Scheduling and dispatch",
    gohighlevel: "Booking calendars",
    jobber: "Job scheduling and crew management",
    housecall: "Scheduling and dispatch on Basic",
  },
  {
    label: "Quotes and invoices",
    gohighlevel: "Estimates, invoices and payments",
    jobber: "Quotes, invoices and online payments",
    housecall: "Estimates, invoicing and payments",
  },
  {
    label: "Reviews",
    gohighlevel: "Review requests and reputation management",
    jobber: "Marketing Tools add-on, $99/mo",
    housecall: "Review management on Basic",
  },
  {
    label: "Funnels and landing pages",
    gohighlevel: "Built in",
    jobber: "Website and online booking",
    housecall: "Online booking",
  },
];

export default function GoHighLevelVsJobberPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="m-10 mx-auto w-full lg:max-w-7xl">
        {/* Hero */}
        <section className="relative pb-16 pt-8">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                GUIDES / GOHIGHLEVEL
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                GoHighLevel vs Jobber and Housecall Pro
              </h1>
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                By Sohail Ashraf · Updated 29 December 2026
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                In GoHighLevel vs Jobber, GoHighLevel wins the lead and
                Jobber runs the job. Housecall Pro sits on the same
                operations side as Jobber: scheduling, dispatch, quotes,
                invoices and payments. If missed calls and slow follow-up
                cost you work, start with GoHighLevel; if the schedule is
                the mess, start with Jobber or Housecall Pro.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                No CRM yet? A spreadsheet and phone reminders can handle a
                handful of leads. When follow-up needs to happen by itself,
                use GoHighLevel for the pipeline, lead follow up,{" "}
                <a
                  href="/guides/gohighlevel-missed-call-text-back"
                  className="font-medium text-[var(--primary)] underline"
                >
                  missed call text back setup
                </a>{" "}
                and review requests. The pricing and verdict below show when
                one tool is enough and when running both makes sense.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <GHLvsJobberVisual />
            </div>
          </div>
        </section>


        {/* Quick comparison */}
        <section id="comparison" className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              QUICK COMPARISON
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel vs Jobber at a Glance
            </h2>
            <p className="mt-4 max-w-3xl text-[var(--text-secondary)]">
              GoHighLevel is the follow-up system. Jobber and Housecall Pro
              are field service systems. I checked each vendor pricing page
              on 29 December 2026 before writing the prices below.
            </p>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <thead className="bg-black/[0.04] dark:bg-white/[0.04]">
                  <tr>
                    <th className="border-b border-black/10 p-4 font-semibold text-[var(--text-primary)] dark:border-white/10">
                      Compare
                    </th>
                    <th className="border-b border-black/10 p-4 font-semibold text-[var(--text-primary)] dark:border-white/10">
                      GoHighLevel
                    </th>
                    <th className="border-b border-black/10 p-4 font-semibold text-[var(--text-primary)] dark:border-white/10">
                      Jobber
                    </th>
                    <th className="border-b border-black/10 p-4 font-semibold text-[var(--text-primary)] dark:border-white/10">
                      Housecall Pro
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label}>
                      <th className="border-b border-black/10 p-4 font-medium text-[var(--text-primary)] dark:border-white/10">
                        {row.label}
                      </th>
                      <td className="border-b border-black/10 p-4 text-[var(--text-secondary)] dark:border-white/10">
                        {row.gohighlevel}
                      </td>
                      <td className="border-b border-black/10 p-4 text-[var(--text-secondary)] dark:border-white/10">
                        {row.jobber}
                      </td>
                      <td className="border-b border-black/10 p-4 text-[var(--text-secondary)] dark:border-white/10">
                        {row.housecall}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-3xl text-sm text-[var(--text-secondary)]">
              GoHighLevel usage for texts, calls and email costs extra. Check{" "}
              <a
                href="https://www.gohighlevel.com/how-much-does-go-high-level-cost"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--primary)] underline"
              >
                GoHighLevel pricing
              </a>
              ,{" "}
              <a
                href="https://www.getjobber.com/pricing/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--primary)] underline"
              >
                Jobber pricing
              </a>{" "}
              and{" "}
              <a
                href="https://www.housecallpro.com/pricing/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--primary)] underline"
              >
                Housecall Pro pricing
              </a>{" "}
              before you buy, including any trade package. For plan and usage detail, read my{" "}
              <a
                href="/guides/gohighlevel-pricing"
                className="font-medium text-[var(--primary)] underline"
              >
                GoHighLevel pricing guide
              </a>
              .
            </p>
          </div>
        </section>

        {/* Plumber missed-call example */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              EXAMPLE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How do I follow up when I miss a call on a job?
            </h2>
            <p className="mt-4 max-w-3xl text-[var(--text-secondary)]">
              Example: a plumber on a job misses a call. Use one pipeline
              for new enquiries, callbacks, estimates and booked jobs, and
              give each enquiry an owner. This is an example workflow, not
              a client result.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PLUMBER_EXAMPLE_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="h-full rounded-2xl border border-black/10 bg-black/[0.04] p-5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-4">
              <LeadLink
                path="/guides/gohighlevel-vs-jobber"
                placement="example"
                kind="call"
                label="Plan my missed-call workflow"
              />
              <a
                href="/gohighlevel-expert"
                className="font-medium text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                See the GoHighLevel setup service
              </a>
            </p>
          </div>
        </section>

        {/* Tool strengths */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT EACH TOOL DOES BEST
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Different Jobs, Different Tools
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Judge each tool by the job it was built for, not by the job
              you wish it did.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHAT_EACH_DOES.map((item) => (
                <div
                  key={item.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                        {item.num}
                      </p>
                      <p className="text-base font-medium text-[var(--text-primary)]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.desc}
                  </p>
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {item.good}
                  </p>
                </div>
              ))}
              <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60">
                <p className="text-base font-medium text-[var(--text-primary)]">
                  Not sure which one you need?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me how your business works on a free call and I will
                  tell you plainly which tool fits, and what it takes to set
                  up. See how I work on my{" "}
                  <a
                    href="/gohighlevel-expert"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel expert services
                  </a>{" "}
                  page first.
                </p>
                <div className="mt-6">
                  <a
                    href="https://cal.com/sohail-qeijwg/book-a-call"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[var(--secondary)] px-6 py-3 font-medium text-white transition-all hover:-translate-y-1 hover:bg-[var(--secondary-hover)] active:-translate-y-1 active:bg-[var(--secondary-hover)] active:scale-95"
                  >
                    Book a Free Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Choice guide */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHO SHOULD CHOOSE WHICH
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Which One Should You Choose?
            </h2>
            <p className="mt-4 max-w-3xl text-[var(--text-secondary)]">
              Choose by bottleneck, not by feature count. The right first
              tool is the one that fixes where work is leaking today.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHEN_TO_USE.map((item) => (
                <div
                  key={item.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                        {item.num}
                      </p>
                      <p className="text-base font-medium text-[var(--text-primary)]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Pricing detail */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              PRICING
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel vs Jobber Pricing
            </h2>
            <p className="mt-4 max-w-3xl text-[var(--text-secondary)]">
              In GoHighLevel vs Jobber pricing, Jobber and Housecall Pro cost less for one user. GoHighLevel
              becomes easier to justify when several people need access or
              missed follow-up is losing paid work.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  GoHighLevel
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                  <li>Starter: $97/mo, unlimited users</li>
                  <li>Unlimited: $297/mo, unlimited users</li>
                  <li>Founder: $497/mo, unlimited users</li>
                  <li>Budget separately for texts, calls and email</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Jobber
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                  <li>Core: $29/mo billed yearly, $49 month to month</li>
                  <li>Connect: $99/mo billed yearly, $139 month to month</li>
                  <li>Grow: $149/mo billed yearly, $199 month to month</li>
                  <li>Extra users: $29/mo each</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Housecall Pro
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                  <li>Basic: $59/mo billed yearly, $79 month to month</li>
                  <li>Essentials: $149/mo billed yearly, $189 month to month</li>
                  <li>MAX: $299/mo billed yearly, $329 month to month</li>
                  <li>Plans include 1, 5 and 8 users</li>
                </ul>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-[var(--text-secondary)]">
              Running GoHighLevel Starter with Jobber Core starts at $126/mo
              before GoHighLevel usage, taxes and add-ons, using Jobber
              annual billing. With Housecall Pro Basic on annual billing, the
              pair starts at $156/mo before usage, taxes and add-ons.
            </p>
          </div>
        </section>

        {/* Running both */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              RUNNING BOTH
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How to Run Both Without Duplicate Messages
            </h2>
            <p className="mt-4 max-w-3xl text-[var(--text-secondary)]">
              Give each stage one owner. GoHighLevel owns the lead until the
              job is won, then Jobber or Housecall Pro owns scheduling,
              invoicing and payment.
            </p>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <li className="rounded-2xl border border-black/10 p-5 text-[var(--text-secondary)] dark:border-white/10">
                <strong className="text-[var(--text-primary)]">1. Capture:</strong>{" "}
                Send calls, forms and messages into one GoHighLevel pipeline.
              </li>
              <li className="rounded-2xl border border-black/10 p-5 text-[var(--text-secondary)] dark:border-white/10">
                <strong className="text-[var(--text-primary)]">2. Follow up:</strong>{" "}
                Let GoHighLevel chase unanswered leads and open quotes.
              </li>
              <li className="rounded-2xl border border-black/10 p-5 text-[var(--text-secondary)] dark:border-white/10">
                <strong className="text-[var(--text-primary)]">3. Run the job:</strong>{" "}
                Schedule, dispatch, invoice and collect payment in Jobber or
                Housecall Pro.
              </li>
              <li className="rounded-2xl border border-black/10 p-5 text-[var(--text-secondary)] dark:border-white/10">
                <strong className="text-[var(--text-primary)]">4. Ask once:</strong>{" "}
                Choose one tool for review requests so customers are not
                asked twice.
              </li>
            </ol>
            <p className="mt-6 max-w-3xl text-[var(--text-secondary)]">
              Jobber has a native two-way client sync with GoHighLevel for
              names, contact details, lead source and tags. It does not sync
              Jobber custom fields, notes or attachments, so keep operational
              job notes in Jobber.
            </p>
          </div>
        </section>


        {/* Tool limits */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              LIMITS TO KNOW
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Where Each Tool Falls Short
            </h2>
            <p className="mt-4 max-w-3xl text-[var(--text-secondary)]">
              No tool wins every part of the business. The weak point matters
              because it decides whether one subscription is enough.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  GoHighLevel
                </h3>
                <p className="mt-4 text-sm text-[var(--text-secondary)]">
                  Calendars, estimates and invoices help simple operations,
                  but GoHighLevel is not the first choice for crew dispatch,
                  route planning and day-to-day job management. Teams with
                  several crews usually still need a field service tool.
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Jobber
                </h3>
                <p className="mt-4 text-sm text-[var(--text-secondary)]">
                  Follow-up depth depends on plan and add-ons. Quote and
                  invoice follow-up starts on Connect, two-way SMS is listed
                  on Grow, and Marketing Tools and Pipeline are paid add-ons.
                  Check the full bill before comparing it with GoHighLevel.
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Housecall Pro
                </h3>
                <p className="mt-4 text-sm text-[var(--text-secondary)]">
                  Pricing follows team size: Basic includes 1 user,
                  Essentials includes 5 and MAX includes 8. Extra MAX users
                  cost $35/mo each, and open API access is listed on MAX, so
                  growth and integrations can move you up a tier.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Switch checks */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              BEFORE YOU SWITCH
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Should You Check Before You Switch?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A move is only finished when nothing is lost and nothing stops
              working on the way over.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CHECK_BEFORE_SWITCH.map((step) => (
                <div
                  key={step.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
                >
                  <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {step.num}
                  </p>
                  <p className="mt-2 text-base font-medium text-[var(--text-primary)]">
                    {step.title}
                  </p>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-12">
              <FaqAccordion faqs={GUIDE_FAQS} />
            </div>
          </div>
        </section>

        {/* Final verdict */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Final Verdict: Fix the Bigger Leak First
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              If leads go cold, fix follow-up first. If jobs are hard to
              schedule and invoice, fix operations first. Tell me about your
              business and I will send a clear plan, timeline and price.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm text-[var(--text-secondary)]">
              Still deciding where your website belongs? Compare{" "}
              <a
                href="/guides/wordpress-or-gohighlevel"
                className="font-medium text-[var(--primary)] underline"
              >
                WordPress or GoHighLevel
              </a>{" "}
              before you rebuild anything.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <a
                href="https://cal.com/sohail-qeijwg/book-a-call"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[var(--secondary)] px-6 py-3 font-medium text-white transition-all hover:-translate-y-1 hover:bg-[var(--secondary-hover)] active:-translate-y-1 active:bg-[var(--secondary-hover)] active:scale-95"
              >
                Book a Free Call
              </a>
              <a
                href="https://wa.me/447512281222"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[var(--border-default)] px-6 py-3 font-medium text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--primary)] active:-translate-y-1 active:border-[var(--primary)] active:text-[var(--primary)]"
              >
                WhatsApp Me
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
