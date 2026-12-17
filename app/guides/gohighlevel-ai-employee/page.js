// Step 26 - Guide 26: GoHighLevel AI Employee
// Route: app/guides/gohighlevel-ai-employee/page.js
// Destination file: app/guides/gohighlevel-ai-employee/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { AiEmployeeVisual } from "@/components/AiEmployeeVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Bot,
  MessageSquare,
  MessageCircle,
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
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "GoHighLevel AI Employee: Your AI Receptionist",
  description:
    "GoHighLevel AI Employee answers calls, books appointments and follows up while you work. What it does, what it costs, and how I set it up.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/gohighlevel-ai-employee",
  },
  openGraph: {
    title: "GoHighLevel AI Employee: Your AI Receptionist",
    description:
      "GoHighLevel AI Employee answers calls, books appointments and follows up while you work. What it does, what it costs, and how I set it up.",
    url: "https://www.sohailworks.com/guides/gohighlevel-ai-employee",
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
    title: "GoHighLevel AI Employee: Your AI Receptionist",
    description:
      "GoHighLevel AI Employee answers calls, books appointments and follows up while you work. What it does, what it costs, and how I set it up.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "GoHighLevel AI Employee: Your AI Receptionist",
    description:
      "GoHighLevel AI Employee answers calls, books appointments and follows up while you work. What it does, what it costs, and how I set it up.",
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
      "https://www.sohailworks.com/guides/gohighlevel-ai-employee",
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
        name: "GoHighLevel AI Employee: Your AI Receptionist",
        item: "https://www.sohailworks.com/guides/gohighlevel-ai-employee",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does the GoHighLevel AI Employee cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Three ways to pay, per sub-account. Pay per use has no monthly fee, and Voice AI costs about $0.06 a minute before tokens and phone charges. AI Employee Growth is $50 a month, with 1,000 Conversation AI responses and 100 Voice AI minutes. AI Employee Unlimited is $97 a month, with unlimited Conversation and Voice AI under fair use. There is also a $20 Starter plan, but only for agencies on the $497 Founder plan. Prices checked November 2026, confirm on gohighlevel.com/pricing before you buy.",
        },
      },
      {
        "@type": "Question",
        name: "Can the AI Employee really answer phone calls?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Voice AI answers the call, takes the caller's details, offers real open slots from your calendar, books one, and texts the confirmation. On routine calls it sounds like a person. On complaints, payment questions and anything it does not know, it hands over to you with the call notes attached.",
        },
      },
      {
        "@type": "Question",
        name: "Will an AI receptionist replace my receptionist?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. It takes the repeat calls and the out-of-hours calls, and hands the rest to a person. The receptionist stops answering the same five questions and starts handling the conversations that need a human: unhappy customers, quotes that need judgment, and the bookings that are worth a conversation.",
        },
      },
      {
        "@type": "Question",
        name: "What does the AI Employee need to know about my business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Your services, your prices, your hours, your service area, your booking link, and the questions customers already ask on the phone. The voice it uses, the words it says, and what it does when it does not know the answer all come from what you teach it. Wrong prices or old hours in means wrong answers out.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to set up the AI Employee in GoHighLevel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A simple one, calls and booking with a handful of questions, takes days, not weeks. The time goes into writing the call script and testing it, not the tool. A setup that also answers chat, replies to reviews and follows up across every channel takes longer, because there is more to teach and more to test.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const WHAT_IT_IS = [
  {
    icon: PhoneCall,
    title: "Voice AI",
    desc: "Answers the phone. Picks up, takes the caller's name and reason, offers open slots, books one, and texts the confirmation. The voice sounds like a person on routine calls, and it hands over the moment the call needs one.",
  },
  {
    icon: MessageSquare,
    title: "Conversation AI",
    desc: "Answers chat and text. The same answers, the same booking link, on website chat, SMS and social messages. A missed call gets a text back offering the booking link, so the customer never has to call twice.",
  },
  {
    icon: MessageCircle,
    title: "Reviews AI",
    desc: "Replies to reviews. Answers Google reviews in your voice, thanks the happy customers and flags the unhappy ones for you. Review replies are included in the Growth and Unlimited plans.",
  },
  {
    icon: Sparkles,
    title: "Content AI and AI Studio",
    desc: "Drafts and builds. Content AI writes posts, captions and replies. AI Studio is where the assistants are built and taught your business. These are the tools behind the tools, and they are the reason the Employee feels like one hire, not four.",
  },
];

const WHAT_IT_DOES = [
  {
    icon: PhoneCall,
    title: "Answers every call",
    desc: "No more missed calls going to voicemail. Every call gets an answer, day and night, weekends included. The caller talks to the AI, not a recording, and gets a booking, not a promise to call back.",
  },
  {
    icon: CalendarCheck,
    title: "Books from the real calendar",
    desc: "Connected to your calendar, it offers real open slots, books one, and sends the confirmation and a reminder. No double bookings, no back and forth, no appointment lost because nobody picked up.",
  },
  {
    icon: Send,
    title: "Follows up without being asked",
    desc: "After a quote, a missed call or a booking, it sends the follow up by text or email. Most small businesses lose work here, not on the first call, and an AI employee does not forget.",
  },
  {
    icon: Users,
    title: "Hands over to a person",
    desc: "When a customer asks for a human, or the question is outside what it knows, it passes the call to you with the notes attached. Nobody gets stuck talking to a wall, and you only take the calls that need you.",
  },
];

const AI_TIERS = [
  {
    plan: "Pay per use",
    price: "$0 a month",
    desc: "No monthly fee. Voice AI about $0.06 a minute before tokens and phone charges. Best when call volume is low.",
  },
  {
    plan: "Starter",
    price: "$20 a month",
    desc: "Assistants only: Ask AI, AI Studio and Creator Studio. Founder plan agencies only, no Voice or Conversation AI allowance.",
  },
  {
    plan: "Growth",
    price: "$50 a month",
    desc: "1,000 Conversation AI responses and 100 Voice AI minutes a month, unlimited review replies, 100 Managed Agent runs.",
  },
  {
    plan: "Unlimited",
    price: "$97 a month",
    desc: "Unlimited Conversation and Voice AI under fair use, 1,000 Managed Agent runs. Best when the phone rings all day.",
  },
];

const COST_FACTORS = [
  {
    icon: DollarSign,
    title: "The plan",
    desc: "The AI Employee plan is the fixed part. Pay per use costs nothing until the phone rings. Growth at $50 a month suits a business with steady calls. Unlimited at $97 suits one where the phone rarely stops.",
  },
  {
    icon: Gauge,
    title: "The minutes",
    desc: "Voice AI bills by the minute, so a long call costs more than a short one. Growth includes 100 minutes a month, and anything over that bills at pay per use rates. A business that takes short booking calls uses fewer minutes than one that quotes on the phone.",
  },
  {
    icon: Wrench,
    title: "The setup",
    desc: "Someone has to teach it your business: services, prices, hours, and the words it should say on the phone. A simple setup is a few days of work. A setup that also answers chat, replies to reviews and follows up takes longer.",
  },
  {
    icon: MessageSquare,
    title: "What changes the price",
    desc: "How many calls it answers, how long they run, and whether it books, quotes and follows up, or just answers. Start with calls and booking, then add chat and reviews once it earns its keep.",
  },
];

const SETUP_STEPS = [
  {
    label: "List the questions customers already ask on the phone",
    step: "STEP 1",
  },
  {
    label: "Write the call script in your own words",
    step: "STEP 2",
  },
  {
    label: "Build the Voice AI agent in AI Studio",
    step: "STEP 3",
  },
  {
    label: "Connect the phone number and the calendar",
    step: "STEP 4",
  },
  {
    label: "Connect missed call text back and follow up",
    step: "STEP 5",
  },
  {
    label: "Test it like a customer, then go live",
    step: "STEP 6",
  },
];

const WHERE_IT_WORKS = [
  {
    icon: PhoneCall,
    title: "Phone calls, first",
    desc: "The phone is where the AI Employee earns its keep. It answers, books and confirms, and the call notes land in the same inbox as everything else. This is the channel to launch first.",
  },
  {
    icon: MessageSquare,
    title: "SMS and text back",
    desc: "The same employee answers texts, including the text that goes out when a call is missed. Text gets read faster than email, and the customer can reply from the same thread. My missed call text back guide covers this in detail.",
  },
  {
    icon: Globe,
    title: "Website chat",
    desc: "Customers who would rather type than call get the same answers and the same booking link. My AI chatbots guide covers the chat side in detail.",
  },
  {
    icon: MessageCircle,
    title: "Reviews",
    desc: "Reviews AI replies to Google reviews in your voice, thanks the happy customers, and flags the unhappy ones for you to handle. A replied review brings more work than a silent one.",
  },
];

const LIMITS = [
  {
    icon: ShieldCheck,
    title: "It must hand over, not guess",
    desc: "An AI that invents an answer is worse than one that says it does not know. The Employee is told to hand over when it is unsure, and every handover lands with you.",
  },
  {
    icon: Users,
    title: "Complaints and money stay human",
    desc: "An unhappy customer and a payment question go straight to a person. The Employee smooths the routine work. It does not handle the conversations that need judgment.",
  },
  {
    icon: Sparkles,
    title: "It only knows what you teach it",
    desc: "The Employee answers from the business details you give it. Wrong prices or old hours in, wrong answers out. Keeping those details current is the one job that never goes away.",
  },
];

const PICKS = [
  {
    icon: Wrench,
    title: "Set it up yourself when",
    desc: "You know GoHighLevel already, you have one phone line to cover, and the calls are simple bookings. Start with calls and your ten most asked questions, test it for a week, then add text back and reviews. If it keeps handing over, your script needs work, not the tool.",
    point: "Best for: one business, one phone line, simple calls.",
  },
  {
    icon: Bot,
    title: "Hire someone when",
    desc: "You want it on every channel at once, it has to book, quote and follow up, or you have no time to write the script. A phone agent that books badly costs more than one that was never built.",
    point: "Best for: busy businesses that need bookings, not just answers.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much does the GoHighLevel AI Employee cost?",
    a: "Three ways to pay, per sub-account. Pay per use has no monthly fee, and Voice AI costs about $0.06 a minute before tokens and phone charges. AI Employee Growth is $50 a month, with 1,000 Conversation AI responses and 100 Voice AI minutes. AI Employee Unlimited is $97 a month, with unlimited Conversation and Voice AI under fair use. There is also a $20 Starter plan, but only for agencies on the $497 Founder plan. Prices checked November 2026, confirm on gohighlevel.com/pricing before you buy.",
  },
  {
    q: "Can the AI Employee really answer phone calls?",
    a: "Yes. Voice AI answers the call, takes the caller's details, offers real open slots from your calendar, books one, and texts the confirmation. On routine calls it sounds like a person. On complaints, payment questions and anything it does not know, it hands over to you with the call notes attached.",
  },
  {
    q: "Will an AI receptionist replace my receptionist?",
    a: "No. It takes the repeat calls and the out-of-hours calls, and hands the rest to a person. The receptionist stops answering the same five questions and starts handling the conversations that need a human: unhappy customers, quotes that need judgment, and the bookings that are worth a conversation.",
  },
  {
    q: "What does the AI Employee need to know about my business?",
    a: "Your services, your prices, your hours, your service area, your booking link, and the questions customers already ask on the phone. The voice it uses, the words it says, and what it does when it does not know the answer all come from what you teach it. Wrong prices or old hours in means wrong answers out.",
  },
  {
    q: "How long does it take to set up the AI Employee in GoHighLevel?",
    a: "A simple one, calls and booking with a handful of questions, takes days, not weeks. The time goes into writing the call script and testing it, not the tool. A setup that also answers chat, replies to reviews and follows up across every channel takes longer, because there is more to teach and more to test.",
  },
];

export default function GoHighLevelAiEmployeePage() {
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
                GoHighLevel AI Employee: Your AI Receptionist
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                A customer calls at 6 pm, nobody picks up, and they book
                with the next business on Google. That call cost you a job,
                and you never knew it happened. The GoHighLevel AI Employee
                answers that call instead. It is an AI receptionist that
                picks up, takes the details, books the appointment and
                follows up, while you are doing the work.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is for small business owners in the US and UK
                who keep missing calls outside office hours, or spend the
                day answering the same questions. It covers what the AI
                Employee is, what it does, what it costs, and how one is
                set up in{" "}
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
                Short answer: the AI Employee is a bundle of AI tools
                inside GoHighLevel. Voice AI answers the phone,
                Conversation AI answers chat and text, Reviews AI replies
                to reviews. It costs $0 on pay per use, or $50 or $97 a
                month per sub-account on a plan, plus the GoHighLevel plan
                itself. A simple setup takes days, not weeks.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <AiEmployeeVisual />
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
              What the AI Employee Is
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              One name, four tools. The AI Employee is not a single bot.
              It is the bundle HighLevel sells as one employee, and each
              tool does a different job. You turn on the ones your business
              needs.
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

        {/* -- What it does -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IT DOES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What It Does for Your Business
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Four jobs, and the first one is the one that pays for it.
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
                  What the AI Employee Costs
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  No invented prices here. The cost has two parts: the
                  GoHighLevel plan, and the AI Employee plan on top of it.
                  Both are per sub-account, which is HighLevel&apos;s word
                  for one business location.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  <a
                    href="/guides/gohighlevel-pricing"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    GoHighLevel plans
                  </a>{" "}
                  are Starter $97 a month, Unlimited $297
                  a month, and Founder $497 a month, with a 14-day free
                  trial. The AI Employee is a paid add-on inside
                  GoHighLevel, priced per sub-account, so a quiet business
                  pays little and a busy one pays for a plan. Phone minutes
                  are billed separately on every option.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {AI_TIERS.map((row) => (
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
                  gohighlevel.com/pricing before you buy. Phone minutes are
                  billed separately.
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
                  The call script is the work. An AI Employee built on
                  guessed answers gives guessed replies, so the first two
                  steps happen before anything is clicked in GoHighLevel.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  Step five is where it stops being a phone answerer and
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

        {/* -- Where it works -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHERE IT WORKS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Where the AI Employee Works
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              One employee, every place a customer already reaches you.
              Start with the phone. The rest come later.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {WHERE_IT_WORKS.map((item) => (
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
              The chat side has its own guide: my{" "}
              <a
                href="/guides/ai-chatbots-for-small-business"
                className="font-medium text-[var(--primary)] underline"
              >
                AI chatbots for small business
              </a>{" "}
              guide covers website chat, SMS and social messages in detail.
            </p>
          </div>
        </section>

        {/* -- Limits -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE LIMITS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What the AI Employee Should Not Do
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A good AI employee knows its limits. These three are the ones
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
                  Tell me what your customers ask on the phone and I will
                  build the AI Employee in GoHighLevel, connect the
                  calendar and the follow up, and test it before it goes
                  live. See how I work on my{" "}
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
              GoHighLevel AI Employee Questions, Answered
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
              Missing calls after hours?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what your customers ask most on the phone, and I will
              show you what the AI Employee would say. The full service is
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
