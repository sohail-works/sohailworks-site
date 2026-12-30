// ─── Blog post ───
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import FaqAccordion from "@/components/FaqAccordion";
import GuideAuthor from "@/components/GuideAuthor";
import BlogSidebar from "@/components/BlogSidebar";
import { LeadLink } from "@/components/LeadLink";
import { blogPosts, getBlogPost } from "@/lib/blog-posts";

const Footer = dynamic(() => import("@/components/Footer"));

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const url = `https://www.sohailworks.com/blog/${post.slug}`;
  return {
    authors: [{ name: "Sohail Ashraf", url: "https://www.sohailworks.com" }],
    creator: "Sohail Ashraf",
    publisher: "SohailWorks",
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "SohailWorks",
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: ["Sohail Ashraf"],
      tags: post.tags,
      images: [{ url: "https://www.sohailworks.com/og-image.jpg", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["https://www.sohailworks.com/og-image.jpg"],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `https://www.sohailworks.com/blog/${post.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#blogposting`,
      headline: post.title,
      description: post.description,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      image: "https://www.sohailworks.com/og-image.jpg",
      articleSection: post.category,
      keywords: post.tags.join(", "),
      author: {
        "@type": "Person",
        "@id": "https://www.sohailworks.com/#sohail-ashraf",
        name: "Sohail Ashraf",
        url: "https://www.sohailworks.com",
        image: "https://www.sohailworks.com/images/profile.webp",
        jobTitle: "GoHighLevel Expert, WordPress & Next.js Developer",
      },
      publisher: {
        "@type": "Organization",
        "@id": "https://www.sohailworks.com/#organization",
        name: "SohailWorks",
        url: "https://www.sohailworks.com",
        logo: { "@type": "ImageObject", url: "https://www.sohailworks.com/images/logo.svg" },
      },
      mainEntityOfPage: url,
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
          name: "Blog",
          item: "https://www.sohailworks.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: url,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full max-w-7xl px-6 pb-20 pt-10">
        <article>
          <section className="mx-auto grid max-w-6xl items-center gap-10 text-center lg:grid-cols-2 lg:text-left">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                BLOG / {post.category.toUpperCase()}
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                {post.title}
              </h1>
              <div className="mt-6 flex justify-center lg:justify-start">
                <GuideAuthor />
              </div>
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                Published <time dateTime={post.datePublished}>{post.datePublished}</time> · Updated <time dateTime={post.dateModified}>{post.dateModified}</time> ·{" "}
                {post.readingTime}
              </p>
              <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">
                {post.answer}
              </p>
            </div>
            <div>
              <img
                src={post.image}
                alt={post.imageAlt}
                className="aspect-[16/11] w-full rounded-3xl object-cover"
              />
            </div>
          </section>

          <div className="mx-auto mt-16 grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div>
            {post.decisionTable && (
              <section className="mt-12">
                <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                  {post.decisionTable.heading}
                </h2>
                <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
                  {post.decisionTable.intro}
                </p>
                <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead className="bg-black/[0.04] dark:bg-white/[0.04]">
                      <tr>
                        {post.decisionTable.columns.map((column) => (
                          <th
                            key={column}
                            className="border-b border-[var(--border-subtle)] p-4 font-semibold text-[var(--text-primary)]"
                          >
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {post.decisionTable.rows.map((row) => (
                        <tr key={row.situation}>
                          <th className="border-b border-[var(--border-subtle)] p-4 font-medium text-[var(--text-primary)]">
                            {row.situation}
                          </th>
                          <td className="border-b border-[var(--border-subtle)] p-4 text-[var(--text-secondary)]">
                            {row.test}
                          </td>
                          <td className="border-b border-[var(--border-subtle)] p-4 text-[var(--text-secondary)]">
                            {row.check}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-5 flex flex-wrap items-center gap-4">
                  <a
                    href={post.decisionTable.link.href}
                    className="font-medium text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
                  >
                    {post.decisionTable.link.label}
                  </a>
                  <LeadLink
                    path={`/blog/${post.slug}`}
                    placement="decision-table"
                    kind="quote"
                    label="Compare options for my shop"
                  />
                </p>
              </section>
            )}
            {post.sections.map((section) => (
              <section key={section.heading} className="mt-12">
                <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 leading-relaxed text-[var(--text-secondary)]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets.length > 0 && (
                  <ul className="mt-5 list-disc space-y-2 pl-6 text-[var(--text-secondary)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="mt-14">
              <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                Frequently Asked Questions
              </h2>
              <div className="mt-6">
                <FaqAccordion faqs={post.faqs} />
              </div>
            </section>

            <section className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-6">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Related Pages
              </h2>
              <ul className="mt-4 space-y-2">
                {post.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-medium text-[var(--primary)] underline transition-colors hover:text-[#F97316]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            </div>
            <BlogSidebar />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
