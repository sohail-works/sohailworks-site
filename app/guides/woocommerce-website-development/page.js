// Optimized 2026-12-29 for existing GSC query cluster, held for approval
// Route: app/guides/woocommerce-website-development/page.js
// Destination file: app/guides/woocommerce-website-development/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { WooCommerceDevVisual } from "@/components/WooCommerceDevVisual";
import FaqAccordion from "@/components/FaqAccordion";
import {
  ShoppingCart,
  Store,
  Package,
  CreditCard,
  Truck,
  CheckCircle2,
  Layers,
  Wrench,
  ClipboardList,
  Palette,
  Rocket,
  RefreshCw,
  Gauge,
  Puzzle,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  title:
    "WooCommerce Website Development Services | SohailWorks",
  description:
    "WooCommerce website development for US and UK shops: store, products, payments, delivery and checkout. Fixed quote, free call.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/woocommerce-website-development",
  },
  openGraph: {
    title:
      "WooCommerce Website Development Services | SohailWorks",
    description:
      "WooCommerce website development for US and UK shops: store, products, payments, delivery and checkout. Fixed quote, free call.",
    url: "https://www.sohailworks.com/guides/woocommerce-website-development",
    siteName: "SohailWorks",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "WooCommerce Website Development Services | SohailWorks",
    description:
      "WooCommerce website development for US and UK shops: store, products, payments, delivery and checkout. Fixed quote, free call.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "WooCommerce Website Development Services for Online Stores That Sell",
    description:
      "WooCommerce website development for US and UK shops: store, products, payments, delivery and checkout. Fixed quote, free call.",
    author: {
      "@type": "Person",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
    },
    publisher: {
      "@type": "Person",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
    },
    mainEntityOfPage:
      "https://www.sohailworks.com/guides/woocommerce-website-development",
    dateModified: "2026-12-30",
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
          text: "It depends on the size of the store. A small shop with a few dozen products usually takes one to two weeks, including the design, the products, the payments and testing. A larger store with hundreds of products, delivery zones and custom features takes longer. You will get a clear timeline before we start, and the store is tested before launch.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to maintain a WooCommerce store after launch?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. A store needs looking after: WordPress, WooCommerce and plugin updates, backups, security checks and the occasional fix. An out-of-date store is a slow store, and a slow store loses orders. I offer monthly care plans that cover updates, backups and fixes, so your store stays fast and secure.",
        },
      },
      {
        "@type": "Question",
        name: "How much does WooCommerce website development cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on the project requirements. The main cost factors are the number of products, whether the design is a template or custom, the payment and delivery rules, any custom features or integrations, and whether an existing store needs migrating. Fill out the contact form, message me on WhatsApp, or email me with your requirements and I will prepare the full project scope with a fixed budget before we start.",
        },
      },
      {
        "@type": "Question",
        name: "What does custom WooCommerce website development include?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Custom WooCommerce website development covers the parts a standard setup cannot handle cleanly, such as product add-ons, bundles, subscriptions, wholesale pricing, booking rules, or a checkout flow built around how you sell. The rule is simple: use a proven extension when one fits, and build custom only where it earns its place, so the store stays fast and easy to update.",
        },
      },
      {
        "@type": "Question",
        name: "Can you move my store to WooCommerce from Shopify?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. A migration moves your products, customers and content to WooCommerce, then maps every old URL to its new one with redirects so your search rankings carry over. The new store is built and tested with real orders before it goes live, so your current store keeps selling while the move happens.",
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


const INCLUDED = [
  {
    icon: Store,
    title: "WooCommerce store development",
    desc: "A new store on WordPress, from hosting and theme to products, payments and launch. Store address, currency, tax rules and order emails are set up correctly from day one, not patched later.",
  },
  {
    icon: Palette,
    title: "Theme and layout customisation",
    desc: "Shop, category, product, cart and checkout templates shaped around how your customers actually shop. Category pages get intro copy, sensible filters and links to related products, so they can rank and sell.",
  },
  {
    icon: Puzzle,
    title: "Custom WooCommerce development",
    desc: "Product add-ons, bundles, subscriptions, wholesale pricing, booking rules and other features a standard setup cannot handle cleanly. A proven extension first, custom code only where it earns its place.",
  },
  {
    icon: RefreshCw,
    title: "Migration to WooCommerce",
    desc: "Products, customers and content moved from Shopify or another platform, with every old URL mapped to its new one through redirects. Your current store keeps selling while the new one is built and tested.",
  },
  {
    icon: Gauge,
    title: "Speed and SEO setup",
    desc: "Lean plugins, caching, resized images and clean category and product pages, so the store loads fast on a phone. For the ranking side, see my WooCommerce SEO guide and WooCommerce SEO services.",
  },
  {
    icon: Wrench,
    title: "Maintenance and security",
    desc: "WordPress, WooCommerce and plugin updates, backups and security checks every month. An out-of-date store is a slow store, and a slow store quietly loses orders.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Plan the store",
    desc: "We map your products, variations, prices, delivery rules, payments and order emails before anything is built. Clean product data in a spreadsheet makes the whole build faster.",
  },
  {
    step: "02",
    title: "Design the pages",
    desc: "Home, shop, category, product, cart and checkout pages designed around your brand and approved by you before development starts.",
  },
  {
    step: "03",
    title: "Build and connect",
    desc: "The store is built on a staging copy with your real products. Payments, delivery zones, tax rules and order emails are connected and configured.",
  },
  {
    step: "04",
    title: "Test real orders",
    desc: "We test the full buying journey with real orders: a normal purchase, a declined card, a refund, an out-of-stock item and a phone checkout.",
  },
  {
    step: "05",
    title: "Launch and handover",
    desc: "The store goes live, speed is checked, and you are shown how to add products and manage orders yourself. Support continues after launch.",
  },
];

const COST_FACTORS = [
  "How many products and variations the store has, and whether the product data is ready to upload.",
  "Template design or a fully custom design built around your brand.",
  "Payment, delivery, tax and checkout rules, including collection, time slots or wholesale pricing.",
  "Custom features and integrations, such as subscriptions, bundles, bookings, accounting or email marketing tools.",
  "Whether an existing store needs migrating, and how much content and how many redirects come with it.",
  "Ongoing care after launch: updates, backups, security checks and small fixes.",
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
    a: "It depends on the size of the store. A small shop with a few dozen products usually takes one to two weeks, including the design, the products, the payments and testing. A larger store with hundreds of products, delivery zones and custom features takes longer. You will get a clear timeline before we start, and the store is tested before launch.",
  },
  {
    q: "Do I need to maintain a WooCommerce store after launch?",
    a: "Yes. A store needs looking after: WordPress, WooCommerce and plugin updates, backups, security checks and the occasional fix. An out-of-date store is a slow store, and a slow store loses orders. I offer monthly care plans that cover updates, backups and fixes, so your store stays fast and secure.",
  },
  {
    q: "How much does WooCommerce website development cost?",
    a: "It depends on the project requirements. The main cost factors are the number of products, whether the design is a template or custom, the payment and delivery rules, any custom features or integrations, and whether an existing store needs migrating. Fill out the contact form, message me on WhatsApp, or email me with your requirements and I will prepare the full project scope with a fixed budget before we start.",
  },
  {
    q: "What does custom WooCommerce website development include?",
    a: "Custom WooCommerce website development covers the parts a standard setup cannot handle cleanly, such as product add-ons, bundles, subscriptions, wholesale pricing, booking rules, or a checkout flow built around how you sell. The rule is simple: use a proven extension when one fits, and build custom only where it earns its place, so the store stays fast and easy to update.",
  },
  {
    q: "Can you move my store to WooCommerce from Shopify?",
    a: "Yes. A migration moves your products, customers and content to WooCommerce, then maps every old URL to its new one with redirects so your search rankings carry over. The new store is built and tested with real orders before it goes live, so your current store keeps selling while the move happens.",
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
                WooCommerce Website Development Services for Online
                Stores That Sell
              </h1>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                WooCommerce website development is the work of building an
                online store on WordPress that takes orders properly:
                products, payments, delivery and a checkout that does not
                leak sales. Done well, you own the store, the customer
                data and the whole setup, with no monthly platform fee for
                the software itself.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This page covers WooCommerce development and WooCommerce
                store development in plain words: what is included, how
                the build runs, what affects the cost, and when custom
                WooCommerce website development is worth it. It is written
                for shop owners in the US and UK who want orders coming
                in while they run the business.
              </p>
              <div className="mt-8 rounded-2xl border border-[#F97316]/30 bg-[#F97316]/10 p-5">
                <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                  WooCommerce development for shops and takeaways
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  I build WooCommerce stores around how you take and
                  fulfil orders. One real example: Sizzlers, a takeaway
                  in Bo&apos;ness, Scotland, where I built the WordPress
                  and WooCommerce website with online ordering, menus,
                  delivery and signature-sauce options on every product.
                  New website orders print straight to the kitchen
                  printer, so the team sees each order the moment it
                  comes in. Tell me what you sell, how customers pay and
                  where you deliver. I will map the checkout and quote
                  the build before work starts, and before launch we
                  will test a complete order together.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://cal.com/sohail-qeijwg/book-a-call"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#F97316] px-6 py-3 font-medium text-white transition-all hover:-translate-y-1 active:scale-95"
                  >
                    Get my store quote
                  </a>
                  <a
                    href="/guides/woocommerce-website-development-cost"
                    className="rounded-xl border border-[var(--border-subtle)] px-6 py-3 font-medium text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[#F97316] active:scale-95"
                  >
                    See store build costs
                  </a>
                </div>
              </div>
              <p className="mt-6 text-sm text-[var(--text-muted)]">
                By Sohail Ashraf, WordPress and WooCommerce developer.
                Last updated 30 December 2026.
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
              your shop. The official{" "}
              <a
                href="https://woocommerce.com/development-services/?source=woo"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--primary)] underline"
              >
                WooCommerce development services directory
              </a>{" "}
              shows how seriously the platform treats proper store
              builds.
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
              Two decisions shape the whole project: how custom the build
              is, and who looks after it once it is live.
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


        {/* -- Included -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              WHAT IS INCLUDED
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What WooCommerce Website Development Includes
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              WooCommerce web development covers building, customising,
              speeding up and maintaining an online store that runs on
              WordPress. These are the six parts most stores need, and
              the exact list is agreed with you before we start.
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
            <p className="mt-8 max-w-2xl text-[var(--text-secondary)]">
              Not sure WooCommerce is the right platform? Read my{" "}
              <a
                href="/blog/shopify-vs-wordpress"
                className="font-medium text-[var(--primary)] underline"
              >
                Shopify vs WordPress comparison
              </a>{" "}
              first, then decide with the full picture. For getting the
              store found on Google, start with my{" "}
              <a
                href="/guides/woocommerce-seo"
                className="font-medium text-[var(--primary)] underline"
              >
                WooCommerce SEO guide
              </a>
              , or hand it over through my{" "}
              <a
                href="/guides/woocommerce-seo-services"
                className="font-medium text-[var(--primary)] underline"
              >
                WooCommerce SEO services
              </a>
              .
            </p>
          </div>
        </section>

        {/* -- Process -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE PROCESS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How a WooCommerce Store Build Runs
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              A clear process, from first plan to launch, so you always
              know what happens next and approve the work as it moves
              forward.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
                >
                  <p className="font-mono text-sm text-[#6E73BE]">
                    {item.step}
                  </p>
                  <p className="mt-2 text-base font-medium text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                    {item.desc}
                  </p>
                </div>
              ))}
              <div className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#F97316]/60">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
                    <Rocket className="h-6 w-6" />
                  </div>
                  <p className="text-base font-medium text-[var(--text-primary)]">
                    Want this for your shop?
                  </p>
                </div>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me what you sell and how you deliver it. You get a
                  clear plan, timeline and fixed quote before any work
                  starts, with no hourly billing.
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

        {/* -- Cost factors -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              COST FACTORS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Affects the Cost of WooCommerce Development
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
              The WooCommerce plugin itself is free. What you pay for is
              the build around it, and the price depends on the scope.
              These are the factors that move it, so you can see exactly
              what you are paying for.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {COST_FACTORS.map((factor) => (
                <div
                  key={factor}
                  className="flex items-start gap-3 rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]" />
                  <p className="text-sm text-black/60 dark:text-white/60">
                    {factor}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-[var(--text-secondary)]">
              Share your requirements on a free call and I will prepare
              the full project scope with a fixed budget before we start.
              The store, the data and the logins stay yours, on your
              hosting and your domain.
            </p>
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
              will prepare the full project scope with a fixed budget
              before we start.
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
