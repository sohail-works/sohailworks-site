import dynamic from "next/dynamic";
const Footer = dynamic(() => import("@/components/Footer"));
import { RoofingWebsiteDesignVisual } from "@/components/RoofingWebsiteDesignVisual";
import FaqAccordion from "@/components/FaqAccordion";
import {
  ArrowRight,
  BellRing,
  Bot,
  Building2,
  Calculator,
  CalendarCheck,
  Camera,
  ClipboardList,
  CloudRain,
  FileText,
  Gauge,
  Hammer,
  Headphones,
  Home,
  Layers,
  ListChecks,
  MapPin,
  MessageSquareText,
  Phone,
  PhoneMissed,
  Rocket,
  Search,
  ShieldCheck,
  Star,
  Workflow,
  Wrench,
} from "lucide-react";

export const metadata = {
  title:
    "Roofing Website Design With GoHighLevel Lead Follow-Up | SohailWorks",
  description:
    "Roofing website design for US and UK roofing companies, with GoHighLevel follow-up for missed calls, inspections, estimates and reviews.",
  alternates: {
    canonical: "https://www.sohailworks.com/roofing-website-design",
  },
  openGraph: {
    title:
      "Roofing Website Design With GoHighLevel Lead Follow-Up | SohailWorks",
    description:
      "A roofing website that turns enquiries into booked inspections, with GoHighLevel follow-up behind every form, call and estimate.",
    url: "https://www.sohailworks.com/roofing-website-design",
    siteName: "SohailWorks",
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
  twitter: {
    card: "summary_large_image",
    title:
      "Roofing Website Design With GoHighLevel Lead Follow-Up | SohailWorks",
    description:
      "A roofing website that turns enquiries into booked inspections, with GoHighLevel follow-up behind every form, call and estimate.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

// ─── ─── FAQ ─── ───
const ROOFING_FAQS = [
  {
    q: "What does a roofing website need to book more inspections?",
    a: "Clear service pages for repair, replacement and storm damage, area pages for the towns you serve, a short inspection form, click to call on mobile, and real proof such as reviews, licence or insurance details and job photos. Behind the website, every enquiry needs an instant reply and a follow-up sequence, which is where GoHighLevel comes in.",
  },
  {
    q: "How much does roofing website design cost?",
    a: "It depends on the number of service and area pages, how much content and photography you already have, and how much GoHighLevel automation you need. Tell me about your company on a free call and I will give you a fixed quote before we start, no hourly billing.",
  },
  {
    q: "Can you redesign my roofing website without losing rankings?",
    a: "Yes. I check which pages already get traffic, keep the URLs that work, redirect the ones that change, and carry over your titles, headings and local details. The redesign improves speed and enquiries without throwing away the search visibility you already have.",
  },
  {
    q: "Is GoHighLevel a roofing CRM?",
    a: "GoHighLevel handles the sales side: lead capture, missed-call text back, inspection booking, estimate follow-up, review requests and a pipeline. It is not roofing production software. Measurements, scopes, material orders and crew scheduling still belong in tools like JobNimbus, AccuLynx or Roofr.",
  },
  {
    q: "Who owns the website and the data?",
    a: "You do. The domain, website, content and customer data belong to your company. I build on accounts you control, and I hand over logins and training at launch so you are never locked in.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Roofing Website Design With GoHighLevel Lead Follow-Up",
    description:
      "Roofing website design for US and UK roofing companies, with GoHighLevel follow-up for missed calls, inspections, estimates and reviews.",
    url: "https://www.sohailworks.com/roofing-website-design",
    serviceType: "Roofing Website Design and GoHighLevel Lead Follow-Up",
    provider: {
      "@type": "Person",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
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
        name: "Roofing Website Design",
        item: "https://www.sohailworks.com/roofing-website-design",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ROOFING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  },
];

// ─── ─── Problems ─── ───
const ROOFING_PROBLEMS = [
  {
    icon: PhoneMissed,
    title: "Calls get missed on the roof",
    desc: "Your crew is working, the phone rings out, and the homeowner calls the next roofer. A missed call with no reply is a job handed to a competitor.",
  },
  {
    icon: FileText,
    title: "Estimates go quiet",
    desc: "You inspect, you quote, then nothing. Without a follow-up sequence, good estimates sit in inboxes while another company stays in touch and wins the work.",
  },
  {
    icon: Layers,
    title: "One page for every service",
    desc: "Repair, replacement, storm damage and metal roofing are different searches with different buyers. One generic services page answers none of them properly.",
  },
  {
    icon: Gauge,
    title: "Slow and hard to use on phones",
    desc: "Most roofing enquiries start on a phone, often with water coming through a ceiling. If the number is buried and pages load slowly, people leave.",
  },
  {
    icon: Star,
    title: "Proof is missing",
    desc: "No reviews near the quote button, no licence or insurance details, stock photos instead of real jobs. Homeowners cannot tell why they should trust you.",
  },
  {
    icon: MapPin,
    title: "No area pages",
    desc: "You serve ten towns but your website names none of them. Local searches go to roofers whose pages actually mention the place.",
  },
];

// ─── ─── Website includes ─── ───
const WEBSITE_INCLUDES = [
  {
    icon: Wrench,
    title: "Service pages that match searches",
    desc: "Roof repair, roof replacement, inspections, storm damage, metal roofing and commercial roofing, each with its own page, photos and quote path.",
  },
  {
    icon: MapPin,
    title: "Area pages with local detail",
    desc: "Pages for the towns you serve, written with real local detail, not the same text with the place name swapped.",
  },
  {
    icon: ClipboardList,
    title: "Short inspection form",
    desc: "Name, phone, address and one line about the problem. Short forms get completed. Long forms cost you bookings.",
  },
  {
    icon: Phone,
    title: "Click to call everywhere",
    desc: "Your number stays visible on mobile, with a sticky call button, so an urgent leak is one tap from a conversation.",
  },
  {
    icon: Camera,
    title: "Real job galleries",
    desc: "Before and after photos from your own work, organised by service, with reviews beside every quote button.",
  },
  {
    icon: Gauge,
    title: "Fast on phones",
    desc: "Built for speed first, because a slow roofing website loses the enquiry before your follow-up system ever sees it.",
  },
];

// ─── ─── GoHighLevel system ─── ───
const GHL_SYSTEM = [
  {
    icon: MessageSquareText,
    title: "Missed-call text back",
    desc: "When a call is missed, GoHighLevel texts the caller straight away, so the conversation starts even while your crew is on a roof.",
  },
  {
    icon: BellRing,
    title: "Instant enquiry reply",
    desc: "Form and ad enquiries get an immediate text and email reply, then a follow-up sequence until someone on your team picks it up.",
  },
  {
    icon: CalendarCheck,
    title: "Inspection booking and reminders",
    desc: "Homeowners book an inspection slot from your website, and reminders cut down no-shows for you and your estimator.",
  },
  {
    icon: FileText,
    title: "Estimate follow-up",
    desc: "After an estimate is sent, automatic messages check in politely until the homeowner says yes, no, or not yet.",
  },
  {
    icon: Star,
    title: "Review requests",
    desc: "When a job is marked complete, the customer gets a review request while the good experience is still fresh.",
  },
  {
    icon: Workflow,
    title: "One pipeline for every job",
    desc: "New Lead, Inspection Booked, Estimate Sent, Signed, Complete, Review Requested. You always know what needs attention today.",
  },
];

// ─── ─── Process ─── ───
const HOW_STEPS = [
  {
    icon: Search,
    num: "01",
    title: "Audit",
    desc: "I review your current website, enquiries and follow-up to find where jobs are being lost.",
  },
  {
    icon: ClipboardList,
    num: "02",
    title: "Page plan",
    desc: "You get a clear plan of service pages, area pages and the GoHighLevel system, with a fixed quote.",
  },
  {
    icon: Hammer,
    num: "03",
    title: "Build",
    desc: "I build the website and set up GoHighLevel, and you review progress at each step.",
  },
  {
    icon: Rocket,
    num: "04",
    title: "Test and launch",
    desc: "Every form, call path and automation is tested before launch, then tracking is checked from day one.",
  },
  {
    icon: Headphones,
    num: "05",
    title: "Training and support",
    desc: "I show your team how to work the pipeline and stay available after launch for fixes and updates.",
  },
];

// ─── ─── Cost factors ─── ───
const COST_FACTORS = [
  {
    title: "Pages",
    desc: "How many service pages and area pages your company needs.",
  },
  {
    title: "Content and photos",
    desc: "What you already have, and what needs writing or organising.",
  },
  {
    title: "GoHighLevel scope",
    desc: "Which automations you need, from missed-call text back to full estimate follow-up.",
  },
  {
    title: "Redesign or new build",
    desc: "Whether we are improving a site with rankings to protect, or starting fresh.",
  },
];

// ─── ─── Related guides ─── ───
const RELATED_GUIDES = [
  {
    icon: PhoneMissed,
    title: "GoHighLevel Missed-Call Text-Back: How to Set It Up",
    desc: "Never lose a lead to a missed call again. Five steps to set it up.",
    href: "https://www.sohailworks.com/guides/gohighlevel-missed-call-text-back",
  },
  {
    icon: MapPin,
    title: "WordPress Local SEO: Rank in Your Town",
    desc: "The local basics that help a service business show up where its customers search.",
    href: "https://www.sohailworks.com/guides/wordpress-local-seo",
  },
  {
    icon: Bot,
    title: "AI Receptionist for Small Business",
    desc: "How an AI receptionist answers enquiries and books appointments while you work.",
    href: "https://www.sohailworks.com/blog/ai-receptionist-for-small-business",
  },
  {
    icon: Calculator,
    title: "GoHighLevel Setup Cost: What to Budget",
    desc: "What a proper GoHighLevel setup involves and what drives the price.",
    href: "https://www.sohailworks.com/guides/gohighlevel-setup-cost",
  },
  {
    icon: ListChecks,
    title: "How to Hire a GoHighLevel Expert: A Checklist",
    desc: "Five questions to ask before you hire anyone, and the red flags to avoid.",
    href: "https://www.sohailworks.com/guides/how-to-hire-a-gohighlevel-expert",
  },
  {
    icon: ShieldCheck,
    title: "WordPress or GoHighLevel: Which Fits Your Business?",
    desc: "An honest comparison for owners deciding where their website should live.",
    href: "https://www.sohailworks.com/guides/wordpress-or-gohighlevel",
  },
];

export default function RoofingWebsiteDesignPage() {
  return (
    <>
      <main className="m-10 mx-auto w-full lg:max-w-7xl">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* ── Hero ── */}
        <section className="relative overflow-hidden">
          <div className="m-8 grid grid-cols-1 items-center gap-12 text-center md:mt-18 md:grid-cols-2 md:text-left 2xl:mt-32">
            <div className="space-y-6">
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 md:mx-0">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <span className="whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-normal text-[var(--primary)] md:text-xs md:tracking-widest">
                  Roofing Website Design | GoHighLevel Follow-Up
                </span>
              </div>

              <h1 className="text-center font-display text-4xl font-semibold capitalize leading-snug md:text-left md:text-6xl md:font-normal md:leading-tight">
                Roofing Website Design With GoHighLevel Lead Follow-Up
              </h1>

              <div className="mx-auto h-[3px] w-32 rounded-full bg-gradient-brand md:mx-0"></div>

              <p className="mx-auto max-w-[600px] text-base text-[var(--text-secondary)] md:mx-0 md:text-lg">
                I build roofing websites for US and UK roofing companies,
                with a GoHighLevel system behind them that replies to every
                enquiry, books inspections, follows up estimates and asks for
                reviews. Most roofing companies do not lose jobs on price.
                They lose them on slow replies, missed calls and estimates
                nobody chases. This page is about fixing both halves: a
                website that turns visitors into inspection requests, and
                follow-up that stops those requests going cold.
              </p>

              <div className="flex justify-center gap-4 md:justify-start">
                <a
                  href="https://cal.com/sohail-qeijwg/book-a-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[var(--secondary)] px-5 py-4 text-xs font-medium text-white transition-all hover:-translate-y-1 hover:bg-[var(--secondary-hover)] active:-translate-y-1 active:bg-[var(--secondary-hover)] active:scale-95 md:px-6 md:py-3 md:text-base"
                >
                  Book a Free Call
                </a>
                <a
                  href="https://wa.me/447512281222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[var(--border-default)] px-5 py-4 text-xs font-medium text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--primary)] active:-translate-y-1 active:border-[var(--primary)] active:text-[var(--primary)] md:px-6 md:py-3 md:text-base"
                >
                  WhatsApp Me
                </a>
              </div>
            </div>

            <div
              className="svc-item relative flex items-center justify-center"
              data-state="active"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <RoofingWebsiteDesignVisual />
            </div>
          </div>
        </section>

        {/* ── Problems ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHERE ROOFING JOBS GET LOST
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Why Roofing Websites Fail to Book Inspections
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              If any of these sound familiar, your website is costing you
              jobs, not winning them.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ROOFING_PROBLEMS.map((problem) => (
                <div
                  key={problem.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.30)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#6E73BE]/10 blur-xl transition-all duration-[350ms] group-hover:bg-[#6E73BE]/25"></div>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 rounded-l-xl bg-[var(--primary)] transition-transform duration-[350ms] group-hover:scale-y-100"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] transition-colors duration-[350ms] group-hover:bg-[var(--primary)] group-hover:text-white">
                    <problem.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                    {problem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {problem.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Website includes ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT I BUILD / ROOFING WEBSITES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Your Roofing Website Includes
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              Websites for roofing companies have one job: turn a homeowner
              with a roof problem into a booked inspection. I build them on{" "}
              <a
                href="https://www.sohailworks.com/wordpress-development-services"
                className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                WordPress
              </a>{" "}
              so you own the site and can update it, with tracking on calls
              and forms from launch so you know which pages bring work.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WEBSITE_INCLUDES.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.30)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#6E73BE]/10 blur-xl transition-all duration-[350ms] group-hover:bg-[#6E73BE]/25"></div>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 rounded-l-xl bg-[var(--primary)] transition-transform duration-[350ms] group-hover:scale-y-100"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] transition-colors duration-[350ms] group-hover:bg-[var(--primary)] group-hover:text-white">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GoHighLevel system ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE FOLLOW-UP SYSTEM
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel Lead Follow-Up for Roofers
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              A website on its own still leaks jobs. As a{" "}
              <a
                href="https://www.sohailworks.com/gohighlevel-expert"
                className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                GoHighLevel expert
              </a>
              , I connect your roofing website to GoHighLevel so every call,
              form and estimate gets followed up automatically. I do not sell
              roofing leads. I build the system that stops your own enquiries
              going cold.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GHL_SYSTEM.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.30)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#6E73BE]/10 blur-xl transition-all duration-[350ms] group-hover:bg-[#6E73BE]/25"></div>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 rounded-l-xl bg-[var(--primary)] transition-transform duration-[350ms] group-hover:scale-y-100"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] transition-colors duration-[350ms] group-hover:bg-[var(--primary)] group-hover:text-white">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Storm and CRM ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              STORM WORK AND CRM, HONESTLY
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Storm Damage Pages and Roofing CRM Limits
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <CloudRain className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  A separate path for storm and insurance work
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  A homeowner with storm damage is not shopping the same way
                  as someone planning a replacement. I give storm and
                  emergency work its own pages and form path, with clear next
                  steps: what happens at inspection, what photos to take, and
                  how the insurance process usually runs. No promises about
                  claim outcomes, just a clear path that gets the inspection
                  booked while other roofers are still returning calls.
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Building2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  GoHighLevel is not roofing production software
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  If you search for the best CRM for roofing companies, you
                  will find JobNimbus, AccuLynx and Roofr. Those tools handle
                  measurements, scopes, material orders and production.
                  GoHighLevel handles the sales side: capturing enquiries,
                  booking inspections, chasing estimates and asking for
                  reviews. Many roofing companies need both, and I will tell
                  you plainly where GoHighLevel stops. Need only the CRM
                  side set up? See my{" "}
                  <a
                    href="https://www.sohailworks.com/crm-consultant"
                    className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
                  >
                    CRM consultant services
                  </a>
                  .
                </p>
              </div>
            </div>
            <p className="mt-8 max-w-2xl text-[var(--text-secondary)]">
              One more honest note on search. This page leads with your
              website and follow-up system because that is what turns
              enquiries into booked jobs first. Local SEO, your Google
              Business Profile and reviews support it, and I build the site
              so that work has solid pages to land on. I do not guarantee
              rankings, and you should be careful with anyone who does.
            </p>
          </div>
        </section>

        {/* ── Process ── */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              HOW WE WORK
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How We Work Together
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Share your requirements on a free call and I&apos;ll give you a
              fixed quote before we start, no hourly billing.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {HOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#6E73BE]/10 blur-xl transition-all duration-300 group-hover:bg-[#6E73BE]/25"></div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#6E73BE]/30 bg-[#6E73BE]/10 text-[#6E73BE] transition-transform duration-300 group-hover:scale-110">
                      <step.icon className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                        {step.num}
                      </p>
                      <p className="text-base font-medium text-[var(--text-primary)]">
                        {step.title}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Cost factors ── */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              COST
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Roofing Website Design Costs Depends On
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              I do not publish a made-up price for a build I have not seen.
              Your fixed quote depends on four things, and you get it in
              writing before any work starts.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COST_FACTORS.map((factor) => (
                <div
                  key={factor.title}
                  className="rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {factor.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {factor.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Related guides ── */}
        <section className="pb-24 pt-4">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              RELATED GUIDES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Read before you decide
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Short guides that answer the questions roofing owners ask
              before hiring website and follow-up help.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RELATED_GUIDES.map((guide) => (
                <div
                  key={guide.title}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.30)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#6E73BE]/10 blur-xl transition-all duration-[350ms] group-hover:bg-[#6E73BE]/25"></div>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 rounded-l-xl bg-[var(--primary)] transition-transform duration-[350ms] group-hover:scale-y-100"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] transition-colors duration-[350ms] group-hover:bg-[var(--primary)] group-hover:text-white">
                    <guide.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                    {guide.title}
                  </h3>
                  <p className="mt-1 flex-1 text-sm text-[var(--text-secondary)]">
                    {guide.desc}
                  </p>
                  <a
                    href={guide.href}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Read the guide
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <p className="mx-auto max-w-6xl px-6 pb-8 text-[var(--text-secondary)]">
          Also run an HVAC company? See my{" "}
          <a href="https://www.sohailworks.com/hvac-website-design" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">
            HVAC website design page
          </a>
          . Also run a plumbing company? See my{" "}
          <a href="https://www.sohailworks.com/plumbing-website-design" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">
            plumbing website design page
          </a>
          .
        </p>

        {/* ── FAQ ── */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Roofing Website Design Questions, Answered
            </h2>
            <div className="mt-12">
              <FaqAccordion faqs={ROOFING_FAQS} />
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
              <Home className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Ready for a roofing website that follows up?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me about your roofing company and I will send a clear
              plan, timeline and fixed quote. You can also use the{" "}
              <a
                href="https://www.sohailworks.com/#contact"
                className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                contact form
              </a>{" "}
              if you prefer writing it down.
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

        {/* ── Further reading ── */}
        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="max-w-2xl text-[var(--text-secondary)]">Already using field service software? See <a href="/guides/gohighlevel-vs-jobber" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">how follow-up tools compare with scheduling apps</a>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
