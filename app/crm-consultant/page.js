import dynamic from "next/dynamic";
const Footer = dynamic(() => import("@/components/Footer"));
import { CrmConsultantVisual } from "@/components/CrmConsultantVisual";
import FaqAccordion from "@/components/FaqAccordion";
import {
  Users,
  Workflow,
  CalendarCheck,
  Star,
  Mail,
  PlugZap,
  PhoneMissed,
  Phone,
  ClipboardList,
  Hammer,
  Rocket,
  Headphones,
  ListChecks,
  Calculator,
  Search,
  ArrowRightLeft,
  Bot,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "CRM Consultant | GoHighLevel CRM Setup from $500 | SohailWorks",
  description:
    "A CRM consultant for US and UK small businesses. I set up GoHighLevel CRM and pipelines from $500, so no lead is ever lost.",
  alternates: {
    canonical: "https://www.sohailworks.com/crm-consultant",
  },
  openGraph: {
    title: "CRM Consultant | GoHighLevel CRM Setup from $500 | SohailWorks",
    description:
      "A CRM consultant for US and UK small businesses. I set up GoHighLevel CRM and pipelines from $500, so no lead is ever lost.",
    url: "https://www.sohailworks.com/crm-consultant",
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
    title: "CRM Consultant | GoHighLevel CRM Setup from $500 | SohailWorks",
    description:
      "A CRM consultant for US and UK small businesses. I set up GoHighLevel CRM and pipelines from $500, so no lead is ever lost.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "CRM Consultant Services",
    description:
      "A CRM consultant for US and UK small businesses. I set up GoHighLevel CRM and pipelines from $500, so no lead is ever lost.",
    url: "https://www.sohailworks.com/crm-consultant",
    serviceType: "CRM Consulting and GoHighLevel CRM Setup",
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
        name: "CRM Consultant",
        item: "https://www.sohailworks.com/crm-consultant",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does a CRM consultant do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A CRM consultant sets up and manages your CRM so it works for your business: contacts and pipelines, automated follow-up by text and email, booking calendars and review requests. I set up GoHighLevel CRM for small businesses in the US and UK, and I fix CRM setups that stopped working.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a CRM setup cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A basic CRM setup starts from $500. Bigger builds with AI agents or a move from another CRM cost more. Tell me what you need on a free call and I will give you a fixed quote before we start, no hourly billing.",
        },
      },
      {
        "@type": "Question",
        name: "Why GoHighLevel for my CRM?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GoHighLevel puts your CRM, funnels, calendars, email, SMS and automation in one place, for one price. Instead of paying for five tools that do not talk to each other, you get one system where every lead, call and booking lives together.",
        },
      },
      {
        "@type": "Question",
        name: "How long does a CRM setup take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A standard CRM setup takes about a week, and more complex builds with AI agents or migrations take longer. You get a clear timeline before we start.",
        },
      },
      {
        "@type": "Question",
        name: "Can you move my contacts from HubSpot or a spreadsheet?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. I move your contacts, pipelines and follow-up messages from HubSpot, another CRM or a spreadsheet into GoHighLevel without losing data. Your old system keeps running until the new one is tested and live.",
        },
      },
    ],
  },
];

// ─── ─── Data ─── ───
const CRM_SERVICES = [
  {
    icon: Users,
    title: "CRM Setup",
    desc: "Your GoHighLevel CRM set up around the way you win jobs, with custom fields, tags and pipelines.",
  },
  {
    icon: Workflow,
    title: "Pipelines",
    desc: "Pipelines that show every lead from first enquiry to closed deal, so nothing sits forgotten.",
  },
  {
    icon: PlugZap,
    title: "Workflow Automation",
    desc: "Automations that follow up, assign and remind, without manual work.",
  },
  {
    icon: CalendarCheck,
    title: "Forms & Calendars",
    desc: "Forms and booking calendars that turn visitors into appointments.",
  },
  {
    icon: Star,
    title: "Review Automation",
    desc: "Automatic review requests that grow your Google reviews after every job.",
  },
  {
    icon: Mail,
    title: "Email & SMS Nurture",
    desc: "Nurture sequences that keep leads warm until they are ready to buy.",
  },
  {
    icon: PhoneMissed,
    title: "Missed-Call Text-Back",
    desc: "Every missed call gets an instant text reply, so the lead never goes cold.",
  },
];

// ─── ─── Signs you need a CRM consultant ─── ───
const CRM_SIGNS = [
  {
    title: "Leads live in spreadsheets",
    desc: "If your leads live in a spreadsheet, an inbox and a notebook at the same time, you have no single view of who to call back. I put every lead in one CRM, in order, with the next step written next to it.",
  },
  {
    title: "Replies come too late",
    desc: "A lead that waits hours for a reply usually buys from someone else. I set up instant text replies and automatic follow-up, so every enquiry gets an answer in seconds, even after hours.",
  },
  {
    title: "Nobody knows what is open",
    desc: "When nobody can say which quotes are out, which jobs are booked and which leads went cold, work slips through. I build pipelines that show the whole picture at a glance.",
  },
];

// ─── ─── How we work steps ─── ───
const HOW_STEPS = [
  {
    icon: Phone,
    num: "01",
    title: "Free call",
    desc: "We start with a free call to understand how leads reach you today and where they get lost.",
  },
  {
    icon: ClipboardList,
    num: "02",
    title: "Plan",
    desc: "You get a clear plan with a timeline and a fixed price in writing before any work starts.",
  },
  {
    icon: Hammer,
    num: "03",
    title: "Build",
    desc: "I build your CRM and pipelines, and you review them at each step.",
  },
  {
    icon: Rocket,
    num: "04",
    title: "Launch",
    desc: "I test every automation, go live, and show you how to use it.",
  },
  {
    icon: Headphones,
    num: "05",
    title: "Support",
    desc: "I stay available after launch to fix issues and help with updates.",
  },
];

// ─── ─── CRM FAQ ─── ───
const CRM_FAQS = [
  {
    q: "What does a CRM consultant do?",
    a: "A CRM consultant sets up and manages your CRM so it works for your business: contacts and pipelines, automated follow-up by text and email, booking calendars and review requests. I set up GoHighLevel CRM for small businesses in the US and UK, and I fix CRM setups that stopped working.",
  },
  {
    q: "How much does a CRM setup cost?",
    a: "A basic CRM setup starts from $500. Bigger builds with AI agents or a move from another CRM cost more. Tell me what you need on a free call and I will give you a fixed quote before we start, no hourly billing.",
  },
  {
    q: "Why GoHighLevel for my CRM?",
    a: "GoHighLevel puts your CRM, funnels, calendars, email, SMS and automation in one place, for one price. Instead of paying for five tools that do not talk to each other, you get one system where every lead, call and booking lives together.",
  },
  {
    q: "How long does a CRM setup take?",
    a: "A standard CRM setup takes about a week, and more complex builds with AI agents or migrations take longer. You get a clear timeline before we start.",
  },
  {
    q: "Can you move my contacts from HubSpot or a spreadsheet?",
    a: "Yes. I move your contacts, pipelines and follow-up messages from HubSpot, another CRM or a spreadsheet into GoHighLevel without losing data. Your old system keeps running until the new one is tested and live.",
  },
];

const RELATED_GUIDES = [
  {
    icon: ListChecks,
    title: "How to Hire a GoHighLevel Expert: A Checklist",
    desc: "Five questions to ask before you hire anyone, and the red flags to avoid.",
    href: "https://www.sohailworks.com/guides/how-to-hire-a-gohighlevel-expert",
  },
  {
    icon: PhoneMissed,
    title: "GoHighLevel Missed-Call Text-Back: How to Set It Up",
    desc: "Never lose a lead to a missed call again. Five steps to set it up.",
    href: "https://www.sohailworks.com/guides/gohighlevel-missed-call-text-back",
  },
  {
    icon: Calculator,
    title: "GoHighLevel Pricing: What Does It Cost in 2026?",
    desc: "The three plans, what each one includes, and which one fits a small local business.",
    href: "https://www.sohailworks.com/guides/gohighlevel-pricing",
  },
  {
    icon: Search,
    title: "What Is GoHighLevel?",
    desc: "The plain answer: what GoHighLevel is, what GHL stands for, and what it does for a local business.",
    href: "https://www.sohailworks.com/guides/what-is-gohighlevel",
  },
  {
    icon: ArrowRightLeft,
    title: "GoHighLevel vs HubSpot: Which One Should You Pick?",
    desc: "One flat price with CRM, funnels and automation, or a free CRM that gets expensive as you grow. Honest comparison.",
    href: "https://www.sohailworks.com/guides/gohighlevel-vs-hubspot",
  },
  {
    icon: Bot,
    title: "GoHighLevel AI Employee: Your AI Receptionist",
    desc: "The AI Employee answers calls, books appointments and follows up while you work. What it does, what it costs, and how I set it up.",
    href: "https://www.sohailworks.com/guides/gohighlevel-ai-employee",
  },
];

const PRICE_INCLUDES = [
  "GoHighLevel CRM setup",
  "Pipelines built around your sales process",
  "Forms and booking calendar",
  "Missed-call text-back",
  "Basic follow-up automation",
  "Handover call, so you know how to use it",
];

export default function CrmConsultantPage() {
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
            {/* ── Left column ── */}
            <div className="space-y-6">
              {/* Badge */}
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 md:mx-0">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <span className="whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-normal text-[var(--primary)] md:text-xs md:tracking-widest">
                  CRM Consultant | GoHighLevel CRM Setup
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-center font-display text-4xl font-semibold capitalize leading-snug md:text-left md:text-6xl md:font-normal md:leading-tight">
                Your CRM
                <br />
                Consultant
              </h1>

              {/* Accent line */}
              <div className="mx-auto h-[3px] w-32 rounded-full bg-gradient-brand md:mx-0"></div>

              {/* Intro */}
              <p className="mx-auto max-w-[600px] text-base text-[var(--text-secondary)] md:mx-0 md:text-lg">
                As a CRM consultant, I set up GoHighLevel CRM for small
                businesses in the US and UK, so every lead is captured,
                followed up and booked. Most businesses do not have a lead
                problem. They have a follow-up problem. Enquiries land in an
                inbox or a spreadsheet, nobody replies in time, and the job
                goes to the business that answered first. I fix that. I build
                a CRM that catches every lead, chases it automatically, and
                shows you exactly where every job stands. Basic CRM setup
                starts from $500.
              </p>

              {/* Buttons */}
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

            {/* ── Right column ── */}
            <div
              className="svc-item relative flex items-center justify-center"
              data-state="active"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <CrmConsultantVisual />
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            {/* Header */}
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT I DO / CRM CONSULTANT SERVICES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              CRM Consultant Services
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Everything your CRM needs to stop losing leads, set up properly
              in one place. Hire a CRM consultant who builds systems that
              ship, not just setup.
            </p>

            {/* Grid */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CRM_SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="svc group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.30)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  {/* Glow blob - stats jaisa */}
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#6E73BE]/10 blur-xl transition-all duration-[350ms] group-hover:bg-[#6E73BE]/25"></div>
                  {/* Left bar - top se bottom draw */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 rounded-l-xl bg-[var(--primary)] transition-transform duration-[350ms] group-hover:scale-y-100"
                  />
                  {/* Icon tile */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] transition-colors duration-[350ms] group-hover:bg-[var(--primary)] group-hover:text-white">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Signs you need a CRM consultant ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              SIGNS YOU NEED ONE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Signs You Need a CRM Consultant
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              If any of these sound familiar, your CRM is costing you jobs,
              not winning them.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CRM_SIGNS.map((sign) => (
                <div
                  key={sign.title}
                  className="rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {sign.title}
                  </h3>
                  <p className="mt-2 text-[var(--text-secondary)]">
                    {sign.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pricing ── */}
        <section className="relative py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              PRICING
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              CRM Setup from $500
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A clear starting price, and a fixed quote before we start, no
              hourly billing.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--primary)]/60 bg-black/[0.04] p-6 backdrop-blur-xl dark:bg-white/[0.04]">
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  BASIC CRM SETUP
                </p>
                <p className="mt-4 font-display text-5xl font-bold text-[var(--text-primary)]">
                  from $500
                </p>
                <p className="mt-2 text-[var(--text-secondary)]">
                  For a small business that needs its CRM set up right, once.
                </p>
                <ul className="mt-6 space-y-2">
                  {PRICE_INCLUDES.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-center rounded-2xl border border-black/10 bg-black/[0.04] p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  What if I need more?
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  Bigger builds, like AI agents, voice AI or a move from
                  HubSpot, cost more. Tell me what you need on a free call and
                  I will give you a fixed quote before we start, no hourly
                  billing.
                </p>
                <p className="mt-4 text-[var(--text-secondary)]">
                  Need the full GoHighLevel build, not just the CRM? See my{" "}
                  <a
                    href="https://www.sohailworks.com/gohighlevel-expert"
                    className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
                  >
                    GoHighLevel expert services
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── How you work ── */}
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

        {/* ── Related service ── */}
        <p className="mx-auto max-w-6xl px-6 pb-8 text-[var(--text-secondary)]">
          Need the full GoHighLevel build, not just the CRM? See my{" "}
          <a
            href="https://www.sohailworks.com/gohighlevel-expert"
            className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
          >
            GoHighLevel expert services
          </a>
          .
        </p>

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
              Short guides that answer the questions every business owner asks
              before hiring CRM help.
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
              CRM Consultant Questions, Answered
            </h2>
            <div className="mt-12">
              <FaqAccordion faqs={CRM_FAQS} />
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Ready to stop losing leads?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me about your business and I will send a clear plan,
              timeline and price.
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
            <p className="max-w-2xl text-[var(--text-secondary)]">Want the detail first? See <a href="/blog/gohighlevel-crm" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">how the CRM side is set up, pipeline by pipeline</a> before you decide.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
