// Step 29 - Guide 29: WooCommerce SEO Services
// Route: app/guides/woocommerce-seo-services/page.js
// Destination file: app/guides/woocommerce-seo-services/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { WooCommerceSeoServicesVisual } from "@/components/WooCommerceSeoServicesVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Search,
  ShoppingBag,
  Gauge,
  FileText,
  Link2,
  Wallet,
  BadgeCheck,
  BarChart3,
  ShieldAlert,
  Clock,
  CheckCircle2,
  Wrench,
  TrendingUp,
  Store,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "WooCommerce SEO Services: What You Get and What They Cost",
  description:
    "A WooCommerce SEO service does the technical fixes, product SEO and content your store needs to rank. What is included, how to judge one, and what it costs.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/woocommerce-seo-services",
  },
  openGraph: {
    title: "WooCommerce SEO Services: What You Get and What They Cost",
    description:
      "A WooCommerce SEO service does the technical fixes, product SEO and content your store needs to rank. What is included, how to judge one, and what it costs.",
    url: "https://www.sohailworks.com/guides/woocommerce-seo-services",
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
    title: "WooCommerce SEO Services: What You Get and What They Cost",
    description:
      "A WooCommerce SEO service does the technical fixes, product SEO and content your store needs to rank. What is included, how to judge one, and what it costs.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "WooCommerce SEO Services: What You Get and What They Cost",
    description:
      "A WooCommerce SEO service does the technical fixes, product SEO and content your store needs to rank. What is included, how to judge one, and what it costs.",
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
      "https://www.sohailworks.com/guides/woocommerce-seo-services",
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
        name: "WordPress Development Services",
        item: "https://www.sohailworks.com/wordpress-development-services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "WooCommerce SEO Services",
        item: "https://www.sohailworks.com/guides/woocommerce-seo-services",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much do WooCommerce SEO services cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Published 2026 benchmarks put a one-time technical audit at $199 to $1,900, and monthly retainers at $249 to $4,400 for smaller stores, $2,000 to $6,500 for WooCommerce stores in general, and $3,000 to $10,000 for growing stores. Ahrefs surveyed 439 SEO providers and found the most common retainer is $501 to $1,000 a month, with agencies averaging about $3,200. Always confirm the price with the provider before you hire, because the price follows your catalogue size, not a fixed menu.",
        },
      },
      {
        "@type": "Question",
        name: "How long before a WooCommerce store sees results from SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Quick technical wins can show in a few weeks, but real ranking movement for a store usually takes three to six months of steady work. A store with a small catalogue in a low competition niche moves faster. A store with thousands of products, or one competing against big brands, takes longer. Anyone who promises page one in thirty days is selling a promise they cannot keep.",
        },
      },
      {
        "@type": "Question",
        name: "What is included in a WooCommerce SEO service?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A proper service covers six things: a technical audit and the fixes that follow, product page optimisation, category page structure, content that answers buyer questions, product schema so Google and AI shopping assistants understand your products, and links and local signals that build trust. If a quote covers only one or two of these, ask what happens to the rest.",
        },
      },
      {
        "@type": "Question",
        name: "Can I do WooCommerce SEO myself instead of hiring?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, and for a small store it is often the right first move. My WooCommerce SEO guide walks through the how-to: titles, photos, reviews, speed and the quick wins. Hire when the store is big, when you have no time to do the work, or when the technical side is beyond you. The guide you are reading now is about hiring, not doing it yourself.",
        },
      },
      {
        "@type": "Question",
        name: "How do I know if an SEO service is actually working?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Look at three things every month: which product and category pages moved up in Google, how many clicks came from Search Console, and how many of those clicks turned into orders. A good provider reports all three, with the work done attached. Rankings alone are not proof, and traffic alone is not proof either. Orders from search are the proof.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const INCLUDED = [
  {
    icon: Gauge,
    title: "Technical audit and fixes",
    desc: "A full check of the store: crawl errors, broken links, duplicate product URLs, slow pages, mobile problems and checkout issues. Then the fixes, done on the store, not listed in a PDF and left to you.",
  },
  {
    icon: ShoppingBag,
    title: "Product page optimisation",
    desc: "Titles, descriptions and images that say what the product is, in the words buyers actually search. Every product page gets the same treatment, not just the ten best sellers.",
  },
  {
    icon: Store,
    title: "Category page structure",
    desc: "Categories arranged so Google can crawl the whole catalogue without getting lost in filters and variations. A store with a thousand products needs structure more than it needs more pages.",
  },
  {
    icon: FileText,
    title: "Content that answers buyers",
    desc: "Buying guides, comparisons and answers to the questions shoppers ask before they buy. This is the content that brings in people who are ready to order, not just browsers.",
  },
  {
    icon: Search,
    title: "Schema and AI search",
    desc: "Product schema on every product page, so Google shows price, availability and reviews in the results, and AI shopping assistants can name your products with the facts right.",
  },
  {
    icon: Link2,
    title: "Links and local signals",
    desc: "Links from real sites in your niche, plus local listings and reviews when you also serve customers nearby. No bought bulk links, no link farms, nothing that risks the store.",
  },
];

const COST = [
  {
    label: "One-time technical audit",
    range: "$199 to $1,900",
    note: "A defined piece of work. The audit lists every problem with the fix attached. Best first step if you are not sure what the store needs.",
  },
  {
    label: "Monthly retainer, small store",
    range: "$249 to $4,400 a month",
    note: "Published 2026 packages for smaller catalogues. What you get depends on the provider, so compare the included work, not just the price.",
  },
  {
    label: "Monthly retainer, WooCommerce in general",
    range: "$2,000 to $6,500 a month",
    note: "AdNabu's 2026 guide for WooCommerce specifically. Most growing stores land at $3,000 to $10,000 a month.",
  },
  {
    label: "Freelance consultant, hourly",
    range: "$50 to $300 an hour",
    note: "Hands-on help without a monthly plan. Good for a defined fix or a second opinion on a quote you already have.",
  },
];

const JUDGE = [
  {
    icon: BadgeCheck,
    title: "They ask about your products first",
    desc: "A good provider starts with what you sell, your margins and your best customers, not with a package price. If they quote before they know the store, they are selling a package, not a service.",
  },
  {
    icon: BarChart3,
    title: "They show real store results",
    desc: "Ask for a store like yours, with the before and after: rankings, clicks from Search Console and orders from search. A screenshot of one keyword is not proof.",
  },
  {
    icon: FileText,
    title: "They explain the work in plain words",
    desc: "You should be able to read the monthly plan and understand what happens to your store. If the plan is full of jargon you cannot follow, you cannot check whether the work was done.",
  },
  {
    icon: TrendingUp,
    title: "They report orders, not just rankings",
    desc: "The monthly report should show what was done, what changed and what comes next, tied to clicks and orders. Rankings move first, orders follow. Both belong in the report.",
  },
];

const FLAGS = [
  {
    icon: ShieldAlert,
    title: "Guaranteed page one",
    desc: "Nobody can guarantee a Google position, because nobody controls Google. A guarantee is a sales line, not a service promise.",
  },
  {
    icon: Link2,
    title: "Secret methods or bulk links",
    desc: "If they will not say where the links come from, the links are the kind that get a store penalised. Real links come from real sites, and the provider can name them.",
  },
  {
    icon: Clock,
    title: "A 12-month lock-in",
    desc: "SEO takes months, but a year-long contract with no exit is a trap. A fair deal is month to month, or a short minimum with a clear exit.",
  },
  {
    icon: FileText,
    title: "No report, no access",
    desc: "If they will not give you access to Search Console and Analytics, or they send no monthly report, you cannot check the work. Walk away.",
  },
];

const TIMELINE = [
  {
    when: "Month 1",
    title: "Audit and quick wins",
    desc: "The audit lands, the worst technical problems get fixed, and the store is set up in Search Console properly. Little ranking movement yet, but the store is now measurable.",
  },
  {
    when: "Month 3",
    title: "Pages start moving",
    desc: "Product and category pages that were fixed start climbing for their target searches. Clicks from Search Console rise. The first content pieces start bringing in buyers.",
  },
  {
    when: "Month 6",
    title: "Orders from search",
    desc: "Steady work compounds. The pages that rank bring clicks every week, and some of those clicks turn into orders. This is the point where the service either proves itself or it does not.",
  },
];

const PICKS = [
  {
    icon: Wrench,
    title: "Do it yourself when",
    desc: "The store is small, you have time to work on it, and the problems are the basic ones: titles, photos, reviews and speed. My WooCommerce SEO guide walks through the how-to step by step, and a one-time audit tells you exactly what to fix first.",
    point: "Best for: small stores with time to spare and a catalogue under a few hundred products.",
  },
  {
    icon: Store,
    title: "Hire a service when",
    desc: "The catalogue is large, the technical side is beyond you, or you have no time to do the work yourself. A store that already takes orders is losing money every month it sits on page three, and that is the real cost of waiting.",
    point: "Best for: growing stores, large catalogues and owners whose time is better spent running the business.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much do WooCommerce SEO services cost?",
    a: "Published 2026 benchmarks put a one-time technical audit at $199 to $1,900, and monthly retainers at $249 to $4,400 for smaller stores, $2,000 to $6,500 for WooCommerce stores in general, and $3,000 to $10,000 for growing stores. Ahrefs surveyed 439 SEO providers and found the most common retainer is $501 to $1,000 a month, with agencies averaging about $3,200. Always confirm the price with the provider before you hire, because the price follows your catalogue size, not a fixed menu.",
  },
  {
    q: "How long before a WooCommerce store sees results from SEO?",
    a: "Quick technical wins can show in a few weeks, but real ranking movement for a store usually takes three to six months of steady work. A store with a small catalogue in a low competition niche moves faster. A store with thousands of products, or one competing against big brands, takes longer. Anyone who promises page one in thirty days is selling a promise they cannot keep.",
  },
  {
    q: "What is included in a WooCommerce SEO service?",
    a: "A proper service covers six things: a technical audit and the fixes that follow, product page optimisation, category page structure, content that answers buyer questions, product schema so Google and AI shopping assistants understand your products, and links and local signals that build trust. If a quote covers only one or two of these, ask what happens to the rest.",
  },
  {
    q: "Can I do WooCommerce SEO myself instead of hiring?",
    a: "Yes, and for a small store it is often the right first move. My WooCommerce SEO guide walks through the how-to: titles, photos, reviews, speed and the quick wins. Hire when the store is big, when you have no time to do the work, or when the technical side is beyond you. The guide you are reading now is about hiring, not doing it yourself.",
  },
  {
    q: "How do I know if an SEO service is actually working?",
    a: "Look at three things every month: which product and category pages moved up in Google, how many clicks came from Search Console, and how many of those clicks turned into orders. A good provider reports all three, with the work done attached. Rankings alone are not proof, and traffic alone is not proof either. Orders from search are the proof.",
  },
];

export default function WooCommerceSeoServicesPage() {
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
                GUIDES / WOOCOMMERCE
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                WooCommerce SEO Services: What You Get and What They Cost
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                A WooCommerce SEO service is the work done for you: the
                technical fixes, the product optimisation and the content
                your store needs to rank, handled by someone who does it
                every day. You pay for the work and the judgement, not for
                a plugin and a promise.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is about hiring, not doing it yourself. If you
                want the how-to, my{" "}
                <a
                  href="/guides/woocommerce-seo"
                  className="font-medium text-[var(--primary)] underline"
                >
                  WooCommerce SEO guide
                </a>{" "}
                walks through titles, photos, reviews and speed step by
                step. What follows here is what a service includes, how to
                judge one, what it costs, and how long it takes.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: a proper service covers six things, from the
                technical audit to links and local signals. Published 2026
                benchmarks put a one-time audit at $199 to $1,900 and a
                monthly retainer anywhere from $249 to $10,000, depending
                on the size of your catalogue. The price follows the store,
                so confirm it with the provider before you hire.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <WooCommerceSeoServicesVisual />
            </div>
          </div>
        </section>

        {/* -- What is included -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IS INCLUDED
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What a WooCommerce SEO Service Actually Covers
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Six pieces of work, and a service worth hiring covers all
              six. If a quote covers only one or two, ask what happens to
              the rest, because the missing pieces are usually the ones
              that hold the store back.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUDED.map((item) => (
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

        {/* -- What it costs -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  WHAT IT COSTS
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  What WooCommerce SEO Services Cost in 2026
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  There is no single price, because the work follows the
                  size of your catalogue and the competition in your
                  market. These are published 2026 benchmarks, checked in
                  December 2026, from AdNabu, Progression Agency and an
                  Ahrefs survey of 439 SEO providers. They are market
                  ranges, not a quote, so confirm the price with the
                  provider before you hire.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  The cheapest honest way to start is a one-time audit. It
                  tells you exactly what the store needs, and you can
                  decide after that whether to hire for the monthly work
                  or do it yourself with my{" "}
                  <a
                    href="/guides/woocommerce-seo"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    WooCommerce SEO guide
                  </a>
                  . If the store itself is still being built, my{" "}
                  <a
                    href="/guides/woocommerce-website-development"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    WooCommerce website development guide
                  </a>{" "}
                  covers what a build includes.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {COST.map((row) => (
                  <div
                    key={row.label}
                    className="border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <Wallet className="h-4 w-4 shrink-0 text-[#F97316]" />
                        {row.label}
                      </span>
                      <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                        {row.range}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-black/60 dark:text-white/60">
                      {row.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -- How to judge one -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              HOW TO JUDGE ONE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Four Signs a WooCommerce SEO Service Is Worth Hiring
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Every provider says the same things on their sales page.
              These four signs are what separate the ones who do the work
              from the ones who sell the package.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {JUDGE.map((item) => (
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

        {/* -- Red flags -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              RED FLAGS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Four Red Flags That Mean Walk Away
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Any one of these is enough to say no. A store that gets
              penalised takes longer to recover than a store that was
              never optimised at all.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {FLAGS.map((item) => (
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

        {/* -- Timeline -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE TIMELINE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What to Expect in the First Six Months
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              SEO compounds, which is why it is slow at first and hard to
              stop later. Here is the honest shape of it for a
              WooCommerce store.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TIMELINE.map((item) => (
                <div
                  key={item.when}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <p className="font-mono text-xs tracking-[0.2em] text-[#F97316]">
                    {item.when}
                  </p>
                  <p className="mt-3 text-base font-medium text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- The decision -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE DECISION
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Do It Yourself or Hire a Service?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              It comes down to two things: how big the store is, and how
              much of your time it is worth.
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
                  Want your store checked first?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me about your store and I will check what is
                  holding it back, then give you a fixed quote before we
                  start. See how I work on my{" "}
                  <a
                    href="/wordpress-development-services"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    WordPress development services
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
              WooCommerce SEO Services Questions, Answered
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
              Want your WooCommerce store found on Google?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me about your store and I will send a clear plan, a
              timeline and a fixed price.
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
