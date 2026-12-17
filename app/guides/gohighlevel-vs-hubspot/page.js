// Step 24 - Guide 24: GoHighLevel vs HubSpot
// Route: app/guides/gohighlevel-vs-hubspot/page.js
// Destination file: app/guides/gohighlevel-vs-hubspot/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { VsHubSpotVisual } from "@/components/VsHubSpotVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Users,
  Filter,
  Mail,
  TrendingUp,
  Globe,
  CalendarCheck,
  MessageSquare,
  Wrench,
  Workflow,
  Bot,
  Zap,
  RefreshCw,
  CheckCircle2,
  Star,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "GoHighLevel vs HubSpot: Which One Should You Pick?",
  description:
    "GoHighLevel vs HubSpot for small business: one flat price with CRM, funnels and automation, or a free CRM that gets expensive as you grow. Honest comparison.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/gohighlevel-vs-hubspot",
  },
  openGraph: {
    title: "GoHighLevel vs HubSpot: Which One Should You Pick?",
    description:
      "GoHighLevel vs HubSpot for small business: one flat price with CRM, funnels and automation, or a free CRM that gets expensive as you grow. Honest comparison.",
    url: "https://www.sohailworks.com/guides/gohighlevel-vs-hubspot",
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
    title: "GoHighLevel vs HubSpot: Which One Should You Pick?",
    description:
      "GoHighLevel vs HubSpot for small business: one flat price with CRM, funnels and automation, or a free CRM that gets expensive as you grow. Honest comparison.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "GoHighLevel vs HubSpot: Which One Should You Pick?",
    description:
      "GoHighLevel vs HubSpot for small business: one flat price with CRM, funnels and automation, or a free CRM that gets expensive as you grow. Honest comparison.",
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
      "https://www.sohailworks.com/guides/gohighlevel-vs-hubspot",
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
        name: "GoHighLevel vs HubSpot",
        item: "https://www.sohailworks.com/guides/gohighlevel-vs-hubspot",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is GoHighLevel better than HubSpot for a small business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For most small businesses, yes, because of the price model. GoHighLevel gives you CRM, funnels, calendars and automation at one flat monthly price. HubSpot starts free, but the features a small business actually needs, like full automation, sit on Professional at $800 a month. If your budget is tight and you want everything in one place, GoHighLevel is the cheaper and simpler pick.",
        },
      },
      {
        "@type": "Question",
        name: "Is HubSpot really free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The CRM is free forever, for up to 2 users and 1,000 contacts, with forms, live chat and basic email. That is a real free tier, not a trial. The catch is that the free tier is limited: simple automation, HubSpot branding, and no full workflows. Most growing teams move to Starter at $20 per seat a month, then to Professional when they need real automation.",
        },
      },
      {
        "@type": "Question",
        name: "Can I move from HubSpot to GoHighLevel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Contacts, deals and pipelines export from HubSpot as CSV files and import into GoHighLevel. Funnels and workflows have to be rebuilt, because the builders are different, and email templates do not carry over. Plan for a week of rebuilding and testing before you switch the live traffic over.",
        },
      },
      {
        "@type": "Question",
        name: "Does GoHighLevel replace HubSpot completely?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For a small business, yes. GoHighLevel covers the CRM, funnels, calendars, texting, email and automation that most small teams use HubSpot for. What it does not replace is HubSpot's depth: custom reporting, the app marketplace and the enterprise features. If you need those, HubSpot is still the right tool.",
        },
      },
      {
        "@type": "Question",
        name: "Which one is cheaper in the long run?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GoHighLevel, in almost every small business case. The Unlimited plan is $297 a month with everything included, and the price does not move when your contact list grows. HubSpot starts at $0, but Starter is per seat, Professional is $800 a month plus a $3,000 onboarding fee, and the bill rises as you add seats and contacts. Add up three years, not three months, before you decide.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const COMPARE = [
  {
    label: "What it is",
    ghl: "One platform: CRM, funnels, calendars, automation and websites in a single subscription.",
    hubspot:
      "A CRM first, with separate Hubs for marketing, sales and service that you buy and scale one by one.",
  },
  {
    label: "Best for",
    ghl: "Small businesses and agencies that want everything in one place.",
    hubspot:
      "Growing teams that want a free start and a deep ecosystem.",
  },
  {
    label: "Starting price",
    ghl: "$97 a month, everything included.",
    hubspot: "$0 for the free CRM, then $20 per seat a month on Starter.",
  },
  {
    label: "Funnels",
    ghl: "Built in, with pages, forms, surveys and order forms.",
    hubspot:
      "Landing pages on Starter, real funnel tooling on Professional.",
  },
  {
    label: "Automation",
    ghl: "Workflows included on every plan.",
    hubspot: "Simple automation on Starter, full workflows on Professional.",
  },
  {
    label: "The catch",
    ghl: "You pay from day one, and it is not as well known as HubSpot.",
    hubspot:
      "The bill grows with seats and contacts, and real automation starts at $800 a month.",
  },
  {
    label: "Who sets it up",
    ghl: "Built for agencies, so a freelancer can set the whole system up for you.",
    hubspot:
      "Built for in-house teams, with partners and agencies on top.",
  },
];

const PRICING = [
  {
    name: "GoHighLevel Starter",
    price: "$97/mo",
    desc: "CRM, funnels, calendars, automation and 3 sub-accounts. Everything a single business needs.",
  },
  {
    name: "GoHighLevel Unlimited",
    price: "$297/mo",
    desc: "Everything in Starter, with unlimited sub-accounts. The plan most agencies run on.",
  },
  {
    name: "GoHighLevel Founder",
    price: "$497/mo",
    desc: "Everything in Unlimited, plus SaaS mode so you can resell the platform to your own clients.",
  },
  {
    name: "HubSpot Free CRM",
    price: "$0",
    desc: "2 users, 1,000 contacts, basic CRM, forms and live chat. Free forever, not a trial.",
  },
  {
    name: "HubSpot Starter",
    price: "$20/seat/mo",
    desc: "1,000 marketing contacts, no HubSpot branding, simple automation. Billed annually.",
  },
  {
    name: "HubSpot Marketing Hub Professional",
    price: "$800/mo",
    desc: "3 seats, 2,000 marketing contacts, full automation, plus a $3,000 one-time onboarding fee.",
  },
  {
    name: "HubSpot Marketing Hub Enterprise",
    price: "$3,600/mo",
    desc: "5 seats, 10,000 marketing contacts, plus a $7,000 one-time onboarding fee.",
  },
];

const CRM = [
  {
    icon: Users,
    title: "The contact record",
    desc: "Both keep every email, call, form fill and deal on one timeline. HubSpot's record is deeper, with company records and custom objects. GoHighLevel's record is simpler, and it adds missed-call text-back and review requests on the same screen.",
  },
  {
    icon: Filter,
    title: "Pipelines",
    desc: "Both have drag and drop pipelines for deals. HubSpot gives you more pipeline types and forecasting. GoHighLevel gives you one pipeline per business process, and that is enough for most small teams.",
  },
  {
    icon: Mail,
    title: "Email and calling",
    desc: "Both send email and track opens. HubSpot's email builder and deliverability reporting are stronger. GoHighLevel adds two-way texting and calling inside the same plan, which HubSpot charges extra for.",
  },
  {
    icon: TrendingUp,
    title: "Reporting",
    desc: "HubSpot's custom reporting is the best in this comparison, but it lives on Professional. GoHighLevel's dashboards cover the numbers a small business actually checks: leads, bookings, calls and revenue.",
  },
];

const FUNNELS = [
  {
    icon: Globe,
    title: "Funnels",
    desc: "GoHighLevel is built around funnels: pages, forms, surveys and order forms in one builder. HubSpot has landing pages and forms, but a full funnel usually means extra tools or a higher tier.",
  },
  {
    icon: CalendarCheck,
    title: "Calendars and booking",
    desc: "GoHighLevel includes calendars with reminders and payments on every plan. HubSpot has meeting scheduling on the free tier, but paid booking workflows sit higher up.",
  },
  {
    icon: MessageSquare,
    title: "Chat and texting",
    desc: "GoHighLevel includes live chat, SMS and missed-call text-back. HubSpot includes live chat free, and SMS is an add-on you pay for.",
  },
  {
    icon: Wrench,
    title: "Websites",
    desc: "GoHighLevel builds full websites and funnels in the same place. HubSpot's Content Hub builds pages too, but it is a separate Hub with its own price.",
  },
];

const AUTOMATION = [
  {
    icon: Workflow,
    title: "Workflows",
    desc: "GoHighLevel includes multi-step workflows with triggers and actions on every plan. HubSpot's full workflow builder, with branching, lives on Professional.",
  },
  {
    icon: Bot,
    title: "AI",
    desc: (
      <>
        GoHighLevel ships{" "}
        <a
          href="/guides/gohighlevel-ai-employee"
          className="font-medium text-[var(--primary)] underline"
        >
          AI Employee
        </a>{" "}
        and{" "}
        <a
          href="/guides/gohighlevel-ai-studio"
          className="font-medium text-[var(--primary)] underline"
        >
          AI Studio
        </a>{" "}
        for calls, chats and follow-up. HubSpot ships Breeze AI across the
        Hubs, and its best features sit on the paid tiers.
      </>
    ),
  },
  {
    icon: Zap,
    title: "Follow-up",
    desc: (
      <>
        GoHighLevel was built for follow-up:{" "}
        <a
          href="/guides/gohighlevel-missed-call-text-back"
          className="font-medium text-[var(--primary)] underline"
        >
          missed-call text-back
        </a>
        , review requests and nurture sequences are core features. HubSpot
        does the same through sequences and workflows, once you are on
        Professional.
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Integrations",
    desc: "HubSpot has the bigger app marketplace, with thousands of integrations. GoHighLevel covers the common ones natively and connects the rest through Zapier, Make and webhooks.",
  },
];

const PICKS = [
  {
    icon: CheckCircle2,
    title: "Pick GoHighLevel when",
    desc: "You are a small business or an agency and you want CRM, funnels, calendars, texting and automation at one flat price. You want the system set up for you, not a tool you have to learn and stitch together.",
    point: "Best for: local service businesses, coaches, clinics and agencies.",
  },
  {
    icon: Star,
    title: "Pick HubSpot when",
    desc: "You want a free CRM to start, you have an in-house team, and you can afford the Professional jump when you outgrow Starter. You value the ecosystem, the reporting and the brand name.",
    point: "Best for: funded startups and teams with a marketing hire.",
  },
];

const GUIDE_FAQS = [
  {
    q: "Is GoHighLevel better than HubSpot for a small business?",
    a: "For most small businesses, yes, because of the price model. GoHighLevel gives you CRM, funnels, calendars and automation at one flat monthly price. HubSpot starts free, but the features a small business actually needs, like full automation, sit on Professional at $800 a month. If your budget is tight and you want everything in one place, GoHighLevel is the cheaper and simpler pick.",
  },
  {
    q: "Is HubSpot really free?",
    a: "The CRM is free forever, for up to 2 users and 1,000 contacts, with forms, live chat and basic email. That is a real free tier, not a trial. The catch is that the free tier is limited: simple automation, HubSpot branding, and no full workflows. Most growing teams move to Starter at $20 per seat a month, then to Professional when they need real automation.",
  },
  {
    q: "Can I move from HubSpot to GoHighLevel?",
    a: "Yes. Contacts, deals and pipelines export from HubSpot as CSV files and import into GoHighLevel. Funnels and workflows have to be rebuilt, because the builders are different, and email templates do not carry over. Plan for a week of rebuilding and testing before you switch the live traffic over.",
  },
  {
    q: "Does GoHighLevel replace HubSpot completely?",
    a: "For a small business, yes. GoHighLevel covers the CRM, funnels, calendars, texting, email and automation that most small teams use HubSpot for. What it does not replace is HubSpot's depth: custom reporting, the app marketplace and the enterprise features. If you need those, HubSpot is still the right tool.",
  },
  {
    q: "Which one is cheaper in the long run?",
    a: "GoHighLevel, in almost every small business case. The Unlimited plan is $297 a month with everything included, and the price does not move when your contact list grows. HubSpot starts at $0, but Starter is per seat, Professional is $800 a month plus a $3,000 onboarding fee, and the bill rises as you add seats and contacts. Add up three years, not three months, before you decide.",
  },
];

export default function GoHighLevelVsHubSpotPage() {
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
                GoHighLevel vs HubSpot: Which One Should You Pick?
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                GoHighLevel and HubSpot solve the same problem in opposite
                ways.{" "}
                <a
                  href="/guides/what-is-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel
                </a>{" "}
                gives you everything in one place at one
                flat price: CRM, funnels, calendars, texting and automation.
                HubSpot gives you a free CRM to start with, then sells you
                each piece as your team grows, and the bill grows with it.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: for a small business, GoHighLevel usually
                wins on price and simplicity, because the features you
                actually need are included from day one. HubSpot wins if
                you want the free start, the deeper reporting and the
                bigger ecosystem, and you can afford the Professional jump
                when you get there. The rest of this guide compares them
                honestly, piece by piece, so you can see which one fits
                your business.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                I build GoHighLevel systems for small businesses, so I know
                that side well. I have kept this comparison fair: HubSpot's
                real strengths are in here, and so are GoHighLevel's real
                limits. If you want the GoHighLevel side in detail, start
                with my{" "}
                <a
                  href="/gohighlevel-expert"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel expert services
                </a>{" "}
                page. I compared GoHighLevel with WordPress the same way in
                my{" "}
                <a
                  href="/guides/wordpress-or-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel vs WordPress guide
                </a>
                .
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Prices below were checked in November 2026 for GoHighLevel
                and December 2026 for HubSpot. Both change their prices,
                so confirm the current numbers on gohighlevel.com/pricing
                and hubspot.com/pricing before you buy.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <VsHubSpotVisual />
            </div>
          </div>
        </section>

        {/* -- The short answer -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE SHORT ANSWER
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel vs HubSpot at a Glance
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Seven facts that decide it for most small businesses. The
              pattern is simple: GoHighLevel is one price for everything,
              HubSpot is free to start and expensive to grow.
            </p>
            <div className="mt-12 overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              {COMPARE.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-3 border-b border-black/10 px-5 py-4 last:border-b-0 md:grid-cols-[160px_1fr_1fr] md:gap-6 dark:border-white/10"
                >
                  <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                    {row.label}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)]">
                    <span className="font-medium text-[#F97316]">
                      GoHighLevel:{" "}
                    </span>
                    {row.ghl}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)]">
                    <span className="font-medium text-[var(--text-primary)]">
                      HubSpot:{" "}
                    </span>
                    {row.hubspot}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- Pricing -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  PRICING
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  Pricing: One Flat Price vs a Growing Bill
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  This is where the two platforms split. GoHighLevel
                  charges one flat monthly price, and the price does not
                  move when your contact list grows. HubSpot starts at $0,
                  then charges per seat and per contact tier, so the bill
                  grows with your team and your list.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  GoHighLevel also has a 14-day free trial, and paying
                  yearly means you pay for 10 months and get 12. HubSpot
                  runs rotating promotions, so the Starter price you see
                  today may not be the price next month. I break
                  GoHighLevel pricing down in detail in my{" "}
                  <a
                    href="/guides/gohighlevel-pricing"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel pricing guide
                  </a>
                  .
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {PRICING.map((row) => (
                  <div
                    key={row.name}
                    className="border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {row.name}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#F97316]">
                        {row.price}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                      {row.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-8 max-w-6xl text-sm text-[var(--text-muted)]">
              GoHighLevel prices checked November 2026. HubSpot prices
              checked December 2026. Confirm the current numbers on
              gohighlevel.com/pricing and hubspot.com/pricing before you
              buy.
            </p>
          </div>
        </section>

        {/* -- CRM -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE CRM
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              The CRM: Simple and Complete vs Deep and Wide
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Both are real CRMs, not contact lists with a new name. The
              difference is depth: HubSpot goes deeper, GoHighLevel covers
              what a small team actually uses.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {CRM.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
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
          </div>
        </section>

        {/* -- Funnels and websites -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FUNNELS AND WEBSITES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Funnels, Booking and Websites
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              This is GoHighLevel's home ground. It was built for funnels
              and booking first, and the CRM grew around that. HubSpot
              came at it from the other direction.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {FUNNELS.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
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
          </div>
        </section>

        {/* -- Automation -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              AUTOMATION
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Automation and AI: Included vs Paywalled
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Automation is the feature that decides this comparison for
              most buyers. On GoHighLevel it is included on every plan. On
              HubSpot it is the reason you pay for Professional.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {AUTOMATION.map((item) => (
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
          </div>
        </section>

        {/* -- The verdict -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE VERDICT
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Which One Should You Pick?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              There is no wrong answer here, only a wrong fit. Pick the
              one that matches your team and your budget.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PICKS.map((item) => (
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
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E73BE]" />
                    {item.point}
                  </p>
                </div>
              ))}
              <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60">
                <p className="text-base font-medium text-[var(--text-primary)]">
                  Want it set up for you?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  I build GoHighLevel systems for small businesses: CRM,
                  funnels, calendars and follow-up, set up and working.
                  See how I work on my{" "}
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

        {/* -- FAQ -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel vs HubSpot Questions, Answered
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
              Still deciding?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me about your business and I will tell you honestly
              which one fits, and what it would cost to set up. If it is
              GoHighLevel, I can build the whole system for you. See my{" "}
              <a
                href="/gohighlevel-expert"
                className="font-medium text-[var(--primary)] underline"
              >
                GoHighLevel expert services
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
