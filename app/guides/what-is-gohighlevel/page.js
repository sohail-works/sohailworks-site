// Step 22 - Guide 22: What Is GoHighLevel?
// Route: app/guides/what-is-gohighlevel/page.js
// Destination file: app/guides/what-is-gohighlevel/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { WhatIsGoHighLevelVisual } from "@/components/WhatIsGoHighLevelVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Users,
  Globe,
  CalendarCheck,
  PhoneMissed,
  Mail,
  Workflow,
  Bot,
  Star,
  Target,
  CheckCircle2,
  CircleCheckBig,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "What Is GoHighLevel? A Plain Guide for Local Businesses",
  description:
    "What is GoHighLevel? A plain guide: an all-in-one CRM and marketing platform with funnels, bookings, missed-call text-back and follow-up in one place.",
  alternates: {
    canonical: "https://www.sohailworks.com/guides/what-is-gohighlevel",
  },
  openGraph: {
    title: "What Is GoHighLevel? A Plain Guide for Local Businesses",
    description:
      "What is GoHighLevel? A plain guide: an all-in-one CRM and marketing platform with funnels, bookings, missed-call text-back and follow-up in one place.",
    url: "https://www.sohailworks.com/guides/what-is-gohighlevel",
    siteName: "SohailWorks",
    type: "article",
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
    title: "What Is GoHighLevel? A Plain Guide for Local Businesses",
    description:
      "What is GoHighLevel? A plain guide: an all-in-one CRM and marketing platform with funnels, bookings, missed-call text-back and follow-up in one place.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "What Is GoHighLevel? A Plain Guide for Local Businesses",
    description:
      "What is GoHighLevel? A plain guide: an all-in-one CRM and marketing platform with funnels, bookings, missed-call text-back and follow-up in one place.",
    author: {
      "@type": "Person",
      "@id": "https://www.sohailworks.com/#sohail-ashraf",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
      image: "https://www.sohailworks.com/images/profile.webp",
      jobTitle: "GoHighLevel Expert, WordPress & Next.js Developer",
      description:
        "I help US and UK small businesses turn more enquiries into booked clients through GoHighLevel automation and websites that convert.",
      sameAs: [
        "https://www.linkedin.com/in/sohailworksdotcom",
        "https://github.com/sohail-works",
        "https://www.fiverr.com/sohailr20",
      ],
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.sohailworks.com/#organization",
      name: "SohailWorks",
      url: "https://www.sohailworks.com",
      logo: { "@type": "ImageObject", url: "https://www.sohailworks.com/images/logo.svg" },
    },
    mainEntityOfPage:
      "https://www.sohailworks.com/guides/what-is-gohighlevel",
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
        name: "What Is GoHighLevel? A Plain Guide for Local Businesses",
        item: "https://www.sohailworks.com/guides/what-is-gohighlevel",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does GHL stand for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GHL stands for GoHighLevel, the full name of the platform. People shorten it to GHL because the full name is a mouthful. HighLevel is the same product under a shorter name, and you will see both names on the website and the bills.",
        },
      },
      {
        "@type": "Question",
        name: "Is GoHighLevel a CRM?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. GoHighLevel has a CRM built in, with contacts, pipelines and deal stages, so you can see every lead and where it stands. It is a CRM plus the marketing tools around it: funnels, calendars, email, SMS and automation in the same account, which is the whole point of it.",
        },
      },
      {
        "@type": "Question",
        name: "What is GoHighLevel used for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Capturing leads, booking appointments and following up automatically. A business uses it to turn website visitors into booked jobs: a funnel captures the lead, the CRM stores it, the calendar books it, and workflows chase it by text and email until it books or buys.",
        },
      },
      {
        "@type": "Question",
        name: "How much does GoHighLevel cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The plans are public and every plan starts with a 14-day free trial. My guide on GoHighLevel pricing covers the three plans and which one fits a small local business. The setup is separate work, and I give a fixed quote for it before we start, no hourly billing.",
        },
      },
      {
        "@type": "Question",
        name: "Is GoHighLevel good for a small local business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, if your business runs on leads, bookings and follow-up: roofers, plumbers, HVAC, med spas, cleaning, builders and electricians. If you only need a simple brochure website and no follow-up at all, WordPress on its own is cheaper, and my guide comparing WordPress and GoHighLevel explains when each one fits.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const FACTS = [
  {
    label: "GHL stands for",
    value: "GoHighLevel, the full name of the platform.",
  },
  {
    label: "HighLevel",
    value: "The same product under a shorter name. You will see both names.",
  },
  {
    label: "Launched",
    value: "2018, built for marketing agencies first.",
  },
  {
    label: "Built for",
    value: "Agencies and local businesses that run on leads and bookings.",
  },
];

const FEATURES = [
  {
    icon: Users,
    title: "CRM and pipelines",
    desc: "Every lead, contact and deal in one place, with pipelines that show where each one stands, from first click to closed job.",
    point: "Best for: knowing exactly which leads need a call today.",
  },
  {
    icon: Globe,
    title: "Funnels and websites",
    desc: "Landing pages, funnels and full websites that capture leads and book calls, without a separate page builder.",
    point: "Best for: turning visitors into enquiries.",
  },
  {
    icon: CalendarCheck,
    title: "Calendars and bookings",
    desc: "Booking calendars that let customers pick a time, get a confirmation and a reminder, and show up. No more back and forth on the phone.",
    point: "Best for: cutting no-shows.",
  },
  {
    icon: PhoneMissed,
    title: "Missed-call text-back",
    desc: "A missed call gets an instant text back, so the lead is answered in seconds even when you are on a job.",
    point: "Best for: never losing a lead to a missed call.",
  },
  {
    icon: Mail,
    title: "Email and SMS nurture",
    desc: "Follow-up sequences by email and text that keep leads warm until they are ready to buy, sent automatically.",
    point: "Best for: leads that are not ready yet, but will be.",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    desc: "If this, then that, for your whole business: new lead, instant reply, assign it, remind it, ask for a review. Set once, runs forever.",
    point: "Best for: the chasing you never have time for.",
  },
  {
    icon: Bot,
    title: "AI tools",
    desc: (
      <>
        Conversation AI that replies to leads, Voice AI that answers calls and
        books appointments, and{" "}
        <a
          href="/guides/gohighlevel-ai-studio"
          className="font-medium text-[var(--primary)] underline"
        >
          AI Studio
        </a>{" "}
        to tune it all.
      </>
    ),
    point: "Best for: answering after hours, without hiring.",
  },
  {
    icon: Star,
    title: "Reviews and reputation",
    desc: "Automatic review requests after every job, so your Google rating grows while you work.",
    point: "Best for: the rating the next customer checks first.",
  },
];

const REPLACES = [
  {
    tool: "A separate CRM, like HubSpot or Salesforce",
    ghl: "Built-in CRM and pipelines",
  },
  {
    tool: "An email tool, like Mailchimp",
    ghl: "Email campaigns and nurture",
  },
  {
    tool: "An SMS tool",
    ghl: "SMS, calls and missed-call text-back",
  },
  {
    tool: "A booking tool, like Calendly",
    ghl: "Calendars and booking built in",
  },
  {
    tool: "A funnel builder, like ClickFunnels",
    ghl: "Funnels and landing pages",
  },
  {
    tool: "A review tool",
    ghl: "Automatic review requests",
  },
];

const AUDIENCE = [
  {
    icon: Target,
    title: "Marketing agencies",
    desc: "Agencies white-label GoHighLevel and sell it as their own product, with SaaS Mode, snapshots and unlimited sub-accounts for their clients.",
  },
  {
    icon: Users,
    title: "Local service businesses",
    desc: "Roofers, plumbers, HVAC, med spas, cleaning, builders and electricians. If your business runs on leads, bookings and follow-up, this is the system built for it.",
  },
  {
    icon: Globe,
    title: "Coaches and consultants",
    desc: "Courses, memberships, funnels and calendars in one place, with follow-up that books calls while you work with clients.",
  },
];

const LOCAL_BIZ = [
  {
    icon: Target,
    title: "Be the first answer",
    pre: "People searching what GoHighLevel is are already shopping for a system. The business that shows up first and takes a booking online wins the job. A fast website that ranks for these searches is the front door, and most local businesses do not have one that works that hard.",
    link: null,
    linkText: null,
    post: "",
  },
  {
    icon: PhoneMissed,
    title: "Never miss the call",
    pre: "Most enquiries come outside office hours, when nobody is there to answer. ",
    link: "/guides/gohighlevel-missed-call-text-back",
    linkText: "Missed-call text-back",
    post: " replies instantly and books the job while the customer is still deciding. My guide on it shows how it works.",
  },
  {
    icon: CheckCircle2,
    title: "Follow up and reviews",
    pre: "Reminders cut no-shows, and a review request after the job builds the rating the next customer checks. That is the system I build for local businesses: website, booking, follow-up and reviews in one place. See how customers near you find you on Google in my ",
    link: "/guides/wordpress-local-seo",
    linkText: "local SEO guide",
    post: ".",
  },
];

const GUIDE_FAQS = [
  {
    q: "What does GHL stand for?",
    a: "GHL stands for GoHighLevel, the full name of the platform. People shorten it to GHL because the full name is a mouthful. HighLevel is the same product under a shorter name, and you will see both names on the website and the bills.",
  },
  {
    q: "Is GoHighLevel a CRM?",
    a: "Yes. GoHighLevel has a CRM built in, with contacts, pipelines and deal stages, so you can see every lead and where it stands. It is a CRM plus the marketing tools around it: funnels, calendars, email, SMS and automation in the same account, which is the whole point of it.",
  },
  {
    q: "What is GoHighLevel used for?",
    a: "Capturing leads, booking appointments and following up automatically. A business uses it to turn website visitors into booked jobs: a funnel captures the lead, the CRM stores it, the calendar books it, and workflows chase it by text and email until it books or buys.",
  },
  {
    q: "How much does GoHighLevel cost?",
    a: "The plans are public and every plan starts with a 14-day free trial. My guide on GoHighLevel pricing covers the three plans and which one fits a small local business. The setup is separate work, and I give a fixed quote for it before we start, no hourly billing.",
  },
  {
    q: "Is GoHighLevel good for a small local business?",
    a: "Yes, if your business runs on leads, bookings and follow-up: roofers, plumbers, HVAC, med spas, cleaning, builders and electricians. If you only need a simple brochure website and no follow-up at all, WordPress on its own is cheaper, and my guide comparing WordPress and GoHighLevel explains when each one fits.",
  },
];

export default function WhatIsGoHighLevelPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="m-10 mx-auto w-full lg:max-w-7xl">
        {/* -- Hero -- */}
        <section className="relative pb-16 pt-8">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                GUIDES / GOHIGHLEVEL
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                What Is GoHighLevel? A Plain Guide for Local Businesses
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                GoHighLevel is an all-in-one CRM and marketing platform for
                agencies and local businesses. It puts the tools a business
                needs to win customers, funnels, CRM, calendars, email,{" "}
                <a
                  href="/guides/gohighlevel-missed-call-text-back"
                  className="font-medium text-[var(--primary)] underline"
                >
                  SMS
                </a>{" "}
                and automation, into one account, for one price. GHL is
                short for GoHighLevel, and HighLevel is the same product
                under a shorter name.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                It started in 2018, built for marketing agencies that were
                tired of paying for six tools and stitching them together.
                Agencies white-label it and sell it to their own clients.
                Since then local businesses have started using it directly,
                because the same system that runs an agency also runs a
                roofing firm, a med spa or a plumbing business.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: if your business lives on leads, bookings and
                follow-up, GoHighLevel is the system that catches every
                lead, chases it automatically and books the job. If you only
                need a simple website, it is more than you need. The rest of
                this guide shows what it does, what it replaces, and who it
                fits.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <WhatIsGoHighLevelVisual />
            </div>
          </div>
        </section>

        {/* -- The name -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  THE NAME
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  The Name, Explained
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  Three names, one product. GoHighLevel is the full name,
                  GHL is the short form everyone actually uses, and
                  HighLevel is the same product under a shorter name. You
                  will see all three on the website, in reviews and in
                  videos, and they all mean the same account, the same
                  login, the same system.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  The name makes more sense once you see what it does. It
                  is not a website builder with a CRM bolted on, and it is
                  not a CRM with a funnel tool bolted on. It was built as
                  one system, so the lead that fills in a form is already in
                  the CRM, already in a pipeline, and already getting a
                  follow-up, with nobody copying anything between tools.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {FACTS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <span className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                      <CircleCheckBig className="h-4 w-4 shrink-0 text-[#F97316]" />
                      {row.label}
                    </span>
                    <span className="text-right text-sm text-[var(--text-secondary)]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -- What it does -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IT DOES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What GoHighLevel Actually Does
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Eight tools in one account. Each one is a full tool on its
              own, and the point is that they share the same contacts, the
              same pipelines and the same data, so nothing falls between
              them.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <p className="text-base font-medium text-[var(--text-primary)]">
                      {feature.title}
                    </p>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {feature.desc}
                  </p>
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {feature.point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- What it replaces -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IT REPLACES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Six Tools, One Bill
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Most businesses do not buy GoHighLevel for one feature. They
              buy it to stop paying for six tools that barely talk to each
              other. Here is the swap, tool by tool.
            </p>
            <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              {REPLACES.map((row) => (
                <div
                  key={row.tool}
                  className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                >
                  <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <CircleCheckBig className="h-4 w-4 shrink-0 text-[#F97316]" />
                    {row.tool}
                  </span>
                  <span className="text-right font-mono text-sm font-bold text-[var(--text-primary)]">
                    {row.ghl}
                  </span>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-12 max-w-xl text-[var(--text-secondary)]">
              That is the real saving: not just the money, the work. One
              login, one set of contacts, one pipeline. A lead that books
              through the calendar is the same lead the workflow follows up
              with, and the same lead the review request goes to after the
              job. Nothing is retyped, nothing is lost between tools.
            </p>
          </div>
        </section>

        {/* -- Who it is for -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHO IT IS FOR
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Who GoHighLevel Is For, And Who It Is Not For
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Three groups get the most out of it, and one group should
              skip it. If you recognise your business in the first three,
              it fits. If you recognise it in the last paragraph, save your
              money.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {AUDIENCE.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#6E73BE]/30 bg-[#6E73BE]/10 text-[#6E73BE] transition-transform duration-300 group-hover:scale-110">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <p className="text-base font-medium text-[var(--text-primary)]">
                      {item.title}
                    </p>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-12 max-w-xl text-[var(--text-secondary)]">
              It is not for everyone. If you only need a simple brochure
              website and you never follow up with leads, WordPress on its
              own costs less and does the job. My guide comparing{" "}
              <a
                href="/guides/wordpress-or-gohighlevel"
                className="font-medium text-[var(--primary)] underline"
              >
                WordPress and GoHighLevel
              </a>{" "}
              explains when each one fits.
            </p>
          </div>
        </section>

        {/* -- What it costs -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  WHAT IT COSTS
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  What Does GoHighLevel Cost?
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  The plans are public, and every plan starts with a 14-day
                  free trial, so you can try the system before you pay
                  anything. I do not list the prices here because they
                  belong in one place, my pricing guide, which I keep
                  updated.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  The subscription is what you pay GoHighLevel. The setup,
                  your funnels, CRM, pipelines and automations built inside
                  your own account, is separate work. My guide on{" "}
                  <a
                    href="/guides/gohighlevel-setup-cost"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    what a GoHighLevel setup costs
                  </a>{" "}
                  explains the difference. I give a fixed quote for the
                  setup before we start, no hourly billing.
                </p>
              </div>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60">
                <p className="text-base font-medium text-[var(--text-primary)]">
                  Want the numbers?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  See my guide on{" "}
                  <a
                    href="/guides/gohighlevel-pricing"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel pricing
                  </a>{" "}
                  for the three plans, what each one includes, and which
                  one fits a small local business.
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

        {/* -- For local businesses -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FOR LOCAL BUSINESSES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              If You Run a Local Business
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Knowing what GoHighLevel is matters less than knowing what it
              does for your business. The businesses reading this guide are
              ready to fix the follow-up problem. They have checked what
              the system is and they are{" "}
              <a
                href="/guides/how-to-hire-a-gohighlevel-expert"
                className="font-medium text-[var(--primary)] underline"
              >
                choosing who builds it
              </a>
              . I build
              websites and booking systems for local businesses in the US
              and UK, so this is the part of the guide written for you.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {LOCAL_BIZ.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#6E73BE]/30 bg-[#6E73BE]/10 text-[#6E73BE] transition-transform duration-300 group-hover:scale-110">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <p className="text-base font-medium text-[var(--text-primary)]">
                      {item.title}
                    </p>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.pre}
                    {item.link ? (
                      <a
                        href={item.link}
                        className="font-medium text-[var(--primary)] underline"
                      >
                        {item.linkText}
                      </a>
                    ) : null}
                    {item.post}
                  </p>
                </div>
              ))}
              <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60">
                <p className="text-base font-medium text-[var(--text-primary)]">
                  Want the system, not just the explanation?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me about your business and I will build the website,
                  the online booking and the follow-up that catches every
                  enquiry. See what I do on my{" "}
                  <a
                    href="/gohighlevel-expert"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel expert services
                  </a>{" "}
                  page first, then book a free call for a fixed quote.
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

        {/* -- FAQ -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel Questions, Answered
            </h2>
            <div className="mt-12">
              <FaqAccordion faqs={GUIDE_FAQS} />
            </div>
          </div>
        </section>

        {/* -- Final CTA -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Know what it is. Now get it set up right.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what your business needs it to do, and I will send a
              clear plan, timeline and price. No jargon, no hourly billing,
              just a fixed quote before we start. See how I work on my{" "}
              <a
                href="/"
                className="font-medium text-[var(--primary)] underline"
              >
                homepage
              </a>{" "}
              first.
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
