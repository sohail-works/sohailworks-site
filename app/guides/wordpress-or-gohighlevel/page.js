// Step 7 - Guide 5: WordPress or GoHighLevel for a local business website
// Route: app/guides/wordpress-or-gohighlevel/page.js
// Destination file: app/guides/wordpress-or-gohighlevel/page.js
// After push: add this URL to the sitemap (9th URL) and request indexing once in GSC.

import dynamic from "next/dynamic";
import { WordPressOrGHLVisual } from "@/components/WordPressOrGHLVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Globe,
  PenLine,
  LayoutDashboard,
  Workflow,
  Phone,
  Search,
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "GoHighLevel vs WordPress 2026: Honest Comparison | SohailWorks",
  description:
    "GoHighLevel vs WordPress 2026: total cost, plugin stack maths, hybrid setup and the decision rule. WordPress wins on SEO, GoHighLevel on leads and follow-up.",
  alternates: {
    canonical: "https://www.sohailworks.com/guides/wordpress-or-gohighlevel",
  },
  openGraph: {
    title: "GoHighLevel vs WordPress 2026: Honest Comparison | SohailWorks",
    description:
      "GoHighLevel vs WordPress 2026: total cost, plugin stack maths, hybrid setup and the decision rule. WordPress wins on SEO, GoHighLevel on leads and follow-up.",
    url: "https://www.sohailworks.com/guides/wordpress-or-gohighlevel",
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
    title: "GoHighLevel vs WordPress 2026: Honest Comparison | SohailWorks",
    description:
      "GoHighLevel vs WordPress 2026: total cost, plugin stack maths, hybrid setup and the decision rule. WordPress wins on SEO, GoHighLevel on leads and follow-up.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "WordPress or GoHighLevel for a Local Business Website?",
    description:
      "GoHighLevel vs WordPress 2026: total cost, plugin stack maths, hybrid setup and the decision rule. WordPress wins on SEO, GoHighLevel on leads and follow-up.",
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
      "https://www.sohailworks.com/guides/wordpress-or-gohighlevel",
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
        name: "WordPress or GoHighLevel for a Local Business Website?",
        item: "https://www.sohailworks.com/guides/wordpress-or-gohighlevel",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I use WordPress and GoHighLevel together?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Many businesses run a WordPress website with GoHighLevel behind it for funnels, CRM and follow-up. The hybrid setup is WordPress in front for the site, blog and shop, and GoHighLevel behind it for forms, calendars and follow-up. You do not have to pick one and lose the other. The hybrid setup works, but check the connection when a form stops syncing: LeadConnector, the WordPress plugin that links the two, is rated 2.3 out of 5 on WordPress.org.",
        },
      },
      {
        "@type": "Question",
        name: "Is GoHighLevel a website builder?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It can build pages and funnels, but it is not a full website platform like WordPress. GoHighLevel is built for funnels, CRM and automation around the job.",
        },
      },
      {
        "@type": "Question",
        name: "Which one is better for SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "WordPress, for most local businesses. It gives you full control over pages, blog posts and technical SEO. GoHighLevel pages can rank, but WordPress is the stronger SEO tool. GoHighLevel pages can still rank for a single-location service business on low-competition local terms with proper setup. The honest limits are real, though: funnel pages have been indexed under URLs with random strings, and users report mobile PageSpeed scores in the 40s while a lean WordPress site routinely scores 90 or more.",
        },
      },
      {
        "@type": "Question",
        name: "Which one launches faster?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GoHighLevel, when the job is a funnel and follow-up. A full WordPress site with blog and service pages takes longer to build properly.",
        },
      },
      {
        "@type": "Question",
        name: "Which one should I pick?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pick by the job. If content and SEO matter most, WordPress. If capturing leads and following up matters most, GoHighLevel. If both matter, use both. Two clear rules: a membership or course site, or a plan to target more than 50 keywords or publish more than 20 posts, points to WordPress. Tell me on a free call and I will give you a fixed quote before we start, no hourly billing.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const WHEN_WORDPRESS_FITS = [
  {
    icon: PenLine,
    num: "01",
    title: "Content and SEO matter most",
    desc: "You want pages that rank, a blog that grows, and service pages for every area you cover. WordPress gives you full control over all of it, page by page.",
    good: "WordPress fits when: Google traffic is part of the plan, not an afterthought.",
  },
  {
    icon: LayoutDashboard,
    num: "02",
    title: "Full design control",
    desc: "You want the site to look exactly how you pictured it, with custom layouts, sections and pages. WordPress lets you build the design, not pick from a funnel template.",
    good: "WordPress fits when: the design has to match your brand, not a template.",
  },
  {
    icon: Globe,
    num: "03",
    title: "A website that grows with you",
    desc: "New services, new areas, new pages, new posts. A WordPress site grows one page at a time, and every page can bring in more local traffic over time.",
    good: "WordPress fits when: the site is a long term asset, not a one page funnel.",
  },
];

const WHEN_GHL_FITS = [
  {
    icon: Phone,
    num: "01",
    title: "Funnels that capture leads",
    desc: "The job is simple: a visitor lands, fills in the form, and becomes a lead. GoHighLevel funnels are built for exactly that, with no extra pages in the way.",
    good: "GoHighLevel fits when: the page has one job, capture the lead.",
  },
  {
    icon: Workflow,
    num: "02",
    title: "Follow-up that runs itself",
    desc: "A missed call gets a text back, a lead gets chased automatically, a review gets asked for. GoHighLevel is built for the follow-up around the job, not just the page.",
    good: "GoHighLevel fits when: leads go cold because nobody follows up.",
  },
  {
    icon: Search,
    num: "03",
    title: "Speed to launch",
    desc: "When the job is a funnel and follow-up, GoHighLevel launches faster than a full WordPress site. You get a working system in days, not weeks of page building.",
    good: "GoHighLevel fits when: you need leads this week, not a website next month.",
  },
];

// --- --- Data: the SEO angle --- ---
const SEO_ANGLE = [
  {
    icon: Search,
    num: "01",
    title: "SEO and blogging",
    desc: "WordPress wins here. Full control over pages, posts, categories and technical SEO means a blog that ranks and keeps bringing in traffic. GoHighLevel pages can rank, but blogging is not what a funnel builder is built for.",
    winner: "WordPress wins.",
  },
  {
    icon: Globe,
    num: "02",
    title: "Page speed",
    desc: "WordPress wins when the site is kept lean: fast hosting, a light theme and few plugins. A bloated WordPress site can be slower than a GoHighLevel funnel, so speed is won by how you build it, not by the platform name alone.",
    winner: "WordPress wins, when it is built lean.",
  },
  {
    icon: Phone,
    num: "03",
    title: "Lead capture",
    desc: "GoHighLevel wins here. Funnels, forms and calendars are built to turn a visitor into a lead in one step, with no extra pages in the way. A WordPress form can do the same job, but it takes plugins and setup to match it.",
    winner: "GoHighLevel wins.",
  },
  {
    icon: Workflow,
    num: "04",
    title: "Automation and simplicity",
    desc: "GoHighLevel wins on the follow-up: missed-call text-back, automatic chasing and review requests run without extra tools. WordPress needs a plugin for each one, and each plugin is another thing to update and pay for.",
    winner: "GoHighLevel wins.",
  },
];

// --- --- Data: GoHighLevel SEO limits, honestly --- ---
const GHL_SEO_LIMITS = [
  {
    num: "1",
    title: "Funnel pages indexed under random URLs",
    desc: "GoHighLevel funnel pages have been indexed under URLs with random strings appended, so the page Google shows is not the clean URL you built. Canonicals and the sitemap need manual attention, or the wrong URL ranks.",
  },
  {
    num: "2",
    title: "Mobile PageSpeed is a known weak spot",
    desc: "On GoHighLevel own ideas board, the request to fix mobile PageSpeed scored 35 out of 100 with 41 votes and was marked Complete in October 2023. Yet an operator reported 47 out of 100 in November 2024 and called it still so bad in May 2025. A lean WordPress site routinely scores 90 or more on mobile.",
  },
  {
    num: "3",
    title: "Schema control is still catching up",
    desc: "A September 2025 ideas-board request asks for a massive organic SEO tools update, naming limited schema markup automation and limited content management for SEO. GoHighLevel newer AI schema generator narrows the gap, but WordPress still gives you full control.",
  },
  {
    num: "4",
    title: "SEO tools come through Search Atlas",
    desc: "HighLevel added Search Atlas in March 2025 for keyword research, rank tracking, audits and OTTO. It is a reduced feature subset, priced per sub-account, with no bulk generate-all button, so it is a start, not a full SEO suite.",
  },
  {
    num: "5",
    title: "Portability and lock-in",
    desc: "GoHighLevel can clone a WordPress site in, but it offers no reverse export. A May 2025 feature request for a migration tool to convert HighLevel funnels and websites to native WordPress pages has no planned or shipped status. Plan as if the move is one way.",
  },
];

// --- --- Data: total cost, hybrid setup, migration risk, decision rules --- ---
const TCO_ROWS = [
  {
    platform: "WordPress",
    range: "$222 to $711 a month",
    includes:
      "Hosting, a theme or builder, SEO and form plugins, email and SMS tools, and a CRM or follow-up tool, each billed separately.",
    note: "Cheaper at the low end only if you keep the plugin list short. Every extra tool adds another monthly bill.",
  },
  {
    platform: "GoHighLevel",
    range: "$97 to $297 a month",
    includes:
      "Funnels, CRM, calendars, email and SMS follow-up and automation in one subscription, with usage charges on top for calls, texts and AI.",
    note: "One bill is simpler to budget, but check the plan limits before you assume everything is included.",
  },
];

// --- --- Data: priced WordPress plugin stack --- ---
const PLUGIN_STACK = [
  { plugin: "Gravity Forms", replaces: "Forms", price: "$59/yr" },
  { plugin: "Groundhogg", replaces: "CRM and email", price: "$240/yr" },
  { plugin: "Uncanny Automator", replaces: "Automation", price: "$240/yr" },
  { plugin: "Bookly Pro", replaces: "Booking and calendars", price: "$39/yr" },
  { plugin: "CartFlows", replaces: "Funnels and checkout", price: "$149/yr" },
  { plugin: "Elementor Pro", replaces: "Page builder", price: "~$60/yr" },
  { plugin: "MemberPress", replaces: "Memberships", price: "$399/yr" },
  { plugin: "WP SMS Pro", replaces: "SMS", price: "$59/yr + Twilio" },
  { plugin: "WP Review Slider Pro", replaces: "Review display", price: "$29/yr" },
  { plugin: "FS Poster", replaces: "Social posting", price: "$65/yr" },
  { plugin: "Sliced Invoices", replaces: "Invoicing", price: "$79/yr" },
];

const HYBRID_SETUP = [
  {
    num: "1",
    title: "WordPress in front",
    desc: "Your main site, blog and shop live on WordPress, where content and SEO are strongest. Visitors find you on Google and read pages that prove you do the work.",
  },
  {
    num: "2",
    title: "GoHighLevel behind it",
    desc: "Forms, calendars, CRM and follow-up run in GoHighLevel. A visitor who fills in a form on WordPress lands straight in the CRM, and the follow-up starts on its own.",
  },
  {
    num: "3",
    title: "One source of truth each",
    desc: "Leads, bookings and reviews live in GoHighLevel, while pages and posts live in WordPress. Each tool does the job it is best at, and neither one has to stretch.",
  },
  {
    num: "4",
    title: "Self-editing stays simple",
    desc: "Your team edits text and images in WordPress with a page builder, and edits a funnel and its follow-up in GoHighLevel. Nobody needs a developer for a price change or a new photo.",
  },
];

const MIGRATION_RISKS = [
  {
    num: "1",
    title: "Rankings can drop",
    desc: "A move changes URLs, page speed and internal links. If your site already ranks, a rebuild without redirects and a like-for-like page map can cost you the traffic you already have.",
  },
  {
    num: "2",
    title: "Content does not move cleanly",
    desc: "Blog posts, images and service pages need checking one by one after a move. A bulk export can lose formatting, links and metadata.",
  },
  {
    num: "3",
    title: "Fix follow-up first, not the platform",
    desc: "If the current site brings in calls, do not switch platforms to fix a follow-up problem. Add the follow-up tool behind the site you already have, and move only when the site itself is the problem.",
  },
];

const DECISION_RULES = [
  {
    num: "1",
    title: "Membership or a course site",
    desc: "If you sell courses, a membership or a learning portal, pick WordPress. Membership and course plugins are mature there, and the content stays yours.",
  },
  {
    num: "2",
    title: "A big content plan",
    desc: "If you plan to target more than 50 keywords or publish more than 20 posts, pick WordPress. That volume needs blog, category and SEO control that a funnel builder is not built for.",
  },
  {
    num: "3",
    title: "One funnel, leads now",
    desc: "If you need one landing page and fast follow-up, and you have no blog or shop to protect, pick GoHighLevel.",
  },
  {
    num: "4",
    title: "Already ranking",
    desc: "If your WordPress site already ranks and brings calls, keep it and add GoHighLevel behind it. A platform switch is the riskiest way to fix a follow-up gap.",
  },
  {
    num: "5",
    title: "Your team edits pages weekly",
    desc: "If non-technical staff update pages every week, WordPress with a page builder is easier for text and image changes, while GoHighLevel is easier for editing a funnel and its follow-up in one place.",
  },
];

// --- --- Data: recommendation by business type --- ---
const RECOMMEND = [
  {
    type: "Local service business",
    pick: "GoHighLevel, or the hybrid",
    why: "Leads and follow-up matter more than blogging. A single-location service business can still rank on low-competition local terms with a custom domain, proper canonicals and titles, and a Google Business Profile with reviews.",
  },
  {
    type: "Agency or design studio",
    pick: "GoHighLevel Unlimited",
    why: "One $297 a month plan covers unlimited sub-accounts. The same WordPress tools are licensed per site, so the WordPress stack costs more with every new client.",
  },
  {
    type: "Content-heavy business",
    pick: "WordPress",
    why: "Blogging, guides and dozens of pages need the SEO control only WordPress gives. A funnel builder is not built for that volume.",
  },
  {
    type: "E-commerce",
    pick: "Shopify",
    why: "Neither platform is built for a real store. Shopify is. Pick the tool built for selling, not the one stretched to do it.",
  },
  {
    type: "Startup that needs to launch fast",
    pick: "GoHighLevel",
    why: "A snapshot site can be live in 4 to 6 hours, against 1 to 2 days for WordPress, and the funnel and follow-up are ready on day one.",
  },
];

const DECISION_CHECKLIST = [
  {
    num: "1",
    title: "You need a blog that ranks",
    desc: "If yes, WordPress. A blog needs pages, posts and SEO control, and that is where WordPress is strongest.",
  },
  {
    num: "2",
    title: "You need funnels that capture leads",
    desc: "If yes, GoHighLevel. A funnel has one job, and GoHighLevel funnels are built for it.",
  },
  {
    num: "3",
    title: "You need follow-up that runs itself",
    desc: "If yes, GoHighLevel. Missed-call text-back, automatic follow-up and review requests live there.",
  },
  {
    num: "4",
    title: "You need both",
    desc: "Then use both. A WordPress website in front, GoHighLevel behind it for funnels, CRM and follow-up.",
  },
];

const GUIDE_FAQS = [
  {
    q: "Can I use WordPress and GoHighLevel together?",
    a: "Yes. Many businesses run a WordPress website with GoHighLevel behind it for funnels, CRM and follow-up. The hybrid setup is WordPress in front for the site, blog and shop, and GoHighLevel behind it for forms, calendars and follow-up. You do not have to pick one and lose the other. The hybrid setup works, but check the connection when a form stops syncing: LeadConnector, the WordPress plugin that links the two, is rated 2.3 out of 5 on WordPress.org.",
  },
  {
    q: "Is GoHighLevel a website builder?",
    a: "It can build pages and funnels, but it is not a full website platform like WordPress. GoHighLevel is built for funnels, CRM and automation around the job.",
  },
  {
    q: "Which one is better for SEO?",
    a: "WordPress, for most local businesses. It gives you full control over pages, blog posts and technical SEO. GoHighLevel pages can rank, but WordPress is the stronger SEO tool. GoHighLevel pages can still rank for a single-location service business on low-competition local terms with proper setup. The honest limits are real, though: funnel pages have been indexed under URLs with random strings, and users report mobile PageSpeed scores in the 40s while a lean WordPress site routinely scores 90 or more.",
  },
  {
    q: "Which one launches faster?",
    a: "GoHighLevel, when the job is a funnel and follow-up. A full WordPress site with blog and service pages takes longer to build properly.",
  },
  {
    q: "Which one should I pick?",
    a: "Pick by the job. If content and SEO matter most, WordPress. If capturing leads and following up matters most, GoHighLevel. If both matter, use both. Two clear rules: a membership or course site, or a plan to target more than 50 keywords or publish more than 20 posts, points to WordPress. Tell me on a free call and I will give you a fixed quote before we start, no hourly billing.",
  },
];

export default function WordPressOrGoHighLevelPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="m-10 mx-auto w-full lg:max-w-7xl">
        {/* --- Hero --- */}
        <section className="relative pb-16 pt-8">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                GUIDES / WORDPRESS AND GOHIGHLEVEL
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                WordPress or GoHighLevel for a Local Business Website?
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                WordPress and GoHighLevel are not the same kind of tool.
                WordPress is a website platform: pages, blog posts and{" "}
                <a
                  href="/guides/wordpress-local-seo"
                  className="font-medium text-[var(--primary)] underline"
                >
                  SEO
                </a>
                , with full design control.{" "}
                <a
                  href="/guides/what-is-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel
                </a>{" "}
                is a system for funnels, CRM and follow-up. The right pick
                depends on the job the
                website has to do, not on which tool is more popular.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is written for local service businesses in the US
                and UK, roofers, plumbers, HVAC, med spas, cleaning, builders
                and electricians. If your business runs on calls, quotes and
                bookings, it fits you.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <WordPressOrGHLVisual />
            </div>
          </div>
        </section>

        {/* --- When WordPress fits --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHEN WORDPRESS FITS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Three Signs WordPress Is the Pick
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              If these three sound like your business, start with WordPress.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHEN_WORDPRESS_FITS.map((item) => (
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
                  Want a WordPress site that ranks?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me what you need on a free call and I will give you a
                  fixed quote before we start, no hourly billing. See what I
                  build on my{" "}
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

        {/* --- When GoHighLevel fits --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHEN GOHIGHLEVEL FITS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Three Signs GoHighLevel Is the Pick
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHEN_GHL_FITS.map((item) => (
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
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {item.good}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- The SEO angle --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE SEO ANGLE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Who Wins on SEO, and Who Wins on Leads
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Ask users in the GoHighLevel community and the answer splits
              the same way every time. WordPress wins on search, blogging
              and page speed. GoHighLevel wins on capturing the lead and
              following up without extra work.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SEO_ANGLE.map((item) => (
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
                    {item.winner}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- GoHighLevel SEO limits, honestly --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              GOHIGHLEVEL SEO LIMITS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel SEO Limits, Honestly
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The SEO angle above gives WordPress the win, and these are
              the reasons behind it. None of these is a deal breaker on its
              own, but together they are why a GoHighLevel site needs more
              care to rank.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GHL_SEO_LIMITS.map((item) => (
                <div
                  key={item.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {item.num}
                  </p>
                  <p className="mt-2 text-base font-medium text-[var(--text-primary)]">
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

        {/* --- Total cost --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              TOTAL COST
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Each One Really Costs Per Month
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The headline price is not the total cost. Count the
              subscription plus the plugins plus the usage, or the cheaper
              option on paper can cost more in practice.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {TCO_ROWS.map((row) => (
                <div
                  key={row.platform}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <p className="text-base font-medium text-[var(--text-primary)]">
                    {row.platform}
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {row.range}
                  </p>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {row.includes}
                  </p>
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {row.note}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-xl text-sm text-[var(--text-secondary)]">
              These ranges come from a 2026 comparison of a typical
              service-business stack. Your total depends on the plugins and
              usage you actually need, so treat them as a budgeting range,
              not a quote.
            </p>
          </div>
        </section>

        {/* --- What WordPress really costs --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT WORDPRESS REALLY COSTS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What WordPress Really Costs When You Match GoHighLevel
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              GoHighLevel replaces a stack of WordPress plugins. To match
              it on WordPress you need one plugin per job, each with its
              own yearly price. Here is that stack, with the regular
              prices, checked 28 November 2026.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Plugin
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      What it replaces
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Price per year
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PLUGIN_STACK.map((row) => (
                    <tr
                      key={row.plugin}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.plugin}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.replaces}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
              Eleven plugins come to about $1,418 a year, against
              GoHighLevel Starter at $970 a year paid yearly or $1,164
              paid monthly. The plugin stack costs more than the plan it
              replaces, before hosting, and every plugin is another renewal
              to track.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              There is a hidden cost in that stack. Eleven plugins store
              the same customer separately: in the form plugin, the CRM,
              the booking plugin, the membership plugin, the invoicing
              plugin and the SMS plugin. That is the same customer stored
              seven times, which is a GDPR headache and a sync problem
              waiting to happen. When one plugin breaks, the customer
              record in the others does not update. It is also a security
              problem: 91 percent of the 11,334 new WordPress
              vulnerabilities found in 2025 were in plugins, not in
              WordPress core.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              GoHighLevel is not flat-priced either. Email is $0.675 per
              1,000, US SMS is $0.00747 per segment plus carrier fees,
              phone numbers are $1.15 a month, A2P 10DLC registration is
              $22.50 to $64 one time plus monthly campaign fees, AI
              Employee is $50 to $97 per sub-account a month, the SEO tool
              add-on is $79 a month, WhatsApp is $10 per sub-account a
              month, and WordPress hosting starts at $10 a month per site.
              Budget for usage on top of the plan, on both platforms.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The hybrid setup has one weak link worth knowing.
              LeadConnector, the WordPress plugin that connects a WordPress
              site to GoHighLevel, is rated 2.3 out of 5 on WordPress.org
              with more than 20,000 installs. When a form stops syncing,
              check that plugin first.
            </p>
          </div>
        </section>

        {/* --- Hybrid model --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              HYBRID MODEL
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              The Hybrid Setup Most Service Businesses Actually Need
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              You do not have to pick one platform and lose the other. The
              hybrid setup keeps each tool on the job it does best.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HYBRID_SETUP.map((step) => (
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

        {/* --- Migration warning --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              MIGRATION WARNING
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Do Not Migrate a Site That Already Ranks
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Moving platforms is the riskiest change a ranked site can
              make. It is worth doing when the site itself is the problem,
              and a mistake when only the follow-up is missing.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MIGRATION_RISKS.map((step) => (
                <div
                  key={step.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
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

        {/* --- Who should pick what --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHO SHOULD PICK WHAT
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Who Should Pick What, by Business Type
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Here is the honest concession first. A GoHighLevel site can
              still rank when it is a single-location service business
              chasing low-competition local terms, with a custom domain,
              correct canonicals, proper titles and meta descriptions, and
              a Google Business Profile with real reviews. It is the
              content-heavy and competitive searches where WordPress pulls
              away.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Business type
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Pick
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Why
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {RECOMMEND.map((row) => (
                    <tr
                      key={row.type}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.type}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.pick}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
              A third option is worth a line: Webflow. It wins on design
              quality and clean code, with largest contentful paint under
              1.5 seconds, and its CMS plans run $14 to $39 a month. A
              WordPress site can move to Webflow in 2 to 4 weeks with
              redirects. Compare that with a WordPress Elementor build
              that loads in 6 seconds, and you see why speed claims need
              checking on the real site, not the sales page.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              For agencies, the maths is simple. GoHighLevel Unlimited at
              $297 a month covers unlimited sub-accounts, while WordPress
              tools are licensed per site, so each new client adds another
              bill.
            </p>
          </div>
        </section>

        {/* --- Decision checklist --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              DECISION CHECKLIST
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Four Questions, One Answer
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Answer these four honestly and the pick makes itself.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DECISION_CHECKLIST.map((step) => (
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

        {/* --- Decision rules --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              DECISION RULES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Five Concrete Decision Rules
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              If the checklist still leaves you torn, these rules settle
              it. Find the one that matches your business and follow it.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DECISION_RULES.map((step) => (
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

        {/* --- FAQ --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              WordPress or GoHighLevel Questions, Answered
            </h2>
            <div className="mt-12">
              <FaqAccordion faqs={GUIDE_FAQS} />
            </div>
          </div>
        </section>

        {/* --- Final CTA --- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Ready to pick the right one?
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
      </main>
      <Footer />
    </>
  );
}
