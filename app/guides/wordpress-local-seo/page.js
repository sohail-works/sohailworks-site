// Step 7 - Guide 15: WordPress Local SEO: how customers near you find you on Google
// Route: app/guides/wordpress-local-seo/page.js
// Destination file: app/guides/wordpress-local-seo/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { WpLocalSeoVisual } from "@/components/WpLocalSeoVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  MapPin,
  Globe,
  BadgeCheck,
  Star,
  Search,
  Phone,
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title:
    "WordPress Local SEO: Complete 2026 Setup Guide",
  description:
    "WordPress local SEO 2026: Google Business Profile setup, citations, reviews and local pages, so customers near you find you first on Google and on the map.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/wordpress-local-seo",
  },
  openGraph: {
    title:
      "WordPress Local SEO: Complete 2026 Setup Guide",
    description:
      "WordPress local SEO 2026: Google Business Profile setup, citations, reviews and local pages, so customers near you find you first on Google and on the map.",
    url: "https://www.sohailworks.com/guides/wordpress-local-seo",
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
      "WordPress Local SEO: Complete 2026 Setup Guide",
    description:
      "WordPress local SEO 2026: Google Business Profile setup, citations, reviews and local pages, so customers near you find you first on Google and on the map.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "WordPress Local SEO: How Customers Near You Find You on Google",
    description:
      "WordPress local SEO 2026: Google Business Profile setup, citations, reviews and local pages, so customers near you find you first on Google and on the map.",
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
      "https://www.sohailworks.com/guides/wordpress-local-seo",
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
        name: "WordPress Local SEO",
        item: "https://www.sohailworks.com/guides/wordpress-local-seo",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is WordPress local SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Local SEO helps Google show your business to people searching near you. When someone in your town searches for a plumber or a roofer, Google shows a small list of nearby businesses first, on the map and in the results. WordPress local SEO is that work on a WordPress site, so Google trusts you are real and nearby.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a Google Business Profile for local SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. It is free, and it is the single most important step. Your profile is what puts you on the map when someone searches near you. Without it, Google has nothing to show. Fill it in fully: your real name, address, phone number, hours, services and photos. Keep it updated and reply to reviews. If customers never visit you, hide your street address and set your service area instead, and keep your opening hours accurate on the profile and on your site.",
        },
      },
      {
        "@type": "Question",
        name: "How long does local SEO take to work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your area and your competition. In a smaller town with few competitors, you can see movement in a few weeks once your profile and website are set up. In a busy city, it usually takes a few months of steady work. Local SEO is not a one-time fix.",
        },
      },
      {
        "@type": "Question",
        name: "Can I do local SEO myself on WordPress?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the basics are simple enough to do yourself. Set up your Google Business Profile, add your town and service areas to your pages, keep your contact details the same everywhere and ask happy customers for reviews. Build one page per service and town, and keep your opening hours right. Plugins help with the technical parts, such as LocalBusiness schema and opening hours. AI search and AI Overviews now pull answers from structured local data and your profile, so complete schema and a full profile matter more than they used to.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between local SEO and normal SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Normal SEO ranks your website for anyone, anywhere. Local SEO ranks your business for people near you. The biggest difference is the map. Local searches show a map pack of three businesses at the top, and getting in depends on your profile, your reviews and how close you are. If your customers are nearby, that is where the calls come from.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const BASICS = [
  {
    icon: MapPin,
    title: "What local SEO actually is",
    desc: "When someone in your town searches for a service you offer, Google shows a short list of nearby businesses, usually three on the map and a few more below it. Local SEO is the work that gets you into that list: your profile, your reviews, your pages and your details all telling Google you are real, nearby and trusted.",
  },
  {
    icon: Globe,
    title: "Why WordPress helps",
    desc: "WordPress is a good base for local SEO because you control everything on the page. You can write a proper page for each service and each area, add your town name where it matters, and keep the site fast. Plugins handle sitemaps and schema without code. It does not rank you alone, but it makes the work easy.",
  },
];

const FACTORS = [
  {
    icon: BadgeCheck,
    title: "Your Google Business Profile",
    desc: "This is the listing Google shows on the map, and it matters more than anything else on your website. Use your real name, the same address and phone as your site, correct hours, your services and real photos. Pick the right main category, because a wrong one can hide you from the searches that matter most.",
  },
  {
    icon: Star,
    title: "Reviews from real customers",
    desc: "Reviews are the loudest trust signal in local search. Google looks at how many you have, how recent they are and what they say. A business with fifty recent reviews outranks one with five old ones. Ask every happy customer and send the direct link after the job. Reply to every review, because future customers read the replies.",
  },
  {
    icon: Search,
    title: "Pages for each service and each area",
    desc: "One page that lists everything you do in every town will not rank well. Google ranks pages, not websites, and a page only ranks when it is clearly about one thing. A roofer covering three towns needs a page for roofing in each town, with real detail. Thin pages that swap only the town name do not rank.",
  },
  {
    icon: Phone,
    title: "The same details everywhere",
    desc: "Your name, address and phone number must match everywhere Google finds them: your website, your profile, directories and review sites. Even small differences, a different phone format or an old address, confuse Google and cost you trust. Check the big directories once, fix what is wrong, and keep your website as the single source of truth.",
  },
];

const FIRST_STEPS = [
  {
    icon: MapPin,
    title: "Start with the free stuff",
    desc: "Before you spend anything, do the basics. Claim and complete your Google Business Profile with real photos and your full service list. Check your name, address and phone on the main directories and fix mistakes. Then ask every happy customer for a review. These three steps cost nothing, and they are the foundation everything else stands on.",
    point: "Best first step: a complete profile, correct details and a steady flow of reviews.",
  },
  {
    icon: Search,
    title: "Then fix your website",
    desc: "Once the free stuff is done, look at your WordPress site. Does each service have its own page? Does each town have its own page with real detail? Is the site fast on a phone? Is your number easy to tap? A slow site with one thin services page holds back even a great profile. Fix the pages first, then the speed, then add local schema.",
    point: "Best next step: one strong page per service and per area, plus a fast mobile site.",
  },
];

// --- --- Data: GBP setup, citations, local content, service-area and multi-location --- ---
const GBP_SETUP_STEPS = [
  {
    num: "1",
    title: "Claim and verify",
    desc: "Claim the profile for your real business name and verify it. Google usually verifies by video, postcard or phone, and the profile stays limited until verification is done.",
  },
  {
    num: "2",
    title: "Pick the right category",
    desc: "Choose the main category that matches your main service, then add secondary categories for the rest. A wrong main category can hide you from the searches that matter most.",
  },
  {
    num: "3",
    title: "Fill in every field",
    desc: "Add your real name, address and phone, your website, services, service area and a short description. A half-finished profile ranks below a complete one.",
  },
  {
    num: "4",
    title: "Set your opening hours",
    desc: "Add your regular hours, and update them for bank holidays and closures. Wrong hours lose calls and earn bad reviews, so check them every time they change.",
  },
  {
    num: "5",
    title: "Add real photos",
    desc: "Add photos of real jobs, your team, your van and your premises. Real photos build trust faster than stock images, and Google shows them in the map results.",
  },
  {
    num: "6",
    title: "Post and answer questions",
    desc: "Post updates and offers on the profile, and answer the questions section yourself before customers guess. A profile that changes regularly looks open and active.",
  },
];

// --- --- Data: GBP verification --- ---
const GBP_VERIFICATION = [
  {
    num: "1",
    title: "Video verification",
    desc: "Google now verifies most new profiles by video. Record a short walkthrough that shows your business name, your premises or your work vehicle, and the street outside. Do it in one take, in daylight, and do not edit the video.",
  },
  {
    num: "2",
    title: "Postcard by mail",
    desc: "If video is not offered, Google sends a postcard with a code to your business address. Enter the code in the profile to finish verification.",
  },
  {
    num: "3",
    title: "Phone or email",
    desc: "Some businesses get verified by phone call or email instead. Keep the phone number on the profile answered and the inbox checked, because the code expires if you miss it.",
  },
  {
    num: "4",
    title: "If verification fails",
    desc: "A failed verification usually means the name, address or category does not match what Google can check. Fix the details, add real photos and your website link, then try again. A suspended profile needs an appeal with proof such as a utility bill or a business licence.",
  },
];

const NAP_CITATIONS = [
  {
    num: "1",
    title: "One exact version",
    desc: "Write your name, address and phone in one exact form, then use that same form on your site, your profile and every directory. Even a different phone format or a shortened street name weakens the match.",
  },
  {
    num: "2",
    title: "Start with the big directories",
    desc: "Check the main directories and review sites first, fix wrong details there, and keep your website as the single source of truth. A few correct listings beat dozens of messy ones.",
  },
  {
    num: "3",
    title: "Fix old details fast",
    desc: "An old address or phone number left on a directory keeps sending Google the wrong signal. Search your business name and town, open what you find, and correct or claim each listing.",
  },
  {
    num: "4",
    title: "No shortcuts",
    desc: "Do not buy bulk citation packs or list a fake address. A few honest listings that match your real details are worth more than hundreds that do not.",
  },
];

const REVIEW_ROUTINE = [
  {
    num: "1",
    title: "Ask right after the job",
    desc: "Ask when the customer is happiest, right after the work is done. Send the direct review link by text or WhatsApp so it takes one tap.",
  },
  {
    num: "2",
    title: "Ask every customer",
    desc: "Ask all of them, not only the ones you are sure about. A steady flow of recent reviews matters more than a few old five-star ones.",
  },
  {
    num: "3",
    title: "Reply to every review",
    desc: "Thank the happy customers by name and answer the unhappy ones calmly, with what you will fix. Future customers read the replies before they call.",
  },
];

// --- --- Data: review policy --- ---
const REVIEW_POLICY = [
  {
    num: "1",
    title: "Fake reviews get removed",
    desc: "Google now removes fake reviews faster than before, and it can also remove a profile that buys them. Never buy reviews and never ask staff or friends to write them. One real review from a real customer is worth more than ten fake ones that vanish.",
  },
  {
    num: "2",
    title: "Do not gate reviews",
    desc: "Review gating means asking only the happy customers for a review and hiding the unhappy ones. Google penalises it, and it can cost you the profile. Ask every customer the same way, good job or bad, and answer the unhappy ones properly.",
  },
  {
    num: "3",
    title: "Review summaries on the profile",
    desc: "Google now shows short summaries of what customers say about a business, written by AI from the reviews. That makes the wording of real reviews matter more: customers who mention the service and the town by name help the summary say the right thing.",
  },
  {
    num: "4",
    title: "No reviews for a discount",
    desc: "Do not offer a discount, a freebie or a prize for a review. Google treats paid or incentivised reviews as fake, even when the review itself is honest. Ask for the review and leave the money out of it.",
  },
];

const LOCAL_CONTENT = [
  {
    num: "1",
    title: "Service plus town pages",
    desc: "Build one page per service in each town you cover, with real detail about the job, the area and how to book. A page only ranks when it is clearly about one thing.",
  },
  {
    num: "2",
    title: "Use the words customers use",
    desc: "Target the phrases people actually search, such as plumber in Falkirk or emergency roofer near me, in the page title, the first paragraph and the headings. Keep it natural, not stuffed with the town name.",
  },
  {
    num: "3",
    title: "Local proof on every page",
    desc: "Add local photos, real job examples, the towns you serve and a tap-to-call button. A page that proves you work in that town converts better than a page that only names it.",
  },
  {
    num: "4",
    title: "Keep it fresh",
    desc: "Add a short local post or job story when you finish work in a new area. Fresh local content gives Google a reason to keep showing your pages.",
  },
];

// --- --- Data: local links --- ---
const LOCAL_LINKS = [
  {
    num: "1",
    title: "Local directories and chambers",
    desc: "A link from your local chamber of commerce, a trade association or a council business list tells Google you are a real business in that town. These links are hard to get and that is why they count.",
  },
  {
    num: "2",
    title: "Local press and community pages",
    desc: "A job story in the local paper, a school sponsorship or a community event page can earn a link with your town name in it. Local links like these are worth more than a hundred directory listings.",
  },
  {
    num: "3",
    title: "Suppliers and partners",
    desc: "Ask the suppliers and trade partners you already work with for a link from their site, usually from a stockist or partner page. A link from a real business relationship is the easiest honest link to win.",
  },
  {
    num: "4",
    title: "Content worth linking to",
    desc: "A useful local page, such as a guide to costs in your town or a before and after job story, earns links on its own. Nobody links to a sales page, so give local sites something worth pointing at.",
  },
];

const SERVICE_AREA_RULES = [
  {
    num: "1",
    title: "Service-area business",
    desc: "If customers never visit you, hide your street address on your profile and list the towns you serve instead. Google calls this a service-area business, and it is the right setup for plumbers, roofers and cleaners who work at the customer address.",
  },
  {
    num: "2",
    title: "One profile per location",
    desc: "A business with two offices or depots needs a separate profile for each one, with its own address, phone and hours. One profile cannot rank in two towns at once.",
  },
  {
    num: "3",
    title: "One page per location",
    desc: "Each location needs its own page on your site, with its own address, phone, hours and local detail. Do not copy one page and swap the town name, Google treats that as thin content.",
  },
  {
    num: "4",
    title: "Hours must match in both places",
    desc: "Keep your opening hours the same on your website and your profile, update holiday hours in both places, and let a plugin handle the schema if you use one, so Google reads the hours straight from your site.",
  },
  {
    num: "5",
    title: "Hide the address properly",
    desc: "Hiding the address is a setting, not a blank field. Set the profile as a service-area business and list the towns you serve, or Google may still show the old address from another listing. Check the profile on a map after you change it.",
  },
  {
    num: "6",
    title: "Towns, not just a radius",
    desc: "A radius around your base covers towns you never work in and misses towns just outside the circle. List the towns you actually serve by name, and write a page for the ones that matter most.",
  },
];

// --- --- Data: multi-location --- ---
const MULTI_LOCATION = [
  {
    num: "1",
    title: "One profile per place",
    desc: "Every office or depot gets its own profile with its own address, phone and hours. Google ranks profiles by place, so one profile cannot cover two towns.",
  },
  {
    num: "2",
    title: "Manage them in bulk",
    desc: "Google Business Profile Manager lets you manage many locations from one dashboard, with location groups for each area. Use it once you have more than two or three profiles, or updates start slipping.",
  },
  {
    num: "3",
    title: "Bulk verification and updates",
    desc: "Large location sets can be verified and updated in bulk, with a spreadsheet upload for hours, services and photos. Keep one spreadsheet as the master copy so every location stays in step.",
  },
  {
    num: "4",
    title: "Reviews stay local",
    desc: "Reviews belong to the location the customer visited, not to the business as a whole. Ask for reviews on the right profile, and reply from the local team when you can, because customers notice.",
  },
];

// --- --- Data: AI search and local details --- ---
const AI_LOCAL = [
  {
    num: "1",
    title: "AI search reads structured local data",
    desc: "AI Overviews and AI search tools pull answers from structured local data and your Google Business Profile, not just from your page text. Complete LocalBusiness schema and a full profile are now what AI quotes when someone asks for a business near them.",
  },
  {
    num: "2",
    title: "A few good citations beat dozens of weak ones",
    desc: "A handful of authoritative citations beats dozens of low-quality ones. One correct listing on a trusted directory counts more than fifty listings on sites nobody uses. Spend the effort on the big directories and the local ones that matter, then stop.",
  },
  {
    num: "3",
    title: "Check your details, do not guess them",
    desc: "Local SEO plugins can validate your name, address and phone and flag errors before Google sees them. Fix every mismatch they find, because a wrong phone number on one listing quietly costs you calls.",
  },
  {
    num: "4",
    title: "Show your details without code",
    desc: "If you change plugins, import your location data from the old one instead of retyping it. Display your hours and address with a widget, a block, a shortcode or a line of PHP, whichever fits the page. The details must match your profile either way.",
  },
];

const GUIDE_FAQS = [
  {
    q: "What is WordPress local SEO?",
    a: "Local SEO helps Google show your business to people searching near you. When someone in your town searches for a plumber or a roofer, Google shows a small list of nearby businesses first, on the map and in the results. WordPress local SEO is that work on a WordPress site, so Google trusts you are real and nearby.",
  },
  {
    q: "Do I need a Google Business Profile for local SEO?",
    a: "Yes. It is free, and it is the single most important step. Your profile is what puts you on the map when someone searches near you. Without it, Google has nothing to show. Fill it in fully: your real name, address, phone number, hours, services and photos. Keep it updated and reply to reviews. If customers never visit you, hide your street address and set your service area instead, and keep your opening hours accurate on the profile and on your site.",
  },
  {
    q: "How long does local SEO take to work?",
    a: "It depends on your area and your competition. In a smaller town with few competitors, you can see movement in a few weeks once your profile and website are set up. In a busy city, it usually takes a few months of steady work. Local SEO is not a one-time fix.",
  },
  {
    q: "Can I do local SEO myself on WordPress?",
    a: "Yes, the basics are simple enough to do yourself. Set up your Google Business Profile, add your town and service areas to your pages, keep your contact details the same everywhere and ask happy customers for reviews. Build one page per service and town, and keep your opening hours right. Plugins help with the technical parts, such as LocalBusiness schema and opening hours. AI search and AI Overviews now pull answers from structured local data and your profile, so complete schema and a full profile matter more than they used to.",
  },
  {
    q: "What is the difference between local SEO and normal SEO?",
    a: "Normal SEO ranks your website for anyone, anywhere. Local SEO ranks your business for people near you. The biggest difference is the map. Local searches show a map pack of three businesses at the top, and getting in depends on your profile, your reviews and how close you are. If your customers are nearby, that is where the calls come from.",
  },
];

export default function WordpressLocalSeoPage() {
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
                GUIDES / WORDPRESS
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                WordPress Local SEO: How Customers Near You Find You on
                Google
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Most local businesses do not need the whole internet. They
                need the people in their own town. When someone nearby
                searches for a roofer, a plumber or a cleaning company,
                Google shows a short list of local businesses first, and
                the ones on that list get the calls.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide explains WordPress local SEO in plain words, no
                jargon. It is written for business owners in the US and UK
                who want customers in their area to find them on Google,
                and it covers what actually moves the map and the rankings.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <WpLocalSeoVisual />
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
              What Local SEO Means for Your Business
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Local SEO is not regular SEO with a town name added. It is
              its own game, and Google plays it by different rules.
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

        {/* -- What Google looks at -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE RANKING FACTORS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Google Actually Looks At
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Google will not tell you the exact formula, but these are
              the four signals that move the needle most.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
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
          </div>
        </section>

        {/* -- Where to start -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHERE TO START
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What to Do First, in Order
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Local SEO works best in order. Skip the free foundations and
              the paid work on top of them will not hold.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FIRST_STEPS.map((item) => (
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
                  Not sure where your site stands?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  I will check your profile, your pages and your local
                  rankings, then tell you exactly what to fix first, on a
                  free call. See how I work on my{" "}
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

        {/* -- GBP setup -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              GOOGLE BUSINESS PROFILE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Set Up Your Google Business Profile, Step by Step
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Your profile is what puts you on the map. A plugin cannot do
              this part for you, and no amount of website work makes up for
              a missing or half-finished profile.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GBP_SETUP_STEPS.map((step) => (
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

        {/* -- GBP verification -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              GBP VERIFICATION
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How Google Verifies Your Profile
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A new profile stays limited until Google checks it is a real
              business. Verification is the step most people get stuck on,
              and the method depends on what Google offers you.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {GBP_VERIFICATION.map((step) => (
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

        {/* -- Citations and reviews -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              CITATIONS AND REVIEWS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Same Details Everywhere, Reviews That Keep Coming
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Google trusts a business it can recognise in more than one
              place. Matching details and a steady flow of reviews are how
              you prove you are real.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {NAP_CITATIONS.map((item) => (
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
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {REVIEW_ROUTINE.map((item) => (
                <div
                  key={item.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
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

        {/* -- Review policy -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              REVIEW RULES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Review Rules Changed in 2025 and 2026
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Reviews still decide who wins the map, but Google now polices
              them harder. These four rules are the ones that catch
              businesses out.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {REVIEW_POLICY.map((item) => (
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

        {/* -- Local content -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              LOCAL CONTENT
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Local Pages and Content That Actually Rank
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              The plugin pages at the top of this search sell a tool. A
              guide has to teach the work, so here is the content side in
              full.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {LOCAL_CONTENT.map((item) => (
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

        {/* -- AI search and local details -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              AI SEARCH AND LOCAL DETAILS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              AI Search, Citations and the Details That Must Match
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Two newer angles matter now. AI search reads your structured
              local data, and citation quality beats citation quantity.
              Get those two right and the rest of the work holds up
              better.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {AI_LOCAL.map((item) => (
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

        {/* -- Local links -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              LOCAL LINKS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Local Links That Actually Help
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Links from other local sites are the part of local SEO most
              guides skip. A few honest local links beat a pile of bought
              ones, and they are the hardest for a competitor to copy.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {LOCAL_LINKS.map((item) => (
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

        {/* -- Service area and multi-location -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              SERVICE AREA AND MULTI-LOCATION
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Working Across Towns, or From More Than One Place
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Most local service businesses travel to the customer, and
              some grow a second base. Both cases need their own setup, or
              Google shows you in the wrong place.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SERVICE_AREA_RULES.map((item) => (
                <div
                  key={item.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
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

        {/* -- Multi-location -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              MULTI-LOCATION
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              More Than One Location
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A second office or depot is a second profile, a second page
              and a second set of reviews. Manage them together, or the
              new location falls behind the first.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {MULTI_LOCATION.map((item) => (
                <div
                  key={item.num}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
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

        {/* -- FAQ -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              WordPress Local SEO Questions, Answered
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
              Ready to get found by customers near you?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me where your business is and who you serve, and I will
              send a clear plan, timeline and price.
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
            <p className="max-w-2xl text-[var(--text-secondary)]">A local example: <a href="/guides/how-much-do-driving-lessons-cost-in-birmingham" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">what driving lessons cost in Birmingham</a> shows how local cost pages earn enquiries.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
