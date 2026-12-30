"use client";

// ─── Blog filter grid ───
import { useState } from "react";

const FILTERS = ["All", "GoHighLevel", "WordPress", "AI Automation"];

export default function BlogFilterGrid({ items }) {
  const [active, setActive] = useState("All");
  const visible =
    active === "All"
      ? items
      : items.filter((item) => item.filterCategory === active);

  return (
    <section className="mt-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-4xl font-bold text-[var(--text-primary)]">
          Read all insights
        </h2>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setActive(label)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === label
                  ? "bg-[var(--text-primary)] text-[var(--bg-base)]"
                  : "border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#F97316] hover:text-[#F97316]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <article key={item.href}>
            <a href={item.href}>
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-3xl object-cover"
              />
            </a>
            <p className="mt-5 inline-block rounded-full bg-[#F97316]/15 px-3 py-1 text-xs font-medium text-[#F97316]">
              {item.category}
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--text-primary)]">
              <a
                href={item.href}
                className="transition-colors hover:text-[#F97316]"
              >
                {item.title}
              </a>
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
      {visible.length === 0 && (
        <p className="mt-10 text-[var(--text-secondary)]">
          No posts in this category yet.
        </p>
      )}
    </section>
  );
}
