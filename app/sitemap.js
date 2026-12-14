import { blogPosts } from "@/lib/blog-posts";

export default function sitemap() {
  const blogEntries = [
    {
      url: "https://www.sohailworks.com/blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogPosts.map((post) => ({
      url: `https://www.sohailworks.com/blog/${post.slug}`,
      lastModified: new Date(post.dateModified),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];

  return [
    ...blogEntries,
    {
      url: "https://www.sohailworks.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.sohailworks.com/gohighlevel-expert",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.sohailworks.com/crm-consultant",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.sohailworks.com/wordpress-development-services",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.sohailworks.com/web-app-development-services",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.sohailworks.com/industries",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.sohailworks.com/hvac-website-design",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.sohailworks.com/roofing-website-design",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.sohailworks.com/guides/how-to-hire-a-gohighlevel-expert",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/gohighlevel-setup-cost",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/gohighlevel-missed-call-text-back",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/gohighlevel-vs-jobber",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/wordpress-or-gohighlevel",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/custom-web-app-vs-wordpress",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/next-js-vs-react",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/wordpress-org-vs-wordpress-com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/how-much-does-it-cost-to-build-an-mvp",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/how-much-does-it-cost-to-hire-a-react-developer",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/wordpress-speed-optimization",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/figma-to-wordpress",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/wordpress-malware-removal",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/react-developer-for-hire",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/wordpress-local-seo",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/woocommerce-website-development",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/next-js-website-development",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/woocommerce-seo",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/are-highlevel-wordpress-sites-fast-and-reliable",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/gohighlevel-pricing",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/how-much-do-driving-lessons-cost-in-birmingham",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/what-is-gohighlevel",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/how-to-recover-a-hacked-wordpress-site",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/gohighlevel-vs-hubspot",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/ai-chatbots-for-small-business",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/gohighlevel-ai-employee",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/gohighlevel-ai-studio",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/woocommerce-website-development-cost",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sohailworks.com/guides/woocommerce-seo-services",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
