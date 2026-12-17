// Step 25 - Guide 25: AI Chatbots for Small Business
// Route: app/guides/ai-chatbots-for-small-business/page.js
// Destination file: app/guides/ai-chatbots-for-small-business/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { AiChatbotsVisual } from "@/components/AiChatbotsVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Bot,
  MessageSquare,
  CalendarCheck,
  PhoneCall,
  Send,
  DollarSign,
  Wrench,
  Gauge,
  ShieldCheck,
  Users,
  Sparkles,
  Globe,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "AI Chatbots for Small Business",
  description:
    "An AI chatbot answers customers, books appointments and follows up while you work. What it does, what it costs, and how I set one up in GoHighLevel.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/ai-chatbots-for-small-business",
  },
  openGraph: {
    title: "AI Chatbots for Small Business",
    description:
      "An AI chatbot answers customers, books appointments and follows up while you work. What it does, what it costs, and how I set one up in GoHighLevel.",
    url: "https://www.sohailworks.com/guides/ai-chatbots-for-small-business",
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
    title: "AI Chatbots for Small Business",
    description:
      "An AI chatbot answers customers, books appointments and follows up while you work. What it does, what it costs, and how I set one up in GoHighLevel.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "AI Chatbots for Small Business",
    description:
      "An AI chatbot answers customers, books appointments and follows up while you work. What it does, what it costs, and how I set one up in GoHighLevel.",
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
      "https://www.sohailworks.com/guides/ai-chatbots-for-small-business",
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
        name: "AI Chatbots for Small Business",
        item: "https://www.sohailworks.com/guides/ai-chatbots-for-small-business",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does an AI chatbot cost for a small business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on the platform and the setup. The chatbot lives inside GoHighLevel, so there is no separate chatbot licence to buy. GoHighLevel plans are Starter $97 a month, Unlimited $297 a month, and Founder $497 a month, with a 14-day free trial. Prices checked November 2026, confirm on gohighlevel.com/pricing. The setup is the one-off cost, and any per-message charges from the channels are the running cost.",
        },
      },
      {
        "@type": "Question",
        name: "Can an AI chatbot book appointments for my business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Connected to your calendar, the chatbot offers real open slots, books one, and sends the confirmation and a reminder. A missed call gets a text back offering the same booking link, so the customer never has to call twice.",
        },
      },
      {
        "@type": "Question",
        name: "Will an AI chatbot replace my receptionist?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. It handles the repeat questions and the out-of-hours traffic, and hands over to a person when the customer asks or the question is outside what it knows. The receptionist stops answering the same five questions and starts handling the conversations that need a human.",
        },
      },
      {
        "@type": "Question",
        name: "What does an AI chatbot need to know about my business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Your services, your prices, your hours, your service area, your booking link, and the questions customers already ask. The better the answers you give it, the better it answers. Wrong prices or old hours in means wrong answers out, so those details have to stay current.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to set up an AI chatbot in GoHighLevel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A simple one, website chat and SMS with a handful of questions and calendar booking, takes days, not weeks. The time goes into writing the answers and testing them, not the tool. A bot that also quotes, books and follows up across every channel takes longer, because there is more to teach and more to test.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const WHAT_IT_DOES = [
  {
    icon: MessageSquare,
    title: "Answers in seconds, day and night",
    desc: "A customer messages at 11 pm and gets an answer at 11 pm, not the next morning. The bot answers the questions you already answer ten times a day: prices, hours, service area, how to book.",
  },
  {
    icon: CalendarCheck,
    title: "Books the appointment",
    desc: "Connected to your calendar, the bot offers real open slots, books one, and sends the confirmation. No back and forth, no missed booking because nobody picked up the phone.",
  },
  {
    icon: Send,
    title: "Follows up without being asked",
    desc: "After a quote, a missed call or a booking, the bot sends the follow up by text or email. Most small businesses lose work here, not on the first call, and a bot does not forget.",
  },
  {
    icon: PhoneCall,
    title: "Hands over to a person",
    desc: "When a customer asks for a human, or the question is outside what the bot knows, it passes the chat to you with the full conversation attached. Nobody gets stuck talking to a wall.",
  },
];

const COST_FACTORS = [
  {
    icon: DollarSign,
    title: "The platform",
    desc: "The chatbot lives inside GoHighLevel, so there is no separate chatbot licence to buy. You pay the GoHighLevel plan, and the chatbot, the CRM, the calendar and the follow up tools are all in it.",
  },
  {
    icon: Wrench,
    title: "The setup",
    desc: "Someone has to teach the bot your business: services, prices, hours, and the answers to the questions customers actually ask. A simple setup is a few days of work. A bot that handles bookings, quotes and follow ups takes longer.",
  },
  {
    icon: MessageSquare,
    title: "The messages",
    desc: "Some channels charge per message or per conversation, so a busy month costs more than a quiet one. The plan covers the tool. The messages are the running cost, and they stay small for a local business.",
  },
  {
    icon: Gauge,
    title: "What changes the price",
    desc: "How many channels it answers on, how many questions it knows, and whether it books, quotes and follows up, or just answers. Start with one channel and the top ten questions, then add more once it earns its keep.",
  },
];

const GHL_PLANS = [
  {
    plan: "Starter",
    price: "$97 per month",
    desc: "Chatbot, CRM, calendar and funnels for one business.",
  },
  {
    plan: "Unlimited",
    price: "$297 per month",
    desc: "Same tools, unlimited sub accounts, for agencies and multi location businesses.",
  },
  {
    plan: "Founder",
    price: "$497 per month",
    desc: "Everything in Unlimited, plus the SaaS tools for selling GoHighLevel itself.",
  },
];

const SETUP_STEPS = [
  {
    label: "List the questions customers already ask",
    step: "STEP 1",
  },
  {
    label: "Write the answers in your own words",
    step: "STEP 2",
  },
  {
    label: "Build the bot in GoHighLevel AI Studio",
    step: "STEP 3",
  },
  {
    label: "Connect the channels: website chat, SMS, Facebook",
    step: "STEP 4",
  },
  {
    label: "Connect the calendar and missed call text back",
    step: "STEP 5",
  },
  {
    label: "Test it like a customer, then go live",
    step: "STEP 6",
  },
];

const CHANNELS = [
  {
    icon: Globe,
    title: "Website chat, first",
    desc: "The chat bubble on your own site. This is where most customers start, and it is the easiest channel to launch. One widget, one bot, and every chat lands in the same inbox.",
  },
  {
    icon: MessageSquare,
    title: "SMS and text back",
    desc: "The same bot answers texts, including the text that goes out when a call is missed. Text gets read faster than email, and the customer can reply from the same thread.",
  },
  {
    icon: MessageCircle,
    title: "Facebook and Instagram",
    desc: "Customers message the page instead of the website. The bot answers there too, with the same answers and the same booking link, so nothing depends on which app they opened.",
  },
  {
    icon: PhoneCall,
    title: "WhatsApp, last",
    desc: "WhatsApp needs the Business API and approval, so it comes last for most small businesses. Start with the website and SMS, and add WhatsApp once the bot is earning its keep.",
  },
];

const LIMITS = [
  {
    icon: ShieldCheck,
    title: "It must hand over, not guess",
    desc: "A bot that invents an answer is worse than a bot that says it does not know. The bot is told to hand over when it is unsure, and every handover lands with you.",
  },
  {
    icon: Users,
    title: "Complaints and money stay human",
    desc: "An unhappy customer and a payment question go straight to a person. A chatbot smooths the routine work. It does not handle the conversations that need judgment.",
  },
  {
    icon: Sparkles,
    title: "It only knows what you teach it",
    desc: "The bot answers from the business details you give it. Wrong prices or old hours in, wrong answers out. Keeping those details current is the one job that never goes away.",
  },
];

const PICKS = [
  {
    icon: Wrench,
    title: "Set it up yourself when",
    desc: "You know GoHighLevel already, you have one channel to cover, and the questions are simple. Start with website chat and your ten most asked questions, test it for a week, then add SMS and booking. If the bot keeps handing over, your answers need work, not the tool.",
    point: "Best for: one business, one channel, simple questions.",
  },
  {
    icon: Bot,
    title: "Hire someone when",
    desc: "You want it on every channel at once, it has to book, quote and follow up, or you have no time to write the answers. A bot that books badly costs more than a bot that was never built.",
    point: "Best for: busy businesses that need bookings, not just answers.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much does an AI chatbot cost for a small business?",
    a: "It depends on the platform and the setup. The chatbot lives inside GoHighLevel, so there is no separate chatbot licence to buy. GoHighLevel plans are Starter $97 a month, Unlimited $297 a month, and Founder $497 a month, with a 14-day free trial. Prices checked November 2026, confirm on gohighlevel.com/pricing. The setup is the one-off cost, and any per-message charges from the channels are the running cost.",
  },
  {
    q: "Can an AI chatbot book appointments for my business?",
    a: "Yes. Connected to your calendar, the chatbot offers real open slots, books one, and sends the confirmation and a reminder. A missed call gets a text back offering the same booking link, so the customer never has to call twice.",
  },
  {
    q: "Will an AI chatbot replace my receptionist?",
    a: "No. It handles the repeat questions and the out-of-hours traffic, and hands over to a person when the customer asks or the question is outside what it knows. The receptionist stops answering the same five questions and starts handling the conversations that need a human.",
  },
  {
    q: "What does an AI chatbot need to know about my business?",
    a: "Your services, your prices, your hours, your service area, your booking link, and the questions customers already ask. The better the answers you give it, the better it answers. Wrong prices or old hours in means wrong answers out, so those details have to stay current.",
  },
  {
    q: "How long does it take to set up an AI chatbot in GoHighLevel?",
    a: "A simple one, website chat and SMS with a handful of questions and calendar booking, takes days, not weeks. The time goes into writing the answers and testing them, not the tool. A bot that also quotes, books and follows up across every channel takes longer, because there is more to teach and more to test.",
  },
];

export default function AiChatbotsForSmallBusinessPage() {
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
                AI Chatbots for Small Business
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                A customer finds your business at 9 pm, has one question,
                and gets no answer until the morning. By then they have
                booked with someone else. An AI chatbot fixes that exact
                moment. It answers the question, books the appointment, and
                follows up, while you are doing the work.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is for small business owners in the US and UK
                who keep missing customers outside office hours. It covers
                what an AI chatbot does, what it costs, and how one is set
                up in{" "}
                <a
                  href="/guides/what-is-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel
                </a>, the tool I use for my clients. My{" "}
                <a
                  href="/gohighlevel-expert"
                  className="font-medium text-[var(--primary)] underline"
                >
                  GoHighLevel services page
                </a>{" "}
                has the full list of what I build.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: a chatbot answers the repeat questions,
                books from your real calendar, and follows up by text and
                email. It lives inside GoHighLevel, so there is no separate
                tool to buy, and a simple one takes days to set up, not
                weeks.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <AiChatbotsVisual />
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
              What an AI Chatbot Actually Does
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A chatbot is not a toy on your website. It does four jobs
              that a small business usually does badly after hours.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {WHAT_IT_DOES.map((item) => (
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
                  What an AI Chatbot Costs
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  No invented prices here. The cost has three parts, and
                  the first one is the only fixed number. The chatbot runs
                  on the{" "}
                  <a
                    href="/guides/gohighlevel-pricing"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel plan
                  </a>{" "}
                  you already pay for, so the
                  question is which plan fits your business, not which
                  chatbot to buy.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  The other two parts move with the job. The setup is a
                  one-off, and the messages are a small running cost. A
                  bot that answers ten questions on one channel costs far
                  less to run than a bot that books, quotes and follows up
                  on every channel.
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
                <p className="px-5 py-4 text-xs text-[var(--text-muted)]">
                  Prices checked November 2026. Confirm on
                  gohighlevel.com/pricing before you buy. Every plan
                  includes a 14-day free trial.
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
                  How I Set One Up in GoHighLevel
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  Six steps, in this order. The tool is the quick part.
                  The answers are the work. A bot built on guessed answers
                  gives guessed replies, so the first two steps happen
                  before anything is clicked in GoHighLevel.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  Step five is where the bot stops being a chat window and
                  starts being a booking system. The missed call text back
                  is the same idea as my{" "}
                  <a
                    href="/guides/gohighlevel-missed-call-text-back"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    missed call text back guide
                  </a>
                  : the customer never has to call twice.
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

        {/* -- Channels -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHERE IT LIVES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Where the Chatbot Answers
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              One bot, every place a customer already messages you. Start
              with the first two channels. The rest come later.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {CHANNELS.map((item) => (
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
              What a Chatbot Should Not Do
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A good chatbot knows its limits. These three are the ones
              that protect your reputation.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
              It depends on how many channels it has to cover and whether
              it has to book.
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
                  Tell me what your customers ask and I will build the
                  chatbot in GoHighLevel, connect the calendar and the
                  follow up, and test it before it goes live. See how I
                  work on my{" "}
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
              AI Chatbots for Small Business Questions, Answered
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
              Missing customers after hours?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what your customers ask most, and I will show you
              what the chatbot would say. The full service is on my{" "}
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
