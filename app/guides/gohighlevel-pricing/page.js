// Step 20 - Guide 20: GoHighLevel Pricing
// Route: app/guides/gohighlevel-pricing/page.js
// Destination file: app/guides/gohighlevel-pricing/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { GoHighLevelPricingVisual } from "@/components/GoHighLevelPricingVisual";
import { GoHighLevelPricingSummaryVisual } from "@/components/GoHighLevelPricingSummaryVisual";
import FaqAccordion from "@/components/FaqAccordion";
import {
  Wallet,
  Layers,
  Rocket,
  Globe,
  Users,
  Target,
  Clock,
  CheckCircle2,
  CreditCard,
  CircleCheckBig,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  title: "GoHighLevel Pricing: What Does It Cost in 2026?",
  description:
    "GoHighLevel pricing in plain words: Starter $97, Unlimited $297 and Founder $497 a month, what each plan includes, and which one fits a small local business. Prices checked November 2026.",
  alternates: {
    canonical: "https://www.sohailworks.com/guides/gohighlevel-pricing",
  },
  openGraph: {
    title: "GoHighLevel Pricing: What Does It Cost in 2026?",
    description:
      "GoHighLevel pricing in plain words: Starter $97, Unlimited $297 and Founder $497 a month, what each plan includes, and which one fits a small local business. Prices checked November 2026.",
    url: "https://www.sohailworks.com/guides/gohighlevel-pricing",
    siteName: "SohailWorks",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "GoHighLevel Pricing: What Does It Cost in 2026?",
    description:
      "GoHighLevel pricing in plain words: Starter $97, Unlimited $297 and Founder $497 a month, what each plan includes, and which one fits a small local business. Prices checked November 2026.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "GoHighLevel Pricing: What Does It Cost in 2026?",
    description:
      "GoHighLevel pricing in plain words: Starter $97, Unlimited $297 and Founder $497 a month, what each plan includes, and which one fits a small local business. Prices checked November 2026.",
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
      "https://www.sohailworks.com/guides/gohighlevel-pricing",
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
        name: "GoHighLevel Pricing: What Does It Cost in 2026?",
        item: "https://www.sohailworks.com/guides/gohighlevel-pricing",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does GoHighLevel cost per month?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Starter is $97 a month, Unlimited is $297 a month, and Founder is $497 a month. Pay yearly and you get two months free, so the annual prices are $970, $2,970 and $4,970. There is also a 14-day free trial. Prices checked November 2026, confirm on gohighlevel.com/pricing before you buy.",
        },
      },
      {
        "@type": "Question",
        name: "Which GoHighLevel plan should a small business pick?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most small local businesses start on Starter at $97 a month. It has the full system and three sub-accounts, which is enough for one business. Move to Unlimited at $297 a month when you need more sub-accounts, API access or a white-label app. Founder is for agencies that sell GoHighLevel, not for a single business.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a free trial for GoHighLevel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, every plan starts with a 14-day free trial. You can build a funnel, connect a calendar and test the follow-up before you pay anything. Use the trial to check the system fits the way you work, not just to look at the dashboard.",
        },
      },
      {
        "@type": "Question",
        name: "Do I pay for the setup on top of the subscription?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The subscription is what you pay GoHighLevel each month. The setup is separate work: your funnels, CRM, pipelines and automations built inside your own account. My guide on what a GoHighLevel setup costs explains the difference, and I give a fixed quote for the setup before we start, no hourly billing.",
        },
      },
      {
        "@type": "Question",
        name: "What does GoHighLevel charge extra for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Phone numbers, calls, texts and emails are billed on top of the monthly plan. On Unlimited you can rebill them at cost, and on Founder with a markup. If you send a lot of texts, budget for usage on top of the plan. The subscription itself covers the platform: funnels, CRM, calendars, email and SMS tools.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const PLANS = [
  {
    icon: Wallet,
    name: "Starter",
    tagline: "For one business getting started",
    price: "97",
    annual: "970",
    features: [
      "3 sub-accounts",
      "Unlimited contacts and users",
      "Funnels, CRM, calendars, email and SMS",
      "All core features included",
    ],
    best: "Best for: a single business that wants the full system in one place.",
  },
  {
    icon: Layers,
    name: "Unlimited",
    tagline: "For growing businesses and teams",
    price: "297",
    annual: "2,970",
    popular: true,
    features: [
      "Unlimited sub-accounts",
      "API access",
      "White-label desktop app",
      "Rebill phone and email at cost",
    ],
    best: "Best for: several locations, a team, or an agency managing clients.",
  },
  {
    icon: Rocket,
    name: "Founder",
    tagline: "For agencies that sell GoHighLevel",
    price: "497",
    annual: "4,970",
    features: [
      "Everything in Unlimited",
      "SaaS Mode: sell GoHighLevel under your brand",
      "Rebill with a markup",
      "Advanced API access",
    ],
    best: "Best for: agencies that want GoHighLevel as their own product.",
  },
];

const CHOOSE = [
  {
    icon: Globe,
    title: "Just starting out",
    desc: "One business, one brand, a handful of staff. Starter gives you the whole system, funnels, CRM, calendars and follow-up, for $97 a month. Three sub-accounts is enough for a main business plus a test account and one extra. Start here and upgrade when the work grows.",
    point: "Pick Starter if: you are setting up your first system.",
  },
  {
    icon: Users,
    title: "Growing, with a team or several locations",
    desc: "More than one location, or a team that needs its own accounts. Unlimited removes the sub-account limit, adds API access and the white-label desktop app, and lets you rebill phone and email at cost. At $297 a month it is the plan most growing businesses land on.",
    point: "Pick Unlimited if: three sub-accounts is not enough.",
  },
  {
    icon: Target,
    title: "Selling GoHighLevel yourself",
    desc: "Founder is built for agencies. SaaS Mode lets you sell GoHighLevel under your own brand, rebill with a markup, and use the advanced API. At $497 a month it only makes sense when you have clients paying you for it. If you are buying it for one business, it is more than you need.",
    point: "Pick Founder if: your clients pay you for GoHighLevel.",
  },
];

const DETAILS = [
  {
    icon: Clock,
    title: "Pay yearly and save two months",
    desc: "Annual billing is pay for 10 months, get 12. Starter drops from $1,164 a year to $970, Unlimited from $3,564 to $2,970, and Founder from $5,964 to $4,970. If you know you will keep it for a year, the annual price is the honest price.",
  },
  {
    icon: CheckCircle2,
    title: "Try it free for 14 days",
    desc: "Every plan starts with a 14-day free trial. Use it to build one funnel, connect a calendar and send a test follow-up before you pay anything. If the system does not fit the way you work, you find out in two weeks, not after a year of bills.",
  },
  {
    icon: CreditCard,
    title: "Phone, calls and texts cost extra",
    desc: "The monthly price is the platform, not the usage. Phone numbers, calls, texts and emails are billed on top. On Unlimited you can rebill them at cost, and on Founder with a markup. Budget for usage on top of the plan, especially if you send a lot of texts.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much does GoHighLevel cost per month?",
    a: "Starter is $97 a month, Unlimited is $297 a month, and Founder is $497 a month. Pay yearly and you get two months free, so the annual prices are $970, $2,970 and $4,970. There is also a 14-day free trial. Prices checked November 2026, confirm on gohighlevel.com/pricing before you buy.",
  },
  {
    q: "Which GoHighLevel plan should a small business pick?",
    a: "Most small local businesses start on Starter at $97 a month. It has the full system and three sub-accounts, which is enough for one business. Move to Unlimited at $297 a month when you need more sub-accounts, API access or a white-label app. Founder is for agencies that sell GoHighLevel, not for a single business.",
  },
  {
    q: "Is there a free trial for GoHighLevel?",
    a: "Yes, every plan starts with a 14-day free trial. You can build a funnel, connect a calendar and test the follow-up before you pay anything. Use the trial to check the system fits the way you work, not just to look at the dashboard.",
  },
  {
    q: "Do I pay for the setup on top of the subscription?",
    a: "Yes. The subscription is what you pay GoHighLevel each month. The setup is separate work: your funnels, CRM, pipelines and automations built inside your own account. My guide on what a GoHighLevel setup costs explains the difference, and I give a fixed quote for the setup before we start, no hourly billing.",
  },
  {
    q: "What does GoHighLevel charge extra for?",
    a: "Phone numbers, calls, texts and emails are billed on top of the monthly plan. On Unlimited you can rebill them at cost, and on Founder with a markup. If you send a lot of texts, budget for usage on top of the plan. The subscription itself covers the platform: funnels, CRM, calendars, email and SMS tools.",
  },
];

export default function GoHighLevelPricingPage() {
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
                GoHighLevel Pricing: What Does It Cost in 2026?
              </h1>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                GoHighLevel has three plans, and the price is public:
                Starter is $97 a month, Unlimited is $297 a month, and
                Founder is $497 a month. Pay yearly and you get two months
                free, so the annual prices are $970, $2,970 and $4,970.
                There is also a 14-day free trial, so you can try it before
                you pay anything.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is written for local service businesses in the US
                and UK, roofers, plumbers, HVAC, med spas, cleaning,
                builders and electricians. It covers what each plan
                includes, which one fits your business, and the extra costs
                that sit on top of the monthly price. Prices checked
                November 2026, confirm on gohighlevel.com/pricing before
                you buy.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: most small local businesses start on Starter
                at $97 a month. If you run several locations or a team,
                Unlimited at $297 a month is the one that fits. Founder at
                $497 a month is for agencies that sell GoHighLevel to their
                own clients. The rest of this guide shows you why, plan by
                plan.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <GoHighLevelPricingVisual />
            </div>
          </div>
        </section>

        {/* -- The plans -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE PLANS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Three Plans, Three Prices
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Every plan has the core system: funnels, CRM, calendars,
              email and SMS. The price goes up with sub-accounts, API
              access and the right to sell it yourself. Here is what each
              one costs and what you get for it.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  {plan.popular && (
                    <span className="absolute right-4 top-4 rounded-md bg-[#F97316] px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-white">
                      MOST POPULAR
                    </span>
                  )}
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <plan.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-base font-medium text-[var(--text-primary)]">
                        {plan.name}
                      </p>
                      <p className="text-sm text-black/60 dark:text-white/60">
                        {plan.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="mt-6 font-display text-4xl font-bold text-[var(--text-primary)]">
                    ${plan.price}
                    <span className="text-base font-medium text-black/60 dark:text-white/60">
                      /month
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                    ${plan.annual} a year, pay for 10 months, get 12
                  </p>
                  <ul className="mt-5 space-y-2">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-black/60 dark:text-white/60"
                      >
                        <CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm text-[var(--text-primary)]">
                    {plan.best}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-12 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <p className="max-w-xl text-[var(--text-secondary)]">
                One thing worth saying plainly. Founder used to be called
                Agency Pro, and before that SaaS Pro. Same plan, new name.
                If you read an old review that talks about Agency Pro at
                $497 a month, it is talking about Founder. And if a quote
                you got somewhere mentions a different price for any of
                these three plans, check the date on it. GoHighLevel has
                kept these prices steady, but old pages and old videos
                still show old numbers, and that is where most of the
                confusion comes from. The prices in this guide were checked
                in November 2026.
              </p>
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
                />
                <GoHighLevelPricingSummaryVisual />
              </div>
            </div>
          </div>
        </section>

        {/* -- Which plan fits -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHICH ONE FITS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Which Plan Fits Your Business?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The plan is not about how big your business is. It is about
              how many accounts you need and whether you sell the system
              yourself. Most businesses fit into one of these three, and
              the honest answer is usually the cheapest one that covers
              what you need.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CHOOSE.map((item) => (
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
                    <CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-[#6E73BE]" />
                    {item.point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- Before you pay -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              BEFORE YOU PAY
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Four Things to Know Before You Pay
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The monthly price is the headline, not the whole bill. These
              four decide what you actually pay in the first year, and
              the last one is the one most businesses miss.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DETAILS.map((item) => (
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
              <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60">
                <p className="text-base font-medium text-[var(--text-primary)]">
                  The setup is separate
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  The subscription is what you pay GoHighLevel. The setup,
                  your funnels, CRM, pipelines and automations built inside
                  your own account, is separate work. See my guide on{" "}
                  <a
                    href="/guides/gohighlevel-setup-cost"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    what a GoHighLevel setup costs
                  </a>{" "}
                  to see how the two fit together.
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
              GoHighLevel Pricing Questions, Answered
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
              Picked a plan? Now get it set up right.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me which plan fits your business and what you need it
              to do, and I will send a clear plan, timeline and price. No
              jargon, no hourly billing, just a fixed quote before we
              start.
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
