// Step 28 - Guide 28: How Much Does a WooCommerce Website Cost to Build?
// Route: app/guides/woocommerce-website-development-cost/page.js
// Destination file: app/guides/woocommerce-website-development-cost/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { WooCommerceCostVisual } from "@/components/WooCommerceCostVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  ShoppingCart,
  Store,
  Palette,
  CreditCard,
  Plug,
  Copy,
  Gauge,
  Receipt,
  RefreshCw,
  ShieldAlert,
  Clock,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "How Much Does a WooCommerce Website Cost to Build?",
  description:
    "A WooCommerce website costs a few hundred dollars DIY, $2,000-$5,000 for a small build, and $5,000-$15,000 custom. What moves the price, and the running costs.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/woocommerce-website-development-cost",
  },
  openGraph: {
    title: "How Much Does a WooCommerce Website Cost to Build?",
    description:
      "A WooCommerce website costs a few hundred dollars DIY, $2,000-$5,000 for a small build, and $5,000-$15,000 custom. What moves the price, and the running costs.",
    url: "https://www.sohailworks.com/guides/woocommerce-website-development-cost",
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
    title: "How Much Does a WooCommerce Website Cost to Build?",
    description:
      "A WooCommerce website costs a few hundred dollars DIY, $2,000-$5,000 for a small build, and $5,000-$15,000 custom. What moves the price, and the running costs.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "How Much Does a WooCommerce Website Cost to Build?",
    description:
      "A WooCommerce website costs a few hundred dollars DIY, $2,000-$5,000 for a small build, and $5,000-$15,000 custom. What moves the price, and the running costs.",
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
      "https://www.sohailworks.com/guides/woocommerce-website-development-cost",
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
        name: "How Much Does a WooCommerce Website Cost to Build?",
        item: "https://www.sohailworks.com/guides/woocommerce-website-development-cost",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does a WooCommerce website cost to build?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most small stores land between $2,000 and $5,000 with a freelancer, or $5,000 to $15,000 with a professional custom build. A DIY setup on a premium theme costs a few hundred to $2,000, and advanced or enterprise builds start at $15,000 and go past $30,000. Add $500 to $3,000 a year in running costs on top of the build.",
        },
      },
      {
        "@type": "Question",
        name: "Is WooCommerce really free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The WooCommerce plugin itself is free, and so is WordPress. What costs money is everything around the plugin: hosting, a domain name, a theme, premium plugins, payment processing fees and the developer who puts it together. A live store always has a bill, even when the plugin costs nothing.",
        },
      },
      {
        "@type": "Question",
        name: "What are the running costs of a WooCommerce store?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A small store usually runs $500 to $3,000 a year: hosting from $48 a year on shared plans to $1,380 or more on premium managed hosting, a domain at $10 to $20 a year, a theme up to $149 a year, premium plugins typically $100 to $500 a year, and payment processing at 2.9 percent plus $0.30 per transaction. Maintenance is on top if you pay someone to handle it.",
        },
      },
      {
        "@type": "Question",
        name: "Why do WooCommerce quotes vary so much?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because no two stores are the same job. Product count, custom design, payment and shipping rules, integrations with a CRM or accounting system, content and migration work, and speed and SEO requirements all move the price. A store with 20 products on a premium theme and a store with 2,000 products, subscriptions and an ERP connection are different projects with different prices.",
        },
      },
      {
        "@type": "Question",
        name: "Should I build my WooCommerce store myself or hire a developer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Build it yourself when the catalogue is small, the design can come from a premium theme, and you have time to learn the setup. Hire a developer when the store takes real orders every day, needs custom design or integrations, or has to be fast and rank on Google from day one. A store that earns money is worth a professional build.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const TIERS = [
  {
    icon: Store,
    name: "DIY setup",
    range: "A few hundred to $2,000",
    desc: "A premium theme, your own setup work, standard payments and shipping. You pay with time instead of money, and you learn the store as you build it.",
    point: "Best for: new stores, small catalogues, tight budgets.",
  },
  {
    icon: ShoppingCart,
    name: "Small store, freelancer",
    range: "$2,000-$5,000",
    desc: "A tailored design, payments and shipping set up properly, and a few custom touches. The most common tier for a small business that wants a reliable launch.",
    point: "Best for: growing stores that need a reliable launch.",
  },
  {
    icon: Palette,
    name: "Professional custom store",
    range: "$5,000-$15,000",
    desc: "Custom design, product setup, integrations, speed and SEO basics. Built to sell every day, not just to look like a shop.",
    point: "Best for: established businesses that sell every day.",
  },
  {
    icon: Gauge,
    name: "Advanced or enterprise",
    range: "$15,000-$30,000+",
    desc: "Subscriptions, multi-vendor or marketplace features, ERP and CRM connections, or a headless front end. Complex builds start at $30,000 and go past $150,000.",
    point: "Best for: high volume, complex rules, multiple systems.",
  },
];

const FACTORS = [
  {
    icon: Copy,
    title: "Products and catalogue size",
    desc: "Twenty products and two thousand products are different jobs. Variations, product photos, descriptions and data entry all take hours, and a big catalogue costs more to set up and to keep fast.",
  },
  {
    icon: Palette,
    title: "Design: theme or custom",
    desc: "A premium theme with your branding is the cheapest route. A custom design costs more because someone designs every page for your store, but it is the only way to look different from every other WooCommerce store.",
  },
  {
    icon: CreditCard,
    title: "Payments and shipping",
    desc: "One card gateway and flat shipping is simple. Multiple gateways, shipping zones, live carrier rates, tax rules and multi-currency add setup time and testing, and each one has to work on the first real order.",
  },
  {
    icon: Plug,
    title: "Integrations",
    desc: "Connecting the store to your email tool, CRM, accounting or booking system is where quotes grow. Each integration is a small project of its own, and it has to keep working after launch.",
  },
  {
    icon: Clock,
    title: "Content and migration",
    desc: "Moving products from Shopify, another platform or a spreadsheet takes real time. So does writing product descriptions and preparing photos. Content work is often the biggest hidden part of a quote.",
  },
  {
    icon: Gauge,
    title: "Speed and SEO",
    desc: "A fast store sells more and ranks better. Performance work, Core Web Vitals and SEO setup are not extras on a store that has to earn money. My WooCommerce SEO guide covers what the SEO side looks like.",
  },
];

const RUNNING = [
  {
    label: "Hosting",
    range: "$48-$1,380+ a year",
  },
  {
    label: "Domain name",
    range: "$10-$20 a year",
  },
  {
    label: "SSL certificate",
    range: "$0, included with most hosts",
  },
  {
    label: "Theme",
    range: "$0-$149 a year",
  },
  {
    label: "Premium plugins",
    range: "$100-$500 a year, typical",
  },
  {
    label: "Payment processing",
    range: "2.9% + $0.30 per order",
  },
  {
    label: "Maintenance",
    range: "$49-$299 a month, if hired",
  },
];

const HIDDEN = [
  {
    icon: RefreshCw,
    title: "Plugin renewals every year",
    desc: "Premium plugins are annual subscriptions, not one-time buys. Each plugin renews every year, and the stack grows as the store grows. A store with six premium plugins can pay several hundred dollars a year just in renewals.",
  },
  {
    icon: Receipt,
    title: "Payment fees at scale",
    desc: "Payment fees are a percentage, so they grow with your sales. At $100,000 in annual revenue, a 2.9 percent processing fee costs $2,900 a year. It is the biggest ongoing cost for most stores, and the most underestimated.",
  },
  {
    icon: ShieldAlert,
    title: "Cheap hosting costs sales",
    desc: "Budget shared hosting looks cheap until a slow store loses customers and rankings. A store that takes real orders needs hosting that stays fast under traffic, and that costs more than the cheapest plan.",
  },
  {
    icon: Copy,
    title: "Product entry and content",
    desc: "Two hundred products with photos and descriptions is days of work, whether you do it or pay someone to. Quotes that skip content work look cheap and land expensive, because the work still has to be done before launch.",
  },
];

const PICKS = [
  {
    icon: Wrench,
    title: "Build it yourself when",
    desc: "The catalogue is small, a premium theme is good enough, and you have time to learn the setup. A new store with a tight budget can start this way and hire help later, when sales pay for it.",
    point: "Best for: new stores, small catalogues, tight budgets.",
  },
  {
    icon: ShoppingCart,
    title: "Hire a developer when",
    desc: "The store takes real orders every day, needs custom design or integrations, or has to be fast and rank on Google from day one. A store that earns money is worth a professional build, and a bad launch costs more than the build saved.",
    point: "Best for: stores that sell every day.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much does a WooCommerce website cost to build?",
    a: "Most small stores land between $2,000 and $5,000 with a freelancer, or $5,000 to $15,000 with a professional custom build. A DIY setup on a premium theme costs a few hundred to $2,000, and advanced or enterprise builds start at $15,000 and go past $30,000. Add $500 to $3,000 a year in running costs on top of the build.",
  },
  {
    q: "Is WooCommerce really free?",
    a: "The WooCommerce plugin itself is free, and so is WordPress. What costs money is everything around the plugin: hosting, a domain name, a theme, premium plugins, payment processing fees and the developer who puts it together. A live store always has a bill, even when the plugin costs nothing.",
  },
  {
    q: "What are the running costs of a WooCommerce store?",
    a: "A small store usually runs $500 to $3,000 a year: hosting from $48 a year on shared plans to $1,380 or more on premium managed hosting, a domain at $10 to $20 a year, a theme up to $149 a year, premium plugins typically $100 to $500 a year, and payment processing at 2.9 percent plus $0.30 per transaction. Maintenance is on top if you pay someone to handle it.",
  },
  {
    q: "Why do WooCommerce quotes vary so much?",
    a: "Because no two stores are the same job. Product count, custom design, payment and shipping rules, integrations with a CRM or accounting system, content and migration work, and speed and SEO requirements all move the price. A store with 20 products on a premium theme and a store with 2,000 products, subscriptions and an ERP connection are different projects with different prices.",
  },
  {
    q: "Should I build my WooCommerce store myself or hire a developer?",
    a: "Build it yourself when the catalogue is small, the design can come from a premium theme, and you have time to learn the setup. Hire a developer when the store takes real orders every day, needs custom design or integrations, or has to be fast and rank on Google from day one. A store that earns money is worth a professional build.",
  },
];

export default function WooCommerceWebsiteDevelopmentCostPage() {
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
                How Much Does a WooCommerce Website Cost to Build?
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                A WooCommerce website costs from a few hundred dollars if
                you build it yourself to $2,000-$5,000 for a small
                freelancer build and $5,000-$15,000 for a professional
                custom store. The plugin itself is free. What you pay for
                is everything around it: hosting, design, payments,
                shipping and the developer time.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is the cost, for business owners in the US and
                UK. It covers the four budget tiers, the six factors that
                move the price, and the running costs after launch. The
                build itself lives in my{" "}
                <a
                  href="/guides/woocommerce-website-development"
                  className="font-medium text-[var(--primary)] underline"
                >
                  WooCommerce website development guide
                </a>
                , so this guide does not repeat it.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: most small stores land between $2,000 and
                $5,000 with a freelancer, or $5,000 to $15,000 with a
                professional custom build. Add $500 to $3,000 a year in
                running costs. The rest of this guide shows what sits
                inside each number. Ranges are planning ranges from 2026
                pricing guides, checked December 2026, so confirm them
                with your developer before you budget.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <WooCommerceCostVisual />
            </div>
          </div>
        </section>

        {/* -- The tiers -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE TIERS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Four Budget Tiers, and What Each One Buys
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              These are planning ranges from 2026 pricing guides by
              Codeable, Gilzor, KrishaWeb and others, checked December
              2026. They are not quotes. Your store sits in a tier based
              on what it has to do, not on what you wish it cost.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {TIERS.map((item) => (
                <div
                  key={item.name}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-base font-medium text-[var(--text-primary)]">
                        {item.name}
                      </p>
                      <p className="font-mono text-sm font-bold text-[#F97316]">
                        {item.range}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.desc}
                  </p>
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {item.point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- What moves the price -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT MOVES THE PRICE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Six Factors That Move the Price
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Two stores can both be WooCommerce and cost ten times
              different amounts. These six factors are why.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FACTORS.map((item) => (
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
            <p className="mt-8 max-w-xl text-[var(--text-secondary)]">
              If a quote looks far cheaper than these tiers, ask which of
              these six it leaves out. The work still has to be done, and
              it usually gets paid for after launch, when it costs more.
            </p>
          </div>
        </section>

        {/* -- Running costs -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  RUNNING COSTS
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  The Running Costs After Launch
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  The build is a one-time cost. The store keeps costing
                  money every year after that. A small store usually runs
                  $500 to $3,000 a year, and a professional store runs
                  $1,800 to $3,000 or more in its first year, before
                  payment fees.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  Payment processing is the one cost that grows with your
                  sales. At 2.9 percent plus $0.30 per order, a store doing
                  $100,000 a year in sales pays about $2,900 a year in
                  processing fees alone. Budget for it from the start, or
                  it will surprise you in month six. My{" "}
                  <a
                    href="/guides/woocommerce-seo"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    WooCommerce SEO guide
                  </a>{" "}
                  covers the other side of running a store: getting found
                  so the sales cover these costs.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {RUNNING.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316]" />
                      {row.label}
                    </span>
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {row.range}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -- Hidden costs -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              HIDDEN COSTS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              The Costs Nobody Quotes You
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Four costs that never appear in a build quote, and always
              appear in the first year.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {HIDDEN.map((item) => (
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

        {/* -- The decision -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE DECISION
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Build It Yourself or Hire Someone?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              It depends on what the store has to do, and what your time
              is worth.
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
                  Rather have it handled?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me what you sell and I will give you a fixed quote
                  for the build, with the running costs listed separately
                  so nothing surprises you later. See how I work on my{" "}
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
              WooCommerce Website Cost Questions, Answered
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
              Want a fixed price for your store?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what you sell and I will send a clear build price,
              timeline and the running costs, before we start. See my{" "}
              <a
                href="/wordpress-development-services"
                className="font-medium text-[var(--primary)] underline"
              >
                WordPress development services
              </a>{" "}
              page for what a build includes.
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
            <p className="max-w-2xl text-[var(--text-secondary)]">Still choosing a platform? Read <a href="/blog/shopify-vs-wordpress" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">the store platform comparison for small businesses</a>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
