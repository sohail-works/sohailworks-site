// Step 21 - Guide 21: How Much Do Driving Lessons Cost in Birmingham?
// Route: app/guides/how-much-do-driving-lessons-cost-in-birmingham/page.js
// Destination file: app/guides/how-much-do-driving-lessons-cost-in-birmingham/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { DrivingLessonsCostVisual } from "@/components/DrivingLessonsCostVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Wallet,
  Clock,
  CreditCard,
  CircleCheckBig,
  Globe,
  Target,
  Users,
  CheckCircle2,
  Layers,
  Phone,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "How Much Do Driving Lessons Cost in Birmingham?",
  description:
    "Driving lessons in Birmingham cost £32 to £40 an hour manual and £35 to £40 automatic. Passing costs about £1,780 manual or £1,870 automatic.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/how-much-do-driving-lessons-cost-in-birmingham",
  },
  openGraph: {
    title: "How Much Do Driving Lessons Cost in Birmingham?",
    description:
      "Driving lessons in Birmingham cost £32 to £40 an hour manual and £35 to £40 automatic. Passing costs about £1,780 manual or £1,870 automatic.",
    url: "https://www.sohailworks.com/guides/how-much-do-driving-lessons-cost-in-birmingham",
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
    title: "How Much Do Driving Lessons Cost in Birmingham?",
    description:
      "Driving lessons in Birmingham cost £32 to £40 an hour manual and £35 to £40 automatic. Passing costs about £1,780 manual or £1,870 automatic.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "How Much Do Driving Lessons Cost in Birmingham?",
    description:
      "Driving lessons in Birmingham cost £32 to £40 an hour manual and £35 to £40 automatic. Passing costs about £1,780 manual or £1,870 automatic.",
    author: {
      "@type": "Person",
      "@id": "https://www.sohailworks.com/#sohail-ashraf",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
      image: "https://www.sohailworks.com/images/profile.webp",
      jobTitle: "GoHighLevel Expert, WordPress & Next.js Developer",
      description:
        "Driving lessons in Birmingham cost £32 to £40 an hour manual and £35 to £40 automatic. Passing costs about £1,780 manual or £1,870 automatic.",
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
      "https://www.sohailworks.com/guides/how-much-do-driving-lessons-cost-in-birmingham",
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
        name: "How Much Do Driving Lessons Cost in Birmingham?",
        item: "https://www.sohailworks.com/guides/how-much-do-driving-lessons-cost-in-birmingham",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much is one driving lesson in Birmingham?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Manual lessons cost £32 to £40 an hour, and automatic lessons cost £35 to £40 an hour. Most Birmingham schools publish £34 to £40 for manual. Prices checked December 2026, confirm with the school before you book.",
        },
      },
      {
        "@type": "Question",
        name: "How much does it cost to pass your driving test in Birmingham?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "About £1,780 for manual or £1,870 for automatic. That is 45 hours of lessons at £37 an hour (£1,665) plus the theory test £23, the practical test £62 and the provisional licence £34, which comes to £1,784. Automatic lessons at £39 an hour come to about £1,870.",
        },
      },
      {
        "@type": "Question",
        name: "Is automatic more expensive than manual in Birmingham?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, about £2 to £3 more per hour. Automatic is £35 to £40 an hour against £32 to £40 for manual. The test fees are the same either way, £23 for theory and £62 for a weekday practical test.",
        },
      },
      {
        "@type": "Question",
        name: "Do block bookings save money on driving lessons?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. DriveWise charges £32.50 an hour on a 20-hour block against £35 for a single hour, and Aceway charges £30 an hour on 20 hours. Ask the school for block prices and check the expiry date and refund rules before you pay.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to learn to drive in Birmingham?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The DVSA suggests about 45 hours of professional lessons plus about 20 hours of private practice. Test waiting times in busy areas run 4 to 6 months, so book your test as soon as your instructor says you are ready.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const SCHOOLS = [
  {
    icon: Clock,
    name: "Select Drive",
    price: "£37 manual / £39 automatic",
    desc: "Based in Quinton, B32, with 20+ years teaching. Motorway lessons cost £40 manual and £42 automatic. The school also publishes its own Birmingham cost guide, which is the most detailed one in the city.",
    point: "Best for: a published price list you can check before you call.",
  },
  {
    icon: CreditCard,
    name: "Aceway",
    price: "£34 manual / £35 automatic",
    desc: "Intro offer of 2 hours for £60 manual or £62 automatic. A 20-hour block costs £600 manual or £620 automatic, which works out at £30 an hour for manual.",
    point: "Best for: the cheapest published hourly rate in this guide.",
  },
  {
    icon: Users,
    name: "Pearl Driving School",
    price: "£40 an hour",
    desc: "One flat rate for manual and automatic. Block bookings cost £195 for 5 hours and £390 for 10 hours. Simple pricing with no intro rate that jumps later.",
    point: "Best for: simple block pricing with no hourly haggling.",
  },
  {
    icon: Target,
    name: "DriveWise Birmingham",
    price: "From £35 an hour",
    desc: "First 5 hours at £30 each. A 5-hour block costs £170 (£34 an hour), 10 hours £330 (£33 an hour), and 20 hours £650 (£32.50 an hour).",
    point: "Best for: the biggest saving on a 20-hour block.",
  },
  {
    icon: Wallet,
    name: "DriveCrest",
    price: "£36 manual / £38 automatic",
    desc: "Mid-range published prices for both manual and automatic lessons, with no intro offer and no block deal on the price page.",
    point: "Best for: a straight middle price with no intro gimmicks.",
  },
];

const COSTS = [
  {
    label: "45 hours of lessons at £37 an hour (manual)",
    amount: "£1,665",
  },
  {
    label: "Theory test",
    amount: "£23",
  },
  {
    label: "Practical test (weekday)",
    amount: "£62",
  },
  {
    label: "Provisional licence (online)",
    amount: "£34",
  },
  {
    label: "Total to pass (manual)",
    amount: "£1,784",
    total: true,
  },
];

const DETAILS = [
  {
    icon: Layers,
    title: "Manual vs automatic",
    desc: "Automatic costs about £2 to £3 more per hour in Birmingham: £35 to £40 against £32 to £40 for manual. The test fee is the same either way. Pick automatic if gear changes slow you down, and manual if you want the cheaper lessons and a full licence.",
  },
  {
    icon: CreditCard,
    title: "Block bookings save real money",
    desc: "Paying for 10 or 20 hours at once cuts the hourly rate. DriveWise drops to £32.50 an hour on 20 hours, and Aceway to £30. Ask for the block price before you book a single lesson, and check the expiry date and the refund rules.",
  },
  {
    icon: Clock,
    title: "Waiting times and intensive courses",
    desc: "Test waiting times in busy areas run 4 to 6 months, so book your test early. Intensive courses pack the hours into one or two weeks, but the hourly price is usually higher, and you still need the same total hours to be ready.",
  },
  {
    icon: Globe,
    title: "Where you learn in Birmingham",
    desc: "Prices are similar across Quinton, Harborne, Edgbaston, Selly Oak, Sutton Coldfield, Erdington, Solihull, Kings Heath and Hall Green. The city centre Clean Air Zone charges £8 a day, which can add to lesson costs on routes through the centre. This guide is about Birmingham, England, not Birmingham, Alabama.",
  },
];

const SCHOOL_BIZ = [
  {
    icon: Target,
    title: "Be the first answer",
    pre: "Learners searching these prices are ready to book. The school that shows up first and takes a booking online wins the student. A fast website that ranks for these searches is the front door, and most schools in Birmingham do not have one that works that hard.",
    link: null,
    linkText: null,
    post: "",
  },
  {
    icon: Phone,
    title: "Never miss the call",
    pre: "Most enquiries come outside office hours, when nobody is there to answer. ",
    link: "/guides/gohighlevel-missed-call-text-back",
    linkText: "Missed-call text-back",
    post: " replies instantly and books the lesson while the learner is still deciding. My guide on it shows how it works.",
  },
  {
    icon: CheckCircle2,
    title: "Follow up and reviews",
    pre: "Reminders cut no-shows, and a review request after the pass builds the rating the next learner checks. That is the system I build for local businesses: website, booking, follow-up and reviews in one place. See how customers near you find you on Google in my ",
    link: "/guides/wordpress-local-seo",
    linkText: "local SEO guide",
    post: ".",
  },
];

const GUIDE_FAQS = [
  {
    q: "How much is one driving lesson in Birmingham?",
    a: "Manual lessons cost £32 to £40 an hour, and automatic lessons cost £35 to £40 an hour. Most Birmingham schools publish £34 to £40 for manual. Prices checked December 2026, confirm with the school before you book.",
  },
  {
    q: "How much does it cost to pass your driving test in Birmingham?",
    a: "About £1,780 for manual or £1,870 for automatic. That is 45 hours of lessons at £37 an hour (£1,665) plus the theory test £23, the practical test £62 and the provisional licence £34, which comes to £1,784. Automatic lessons at £39 an hour come to about £1,870.",
  },
  {
    q: "Is automatic more expensive than manual in Birmingham?",
    a: "Yes, about £2 to £3 more per hour. Automatic is £35 to £40 an hour against £32 to £40 for manual. The test fees are the same either way, £23 for theory and £62 for a weekday practical test.",
  },
  {
    q: "Do block bookings save money on driving lessons?",
    a: "Yes. DriveWise charges £32.50 an hour on a 20-hour block against £35 for a single hour, and Aceway charges £30 an hour on 20 hours. Ask the school for block prices and check the expiry date and refund rules before you pay.",
  },
  {
    q: "How long does it take to learn to drive in Birmingham?",
    a: "The DVSA suggests about 45 hours of professional lessons plus about 20 hours of private practice. Test waiting times in busy areas run 4 to 6 months, so book your test as soon as your instructor says you are ready.",
  },
];

export default function DrivingLessonsCostBirminghamPage() {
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
                GUIDES / BIRMINGHAM
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                How Much Do Driving Lessons Cost in Birmingham?
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Driving lessons in Birmingham cost £32 to £40 an hour for
                a manual car and £35 to £40 for an automatic. Most schools
                publish £34 to £40 for manual. Passing costs about £1,780
                for manual or £1,870 for automatic, tests and licence
                included.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is about Birmingham, England, not Birmingham,
                Alabama. I checked what Birmingham schools actually publish
                on their own sites, plus the DVSA fees, so the numbers here
                are real prices, not guesses. Prices checked December 2026,
                confirm with the school before you book.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: budget £37 an hour for a manual lesson, 45
                hours to pass, and about £1,780 all in. The rest of this
                guide breaks down each school&apos;s prices, the full cost
                to pass, and what changes the price.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <DrivingLessonsCostVisual />
            </div>
          </div>
        </section>

        {/* -- The prices -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE PRICES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Birmingham Schools Actually Charge
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Five Birmingham schools publish their prices online, so you
              can compare them before you call anyone. Review sites also
              list RSM Driving School at 4.9 from 3,954 reviews and Prime
              Learner at 5.0 from 1,208 reviews, with Pass &amp; Go at 5.0
              from 261 and A.R.T at 5.0 from 197. Ratings change, so check
              the live listing before you choose.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SCHOOLS.map((school) => (
                <div
                  key={school.name}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      <school.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-base font-medium text-[var(--text-primary)]">
                        {school.name}
                      </p>
                      <p className="text-sm font-medium text-[#F97316]">
                        {school.price}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {school.desc}
                  </p>
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {school.point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- The total -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  THE TOTAL
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  The Full Cost to Pass
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  The hourly rate is only part of the bill. The DVSA suggests
                  about 45 hours of professional lessons plus about 20 hours of
                  private practice. Here is the full maths for a manual learner
                  at £37 an hour, with the fixed DVSA fees on top.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  That comes to £1,784, so about £1,780 all in for manual.
                  Automatic lessons at £39 an hour come to £1,755 for the
                  lessons, plus the same £119 in tests and licence, which is
                  about £1,870. The total moves with your hours: fewer hours
                  if you already drive, more if you need them. The fixed fees
                  never change: provisional licence £34 online (£43 by post),
                  theory test £23, practical test £62 on a weekday and £75 on
                  evenings, weekends and bank holidays.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {COSTS.map((row) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between gap-4 px-5 py-4 ${
                      row.total
                        ? "border-t border-[#F97316]/40 bg-[#F97316]/10"
                        : "border-b border-black/10 dark:border-white/10"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                      <CircleCheckBig className="h-4 w-4 shrink-0 text-[#F97316]" />
                      {row.label}
                    </span>
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {row.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -- What changes the price -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT CHANGES IT
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Changes the Price
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Two learners in Birmingham can pay very different totals for
              the same licence. These four decide where you land, and the
              last one catches most people out.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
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
            </div>
          </div>
        </section>

        {/* -- For driving schools -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FOR DRIVING SCHOOLS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              If You Run a Driving School in Birmingham
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The learners reading this guide are ready to book. They have
              checked the prices and they are choosing a school. The school
              that shows up first, answers first and takes a booking online
              wins the student. I build websites and booking systems for
              local businesses in the UK, driving schools included, so this
              is the part of the guide written for you.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SCHOOL_BIZ.map((item) => (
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
                  Want bookings while you teach?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me about your school and I will build the website,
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
              Driving Lessons in Birmingham Questions, Answered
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
              Ready to book, or ready to fill your diary?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              For learners: manual £32 to £40 an hour, automatic £35 to
              £40, and about £1,780 to pass. For driving schools: I build
              the website and booking system that turns these searches into
              booked lessons, with a fixed quote before we start. See how I
              work on my{" "}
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
