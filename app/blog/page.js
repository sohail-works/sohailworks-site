// ─── Blog listing ───
import dynamic from "next/dynamic";
import GuideAuthor from "@/components/GuideAuthor";
import { getAllBlogPosts } from "@/lib/blog-posts";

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="m-10 mx-auto w-full lg:max-w-7xl">
        <section className="relative pb-16 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              BLOG / SOHAILWORKS
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              GoHighLevel, WordPress and AI Automation Notes
            </h1>
            <GuideAuthor />
            <p className="mt-6 max-w-3xl text-[var(--text-secondary)]">
              Practical posts for US and UK small businesses that run on leads,
              bookings and follow-up. Each post answers one real question
              first, then shows the steps and tradeoffs in plain English.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6"
                >
                  <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-muted)]">
                    {post.category.toUpperCase()} · {post.datePublished} ·{" "}
                    {post.readingTime}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h2>
                  <p className="mt-3 text-[var(--text-secondary)]">
                    {post.description}
                  </p>
                  <a
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-block font-medium text-[var(--primary)] underline"
                  >
                    Read post
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
