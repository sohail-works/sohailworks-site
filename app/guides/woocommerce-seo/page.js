// Step 7 - Guide 18: WooCommerce SEO: how to get your products found on Google
// Route: app/guides/woocommerce-seo/page.js
// Destination file: app/guides/woocommerce-seo/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.
// Optimized 5 Dec 2026 from the top-10 GSC queries SERP research. Staged only, not pushed.

import dynamic from "next/dynamic";
import { WooCommerceSeoVisual } from "@/components/WooCommerceSeoVisual";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import {
  Search,
  Package,
  FileCheck,
  Image,
  Star,
  Gauge,
  Zap,
  TrendingUp,
  CheckCircle2,
  Bot,
  Sparkles,
  FileText,
  LayoutGrid,
  PackageX,
  Link2,
  CalendarCheck,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title:
    "WooCommerce SEO Guide 2026: Rank Your Products Step by Step",
  description:
    "WooCommerce SEO guide 2026: how Google ranks products, what to fix on product pages, AI search readiness and the monthly routine that keeps rankings growing.",
  alternates: {
    canonical: "https://www.sohailworks.com/guides/woocommerce-seo",
  },
  openGraph: {
    title:
      "WooCommerce SEO Guide 2026: Rank Your Products Step by Step",
    description:
      "WooCommerce SEO guide 2026: how Google ranks products, what to fix on product pages, AI search readiness and the monthly routine that keeps rankings growing.",
    url: "https://www.sohailworks.com/guides/woocommerce-seo",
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
      "WooCommerce SEO Guide 2026: Rank Your Products Step by Step",
    description:
      "WooCommerce SEO guide 2026: how Google ranks products, what to fix on product pages, AI search readiness and the monthly routine that keeps rankings growing.",
      images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    dateModified: "2026-12-17",
    image: "https://www.sohailworks.com/og-image.jpg",
    headline: "WooCommerce SEO: How to Get Your Products Found on Google",
    description:
      "WooCommerce SEO guide 2026: how Google ranks products, what to fix on product pages, AI search readiness and the monthly routine that keeps rankings growing.",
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
    mainEntityOfPage: "https://www.sohailworks.com/guides/woocommerce-seo",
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
        name: "WooCommerce SEO",
        item: "https://www.sohailworks.com/guides/woocommerce-seo",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is WooCommerce SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "WooCommerce SEO is the work that helps Google find your products and show them to shoppers. When someone searches for a product you sell, Google picks a few product pages to show first. WooCommerce SEO is about making your pages the ones Google picks: clear titles, helpful descriptions, good photos, real reviews and a fast store.",
        },
      },
      {
        "@type": "Question",
        name: "How do I rank a product page on Google?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Start with the title. It should say what the product is, in the words a customer would search for, not a clever brand name. Then write a description that answers the questions a buyer would ask: what it is, who it is for and why it is worth it. Add clear photos, keep the page fast, and let customers leave reviews. One strong page per product beats ten thin ones. Aim for at least 200 words of useful detail in the description, and keep the product URL short, 75 characters or fewer.",
        },
      },
      {
        "@type": "Question",
        name: "Do product reviews help WooCommerce SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, in two ways. First, reviews add fresh, unique words to the product page, which gives Google more to read and rank. Second, reviews build trust, and shoppers who trust a page are more likely to buy, which tells Google the page is a good result. Ask every happy customer for a review. A short flyer in the parcel asking for an honest review is a simple way to get more of them. A product with reviews will outrank an identical one without them.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need an SEO plugin for WooCommerce?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A plugin helps, but it does not do the work for you. A good SEO plugin handles the technical parts: titles, descriptions, sitemaps and product schema. Some plugins can draft titles, descriptions and alt text with AI. Check every draft before it goes live, because a wrong draft on a product page costs more than it saves. What no plugin can do is write a good product description or take a good photo. Use a plugin for the technical side, and spend your time on the product pages themselves. That is where the ranking comes from.",
        },
      },
      {
        "@type": "Question",
        name: "How long does WooCommerce SEO take to work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your products and your competition. For low-competition products, you can see movement in a few weeks once the pages are fixed. For popular products with big competitors, it takes months of steady work. Pages sitting at positions 8 to 20 in Search Console are the fastest wins: a better title and a few more details often push them onto page one. SEO is not a one-time fix. Google rewards stores that keep improving, month after month.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const BASICS = [
  {
    icon: Search,
    title: "What WooCommerce SEO actually is",
    desc: (
      <>
        When someone searches for a product you sell, Google picks a few
        product pages to show first. WooCommerce SEO is the work that makes
        your pages the ones it picks. It is not one trick. It is clear
        titles, helpful descriptions, good photos, real reviews and{" "}
        <a
          href="/guides/wordpress-speed-optimization"
          className="font-medium text-[var(--primary)] underline"
        >
          a fast store
        </a>
        , all telling Google the same thing: this page answers the search.
      </>
    ),
  },
  {
    icon: Package,
    title: "Why product pages rank or do not",
    desc: (
      <>
        Google ranks pages, not stores. A product page ranks when it is
        clearly about one product, with enough detail for Google and for the
        shopper. Most{" "}
        <a
          href="/guides/woocommerce-website-development"
          className="font-medium text-[var(--primary)] underline"
        >
          WooCommerce stores
        </a>{" "}
        fail here: thin descriptions copied from the supplier, the same title
        on ten products, and photos that are too big and too slow. Fix the
        pages and the rankings follow.
      </>
    ),
  },
];

const SIGNALS = [
  {
    icon: FileCheck,
    title: "Titles that say what it is",
    desc: "The product title is the first thing Google reads, and the first thing the shopper reads. It should say what the product is, in the words a customer would type into Google, not a clever brand name. Put the important words first. One product, one clear title, and no stuffing the same words in again and again.",
  },
  {
    icon: Image,
    title: "Photos that sell",
    desc: "Shoppers buy with their eyes, and Google reads your photos too. Use clear photos on a clean background, show the product from more than one angle, and write a short alt text that says what is in the photo. Then compress the images. Big uncompressed photos are the most common reason a store loads slowly.",
  },
  {
    icon: Star,
    title: "Reviews that build trust",
    desc: "Reviews do two jobs at once. They add fresh, unique words to the product page, which gives Google more to rank, and they build trust with shoppers, who buy more from pages other customers praise. Ask every happy customer for a review. A short flyer in the parcel asking for an honest review is a simple way to get more of them. A product with reviews will outrank an identical one without them.",
  },
  {
    icon: Gauge,
    title: "Speed that keeps shoppers",
    desc: "A product page that takes five seconds to load loses shoppers before they see the price. Speed matters more on product pages than anywhere else, because the shopper is one tap from buying. Compress images, keep the plugins lean, and test the top sellers on a phone. Keep body text at least 16px and tap targets at least 44px, so the page works on a phone without zooming or mis-taps. A fast page is a page that sells, and Google knows it.",
  },
];

const FIXES = [
  {
    icon: Zap,
    title: "Quick wins first",
    desc: "Start with the pages that already get visits. Fix their titles, rewrite the thin descriptions, compress the photos and add product schema so Google can show price and reviews in the results. Then ask recent customers for reviews on those same products. These fixes take a day or two and they are the fastest way to see movement.",
    point: "Best first step: fix titles, descriptions and photos on your top sellers.",
  },
  {
    icon: TrendingUp,
    title: "The slow work that compounds",
    desc: "After the quick wins, the work gets slower and more valuable. Keep adding reviews, keep the store fast, write helpful category pages, and add new products with proper pages from day one. Month after month, Google trusts the store more. SEO is not a one-time fix, it is a habit, and the stores that treat it that way are the ones that rank.",
    point: "Best next step: reviews, speed and proper pages on every new product.",
  },
  {
    icon: CalendarCheck,
    title: "A monthly routine that compounds",
    desc: "Once a month, open Search Console and look for queries where you sit at positions 8 to 20. Those pages are close to page one, so improve them first: a clearer title, a few more details, better photos, or a review or two. Then check the numbers that matter: revenue and conversion rate, not just rankings. A page that ranks but does not sell still needs fixing.",
    point: "Best monthly habit: lift positions 8 to 20, then check revenue.",
  },
];

// --- --- AI search readiness --- ---
const AEO = [
  {
    icon: Bot,
    title: "AI search reads your store too",
    desc: "Shoppers now ask ChatGPT, Gemini and Perplexity, and read the AI Overview at the top of Google, instead of clicking ten blue links. These tools answer from pages they can read and trust, so write product and category pages in plain language, with the key facts up front: what it is, who it is for, the price, and why it is worth it. A page that answers clearly is the page AI quotes.",
  },
  {
    icon: Sparkles,
    title: "Short answer blocks AI can quote",
    desc: "Give each product and category page a short direct answer near the top, two to four sentences that say what the product is and who it is for. AI tools lift exactly this kind of block into their answers, and Google does the same for its AI Overview. Keep the block factual, with no sales fluff, and put the detail below it.",
  },
  {
    icon: FileText,
    title: "Schema and an llms.txt file",
    desc: "Product schema tells Google and AI tools the price, availability, reviews and product identifiers, so your product can appear with rich details instead of a plain link. Add the GTIN or MPN and the brand where you have them, because that is how Google matches your product to shopping results. An llms.txt file at the root of your site lists your key pages in plain text, so AI crawlers find the right pages first.",
  },
];

// --- --- Keyword to page mapping --- ---
const MAPPING = [
  {
    intent: "Learning",
    search: "how to clean leather boots",
    page: "A guide or blog post",
  },
  {
    intent: "Comparing",
    search: "best leather boots for winter",
    page: "A category page",
  },
  {
    intent: "Ready to buy",
    search: "buy brown leather boots size 9",
    page: "A product page",
  },
  {
    intent: "Brand",
    search: "your shop name and boots",
    page: "Your homepage or shop page",
  },
];

// --- --- Category pages, stock and duplicates --- ---
const STRUCTURE = [
  {
    icon: LayoutGrid,
    title: "Category pages that rank",
    desc: "A category page should say what it sells in 150 to 300 words of useful copy: what the products have in common, who they are for, and how to pick between them. Put the copy where shoppers and Google can read it, then add a Top Picks row with your best sellers at the top of the listing. A category with real copy ranks for the broad searches that no single product can win.",
  },
  {
    icon: PackageX,
    title: "Out-of-stock products",
    desc: "Do not delete a product page that will come back. Keep the page live, show that it is out of stock, and let shoppers join a waitlist or get an email when it returns. Google keeps ranking the page, and the waitlist brings the buyer back. Only redirect a product that is gone for good, to the closest category or a similar product.",
  },
  {
    icon: Link2,
    title: "Canonical and noindex, in short",
    desc: "Tell Google which version of a page counts. A product page and a category page point at themselves. A filtered or sorted category page points back to the plain category, and search results pages and thin tag pages should not be indexed at all. The matrix below shows the rule for each page type.",
  },
];

// --- --- Canonical and noindex matrix --- ---
const MATRIX = [
  {
    page: "Product page",
    canonical: "Itself",
    index: "Yes",
  },
  {
    page: "Category page",
    canonical: "Itself",
    index: "Yes",
  },
  {
    page: "Filtered or sorted category",
    canonical: "The plain category URL",
    index: "No",
  },
  {
    page: "On-site search results",
    canonical: "Itself",
    index: "No",
  },
  {
    page: "Tag page with one or two products",
    canonical: "The closest category",
    index: "No",
  },
  {
    page: "Out-of-stock product, gone for good",
    canonical: "Redirect to the category",
    index: "Page removed",
  },
  {
    page: "Cart and checkout pages",
    canonical: "Itself",
    index: "No",
  },
];

// --- --- Crawl errors and what to do --- ---
const ERRORS = [
  {
    error: "404 not found",
    fix: "Fix the link that points to it, or redirect the old URL to the closest live page.",
  },
  {
    error: "Server error (5xx)",
    fix: "A hosting or plugin problem. Check the host first, then disable recent plugins one by one.",
  },
  {
    error: "Redirect error",
    fix: "A redirect loop or a chain that is too long. Check the redirect rules and remove the loop.",
  },
  {
    error: "Crawled, currently not indexed",
    fix: "Google read the page and chose not to show it. Add useful detail, remove duplicate copy, or noindex the page if it should not rank.",
  },
  {
    error: "Discovered, currently not indexed",
    fix: "Google knows the URL but has not crawled it yet. Improve the internal links to the page, and check the crawl load on a large store.",
  },
  {
    error: "Blocked by robots.txt",
    fix: "The page is blocked from crawling. Check robots.txt and remove the rule if the page should be found.",
  },
];

// --- --- Technical fixes worth knowing --- ---
const TECHNICAL = [
  {
    icon: Link2,
    title: "Clean up the URLs",
    desc: "Shorter URLs rank and read better. Remove the /shop/, /product/ and /product-category/ bases, drop parent slugs from product URLs, and remove the generator meta tag. Also remove schema from the shop archive and category pages, as Google guidelines ask: schema belongs on product pages, not on listing pages.",
  },
  {
    icon: Package,
    title: "Product variations without duplicates",
    desc: "Set attributes globally where every product shares them, and control them per product where they differ. Done this way, variations are indexed properly without creating duplicate content for every size and colour.",
  },
  {
    icon: FileCheck,
    title: "Schema fixes, exact locations",
    desc: "When Search Console flags a product, the fix has a fixed place. SKU and availability live in the Inventory tab, the brand is set in General Settings or through a filter, GTIN, ISBN and MPN go in the Inventory tab, and priceValidUntil is auto-set to the end of next year.",
  },
  {
    icon: FileText,
    title: "Product sitemap and images sitemap",
    desc: "Your SEO plugin should build an XML product sitemap that includes product images and galleries automatically. Check it in Search Console under Sitemaps, and confirm your product images appear there, because an image that is not in the sitemap is an image Google may never see.",
  },
  {
    icon: TrendingUp,
    title: "Track what shoppers actually do",
    desc: "Connect GA4 Enhanced Ecommerce and watch purchases, product views, add to cart and remove from cart. It also tracks coupons, refunds, cancellations, sign-ins and product reviews, so you see the whole journey, not just the sale.",
  },
  {
    icon: Link2,
    title: "Breadcrumbs and social sharing",
    desc: "Breadcrumbs help shoppers move up a level and help Google read your store structure, so switch them on. For social sharing, set price and currency meta tags and a custom Open Graph image and title per product, so the product looks right when someone shares it.",
  },
  {
    icon: Gauge,
    title: "Vet the theme before you buy it",
    desc: "Test the theme demo on GTmetrix before you pay for it, and run a demo product page through the Rich Results Test. Some themes inject their own invalid schema, and that bad schema can sit on every product page until you find it.",
  },
  {
    icon: Search,
    title: "Keywords on category and tag pages",
    desc: "Set a focus keyword on category and tag pages too, with more than one keyword where the page covers more than one idea. Index tag pages only when you have more than 100 products; below that, index categories only and keep tags out of the index.",
  },
  {
    icon: Link2,
    title: "Canonicals, www and duplicates",
    desc: "Pick www or non-www once and stick to it everywhere, including the canonical. Duplicate content in a store usually comes from categories, archives and thin product pages, so canonicals and the noindex rules in the matrix above are what keep it under control.",
  },
];

// --- --- Product page checklist thresholds --- ---
const CHECKLIST = [
  {
    check: "Product description",
    rule: "At least 200 words of useful detail",
  },
  {
    check: "Keyword density",
    rule: "1 to 1.5 percent; above 2.5 percent is a warning",
  },
  {
    check: "Product URL",
    rule: "75 characters or fewer",
  },
  {
    check: "Focus keyword position",
    rule: "In the first 10 percent of the description",
  },
  {
    check: "Images and video",
    rule: "At least 4 images or videos per product",
  },
];

// --- --- Product page copy and intent --- ---
const PAGE_COPY = [
  {
    icon: FileText,
    title: "Write benefits, not features",
    desc: "A product page should say what the product does for the buyer, not list its specifications. Put social proof and reviews where the shopper can see them without scrolling, write alt text on every image, and add FAQ Schema to product pages that answer real buyer questions. Automate alt text, titles and captions where you can, and check AI-generated alt text before it goes live.",
  },
  {
    icon: TrendingUp,
    title: "Buying intent first",
    desc: "Start keyword work with the searches closest to a purchase: product searches, service searches and comparison searches. Informational searches come later. A store that ranks for buyers first earns money while the informational pages grow.",
  },
  {
    icon: Bot,
    title: "AI search and citations",
    desc: "AI tools now answer shopping questions too, so do citation research for your products and track AI citations across ChatGPT, Perplexity, Gemini and Google AI Overviews. A product that AI quotes is a product shoppers find without clicking a blue link.",
  },
  {
    icon: Package,
    title: "Settings that travel with you",
    desc: "Export and import your SEO settings as a CSV when you rebuild or copy a store, and move the same settings between stores instead of setting them up twice. Sync your products to a Google Shopping feed as well, so the same product data feeds your ads and your organic listings.",
  },
];

const GUIDE_FAQS = [
  {
    q: "What is WooCommerce SEO?",
    a: "WooCommerce SEO is the work that helps Google find your products and show them to shoppers. When someone searches for a product you sell, Google picks a few product pages to show first. WooCommerce SEO is about making your pages the ones Google picks: clear titles, helpful descriptions, good photos, real reviews and a fast store.",
  },
  {
    q: "How do I rank a product page on Google?",
    a: "Start with the title. It should say what the product is, in the words a customer would search for, not a clever brand name. Then write a description that answers the questions a buyer would ask: what it is, who it is for and why it is worth it. Add clear photos, keep the page fast, and let customers leave reviews. One strong page per product beats ten thin ones. Aim for at least 200 words of useful detail in the description, and keep the product URL short, 75 characters or fewer.",
  },
  {
    q: "Do product reviews help WooCommerce SEO?",
    a: "Yes, in two ways. First, reviews add fresh, unique words to the product page, which gives Google more to read and rank. Second, reviews build trust, and shoppers who trust a page are more likely to buy, which tells Google the page is a good result. Ask every happy customer for a review. A short flyer in the parcel asking for an honest review is a simple way to get more of them. A product with reviews will outrank an identical one without them.",
  },
  {
    q: "Do I need an SEO plugin for WooCommerce?",
    a: "A plugin helps, but it does not do the work for you. A good SEO plugin handles the technical parts: titles, descriptions, sitemaps and product schema. Some plugins can draft titles, descriptions and alt text with AI. Check every draft before it goes live, because a wrong draft on a product page costs more than it saves. What no plugin can do is write a good product description or take a good photo. Use a plugin for the technical side, and spend your time on the product pages themselves. That is where the ranking comes from.",
  },
  {
    q: "How long does WooCommerce SEO take to work?",
    a: "It depends on your products and your competition. For low-competition products, you can see movement in a few weeks once the pages are fixed. For popular products with big competitors, it takes months of steady work. Pages sitting at positions 8 to 20 in Search Console are the fastest wins: a better title and a few more details often push them onto page one. SEO is not a one-time fix. Google rewards stores that keep improving, month after month.",
  },
];

export default function WooCommerceSeoPage() {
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
                WooCommerce SEO: How to Get Your Products Found on Google
              </h1>
              <GuideAuthor updated="2026-12-17" />
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Your store can have great products and still get no orders
                from Google. If the product pages do not say clearly what
                they sell, Google will not show them, and shoppers will
                buy from the store it does show.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide explains WooCommerce SEO in plain words, no
                jargon. It is written for shop owners in the US and UK who
                want their products found on Google by people ready to buy.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <WooCommerceSeoVisual />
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
              What WooCommerce SEO Means for Your Store
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              SEO for a store is different from SEO for a brochure site.
              The product page is the whole game.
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
              THE SIGNALS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              What Google Looks At on a Product Page
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Google will not tell you the exact formula, but these are
              the four signals that move product rankings most.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SIGNALS.map((item) => (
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

        {/* -- AI search -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              AI SEARCH
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Getting Your Store Ready for AI Search
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Google is not the only place shoppers ask questions any more.
              AI answers quote the pages that are clearest, so make yours
              the clearest.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {AEO.map((item) => (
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

        {/* -- Keyword map -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              KEYWORD MAP
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              One Keyword, One Page
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Build one list of the words shoppers use, group it by what
              the shopper wants, and give each group one page. When two
              pages chase the same words they split the ranking between
              them and neither wins.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      What the shopper wants
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Example search
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Page that should rank
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MAPPING.map((row) => (
                    <tr
                      key={row.intent}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.intent}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.search}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.page}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* -- Structure -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              STRUCTURE
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Categories, Stock and Duplicates
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Product pages win the sale, but the structure around them
              decides how much of the store Google shows at all.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {STRUCTURE.map((item) => (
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
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Page type
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Canonical points to
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Index it?
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MATRIX.map((row) => (
                    <tr
                      key={row.page}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.page}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.canonical}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.index}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* -- Crawl errors -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              CRAWL ERRORS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              When Google Cannot Read Your Store
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Search Console lists the pages Google had trouble with. Each
              error has a different fix, so check the type before you act.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      Error in Search Console
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      What to do
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ERRORS.map((row) => (
                    <tr
                      key={row.error}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.error}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.fix}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* -- Technical fixes -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              TECHNICAL FIXES
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Technical Fixes Worth Knowing
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              These are the fixes the ranking guides mention and most store
              owners skip. None of them needs a developer, and each one
              removes a reason for Google to ignore a page.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TECHNICAL.map((item) => (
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

        {/* -- Product page checklist -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              PRODUCT PAGE CHECKLIST
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              A Checklist for Every Product Page
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Run every product page past these five numbers before you
              publish it. A page that passes them all is a page Google can
              read, rank and trust.
            </p>
            <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04]">
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      What to check
                    </th>
                    <th className="px-5 py-3 font-medium text-[var(--text-primary)]">
                      The rule
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CHECKLIST.map((row) => (
                    <tr
                      key={row.check}
                      className="border-b border-black/5 last:border-0 dark:border-white/5"
                    >
                      <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                        {row.check}
                      </td>
                      <td className="px-5 py-3 text-black/60 dark:text-white/60">
                        {row.rule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PAGE_COPY.map((item) => (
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
              What to Fix First, in Order
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Fix the pages that already get visits first, then build the
              habits that keep rankings growing.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FIXES.map((item) => (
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
                  Want your products found on Google?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  I will check your store, your product pages and your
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

        {/* -- FAQ -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              WooCommerce SEO Questions, Answered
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
              Ready to get your products found?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what you sell and where your store stands, and I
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
            <p className="max-w-2xl text-[var(--text-secondary)]">Need it done for you? See <a href="/guides/woocommerce-seo-services" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">what store search optimisation help includes</a>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
