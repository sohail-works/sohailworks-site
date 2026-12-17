// Step 20 - Guide 20: GoHighLevel Pricing
// Route: app/guides/gohighlevel-pricing/page.js
// Destination file: app/guides/gohighlevel-pricing/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { GoHighLevelPricingVisual } from "@/components/GoHighLevelPricingVisual";
import { GoHighLevelPricingSummaryVisual } from "@/components/GoHighLevelPricingSummaryVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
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
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "GoHighLevel Pricing: What Does It Cost in 2026?",
  description:
    "GoHighLevel pricing 2026: real monthly totals for Starter $97, Unlimited $297 and Founder $497, plus the add-ons and usage that push the bill up.",
  alternates: {
    canonical: "https://www.sohailworks.com/guides/gohighlevel-pricing",
  },
  openGraph: {
    title: "GoHighLevel Pricing: What Does It Cost in 2026?",
    description:
      "GoHighLevel pricing 2026: real monthly totals for Starter $97, Unlimited $297 and Founder $497, plus the add-ons and usage that push the bill up.",
    url: "https://www.sohailworks.com/guides/gohighlevel-pricing",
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
    title: "GoHighLevel Pricing: What Does It Cost in 2026?",
    description:
      "GoHighLevel pricing 2026: real monthly totals for Starter $97, Unlimited $297 and Founder $497, plus the add-ons and usage that push the bill up.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "GoHighLevel Pricing: What Does It Cost in 2026?",
    description:
      "GoHighLevel pricing 2026: real monthly totals for Starter $97, Unlimited $297 and Founder $497, plus the add-ons and usage that push the bill up.",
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
          text: "Starter is $97 a month, Unlimited is $297 a month, and Founder is $497 a month. Pay yearly and you get two months free, so the annual prices are $970, $2,970 and $4,970. There is also a 14-day free trial. Prices checked November 2026, confirm on gohighlevel.com/pricing before you buy. Your real bill is usually higher than the plan price: a solo user typically pays $100 to $200 a month once usage and add-ons are in, and a small agency $400 to $800.",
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
          text: "Two things sit on top of the plan price. First, add-ons: WhatsApp is $10 a month, online listings $30, AI Employee Growth $50 a month per sub-account, SEO $79, and a branded client portal $49, all checked December 2026 on gohighlevel.com/pricing. WordPress hosting is $10 a month for 1 site, $220 a month for 25 sites and $497 a month for unlimited sites, checked December 2026 in HighLevel's own pricing guide. Second, usage: phone numbers, calls, texts, emails and AI use are billed as usage-based on top of the plan, and GoHighLevel does not publish a single flat rate for them, so budget for usage on top of the plan. On Unlimited you can rebill usage at cost, and on Founder with a markup. For scale, one published example puts 2,000 texts, 300 call minutes, one phone number and 10,000 emails at $27.82 of usage in a month (HighLevelAutomationTeam, December 2026).",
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

const ADDONS = [
  {
    name: "AI Employee Growth",
    price: "$50",
    per: "a month, per sub-account",
    note: "AI help inside one client account. Add it only where a client actually uses it, because the cost repeats per sub-account.",
  },
  {
    name: "AI Employee Unlimited",
    price: "$97",
    per: "a month",
    note: "The flat version of the same AI add-on. Compare it with the per-account price once you know how many accounts need it.",
  },
  {
    name: "Branded Client Portal",
    price: "$49",
    per: "a month",
    note: "A client portal under your own brand instead of GoHighLevel branding.",
  },
  {
    name: "Dedicated email IPs",
    price: "$59",
    per: "a month, per IP",
    note: "Your own sending IP for email. One IP is $59 a month, two are $118. Only worth it when email volume is high enough to need it.",
  },
  {
    name: "HIPAA",
    price: "$297",
    per: "a month",
    note: "For health and medical clients that need HIPAA compliance. It costs as much as the whole Unlimited plan, so price it into the client fee.",
  },
  {
    name: "Online listings",
    price: "$30",
    per: "a month",
    note: "Listings management for a business. Cheap on its own, and easy to forget when you add up the bill.",
  },
  {
    name: "Premium prospecting",
    price: "$29",
    per: "a month",
    note: "Prospecting data on top of the plan. A small add-on, but it still counts in the monthly total.",
  },
  {
    name: "Premium support",
    price: "$500",
    per: "a month",
    note: "Priority support from GoHighLevel. It costs more than the Founder plan itself, so it is an agency decision, not a default.",
  },
  {
    name: "SEO (Search Atlas)",
    price: "$79",
    per: "a month",
    note: "SEO tools built into the platform. Compare it with a standalone SEO tool before you pay for both.",
  },
  {
    name: "WhatsApp",
    price: "$10",
    per: "a month",
    note: "WhatsApp messaging inside GoHighLevel. The cheapest add-on here, and the one most local businesses actually need.",
  },
  {
    name: "White label mobile",
    price: "$497",
    per: "a month",
    note: "Your own branded mobile app. Same price as the whole Founder plan, so it only makes sense when clients use the app.",
  },
  {
    name: "WordPress hosting",
    price: "from $10",
    per: "a month",
    note: "Hosting for WordPress sites inside GoHighLevel. The tiers are $10 a month for 1 site, $220 a month for 25 sites, and $497 a month for unlimited sites, checked December 2026 in HighLevel's own pricing guide. Three sites on the 1-site tier cost $30 a month.",
  },
];

const TOTALS = [
  {
    title: "One business, WhatsApp switched on",
    maths: "Starter $97 + WhatsApp $10 = $107 a month",
    desc: "The most common real bill for a single local business. Starter covers the system, WhatsApp covers the messaging clients actually reply on. Add online listings at $30 and the total is $137 a month.",
  },
  {
    title: "Growing business that wants SEO tools",
    maths: "Unlimited $297 + SEO $79 = $376 a month",
    desc: "Unlimited for the extra accounts and API, plus Search Atlas for SEO. Add WhatsApp at $10 and the total is $386 a month. This is the bill most growing businesses should budget for, not $297.",
  },
  {
    title: "Agency with a branded portal",
    maths: "Unlimited $297 + Branded Client Portal $49 = $346 a month",
    desc: "Clients log into a portal with your brand on it. Swap the portal for AI Employee Unlimited at $97 and the total is $394 a month instead.",
  },
  {
    title: "Agency selling to health clients",
    maths: "Founder $497 + HIPAA $297 = $794 a month",
    desc: "Founder for SaaS Mode, HIPAA because the clients need it. One HIPAA client does not pay for this on its own, so the cost has to sit inside what those clients pay you.",
  },
  {
    title: "Agency that wants priority support",
    maths: "Founder $497 + Premium support $500 = $997 a month",
    desc: "Premium support alone costs more than the Founder plan. Add white label mobile at $497 as well and the total passes $1,400 a month before usage, so check that clients are actually paying for those extras.",
  },
  {
    title: "Agency with its own mobile app",
    maths: "Founder $497 + White label mobile $497 = $994 a month",
    desc: "Your own branded app doubles the Founder bill. It only makes sense when enough clients use the app to justify it, and the app cost sits on top of every other add-on you run.",
  },
];

// Plan cost per client, before add-ons and usage. Simple division of the plan price.
const PERCLIENT = [
  {
    plan: "Starter, 3 sub-accounts used",
    maths: "$97 / 3 = $32.33 per sub-account a month",
    desc: "Starter caps at 3 sub-accounts, so the cheapest the plan cost gets per account is $32.33 a month, and only when all three are in use. With one account in use, the full $97 sits on that one business.",
  },
  {
    plan: "Unlimited, 5 clients",
    maths: "$297 / 5 = $59.40 per client a month",
    desc: "Unlimited has no sub-account cap, so the plan cost per client falls as you add clients. Five clients share the $297 bill at $59.40 each, before add-ons and usage.",
  },
  {
    plan: "Unlimited, 10 clients",
    maths: "$297 / 10 = $29.70 per client a month",
    desc: "Ten clients halve the per-client plan cost again to $29.70 a month each. This is why Unlimited is the plan agencies grow into: the platform cost per client keeps falling.",
  },
  {
    plan: "Unlimited, 20 clients",
    maths: "$297 / 20 = $14.85 per client a month",
    desc: "At twenty clients the plan itself costs $14.85 per client a month. Add-ons and usage are still extra, and they are what decide whether each client is profitable.",
  },
  {
    plan: "Founder, 5 clients",
    maths: "$497 / 5 = $99.40 per client a month",
    desc: "Founder costs more than Unlimited, so at five clients the plan cost is $99.40 each. You pay the extra $200 a month over Unlimited for SaaS Mode and markup rebilling, not for more platform.",
  },
  {
    plan: "Founder, 10 clients",
    maths: "$497 / 10 = $49.70 per client a month",
    desc: "At ten clients the Founder plan cost is $49.70 each, before add-ons and usage. At twenty clients it is $24.85 each. The maths only works when clients pay you more than their share of the plan plus their share of add-ons and usage.",
  },
];

// --- --- Data: real monthly bill by user type --- ---
const REALBILL = [
  {
    who: "Solo user",
    total: "$100 to $200",
    drives: "Starter plan plus a little usage and one add-on",
  },
  {
    who: "Small agency",
    total: "$400 to $800",
    drives: "Unlimited plan plus add-ons and usage across a few clients",
  },
  {
    who: "Clinic",
    total: "$600 to $1,000+",
    drives: "Unlimited or Founder plus HIPAA and usage",
  },
  {
    who: "SaaS reseller",
    total: "$800 to $1,500+",
    drives: "Founder plan plus white-label extras and client usage",
  },
];

// --- --- Data: year-one scenarios --- ---
const YEARONE = [
  { scenario: "Solo, do it yourself", total: "$1,764" },
  { scenario: "Agency, 5 clients", total: "$7,464" },
  { scenario: "Healthcare with HIPAA", total: "$13,528" },
  { scenario: "SaaS reseller", total: "$14,564" },
];

// --- --- Data: costs buyers miss --- ---
const MISSED = [
  {
    icon: Wallet,
    title: "The prepaid wallet",
    desc: "Usage is paid from a prepaid wallet, not billed after the fact. Fund the wallet before your first client bill, or calls and texts stop when the balance runs out.",
  },
  {
    icon: CreditCard,
    title: "A2P registration",
    desc: "Texting in the US needs A2P 10DLC registration: a one-time fee plus monthly campaign fees on top of the per-text price. It is a small line that surprises buyers who budget only for the plan.",
  },
  {
    icon: Users,
    title: "AI is priced per sub-account",
    desc: "AI Employee Growth is $50 per sub-account, not per agency. Ten clients using it add $500 a month, so count it per client before you agree a client price.",
  },
  {
    icon: Clock,
    title: "HIPAA cannot be cancelled",
    desc: "The HIPAA add-on at $297 a month cannot be cancelled once it is on. Only add it when the client genuinely needs it, because it stays on the bill.",
  },
  {
    icon: Target,
    title: "Starter tops out at 3 sub-accounts",
    desc: "Starter includes 3 sub-accounts and no more. The fourth client forces an upgrade to Unlimited at $297 a month, so a growing agency hits a hard ceiling, not a soft one.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much does GoHighLevel cost per month?",
    a: "Starter is $97 a month, Unlimited is $297 a month, and Founder is $497 a month. Pay yearly and you get two months free, so the annual prices are $970, $2,970 and $4,970. There is also a 14-day free trial. Prices checked November 2026, confirm on gohighlevel.com/pricing before you buy. Your real bill is usually higher than the plan price: a solo user typically pays $100 to $200 a month once usage and add-ons are in, and a small agency $400 to $800.",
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
    a: "Two things sit on top of the plan price. First, add-ons: WhatsApp is $10 a month, online listings $30, AI Employee Growth $50 a month per sub-account, SEO $79, and a branded client portal $49, all checked December 2026 on gohighlevel.com/pricing. WordPress hosting is $10 a month for 1 site, $220 a month for 25 sites and $497 a month for unlimited sites, checked December 2026 in HighLevel's own pricing guide. Second, usage: phone numbers, calls, texts, emails and AI use are billed as usage-based on top of the plan, and GoHighLevel does not publish a single flat rate for them, so budget for usage on top of the plan. On Unlimited you can rebill usage at cost, and on Founder with a markup. For scale, one published example puts 2,000 texts, 300 call minutes, one phone number and 10,000 emails at $27.82 of usage in a month (HighLevelAutomationTeam, December 2026).",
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
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                <a
                  href="/guides/what-is-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel
                </a>{" "}
                has three plans, and the price is public:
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
                that sit on top of the monthly price. Plan prices checked
                November 2026, add-ons checked December 2026, confirm on
                gohighlevel.com/pricing before you buy.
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
              email and{" "}
              <a
                href="/guides/gohighlevel-missed-call-text-back"
                className="font-medium text-[var(--primary)] underline"
              >
                SMS
              </a>
              . The price goes up with sub-accounts, API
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
                in November 2026. One more trap: gohighlevel.com/pricing-info
                is an older page that shows only two plans, no Founder plan,
                no add-ons and no usage charges. Use gohighlevel.com/pricing,
                the current page this guide is checked against.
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

        {/* -- What you actually pay -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              REAL MONTHLY TOTALS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What You Actually Pay Each Month
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The plan price is the starting point, not the bill. Almost
              every real setup adds at least one add-on, and usage sits on
              top of that. These are worked examples from the official
              prices on gohighlevel.com/pricing, checked December 2026.
              Every total here is plan plus add-ons, before usage, because
              usage is billed separately and GoHighLevel does not publish
              a single flat rate for it.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TOTALS.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <Wallet className="h-6 w-6" />
                    </div>
                    <p className="text-base font-medium text-[var(--text-primary)]">
                      {item.title}
                    </p>
                  </div>
                  <p className="mt-4 text-base font-medium text-[var(--text-primary)]">
                    {item.maths}
                  </p>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-xl text-[var(--text-secondary)]">
              The annual discount in this guide applies to the plan price:
              pay for 10 months, get 12. Add-ons are listed as monthly
              prices, so do not apply the yearly discount to them when you
              work out your bill. And remember the usage line: SMS, email
              and AI use are marked as usage-based on the official pricing
              page, with no published flat rate, so the totals above are
              the floor of the real bill, not the ceiling.
            </p>
          </div>
        </section>

        {/* -- Your real bill -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              YOUR REAL BILL
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Your Real Monthly Bill Looks Like
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The plan price is not the bill. The real bill is plan plus
              usage plus AI plus add-ons, and it changes a lot by who you
              are. Use the row that matches you, not the headline price.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Who you are
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Typical monthly total
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      What drives it
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {REALBILL.map((row) => (
                    <tr
                      key={row.who}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.who}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.total}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.drives}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
              One published example makes usage concrete. A month with
              2,000 texts, 300 call minutes, one phone number and 10,000
              emails came to $27.82 of usage, according to the
              HighLevelAutomationTeam guide updated 1 December 2026. That
              is the usage line on top of the plan and add-ons, not inside
              it.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      First-year scenario
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Year-one total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {YEARONE.map((row) => (
                    <tr
                      key={row.scenario}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.scenario}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
              Year-one totals from the HighLevelAutomationTeam guide,
              updated 1 December 2026. They cover plan, add-ons and usage
              for the first year, so they are the honest first-year cost,
              not the first-month price.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              AI pricing is per sub-account, not per agency. AI Employee
              Growth is $50 a month per sub-account and AI Employee
              Unlimited is $97 a month, both already in the add-on list
              below. Voice AI is pay per use on top: $0.045 a minute for
              the engine plus $0.015 to $0.170 a minute for the voice, so a
              busy AI receptionist adds up fast.
            </p>
          </div>
        </section>

        {/* -- Add-ons -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              ADD-ONS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              The Add-Ons That Push the Bill Up
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Every price below is from the official pricing page,
              gohighlevel.com/pricing, checked December 2026. Stack the
              ones you need on top of your plan price and you get your
              real monthly total. The expensive ones are easy to miss:
              premium support at $500 a month costs more than the Founder
              plan itself.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ADDONS.map((addon) => (
                <div
                  key={addon.name}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#6E73BE]/30 bg-[#6E73BE]/10 text-[#6E73BE] transition-transform duration-300 group-hover:scale-110">
                      <CreditCard className="h-6 w-6" />
                    </div>
                    <p className="text-base font-medium text-[var(--text-primary)]">
                      {addon.name}
                    </p>
                  </div>
                  <p className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {addon.price}
                    <span className="text-sm font-medium text-black/60 dark:text-white/60">
                      {" "}
                      {addon.per}
                    </span>
                  </p>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {addon.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- Costs buyers miss -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              COSTS BUYERS MISS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Costs Buyers Miss
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              These five are the lines that surprise buyers after the
              first bill. Check each one before you pay, not after.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MISSED.map((item) => (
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
            <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
              How it compares to HubSpot: HubSpot Marketing Hub
              Professional runs $800 to $890 a month plus $3,000
              onboarding, against GoHighLevel Unlimited at $297 a month
              with no onboarding fee. GoHighLevel is cheaper, but compare
              what each one includes before you call it a saving.
            </p>
          </div>
        </section>

        {/* -- Per-client economics -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              PER-CLIENT COSTS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Each Client Costs You
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              If you manage clients on GoHighLevel, the plan price alone
              tells you nothing. Divide it by the number of clients and
              you get the platform cost per client. These figures are
              simple division of the verified plan prices, before add-ons
              and before usage, so treat them as the platform share only.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PERCLIENT.map((row) => (
                <div
                  key={row.plan}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <Users className="h-6 w-6" />
                    </div>
                    <p className="text-base font-medium text-[var(--text-primary)]">
                      {row.plan}
                    </p>
                  </div>
                  <p className="mt-4 text-base font-medium text-[var(--text-primary)]">
                    {row.maths}
                  </p>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-xl text-[var(--text-secondary)]">
              Reselling with SaaS Mode works the same way, and it needs
              the Founder plan at $497 a month. Your cost per client is
              the Founder price divided by your client count, plus each
              client share of add-ons and usage. What you charge a client
              has to cover that full share, not just the plan slice, or
              the client loses you money. This guide gives you the cost
              side of that maths only: it does not set a resale price for
              you, because the right price depends on what you include
              for each client.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              If you resell services to clients, GoHighLevel has an Agency
              Wallet that holds the money for client usage, phone, email
              and AI, and a reselling section in its pricing guide for the
              services you sell on. The wallet is how usage gets paid and
              rebilled, so set it up and fund it before your first client
              bill, not after.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              One warning from the numbers above. A per-client add-on
              changes the maths fast. AI Employee Growth at $50 a month
              per sub-account adds $50 to every client that uses it, so
              ten clients on it add $500 a month to the bill. Per-account
              add-ons are where small agencies quietly lose their margin,
              so count them per client before you agree a client price.
            </p>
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
