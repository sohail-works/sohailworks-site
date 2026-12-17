// Step 19 - Guide 19: Are HighLevel WordPress Sites Fast and Reliable?
// Route: app/guides/are-highlevel-wordpress-sites-fast-and-reliable/page.js
// Destination file: app/guides/are-highlevel-wordpress-sites-fast-and-reliable/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { HighLevelWpVisual } from "@/components/HighLevelWpVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Globe,
  Layers,
  Server,
  Wrench,
  Gauge,
  Image,
  ShieldCheck,
  TriangleAlert,
  CircleCheckBig,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title:
    "Are HighLevel WordPress Sites Fast and Reliable? | SohailWorks",
  description:
    "Are HighLevel WordPress sites fast and reliable? Yes, when built right. See what makes one fast, what slows it down, and how to check yours.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/are-highlevel-wordpress-sites-fast-and-reliable",
  },
  openGraph: {
    title:
      "Are HighLevel WordPress Sites Fast and Reliable? | SohailWorks",
    description:
      "Are HighLevel WordPress sites fast and reliable? Yes, when built right. See what makes one fast, what slows it down, and how to check yours.",
    url: "https://www.sohailworks.com/guides/are-highlevel-wordpress-sites-fast-and-reliable",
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
    title:
      "Are HighLevel WordPress Sites Fast and Reliable? | SohailWorks",
    description:
      "Are HighLevel WordPress sites fast and reliable? Yes, when built right. See what makes one fast, what slows it down, and how to check yours.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "Are HighLevel WordPress Sites Fast and Reliable?",
    description:
      "Are HighLevel WordPress sites fast and reliable? Yes, when built right. See what makes one fast, what slows it down, and how to check yours.",
    author: {
      "@type": "Person",
      "@id": "https://www.sohailworks.com/#sohail-ashraf",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
      image: "https://www.sohailworks.com/images/profile.webp",
      jobTitle: "GoHighLevel Expert, WordPress & Next.js Developer",
      description:
        "Are HighLevel WordPress sites fast and reliable? Yes, when built right. See what makes one fast, what slows it down, and how to check yours.",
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
      "https://www.sohailworks.com/guides/are-highlevel-wordpress-sites-fast-and-reliable",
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
        name: "Are HighLevel WordPress Sites Fast and Reliable?",
        item: "https://www.sohailworks.com/guides/are-highlevel-wordpress-sites-fast-and-reliable",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are HighLevel WordPress sites fast?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, when they are built right. Speed comes from the hosting, the theme, the caching and the images, not from the HighLevel name. A light build on good hosting loads fast on a phone. A heavy build on cheap hosting is slow on any platform, with or without HighLevel.",
        },
      },
      {
        "@type": "Question",
        name: "Is HighLevel reliable for a local business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. HighLevel itself is a solid system for leads, bookings and follow-up. The risk is almost always in the setup: no backups, outdated plugins, forms that were never tested, automations nobody reviews. With backups, updates and tested forms, a HighLevel setup is reliable enough to run your bookings on.",
        },
      },
      {
        "@type": "Question",
        name: "Should I build my site in WordPress or in HighLevel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on what you need. WordPress gives you full control, a blog and strong SEO. HighLevel funnels launch faster and come with follow-up built in. Many of my clients use both: WordPress for the website and HighLevel for the funnels and the follow-up behind it. If you want the full comparison, my guide on WordPress or GoHighLevel walks through it, or ask me on a free call.",
        },
      },
      {
        "@type": "Question",
        name: "What slows a HighLevel WordPress site down most?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In my experience it is almost always the same four things: cheap shared hosting, a heavy page-builder theme, too many plugins, and uncompressed images. Chat widgets and tracking scripts add weight too. Fix those four first and most sites speed up sharply, before you spend anything on new tools.",
        },
      },
      {
        "@type": "Question",
        name: "How can I check if my site is fast and reliable?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open it on your phone on mobile data and count how long the first screen takes. Then test your own contact form and call your number after hours to see if the missed-call text-back fires. Check that backups run and plugins are updated. If any of that fails, or you want a second pair of eyes, book a free call and I will check it for you and give you a fixed quote.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const BASICS = [
  {
    icon: Globe,
    title: "WordPress: the website",
    desc: "WordPress runs the pages, the blog, the design and the content Google reads. It is the part your customers visit, and it is the part that loads on their phone. A light WordPress build loads fast. A heavy one, with a bloated theme and too many plugins, loads slowly, and no CRM behind it can fix that. So when a site feels slow, WordPress is the first place to look, not the CRM.",
  },
  {
    icon: Layers,
    title: "HighLevel: the system behind it",
    desc: "HighLevel runs the funnels, the forms, the CRM, the pipelines and the follow-up: missed-call text-back, appointment reminders, review requests and nurture messages. It does not replace your website. It sits behind it and turns visitors into booked jobs. When the two work together, the site brings the traffic and HighLevel brings the bookings, and neither one has to do the other's job.",
  },
];

const SPEED = [
  {
    icon: Server,
    title: "Hosting does the heavy lifting",
    desc: "Cheap shared hosting puts your site on a crowded server with hundreds of others, and it shows on a phone. Good hosting, on a server close to your customers, with a current PHP version, gives every page a head start. If your host is the cheapest one you could find, no plugin will save the load time. This is the first thing I check, and it is often the whole problem. Moving to decent hosting is usually the single biggest speed win a site can get.",
  },
  {
    icon: Wrench,
    title: "Theme and plugins decide the weight",
    desc: "A heavy page-builder theme plus thirty plugins is like carrying bricks in a backpack. Every extra plugin adds code your customer has to download before the page shows. I keep the theme light, use only the plugins the business actually needs, and remove the rest. Fewer moving parts means a faster page and fewer things that can break. A quick audit usually finds five or more plugins doing nothing at all.",
  },
  {
    icon: Gauge,
    title: "Caching and compression",
    desc: "Caching means the server keeps a ready copy of each page instead of building it fresh for every visitor. Compression shrinks the files before they travel. Together they cut load time sharply, and they cost nothing to set up. If your site has no caching at all, you are leaving free speed on the table. Most good hosts offer caching with one switch, and a free plugin covers the rest.",
  },
  {
    icon: Image,
    title: "Images and media",
    desc: "Big photos are the most common reason a page feels slow. A single uncompressed photo from a phone can weigh more than the rest of the page put together. I compress every image, serve the right size for phones, and load images only when the visitor scrolls to them. Videos should be linked, not uploaded straight into the page. This one fix alone can take seconds off a slow homepage.",
  },
];

const RELIABLE = [
  {
    icon: ShieldCheck,
    title: "Reliable when",
    desc: "Your site has backups that actually run, WordPress and plugins are updated on a schedule, and someone watches the uptime. The contact form sends, the missed-call text-back fires, and the pipeline shows every lead. When something breaks, you hear about it the same day, not a month later when a customer complains. That is the whole test: nothing silent, nothing lost.",
    point: "Best for: businesses that want bookings they can count on.",
  },
  {
    icon: TriangleAlert,
    title: "Risky when",
    desc: "Nobody has checked the backups, the plugins have not been updated in months, and the forms were tested once at launch and never again. The site has twenty or thirty plugins, half of them doing jobs nobody remembers. Automations were set up once and never reviewed, so leads quietly fall through the cracks. This is how a business loses jobs without ever knowing. If that sounds familiar, the fix starts with one honest check, not a rebuild.",
    point: "Warning sign: leads go missing and nobody can say why.",
  },
];

const GUIDE_FAQS = [
  {
    q: "Are HighLevel WordPress sites fast?",
    a: "Yes, when they are built right. Speed comes from the hosting, the theme, the caching and the images, not from the HighLevel name. A light build on good hosting loads fast on a phone. A heavy build on cheap hosting is slow on any platform, with or without HighLevel.",
  },
  {
    q: "Is HighLevel reliable for a local business?",
    a: "Yes. HighLevel itself is a solid system for leads, bookings and follow-up. The risk is almost always in the setup: no backups, outdated plugins, forms that were never tested, automations nobody reviews. With backups, updates and tested forms, a HighLevel setup is reliable enough to run your bookings on.",
  },
  {
    q: "Should I build my site in WordPress or in HighLevel?",
    a: "It depends on what you need. WordPress gives you full control, a blog and strong SEO. HighLevel funnels launch faster and come with follow-up built in. Many of my clients use both: WordPress for the website and HighLevel for the funnels and the follow-up behind it. If you want the full comparison, my guide on WordPress or GoHighLevel walks through it, or ask me on a free call.",
  },
  {
    q: "What slows a HighLevel WordPress site down most?",
    a: "In my experience it is almost always the same four things: cheap shared hosting, a heavy page-builder theme, too many plugins, and uncompressed images. Chat widgets and tracking scripts add weight too. Fix those four first and most sites speed up sharply, before you spend anything on new tools.",
  },
  {
    q: "How can I check if my site is fast and reliable?",
    a: "Open it on your phone on mobile data and count how long the first screen takes. Then test your own contact form and call your number after hours to see if the missed-call text-back fires. Check that backups run and plugins are updated. If any of that fails, or you want a second pair of eyes, book a free call and I will check it for you and give you a fixed quote.",
  },
];

export default function AreHighLevelWordPressSitesPage() {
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
                Are HighLevel WordPress Sites Fast and Reliable?
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                You have probably heard two opposite claims. One says
                HighLevel sites are slow and unreliable. The other says they
                are fast and solid. Both can be true, because the answer
                depends on how the site was built, not on the name on the
                tin. A HighLevel WordPress site is not one thing. It is a
                WordPress website with{" "}
                <a
                  href="/guides/what-is-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  HighLevel
                </a>{" "}
                running behind it, and the
                build quality decides the speed and the reliability.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide gives you the straight answer in plain words. I
                build GoHighLevel setups and{" "}
                <a
                  href="/guides/wordpress-or-gohighlevel"
                  className="font-medium text-[var(--primary)] underline"
                >
                  WordPress sites
                </a>{" "}
                for local businesses in the US and UK, roofers, plumbers, HVAC, med
                spas, cleaning, builders and electricians, so I will tell
                you what actually makes one of these sites fast, what slows
                it down, and how to tell if yours is reliable.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: yes. A HighLevel WordPress site can be fast
                and reliable. It is fast when the hosting is decent, the
                theme is light, caching is on and the images are compressed.
                It is reliable when backups run, updates happen and the
                forms and follow-ups are tested. It is slow and risky when
                none of that is in place. The rest of this guide shows you
                how to tell which one yours is.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <HighLevelWpVisual />
            </div>
          </div>
        </section>

        {/* -- The basics -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE BASICS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What a HighLevel WordPress Site Actually Is
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              First, the setup. There are two pieces, and they do different
              jobs. WordPress is the website your customers see. HighLevel
              is the system that catches the lead, follows up and books the
              job. When people ask if a HighLevel WordPress site is fast,
              they are really asking about both pieces at once, so it helps
              to know which piece does what before you judge the speed.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {BASICS.map((item) => (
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

        {/* -- Speed -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE ANSWER
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Makes One Fast, and What Slows It Down
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              So, are they fast? Yes, when they are built right. Speed is
              not a HighLevel problem. It is a build problem. I have seen
              the same platform load in a blink on one site and crawl on
              another, and the difference was never the logo. It was the
              hosting, the theme, the caching and the images. These are the
              four things that decide it, and the good news is that all
              four can be fixed without rebuilding the whole site.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SPEED.map((item) => (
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
            <p className="mt-12 max-w-xl text-[var(--text-secondary)]">
              One more thing worth knowing. HighLevel itself adds scripts to
              the page: the chat widget, the form embeds, the tracking code.
              On their own they are small, but stacked on top of a heavy
              theme they add up. I keep the chat widget off the homepage
              when the business answers the phone anyway, and I load
              tracking scripts after the main content. The point is simple.
              Speed is not one big fix. It is five small ones, and each one
              is cheap. Hosting, theme, caching, images and scripts. Get
              those five right and the site loads fast on a phone, whether
              the CRM behind it is HighLevel or anything else. If your{" "}
              <a
                href="/guides/wordpress-speed-optimization"
                className="font-medium text-[var(--primary)] underline"
              >
                site is slow
              </a>{" "}
              right now, start with hosting and images. Those two
              usually account for most of the wait. Then turn caching on and
              remove the plugins you do not use. That order saves you from
              paying for a rebuild you do not need.
            </p>
          </div>
        </section>

        {/* -- Reliability -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE RELIABILITY CHECK
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How to Tell If Yours Is Reliable
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Speed is only half the question. A fast site that loses leads
              is still a bad site. Reliability means the site is up, the
              forms work, the follow-up fires and nothing is lost. Here is
              how to tell which side your site is on, and it takes about
              ten minutes to check all of it yourself.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {RELIABLE.map((item) => (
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
              <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60">
                <p className="text-base font-medium text-[var(--text-primary)]">
                  Not sure about your setup?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me what your site runs on and I will check the speed,
                  the forms and the follow-up, then give you a fixed quote
                  to fix what is slow or risky. See how I work on my{" "}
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
              HighLevel WordPress Sites Questions, Answered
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
              Want a fast, reliable setup?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what your site runs on and what is slow or unreliable,
              and I will send a clear plan, timeline and price. No jargon,
              no hourly billing, just a fixed quote before we start.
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
