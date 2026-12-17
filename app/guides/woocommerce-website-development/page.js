// Step 7 - Guide 16: WooCommerce Website Development: how to build an online store that sells
// Route: app/guides/woocommerce-website-development/page.js
// Destination file: app/guides/woocommerce-website-development/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.
// Optimized 5 Dec 2026 from the top-10 GSC queries SERP research. Staged only, not pushed.

import dynamic from "next/dynamic";
import { WooCommerceDevVisual } from "@/components/WooCommerceDevVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  ShoppingCart,
  Store,
  Package,
  CreditCard,
  Truck,
  CheckCircle2,
  Layers,
  Wrench,
  Search,
  Gauge,
  ShieldCheck,
  ArrowRightLeft,
  User,
  Users,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title:
    "WooCommerce Website Development 2026: Build a Store That Sells",
  description:
    "WooCommerce website development in 2026: store setup step by step, products, payments and checkout, DIY or agency, and what hiring costs.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/woocommerce-website-development",
  },
  openGraph: {
    title:
      "WooCommerce Website Development 2026: Build a Store That Sells",
    description:
      "WooCommerce website development in 2026: store setup step by step, products, payments and checkout, DIY or agency, and what hiring costs.",
    url: "https://www.sohailworks.com/guides/woocommerce-website-development",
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
      "WooCommerce Website Development 2026: Build a Store That Sells",
    description:
      "WooCommerce website development in 2026: store setup step by step, products, payments and checkout, DIY or agency, and what hiring costs.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "WooCommerce Website Development 2026: Build a Store That Sells",
    description:
      "WooCommerce website development in 2026: store setup step by step, products, payments and checkout, DIY or agency, and what hiring costs.",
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
      "https://www.sohailworks.com/guides/woocommerce-website-development",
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
        name: "WooCommerce Website Development",
        item: "https://www.sohailworks.com/guides/woocommerce-website-development",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is WooCommerce website development?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "WooCommerce is the free plugin that turns a WordPress website into an online store. WooCommerce website development is the work of building that store properly: the products, the categories, the payments, the delivery options and the checkout. A good build means a customer can find a product, pay for it and get it without friction or confusion.",
        },
      },
      {
        "@type": "Question",
        name: "Is WooCommerce good for a small shop?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, it is one of the best fits for a small shop. You own the store, there is no monthly platform fee for the software itself, and you can start small and grow. It suits shops with tens or hundreds of products, and handles variations like sizes and flavours well. If you only sell a handful of items, a simple setup is enough. The store grows with you.",
        },
      },
      {
        "@type": "Question",
        name: "Can customers pay by card on a WooCommerce store?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. WooCommerce works with card payment gateways like Stripe and PayPal, and with cash on delivery or bank transfer if you want them. Card payments are the standard for most stores, because customers expect them. The gateway handles the money securely, and the order lands in your WordPress dashboard the moment the payment clears.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to build a WooCommerce store?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on the size of the store. A small shop with a few dozen products usually takes one to two weeks, including the design, the products, the payments and testing. A larger store with hundreds of products, delivery zones and custom features takes longer. What drives the time and the cost most is the number of products, custom checkout or delivery rules, and whether an existing store is moving over from Shopify, Wix or Etsy. As a rough guide, vetted developers run $50 to $200 an hour and a one-off build $5,000 to $20,000, from WooCommerce's own pricing bands. You will get a clear timeline before we start, and the store is tested before launch.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to maintain a WooCommerce store after launch?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. A store needs looking after: WordPress, WooCommerce and plugin updates, backups, security checks and the occasional fix. An out-of-date store is a slow store, and a slow store loses orders. I offer monthly care plans that cover updates, backups and fixes, so your store stays fast and secure. Keeping everything updated also cuts fraud risk, and it is worth a quick check on large first orders before they ship.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const BASICS = [
  {
    icon: ShoppingCart,
    title: "What WooCommerce actually is",
    desc: "WooCommerce is a free plugin that turns a WordPress website into an online store. It adds products, a basket, a checkout and order management to the site you already have. The store lives on your own hosting, on your own domain, and you own the customer data. That ownership is the main reason small shops pick it over a rented platform.",
  },
  {
    icon: Store,
    title: "Why WordPress plus WooCommerce",
    desc: "WordPress handles the content and WooCommerce handles the selling, and the two fit together well. You get a proper website and a proper shop in one place: blog posts that bring in Google traffic, pages that explain your business, and a checkout that takes money. One system to learn, one login to manage, and no monthly platform fee for the software itself.",
  },
];

const PIECES = [
  {
    icon: Package,
    title: "Products that sell",
    desc: "A product page needs more than a photo and a price. It needs a clear title, a short description that says what it is and who it is for, and honest options like size, flavour or quantity. Variations must work without confusing the customer. Bad product pages are the most common reason a store gets visits but no orders.",
  },
  {
    icon: CreditCard,
    title: "Payments that work",
    desc: "Customers expect to pay by card, and most will leave if they cannot. Card payments go through a gateway like Stripe, which handles the money securely. Cash on delivery and bank transfer can sit alongside it where they make sense. Offer the ways your customers actually use, and nothing they have to think about.",
  },
  {
    icon: Truck,
    title: "Delivery and pickup",
    desc: "Delivery is where many stores lose money, so it needs setting up properly. Delivery zones, charges by area or by order value, free delivery over a threshold, and collection for local customers. For takeaways and restaurants, add time slots so the kitchen is not overloaded. Get the delivery rules wrong and every order costs you time or margin.",
  },
  {
    icon: CheckCircle2,
    title: "A checkout that does not leak",
    desc: "Checkout is where sales are won or lost. Every extra field, every confusing step and every slow page costs you orders. A good checkout asks for as little as possible, works well on a phone, and tells the customer what happens next. Test it with a real order before launch, on a phone, with a real card, because that is how your customers will use it.",
  },
];

const BUILD = [
  {
    icon: Layers,
    title: "Template or custom build",
    desc: "A template store is faster and cheaper to build, and it suits a small shop with standard needs. A custom build costs more but fits your business exactly: your layout, your checkout flow, your delivery rules. Most small shops do well with a solid template plus custom work where it matters. Ask what is template and what is custom before you agree.",
    point: "Best for most small shops: a solid template, customised where it counts.",
  },
  {
    icon: Wrench,
    title: "Look after it after launch",
    desc: "A store is not finished on launch day. WordPress, WooCommerce and the plugins all need updates, and an out-of-date store gets slow and then gets attacked. Backups matter more for a store than for a brochure site, because every order is money. Plan for monthly care from the start, with updates, backups and a fix when something breaks.",
    point: "Best next step: a monthly care plan, so the store stays fast and secure.",
  },
];

// --- --- Setup steps for non-developers --- ---
const SETUP = [
  {
    n: 1,
    title: "Set up hosting and WordPress",
    desc: "Pick hosting that fits a store, install WordPress, and add an SSL certificate so checkout is secure. This is the ground the store stands on, so do it before any products go in.",
  },
  {
    n: 2,
    title: "Install WooCommerce and set the basics",
    desc: "Add the WooCommerce plugin and work through its setup: your shop address, currency, the products you sell, and whether you charge tax. Keep the settings simple at first.",
  },
  {
    n: 3,
    title: "Add your products properly",
    desc: "Add each product with a clear title, a short description, honest photos and a price. Set up categories as you go, so shoppers can find things without searching.",
  },
  {
    n: 4,
    title: "Connect payments and delivery",
    desc: "Connect a card gateway like Stripe, add delivery zones and charges, and set a free delivery threshold if it suits your margins. Test the whole checkout with a real order.",
  },
  {
    n: 5,
    title: "Check the store on a phone",
    desc: "Most shoppers buy on a phone, so go through the store on one: find a product, add it to the basket and check out. Fix anything that is hard to tap or hard to read.",
  },
  {
    n: 6,
    title: "Launch, then watch the first orders",
    desc: "Go live, place a real order yourself, and watch the first few orders come in. Check that the order emails arrive and the stock numbers move. Fix small problems in the first week, while they are still small.",
  },
];

// --- --- DIY vs hiring a developer --- ---
const COMPARE = [
  {
    icon: User,
    title: "Do it yourself",
    desc: "Doing it yourself costs the least money and the most time. WooCommerce and WordPress are free to install, and the setup wizard walks you through the basics. It suits a small shop with a simple range, and an owner who is happy to learn the dashboard. The risk is the detail: delivery rules, tax, checkout and speed are easy to get wrong, and a wrong setup costs orders until it is fixed.",
    point: "Best if: a small range, simple delivery, and time to learn.",
  },
  {
    icon: Users,
    title: "Hire a developer",
    desc: "A developer costs more up front and saves you the learning curve. You get the store set up properly, the delivery rules tested, and someone to call when something breaks. It suits shops with hundreds of products, custom delivery or checkout needs, or an owner whose time is better spent running the business. Check whether the platform vets its developers: Woo Partners and Codeable vet theirs, while Fiverr and Upwork do not, so the same job can mean a very different standard of work. Ask how the build runs too: a proper agency build goes Discover, Plan, Design, Build, Launch, then Test. Ask for a fixed quote and a clear list of what is included.",
    point: "Best if: a large range, custom rules, or no time to build it yourself.",
  },
];

// --- --- What hiring costs --- ---
const COSTS = [
  {
    icon: Wrench,
    title: "By the hour",
    desc: "WooCommerce's own guide lists vetted developers at $50 to $200 an hour through Woo Partners, and $80 to $120 an hour on Codeable. Hourly suits small fixes and short jobs, not a full build.",
  },
  {
    icon: Layers,
    title: "A one-time project",
    desc: "A one-off store build runs $5,000 to $20,000 in WooCommerce's own pricing bands, depending on how many products there are, how custom the checkout and delivery rules are, and whether an old store is moving over.",
  },
  {
    icon: Store,
    title: "Hosting every month",
    desc: "Hosting for a store runs $5 to $15 a month at the small end. Cheap hosting looks like a saving until the store slows down, so pick hosting that fits a shop, not a brochure site.",
  },
  {
    icon: Users,
    title: "Project size tiers",
    desc: "Some agencies publish their range openly, from $500 for small fixes to $100,000 for large builds. Knowing the tier tells you whether an agency is the right size for your shop before you ask for a quote.",
  },
];

// --- --- Basics after launch --- ---
const BEYOND = [
  {
    icon: Search,
    title: "Basic SEO for store owners",
    desc: (
      <>
        Search is how new customers find a store, so give Google something
        clear to read. Write a proper title and description for each
        product, in the words a customer would search for, and give each
        category page a short paragraph that says what it sells. The full
        picture is in my{" "}
        <a
          href="/guides/woocommerce-seo"
          className="font-medium text-[var(--primary)] underline"
        >
          WooCommerce SEO guide
        </a>
        .
      </>
    ),
  },
  {
    icon: Gauge,
    title: "Performance basics",
    desc: "A slow store loses orders, and most of the slowness comes from photos. Compress every product photo before you upload it, keep the plugin list short, and test the shop page and a product page on a phone. Google's own data says the chance a visitor leaves rises 32% as a page slows from 1 second to 3, so aim for under 2 seconds on the shop and product pages. If a page takes more than a few seconds, fix the photos first.",
  },
  {
    icon: ShieldCheck,
    title: "Fraud prevention basics",
    desc: "Most fraud on a small store is a stolen card used for a quick order. Keep WordPress, WooCommerce and plugins updated, use strong passwords with two-factor login, and look twice at large first orders, mismatched billing and delivery addresses, or several failed card attempts in a row. When an order looks wrong, hold it and check with the customer before you ship.",
  },
  {
    icon: ArrowRightLeft,
    title: "Moving from Shopify, Wix or Etsy",
    desc: "You do not lose your products or your customers when you move. Products, customer details and past orders can be imported into WooCommerce, and your old shop pages should redirect to the matching new ones so Google and your customers still find them. A good move keeps your search rankings and your page addresses, with no data loss and no downtime. Plan the move around a quiet week, and keep the old store live until the new one has taken real orders.",
  },
  {
    icon: ShieldCheck,
    title: "Security cover that matters",
    desc: "A security check on a store should cover fraud detection, two-factor login, secure payments, malware scanning, spam prevention, SSL renewal, backups and a firewall. If any of those is missing, the store has a gap an attacker will find.",
  },
];

// --- --- When the store grows --- ---
const GROWS = [
  {
    icon: Gauge,
    title: "Headless, for speed",
    desc: "A headless store keeps WooCommerce for the shop and uses a modern front end, such as React or Next.js, for the pages customers see. It suits stores where speed and a custom experience matter more than a standard theme.",
  },
  {
    icon: Users,
    title: "Selling for other people",
    desc: "A multi-vendor marketplace lets other sellers list on your store, with vendor registration, product management and commission settings. It is a different business from a single shop, so plan the rules before you build it.",
  },
  {
    icon: ArrowRightLeft,
    title: "Systems that talk to each other",
    desc: "Bigger stores connect WooCommerce to the rest of the business: stock and accounts software, customer records, a warehouse or a till. An integration that syncs orders, stock and customers saves hours of manual copying every week.",
  },
];

const GUIDE_FAQS = [
  {
    q: "What is WooCommerce website development?",
    a: "WooCommerce is the free plugin that turns a WordPress website into an online store. WooCommerce website development is the work of building that store properly: the products, the categories, the payments, the delivery options and the checkout. A good build means a customer can find a product, pay for it and get it without friction or confusion.",
  },
  {
    q: "Is WooCommerce good for a small shop?",
    a: "Yes, it is one of the best fits for a small shop. You own the store, there is no monthly platform fee for the software itself, and you can start small and grow. It suits shops with tens or hundreds of products, and handles variations like sizes and flavours well. If you only sell a handful of items, a simple setup is enough. The store grows with you.",
  },
  {
    q: "Can customers pay by card on a WooCommerce store?",
    a: "Yes. WooCommerce works with card payment gateways like Stripe and PayPal, and with cash on delivery or bank transfer if you want them. Card payments are the standard for most stores, because customers expect them. The gateway handles the money securely, and the order lands in your WordPress dashboard the moment the payment clears.",
  },
  {
    q: "How long does it take to build a WooCommerce store?",
    a: "It depends on the size of the store. A small shop with a few dozen products usually takes one to two weeks, including the design, the products, the payments and testing. A larger store with hundreds of products, delivery zones and custom features takes longer. What drives the time and the cost most is the number of products, custom checkout or delivery rules, and whether an existing store is moving over from Shopify, Wix or Etsy. As a rough guide, vetted developers run $50 to $200 an hour and a one-off build $5,000 to $20,000, from WooCommerce's own pricing bands. You will get a clear timeline before we start, and the store is tested before launch.",
  },
  {
    q: "Do I need to maintain a WooCommerce store after launch?",
    a: "Yes. A store needs looking after: WordPress, WooCommerce and plugin updates, backups, security checks and the occasional fix. An out-of-date store is a slow store, and a slow store loses orders. I offer monthly care plans that cover updates, backups and fixes, so your store stays fast and secure. Keeping everything updated also cuts fraud risk, and it is worth a quick check on large first orders before they ship.",
  },
];

export default function WooCommerceWebsiteDevelopmentPage() {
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
                WooCommerce Website Development: How to Build an Online
                Store That Sells
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                A shop website is not a brochure with a buy button. It is a
                machine that takes money, and every part of it has to work:
                the products, the payments, the delivery and the checkout.
                Get one part wrong and customers leave without ordering.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide explains WooCommerce website development in plain
                words, no jargon. It is written for shop owners in the US
                and UK who want an online store that takes orders while
                they get on with running the business.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <WooCommerceDevVisual />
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
              What WooCommerce Is, and Why It Fits Small Shops
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              WooCommerce powers a large share of online stores for a
              simple reason: it is flexible, you own it, and it grows with
              your shop.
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

        {/* -- The pieces -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE PIECES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              The Four Pieces Every Store Needs
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A store is only as strong as its weakest piece. These four
              decide whether a visitor becomes a customer.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PIECES.map((item) => (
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

        {/* -- The setup -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE SETUP
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Setting Up a Store, Step by Step
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              You do not need to be a developer to follow this. Six steps,
              in order, from an empty WordPress install to a store taking
              real orders.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SETUP.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-base font-bold text-[#F97316] transition-transform duration-300 group-hover:scale-110">
                      {item.n}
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

        {/* -- The build -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE BUILD
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How to Get the Build Right
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Two decisions shape the whole project:{" "}
              <a
                href="/guides/custom-web-app-vs-wordpress"
                className="font-medium text-[var(--primary)] underline"
              >
                how custom the build is
              </a>
              , and who looks after it once it is live.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {BUILD.map((item) => (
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
                  Want a store that takes orders?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me what you sell and how you deliver, and I will
                  plan your WooCommerce store on a free call, with a fixed
                  quote before we start. See how I work on my{" "}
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

        {/* -- DIY or agency -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              DIY OR AGENCY
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Build It Yourself, or Hire Someone?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Both routes can work. The honest choice comes down to your
              time, your range of products, and how custom the store needs
              to be.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {COMPARE.map((item) => (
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
                  <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {item.point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- What it costs -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IT COSTS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Hiring a Developer Costs
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              These are published market bands from WooCommerce's own guide
              and agency listings, not a quote. Your fixed quote comes from
              a free call, after we know the size of the store.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {COSTS.map((item) => (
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

        {/* -- After launch -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              AFTER LAUNCH
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              The Basics That Keep a Store Selling
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Launch day is the start, not the finish. These four basics
              decide whether the store keeps taking orders month after
              month.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {BEYOND.map((item) => (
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

        {/* -- When the store grows -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHEN THE STORE GROWS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              When a Simple Store Is Not Enough
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Most small shops never need any of this. But if the store
              outgrows a standard setup, these are the three directions it
              usually grows in.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GROWS.map((item) => (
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

        {/* -- FAQ -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              WooCommerce Website Development Questions, Answered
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
              Ready to sell online?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what you sell and how you want to deliver it, and I
              will send a clear plan, timeline and price.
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
            <p className="max-w-2xl text-[var(--text-secondary)]">Once the store is live, see <a href="/guides/woocommerce-seo-services" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">what ongoing store search help covers</a>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
