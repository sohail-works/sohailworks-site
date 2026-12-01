"use client";

// NotFoundVisual: animated 404 screen, same visual family as the guide visuals.

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CalendarCheck, Home } from "lucide-react";

// --- Animation ---
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const DIGITS = ["4", "0", "4"];

// --- Links ---
const LINKS = [
  { label: "GoHighLevel Expert", href: "/gohighlevel-expert" },
  { label: "WordPress Services", href: "/wordpress-development-services" },
  { label: "Web App Development", href: "/web-app-development-services" },
];

export function NotFoundVisual() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="relative mx-auto w-full max-w-2xl text-center"
    >
      {/* Glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[linear-gradient(135deg,#F97316,#6E73BE)] opacity-20 blur-3xl sm:h-96 sm:w-96"
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Eyebrow */}
      <motion.p
        variants={rise}
        className="font-mono text-xs font-medium tracking-[0.3em] text-[#F97316]"
      >
        404 / PAGE NOT FOUND
      </motion.p>

      {/* Numerals */}
      <motion.h1
        variants={rise}
        aria-label="404"
        className="mt-4 flex items-start justify-center font-display text-[7rem] font-bold leading-none tracking-tight sm:text-[10rem]"
      >
        {DIGITS.map((digit, i) => (
          <motion.span
            key={i}
            variants={rise}
            className="bg-gradient-to-r from-[#F97316] to-[#6E73BE] bg-clip-text text-transparent"
          >
            {digit}
          </motion.span>
        ))}
      </motion.h1>

      {/* Heading */}
      <motion.p
        variants={rise}
        className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
      >
        This page went missing.
      </motion.p>

      {/* Support */}
      <motion.p
        variants={rise}
        className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[var(--text-muted)]"
      >
        The link you followed may be broken, or the page moved. Here is the
        way back.
      </motion.p>

      {/* Actions */}
      <motion.div
        variants={rise}
        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#EA580C]"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
        <a
          href="https://cal.com/sohail-qeijwg/book-a-call"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[#6E73BE]"
        >
          <CalendarCheck className="h-4 w-4 text-[#6E73BE]" />
          Book a Call
        </a>
      </motion.div>

      {/* Links */}
      <motion.div
        variants={rise}
        className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-[var(--text-muted)]"
      >
        <span className="font-mono text-xs tracking-widest">
          POPULAR PAGES
        </span>
        {LINKS.map((link) => (
          <span key={link.href} className="flex items-center gap-2">
            <span aria-hidden="true">·</span>
            <Link
              href={link.href}
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] underline-offset-4 transition hover:text-[#F97316] hover:underline"
            >
              {link.label}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
