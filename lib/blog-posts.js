// ─── Blog posts ───
export const blogPosts = [
  {
    slug: "sohailworks-blog-gohighlevel-wordpress-ai-automation",
    title: "SohailWorks Blog: GoHighLevel, WordPress and AI Automation Notes",
    description:
      "Practical notes on GoHighLevel automation, WordPress websites and AI follow-up for US and UK small businesses, written by Sohail Ashraf.",
    category: "SohailWorks",
    filterCategory: "AI Automation",
    tags: ["GoHighLevel", "WordPress", "AI automation", "CRM"],
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    readingTime: "3 min read",
    image: "/images/portfolio/Sales_and_Booking_Funnels_1.webp",
    imageAlt: "GoHighLevel sales and booking funnel built by SohailWorks",
    answer:
      "This blog will publish practical notes on GoHighLevel automation, WordPress websites and AI follow-up for US and UK small businesses. Each post will answer one real buyer question first, then show the steps, tradeoffs and next action in plain English.",
    sections: [
      {
        heading: "What You Will Find Here",
        paragraphs: [
          "I help US and UK small businesses turn more enquiries into booked clients through GoHighLevel automation and websites that convert. The blog is where I will break that work into small, useful posts: missed-call text-back, CRM pipelines, booking reminders, review requests, WordPress rebuilds and AI follow-up.",
          "The existing guides stay as permanent pages because they are built as deep reference pages. New posts will move faster. They will cover one question at a time, link back to the closest guide or service page, and avoid repeating content that already exists on the site.",
        ],
        bullets: [
          "GoHighLevel workflows, CRM setup and follow-up systems",
          "WordPress websites that load fast and turn visitors into enquiries",
          "AI chat, voice and lead follow-up where it actually saves time",
          "Costs, timelines and hiring checks before you spend money",
        ],
      },
      {
        heading: "How Each Post Will Be Written",
        paragraphs: [
          "Every post starts with the direct answer. No long intro before the point. After that comes the practical detail: what to set up, what to avoid, what it costs in time or money where I can substantiate it, and when a simpler option is better.",
          "I will not invent clients, results, certifications or prices. Where proof matters, I will use real experience, real reviews and numbers I can stand behind.",
        ],
        bullets: [],
      },
      {
        heading: "Start With the Guides",
        paragraphs: [
          "If you are choosing a system now, start with the GoHighLevel expert page, the CRM consultant page, or the guide on how to hire a GoHighLevel expert. If your website is the problem, start with WordPress development services and the WordPress local SEO guide.",
        ],
        bullets: [],
      },
    ],
    faqs: [
      {
        q: "What will the SohailWorks blog cover?",
        a: "GoHighLevel automation, CRM setup, WordPress websites, AI follow-up, costs, timelines and hiring checks for US and UK small businesses.",
      },
      {
        q: "How is the blog different from the guides?",
        a: "Guides are permanent deep reference pages. Blog posts are shorter, faster updates that answer one question and link back to the closest guide or service page.",
      },
      {
        q: "Who writes the SohailWorks blog?",
        a: "Sohail Ashraf, a GoHighLevel expert and WordPress and Next.js developer with 5+ years of experience and 100+ orders completed.",
      },
      {
        q: "Will blog posts include prices?",
        a: "Where a price is public or I can substantiate it, yes. Where scope changes the price, the post will explain what moves the cost instead of inventing a number.",
      },
      {
        q: "Can I ask for a topic?",
        a: "Yes. Send the question through the contact form or WhatsApp, and if it fits GoHighLevel, WordPress or AI automation, it can become a future post.",
      },
    ],
    relatedLinks: [
      { label: "GoHighLevel Expert Services", href: "/gohighlevel-expert" },
      { label: "CRM Consultant", href: "/crm-consultant" },
      {
        label: "How to Hire a GoHighLevel Expert",
        href: "/guides/how-to-hire-a-gohighlevel-expert",
    filterCategory: "GoHighLevel",
      },
      {
        label: "WordPress Development Services",
        href: "/wordpress-development-services",
      },
    ],
  },
];

export function getAllBlogPosts() {
  return [...blogPosts].sort(
    (a, b) => new Date(b.datePublished) - new Date(a.datePublished)
  );
}

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug);
}

export const recommendedBlogItems = [
  {
    title: "How to Hire a GoHighLevel Expert: A Checklist",
    description:
      "Five questions to ask before hiring, what a good answer sounds like, and five red flags.",
    href: "/guides/how-to-hire-a-gohighlevel-expert",
    image: "/images/portfolio/Sales_and_Booking_Funnels_1.webp",
    imageAlt: "GoHighLevel sales and booking funnel built by SohailWorks",
  },
  {
    title: "GoHighLevel Missed-Call Text-Back: How to Set It Up",
    description:
      "Reply to missed calls in seconds so leads book with you instead of the next business.",
    href: "/guides/gohighlevel-missed-call-text-back",
    filterCategory: "GoHighLevel",
    image: "/images/portfolio/Sales_and_Booking_Funnels_2.webp",
    imageAlt: "GoHighLevel missed call text back automation example",
  },
  {
    title: "WordPress Local SEO: How Customers Near You Find You",
    description:
      "What your WordPress site needs so nearby customers find you on Google.",
    href: "/guides/wordpress-local-seo",
    filterCategory: "WordPress",
    image: "/images/portfolio/project-1.webp",
    imageAlt: "WordPress local SEO website project by SohailWorks",
  },
];
