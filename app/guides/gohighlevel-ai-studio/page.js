// Step 27 - Guide 27: GoHighLevel AI Studio
// Route: app/guides/gohighlevel-ai-studio/page.js
// Destination file: app/guides/gohighlevel-ai-studio/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { AiStudioVisual } from "@/components/AiStudioVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Sparkles,
  Globe,
  MessageSquare,
  CalendarCheck,
  DollarSign,
  Wrench,
  Gauge,
  ShieldCheck,
  Bot,
  Search,
  Send,
  Lock,
  PhoneCall,
  Users,
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "GoHighLevel AI Studio: What It Is and How to Set It Up",
  description:
    "GoHighLevel AI Studio turns a plain-word prompt into a website or landing page. What it builds, what it costs, and the setup steps, in order.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/gohighlevel-ai-studio",
  },
  openGraph: {
    title: "GoHighLevel AI Studio: What It Is and How to Set It Up",
    description:
      "GoHighLevel AI Studio turns a plain-word prompt into a website or landing page. What it builds, what it costs, and the setup steps, in order.",
    url: "https://www.sohailworks.com/guides/gohighlevel-ai-studio",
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
    title: "GoHighLevel AI Studio: What It Is and How to Set It Up",
    description:
      "GoHighLevel AI Studio turns a plain-word prompt into a website or landing page. What it builds, what it costs, and the setup steps, in order.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "GoHighLevel AI Studio: What It Is and How to Set It Up",
    description:
      "GoHighLevel AI Studio turns a plain-word prompt into a website or landing page. What it builds, what it costs, and the setup steps, in order.",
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
      "https://www.sohailworks.com/guides/gohighlevel-ai-studio",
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
        name: "GoHighLevel AI Studio: What It Is and How to Set It Up",
        item: "https://www.sohailworks.com/guides/gohighlevel-ai-studio",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does GoHighLevel AI Studio cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For agency users on the $97, $297 or $497 GoHighLevel plans, AI Studio is included at no extra cost, subject to fair use. Sub-account users pay per use at token cost, or through an AI Employee plan: Growth $50 a month per location includes AI Studio usage, and Unlimited $97 a month includes three times that usage. HighLevel's own example builds cost $0.60 to $1.30 a session. Prices checked December 2026, confirm in the app before you budget.",
        },
      },
      {
        "@type": "Question",
        name: "Is AI Studio the same as Agent Studio?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. AI Studio builds pages: websites, landing pages, funnels and forms. Agent Studio builds AI agents: chatbots and voice agents that talk to customers. They have different billing too. AI Studio usage is included in the AI Employee Growth and Unlimited plans, while Agent Studio is pay per use on every plan.",
        },
      },
      {
        "@type": "Question",
        name: "How do I turn on AI Studio for a sub-account?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "An agency admin turns it on. Go to the agency view, then AI Suite, then AI Setup, pick the sub-accounts and set Manage AI access to enable it for admins or for all users. AI Studio is off by default for sub-account users since September 2026, so it will not appear in the left menu until an admin enables it.",
        },
      },
      {
        "@type": "Question",
        name: "Can AI Studio connect forms to my CRM?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Ask AI Studio to connect the form to your CRM, or click Connect when it suggests it in the chat. Once connected, a form submission starts a workflow through the AI Studio Form Submitted trigger, so the lead lands in your pipeline and the follow up can start on its own.",
        },
      },
      {
        "@type": "Question",
        name: "Can I publish an AI Studio page on my own domain?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Click Publish at the top right and you get a preview URL first. Then Publish, then Add Custom Domain, and connect your root or www domain. You can also download the code as a ZIP or sync it two ways with GitHub.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const WHAT_IT_IS = [
  {
    icon: Sparkles,
    title: "One prompt, one page",
    desc: "You describe the page in plain words, and AI Studio writes the layout, the copy and the visuals. No dragging sections, no blank page. The first draft arrives in minutes, not days.",
  },
  {
    icon: Globe,
    title: "Websites, funnels and forms",
    desc: "It builds landing pages, full websites, multi-step surveys, booking flows and branded forms. A page for a new offer, a funnel for an ad, or a whole site for a new business.",
  },
  {
    icon: MessageSquare,
    title: "Forms that talk to your CRM",
    desc: "A form is only a front end layout until it is connected. Ask AI Studio to connect it, and submissions land in your GoHighLevel pipeline instead of an inbox nobody checks.",
  },
  {
    icon: CalendarCheck,
    title: "Booking flows built in",
    desc: "A booking page can offer real calendar slots, so a visitor books without calling. The calendar connection is part of the setup, not an extra tool to buy.",
  },
];

const GHL_PLANS = [
  {
    plan: "Starter",
    price: "$97 per month",
    desc: "AI Studio included, subject to fair use, for one business.",
  },
  {
    plan: "Unlimited",
    price: "$297 per month",
    desc: "AI Studio included, subject to fair use, unlimited sub accounts.",
  },
  {
    plan: "Founder",
    price: "$497 per month",
    desc: "AI Studio included, subject to fair use, plus the SaaS tools.",
  },
];

const AI_EMPLOYEE = [
  {
    plan: "Pay-per-use",
    price: "Token cost",
    desc: "No monthly fee. Billed as you build. HighLevel sends a notice for every $50 spent.",
  },
  {
    plan: "AI Employee Growth",
    price: "$50 per month",
    desc: "Per location. AI Studio usage included.",
  },
  {
    plan: "AI Employee Unlimited",
    price: "$97 per month",
    desc: "Per location. Three times the Growth usage included.",
  },
];

const COST_FACTORS = [
  {
    icon: DollarSign,
    title: "The plan underneath",
    desc: "AI Studio sits on top of a GoHighLevel plan, from $97 a month. Agency users on any of the three plans get AI Studio included, subject to fair use.",
  },
  {
    icon: Wrench,
    title: "The AI Employee tier",
    desc: "Sub-account users need an AI Employee plan or pay-per-use billing. Growth at $50 a month includes AI Studio usage. Unlimited at $97 a month includes three times that usage.",
  },
  {
    icon: Gauge,
    title: "The usage",
    desc: "Every session costs something, because reasoning, pages, images and refinements all count. HighLevel's own example builds cost $0.60 to $1.30 a session, so a landing page is cheap and a big site costs more.",
  },
  {
    icon: ShieldCheck,
    title: "Check before you budget",
    desc: "HighLevel changes these terms. The AI Employee Starter plan at $20 a month, for example, is only for agencies on the $497 Founder plan. Confirm the live price in the app before you quote a client.",
  },
];

const SETUP_STEPS = [
  {
    label: "Get access from an agency admin",
    step: "STEP 1",
  },
  {
    label: "Open AI Studio and write a real prompt",
    step: "STEP 2",
  },
  {
    label: "Answer the design questions, or skip them",
    step: "STEP 3",
  },
  {
    label: "Refine it by chat, Visual Edits or code",
    step: "STEP 4",
  },
  {
    label: "Connect the form and calendar to the CRM",
    step: "STEP 5",
  },
  {
    label: "Preview every device, then publish",
    step: "STEP 6",
  },
];

const WHAT_IT_BUILDS = [
  {
    icon: Globe,
    title: "Landing pages that launch fast",
    desc: "A page for one offer, one audience, one action. This is the most common AI Studio job, and the one it does best: a clean page with a form and a call to action, live the same day.",
  },
  {
    icon: PhoneCall,
    title: "Funnels and booking flows",
    desc: "A funnel that takes a visitor from the ad to the booking, with the calendar connected so the slot is real. The visitor books, the confirmation goes out, and the lead is in the CRM.",
  },
  {
    icon: MessageSquare,
    title: "Surveys and branded forms",
    desc: "Multi-step surveys and forms that match your brand, not a generic form embed. A quote form that asks the right questions in order is worth more than a long contact form.",
  },
  {
    icon: Users,
    title: "Full websites and web apps",
    desc: "Multi-page sites, dashboards and storefronts, built from one prompt and refined page by page. Apps with a database have separate hourly hosting, shown in the app.",
  },
];

const LIMITS = [
  {
    icon: Bot,
    title: "It builds pages, not agents",
    desc: "AI Studio makes the page. It does not answer customers or take calls. The chatbot and the voice agent are separate tools, and my AI chatbot guide and AI Employee guide cover those.",
  },
  {
    icon: Search,
    title: "Check the first draft like a customer",
    desc: "The first draft can get a detail wrong: a price, a phone number, a service you do not offer. Read every page as if you were the customer, on desktop and on your phone, before it goes live.",
  },
  {
    icon: Send,
    title: "It does not follow up on its own",
    desc: "A form submission is only useful when something happens next. The follow up still needs a workflow behind it. Connect the form, set the trigger, and test the whole path once.",
  },
  {
    icon: Lock,
    title: "Your code stays yours",
    desc: "You can download the code as a ZIP or sync it two ways with GitHub. The page is not locked inside GoHighLevel, and a version is saved with every change, so you can always go back.",
  },
];

const PICKS = [
  {
    icon: Wrench,
    title: "Set it up yourself when",
    desc: "You need one landing page, you know the business well, and you can write a clear prompt. Start from a template, answer the design questions, connect the form, and publish. If the first draft is close, you are done in an afternoon.",
    point: "Best for: one page, one offer, a clear brief.",
  },
  {
    icon: Bot,
    title: "Hire someone when",
    desc: "You need a full site, the form has to drive real bookings and follow ups, or the page has to sell. A page that looks finished but books nothing costs more than a page that was never built.",
    point: "Best for: full sites, funnels that must convert, busy businesses.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much does GoHighLevel AI Studio cost?",
    a: "For agency users on the $97, $297 or $497 GoHighLevel plans, AI Studio is included at no extra cost, subject to fair use. Sub-account users pay per use at token cost, or through an AI Employee plan: Growth $50 a month per location includes AI Studio usage, and Unlimited $97 a month includes three times that usage. HighLevel's own example builds cost $0.60 to $1.30 a session. Prices checked December 2026, confirm in the app before you budget.",
  },
  {
    q: "Is AI Studio the same as Agent Studio?",
    a: "No. AI Studio builds pages: websites, landing pages, funnels and forms. Agent Studio builds AI agents: chatbots and voice agents that talk to customers. They have different billing too. AI Studio usage is included in the AI Employee Growth and Unlimited plans, while Agent Studio is pay per use on every plan.",
  },
  {
    q: "How do I turn on AI Studio for a sub-account?",
    a: "An agency admin turns it on. Go to the agency view, then AI Suite, then AI Setup, pick the sub-accounts and set Manage AI access to enable it for admins or for all users. AI Studio is off by default for sub-account users since September 2026, so it will not appear in the left menu until an admin enables it.",
  },
  {
    q: "Can AI Studio connect forms to my CRM?",
    a: "Yes. Ask AI Studio to connect the form to your CRM, or click Connect when it suggests it in the chat. Once connected, a form submission starts a workflow through the AI Studio Form Submitted trigger, so the lead lands in your pipeline and the follow up can start on its own.",
  },
  {
    q: "Can I publish an AI Studio page on my own domain?",
    a: "Yes. Click Publish at the top right and you get a preview URL first. Then Publish, then Add Custom Domain, and connect your root or www domain. You can also download the code as a ZIP or sync it two ways with GitHub.",
  },
];

export default function GoHighLevelAiStudioPage() {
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
                GoHighLevel AI Studio: What It Is and How to Set It Up
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                A small business needs a landing page for a new offer. The
                classic builder means hours of dragging sections, or
                paying someone and waiting a week. AI Studio changes that
                first step: describe the page in plain words, and get a
                working draft in minutes.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is for small business owners in the US and UK
                who want a page live fast, without giving up the CRM
                behind it. It covers what AI Studio is, what it builds,
                what it costs, and the setup in order. AI Studio is the
                third piece of GoHighLevel AI, next to the{" "}
                <a
                  href="/guides/ai-chatbots-for-small-business"
                  className="font-medium text-[var(--primary)] underline"
                >
                  AI chatbot
                </a>{" "}
                and the{" "}
                <a
                  href="/guides/gohighlevel-ai-employee"
                  className="font-medium text-[var(--primary)] underline"
                >
                  AI Employee
                </a>
                : the chatbot answers, the Employee takes the calls, and
                AI Studio builds the pages they send people to.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: AI Studio is the prompt to page builder
                inside{" "}
                <a
                  href="/guides/what-is-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel
                </a>. It is free for agency users, subject
                to fair use, and sub-account users pay per use or through
                an AI Employee plan. The setup is six steps, and the form
                to CRM connection is the one most people skip.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <AiStudioVisual />
            </div>
          </div>
        </section>

        {/* -- What it is -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IT IS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What AI Studio Actually Is
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              AI Studio is a conversational builder inside each
              GoHighLevel sub-account. You write what you want, it builds
              the page, and you refine it by chatting. It has been live
              for every account since September 2026.
            </p>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Do not mix it up with the other two Studio names. Agent
              Studio builds AI agents that talk to customers. AI App
              Studio builds branded mobile apps and is still in a private
              beta. AI Studio builds pages, and this guide is about that
              one only.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {WHAT_IT_IS.map((item) => (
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

        {/* -- Cost -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  THE COST
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  What AI Studio Costs
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  AI Studio has no price of its own. Its usage rides on
                  two things you already pay for: the GoHighLevel plan
                  underneath, and the AI Employee tier for the location
                  that uses it. Who pays what depends on whether you are
                  the agency or the client.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  Agency users on the $97, $297 or $497 plans get AI
                  Studio included, subject to fair use. Sub-account users
                  pay per use at token cost, or through an AI Employee
                  plan. My{" "}
                  <a
                    href="/guides/gohighlevel-pricing"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel pricing guide
                  </a>{" "}
                  covers the three plans in detail.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {GHL_PLANS.map((row) => (
                  <div
                    key={row.plan}
                    className="border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {row.plan}
                      </span>
                      <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                        {row.price}
                      </span>
                    </span>
                    <p className="mt-2 text-sm text-black/60 dark:text-white/60">
                      {row.desc}
                    </p>
                  </div>
                ))}
                {AI_EMPLOYEE.map((row) => (
                  <div
                    key={row.plan}
                    className="border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {row.plan}
                      </span>
                      <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                        {row.price}
                      </span>
                    </span>
                    <p className="mt-2 text-sm text-black/60 dark:text-white/60">
                      {row.desc}
                    </p>
                  </div>
                ))}
                <p className="px-5 py-4 text-xs text-[var(--text-muted)]">
                  GHL prices checked November 2026, AI Employee prices
                  checked December 2026. Confirm in the app and on
                  gohighlevel.com/pricing before you budget. Every GHL
                  plan includes a 14-day free trial.
                </p>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {COST_FACTORS.map((item) => (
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

        {/* -- Setup -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  THE SETUP
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  The Setup, in Order
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  Six steps, in this order. Step one is the one most
                  people miss: AI Studio is off by default for
                  sub-account users, so it will not appear in the left
                  menu until an agency admin turns it on.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  The prompt is the work. One sentence gets you something
                  decent. A proper prompt with the business name,
                  services, area, tone, pages and the action you want
                  visitors to take gets you something you can show a
                  client. Attach your logo, photos or a live URL if you
                  want it as a reference, or start from a template
                  instead.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  Step five is where the page stops being a picture and
                  starts working. A form that is not connected sends leads
                  nowhere, so connect it and test the whole path once,
                  from the form to the pipeline to the follow up.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {SETUP_STEPS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316]" />
                      {row.label}
                    </span>
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {row.step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -- What it builds -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IT BUILDS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What You Can Build With It
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Four kinds of work, from the one page most people need to
              the full site some businesses grow into.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {WHAT_IT_BUILDS.map((item) => (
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

        {/* -- Limits -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE LIMITS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Where AI Studio Stops
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A good tool knows its limits. These four are the ones that
              protect your business.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {LIMITS.map((item) => (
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
              Set It Up Yourself or Hire Someone?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              It depends on how much the page has to do.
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
                  Rather have it built for you?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me what the page has to do and I will build it in
                  AI Studio, connect the form and the calendar, and test
                  the whole path before it goes live. See how I work on
                  my{" "}
                  <a
                    href="/gohighlevel-expert"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel Expert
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
              GoHighLevel AI Studio Questions, Answered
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
              Need a page live this week?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what the page has to do, and I will show you what
              AI Studio can build for your business. The full service is
              on my{" "}
              <a
                href="/gohighlevel-expert"
                className="font-medium text-[var(--primary)] underline"
              >
                GoHighLevel Expert
              </a>{" "}
              page.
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
