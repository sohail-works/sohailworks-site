import dynamic from "next/dynamic";
const Footer = dynamic(() => import("@/components/Footer"));
import { HvacWebsiteDesignVisual } from "@/components/HvacWebsiteDesignVisual";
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
  ThermometerSun,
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
    "HVAC Website Design With GoHighLevel Lead Follow-Up | SohailWorks",
  description:
    "HVAC website design for US and UK heating and cooling companies, with GoHighLevel follow-up for missed calls, service bookings, estimates and reviews.",
  alternates: {
    canonical: "https://www.sohailworks.com/hvac-website-design",
  },
  openGraph: {
    title:
      "HVAC Website Design With GoHighLevel Lead Follow-Up | SohailWorks",
    description:
      "An HVAC website that turns enquiries into booked service calls, with GoHighLevel follow-up behind every form, call and estimate.",
    url: "https://www.sohailworks.com/hvac-website-design",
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
      "HVAC Website Design With GoHighLevel Lead Follow-Up | SohailWorks",
    description:
      "An HVAC website that turns enquiries into booked service calls, with GoHighLevel follow-up behind every form, call and estimate.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

// ─── ─── FAQ ─── ───
const HVAC_FAQS = [
  {
    q: "What does an HVAC website need to book more service calls?",
    a: "A tap-to-call number on every page, separate pages for AC repair, heating repair, replacement and maintenance plans, service area pages, financing on replacement pages, real reviews and licence details near the booking button, and a short request form. Behind the website, every missed call and form needs an instant reply and follow-up, which is where GoHighLevel comes in.",
  },
  {
    q: "How much does HVAC website design cost?",
    a: "It depends on the number of service and area pages, how much content and photography you already have, and how much GoHighLevel automation you need. Tell me about your company on a free call and I will give you a fixed quote before we start, no hourly billing.",
  },
  {
    q: "Can you redesign my HVAC website without losing rankings?",
    a: "Yes. I check which pages already get traffic, keep the URLs that work, redirect the ones that change, and carry over your titles, headings and local details. The redesign improves speed and enquiries without throwing away the search visibility you already have.",
  },
  {
    q: "Is GoHighLevel an HVAC CRM? Does it replace ServiceTitan or Jobber?",
    a: "GoHighLevel handles the sales side: lead capture, missed-call text back, service booking, estimate follow-up, review requests, maintenance reminders and a pipeline. It does not replace field service software. Dispatch, routing, pricebooks and job costing still belong in tools like ServiceTitan, Housecall Pro or Jobber.",
  },
  {
    q: "Do you sell HVAC leads?",
    a: "No. I do not sell shared HVAC leads. I build your website and the GoHighLevel follow-up system so your own calls, forms and past customers turn into booked service calls instead of going cold.",
  },
  {
    q: "Who owns the website and the data?",
    a: "You do. The domain, website, content, GoHighLevel account and customer data belong to your company. I build on accounts you control, and I hand over logins and training at launch so you are never locked in.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "HVAC Website Design With GoHighLevel Lead Follow-Up",
    description:
      "HVAC website design for US and UK heating and cooling companies, with GoHighLevel follow-up for missed calls, service bookings, estimates and reviews.",
    url: "https://www.sohailworks.com/hvac-website-design",
    serviceType: "HVAC Website Design and GoHighLevel Lead Follow-Up",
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
        name: "HVAC Website Design",
        item: "https://www.sohailworks.com/hvac-website-design",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HVAC_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  },
];

// ─── ─── Problems ─── ───
const HVAC_PROBLEMS = [
  { icon: PhoneMissed, title: "Calls get missed on jobs", desc: "Your techs are working, the phone rings out, and a homeowner with no heat or no cooling calls the next HVAC company. A missed call with no reply is a booked job handed to a competitor." },
  { icon: FileText, title: "Estimates go quiet", desc: "You visit, you quote a replacement, then nothing. Without a follow-up sequence, good estimates sit in inboxes while another company stays in touch and wins the install." },
  { icon: Layers, title: "One page for every service", desc: "AC repair, furnace repair, replacement, heat pumps and maintenance plans are different searches with different buyers. One generic services page answers none of them properly." },
  { icon: Gauge, title: "Slow and hard to use on phones", desc: "Most HVAC enquiries start on a phone, often in a hot or cold house. If the number is buried and pages load slowly, people leave before they call." },
  { icon: Star, title: "Proof is missing", desc: "No reviews near the booking button, no licence or EPA 608 details, stock photos instead of real techs and installs. Homeowners cannot tell why they should trust you." },
  { icon: MapPin, title: "No service area pages", desc: "You serve ten towns but your website names none of them. Local searches go to HVAC companies whose pages actually mention the place." },
];

// ─── ─── Website includes ─── ───
const WEBSITE_INCLUDES = [
  { icon: Wrench, title: "Service pages that match searches", desc: "AC repair, AC installation, furnace repair, heating replacement, heat pumps, mini-splits and indoor air quality, each with its own page and booking path." },
  { icon: MapPin, title: "Area pages with local detail", desc: "Pages for the towns you serve, written with real local detail, not the same text with the place name swapped." },
  { icon: ClipboardList, title: "Short service request form", desc: "Name, phone, address and what is wrong. Short forms get completed. Long forms cost you bookings." },
  { icon: Phone, title: "Click to call everywhere", desc: "Your number stays visible on mobile, with emergency hours stated plainly, so a no-heat call is one tap from a conversation." },
  { icon: Camera, title: "Real techs and installs", desc: "Photos of your own team, trucks and completed installs, with reviews beside every booking button." },
  { icon: Gauge, title: "Fast on phones", desc: "Built for speed first, because a slow HVAC website loses the enquiry before your follow-up system ever sees it." },
];

// ─── ─── GoHighLevel system ─── ───
const GHL_SYSTEM = [
  { icon: MessageSquareText, title: "Missed-call text back", desc: "When a call is missed, GoHighLevel texts the caller straight away and asks if it is an emergency or routine, so the conversation starts even while your techs are on jobs." },
  { icon: BellRing, title: "Instant enquiry reply", desc: "Form and ad enquiries get an immediate text and email reply, then a follow-up sequence until someone on your team picks it up." },
  { icon: CalendarCheck, title: "Service booking and reminders", desc: "Homeowners book tune-ups and estimate visits from your website, and reminders cut down no-shows for you and your dispatcher." },
  { icon: FileText, title: "Estimate follow-up", desc: "After a replacement estimate is sent, automatic messages check in politely until the homeowner says yes, no, or not yet." },
  { icon: Star, title: "Review requests", desc: "When a job is marked complete, the customer gets a review request while the good experience is still fresh." },
  { icon: Workflow, title: "Maintenance and seasonal campaigns", desc: "Spring AC and fall furnace reminders go to past customers automatically, so slow seasons start with booked tune-ups, not empty boards." },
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
    desc: "Which automations you need, from missed-call text back to estimate and maintenance follow-up.",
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
    title: "Roofing Website Design With GoHighLevel Lead Follow-Up",
    desc: "The same website and follow-up system, built for roofing companies.",
    href: "https://www.sohailworks.com/roofing-website-design",
  },
];

export default function HvacWebsiteDesignPage() {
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
                  HVAC Website Design | GoHighLevel Follow-Up
                </span>
              </div>

              <h1 className="text-center font-display text-4xl font-semibold capitalize leading-snug md:text-left md:text-6xl md:font-normal md:leading-tight">
                HVAC Website Design With GoHighLevel Lead Follow-Up
              </h1>

              <div className="mx-auto h-[3px] w-32 rounded-full bg-gradient-brand md:mx-0"></div>

              <p className="mx-auto max-w-[600px] text-base text-[var(--text-secondary)] md:mx-0 md:text-lg">
                I build HVAC websites for US and UK heating and cooling companies,
                with a GoHighLevel system behind them that replies to every
                enquiry, books service calls, follows up estimates and asks for
                reviews. Most HVAC companies do not lose jobs on price.
                They lose them on slow replies, missed calls and estimates
                nobody chases. This page is about fixing both halves: a
                website that turns visitors into booked service calls, and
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
              <HvacWebsiteDesignVisual />
            </div>
          </div>
        </section>

        {/* ── Problems ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHERE HVAC JOBS GET LOST
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Why HVAC Websites Fail to Book Service Calls
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              If any of these sound familiar, your website is costing you
              jobs, not winning them.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {HVAC_PROBLEMS.map((problem) => (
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
              WHAT I BUILD / HVAC WEBSITES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Your HVAC Website Includes
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              Websites for HVAC companies have one job: turn a homeowner
              with no heat or no cooling into a booked service call. I build them on{" "}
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
              GoHighLevel Lead Follow-Up for HVAC Companies
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              A website on its own still leaks jobs. As a{" "}
              <a
                href="https://www.sohailworks.com/gohighlevel-expert"
                className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                GoHighLevel expert
              </a>
              , I connect your HVAC website to GoHighLevel so every call,
              form and estimate gets followed up automatically. I do not sell
              shared HVAC leads. I build the system that stops your own enquiries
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

        {/* ── Maintenance, financing, seasonal ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHERE REPEAT REVENUE COMES FROM
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Maintenance Plans, Financing and Seasonal Demand
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              Emergency calls fill this week. Maintenance plans, clear
              financing and seasonal reminders fill the quiet months. Your
              website and GoHighLevel system should sell all three, with real
              prices and terms only where you choose to publish them.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {[
                {
                  icon: CalendarCheck,
                  title: "Maintenance plan page that sells itself",
                  desc: "Price, visits per year, what is included and a signup button on one page. GoHighLevel then sends renewal and tune-up reminders before the season starts, not after your board is already full.",
                },
                {
                  icon: Calculator,
                  title: "Financing beside every replacement quote",
                  desc: "Replacement buyers compare monthly payments, not just total price. Financing options, warranty details and brands you install belong on the replacement page and inside the estimate follow-up, using your real lender terms.",
                },
                {
                  icon: ThermometerSun,
                  title: "Seasonal pages ready before demand peaks",
                  desc: "Summer cooling and winter heating searches spike fast. Service pages, Google Business Profile updates and past-customer campaigns are prepared in the shoulder season, so you are visible when homeowners start searching.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">{item.title}</h3>
                  <p className="mt-2 text-[var(--text-secondary)]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Lead generation and marketing ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              LEAD GENERATION AND MARKETING, HONESTLY
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              HVAC Lead Generation and HVAC Marketing Agency Work, Honestly
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <ThermometerSun className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  HVAC lead generation without buying shared leads
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  I do not sell shared HVAC leads. I build the system that
                  captures your own calls, forms and Google enquiries in one
                  pipeline, replies in seconds, separates emergency work
                  from routine work, books the visit, follows up estimates
                  and reactivates past customers each season. That is lead
                  generation you own, not leads rented from a marketplace.
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Building2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  What an HVAC marketing agency should cover first
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  Website and follow-up first, then Google Business Profile,
                  reviews, local SEO service and town pages, and seasonal
                  campaigns for summer cooling and winter heating. Ads only
                  make sense after tracking and follow-up are ready, or you
                  pay for calls nobody answers. GoHighLevel also does not
                  replace ServiceTitan, Housecall Pro or Jobber for dispatch,
                  routing and job costing. Need only the CRM side set up?
                  See my{" "}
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
              What HVAC Website Design Costs Depends On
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
              Short guides that answer the questions HVAC owners ask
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

        {/* ── FAQ ── */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              HVAC Website Design Questions, Answered
            </h2>
            <div className="mt-12">
              <FaqAccordion faqs={HVAC_FAQS} />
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
              Ready for an HVAC website that follows up?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me about your HVAC company and I will send a clear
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
      </main>
      <Footer />
    </>
  );
}
