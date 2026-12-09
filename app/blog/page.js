// ─── Blog listing ───
import dynamic from "next/dynamic";
import GuideAuthor from "@/components/GuideAuthor";
import { getAllBlogPosts, recommendedBlogItems } from "@/lib/blog-posts";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
  creator: "Sohail Ashraf",
  publisher: "SohailWorks",
  title: "Blog | GoHighLevel, WordPress and AI Automation Notes",
  description:
    "Practical GoHighLevel, WordPress and AI automation notes for US and UK small businesses by Sohail Ashraf of SohailWorks.",
  alternates: {
    canonical: "https://www.sohailworks.com/blog",
  },
  openGraph: {
    title: "Blog | GoHighLevel, WordPress and AI Automation Notes",
    description:
      "Practical GoHighLevel, WordPress and AI automation notes for US and UK small businesses by Sohail Ashraf of SohailWorks.",
    url: "https://www.sohailworks.com/blog",
    siteName: "SohailWorks",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | GoHighLevel, WordPress and AI Automation Notes",
    description:
      "Practical GoHighLevel, WordPress and AI automation notes for US and UK small businesses by Sohail Ashraf of SohailWorks.",
  },
};

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://www.sohailworks.com/blog#blog",
    name: "SohailWorks Blog",
    url: "https://www.sohailworks.com/blog",
    description:
      "Practical GoHighLevel, WordPress and AI automation notes for US and UK small businesses.",
    author: {
      "@type": "Person",
      "@id": "https://www.sohailworks.com/#sohail-ashraf",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.sohailworks.com/#organization",
      name: "SohailWorks",
      url: "https://www.sohailworks.com",
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `https://www.sohailworks.com/blog/${post.slug}`,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
    })),
  };

  const featured = posts[0];
  const sideItems = [
    ...posts.slice(1).map((post) => ({
      title: post.title,
      description: post.description,
      href: `/blog/${post.slug}`,
      image: post.image,
      imageAlt: post.imageAlt,
      category: post.category,
      date: post.datePublished,
      readingTime: post.readingTime,
    })),
    ...recommendedBlogItems.map((item) => ({
      ...item,
      category: "Guide",
      date: "2026-12-09",
      readingTime: "Guide",
    })),
  ].slice(0, 4);
  const allItems = [
    ...posts.map((post) => ({
      title: post.title,
      description: post.description,
      href: `/blog/${post.slug}`,
      image: post.image,
      imageAlt: post.imageAlt,
      category: post.category,
      date: post.datePublished,
      readingTime: post.readingTime,
    })),
    ...recommendedBlogItems.map((item) => ({
      ...item,
      category: "Guide",
      date: "2026-12-09",
      readingTime: "Guide",
    })),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full max-w-7xl px-6 pb-20 pt-10">
        <section className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
            BLOG / SOHAILWORKS
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-6xl">
            Insights that turn enquiries into booked clients
          </h1>
          <div className="mt-6 flex justify-center">
            <GuideAuthor />
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-[var(--text-secondary)]">
            Practical GoHighLevel, WordPress and AI automation notes for US
            and UK small businesses that run on leads, bookings and follow-up.
          </p>
        </section>

        {featured && (
          <section className="mt-14 grid gap-8 lg:grid-cols-2">
            <article>
              <a href={`/blog/${featured.slug}`}>
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="aspect-[16/10] w-full rounded-3xl object-cover"
                />
              </a>
              <p className="mt-5 inline-block rounded-full bg-[#F97316]/15 px-3 py-1 text-xs font-medium text-[#F97316]">
                {featured.category}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
                <a href={`/blog/${featured.slug}`}>{featured.title}</a>
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {featured.datePublished} · {featured.readingTime}
              </p>
            </article>

            <div className="divide-y divide-[var(--border-subtle)]">
              {sideItems.map((item) => (
                <article key={item.href} className="py-5 first:pt-0">
                  <p className="inline-block rounded-full bg-[#F97316]/15 px-3 py-1 text-xs font-medium text-[#F97316]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                    <a href={item.href}>{item.title}</a>
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {item.date} · {item.readingTime}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-4xl font-bold text-[var(--text-primary)]">
              Read all insights
            </h2>
            <div className="flex flex-wrap gap-2">
              {["All", "GoHighLevel", "WordPress", "AI Automation"].map(
                (label, index) => (
                  <span
                    key={label}
                    className={`rounded-full px-4 py-2 text-sm font-medium ${
                      index === 0
                        ? "bg-[var(--text-primary)] text-[var(--bg-base)]"
                        : "border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {label}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {allItems.map((item) => (
              <article key={item.href}>
                <a href={item.href}>
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="aspect-[16/10] w-full rounded-3xl object-cover"
                  />
                </a>
                <p className="mt-5 inline-block rounded-full bg-[#F97316]/15 px-3 py-1 text-xs font-medium text-[#F97316]">
                  {item.category}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--text-primary)]">
                  <a href={item.href}>{item.title}</a>
                </h3>
                <p className="mt-2 text-[var(--text-secondary)]">
                  {item.description}
                </p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {item.date} · {item.readingTime}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
