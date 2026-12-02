// Step 23 - Guide 23: How to Recover a Hacked WordPress Site
// Route: app/guides/how-to-recover-a-hacked-wordpress-site/page.js
// Destination file: app/guides/how-to-recover-a-hacked-wordpress-site/page.js
// After push: add this URL to the sitemap and request indexing once in GSC.

import dynamic from "next/dynamic";
import { HackedWordPressRecoveryVisual } from "@/components/HackedWordPressRecoveryVisual";
import FaqAccordion from "@/components/FaqAccordion";
import {
  ShieldAlert,
  Search,
  Lock,
  Globe,
  Wrench,
  DatabaseBackup,
  Phone,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const Footer = dynamic(() => import("@/components/Footer"));

export const metadata = {
  title: "How to Recover a Hacked WordPress Site",
  description:
    "Your WordPress site is hacked. Here is the recovery in order: lock it down, back it up, restore it clean, reset every password, clear the Google warning, then harden it so it does not happen again.",
  alternates: {
    canonical:
      "https://www.sohailworks.com/guides/how-to-recover-a-hacked-wordpress-site",
  },
  openGraph: {
    title: "How to Recover a Hacked WordPress Site",
    description:
      "Your WordPress site is hacked. Here is the recovery in order: lock it down, back it up, restore it clean, reset every password, clear the Google warning, then harden it so it does not happen again.",
    url: "https://www.sohailworks.com/guides/how-to-recover-a-hacked-wordpress-site",
    siteName: "SohailWorks",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Recover a Hacked WordPress Site",
    description:
      "Your WordPress site is hacked. Here is the recovery in order: lock it down, back it up, restore it clean, reset every password, clear the Google warning, then harden it so it does not happen again.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Recover a Hacked WordPress Site",
    description:
      "Your WordPress site is hacked. Here is the recovery in order: lock it down, back it up, restore it clean, reset every password, clear the Google warning, then harden it so it does not happen again.",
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
      "https://www.sohailworks.com/guides/how-to-recover-a-hacked-wordpress-site",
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
        name: "How to Recover a Hacked WordPress Site",
        item: "https://www.sohailworks.com/guides/how-to-recover-a-hacked-wordpress-site",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How long does it take to recover a hacked WordPress site?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A small site with a clean backup from before the hack is usually back online the same day. Without a clean backup, cleaning takes a day or more, and the Google review request adds a day or two on top. Stores and booking sites take longer because every order and booking has to be checked.",
        },
      },
      {
        "@type": "Question",
        name: "Should I restore from a backup or clean the hacked site?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Restore from a backup made before the hack if you have one. It is faster and cleaner than picking malware out file by file. Clean in place when there is no clean backup. Either way, find and close the entry point first, or the attacker comes straight back in.",
        },
      },
      {
        "@type": "Question",
        name: "Will Google remove the hacked warning after I fix it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, but you have to ask. Once the site is clean and the cause is fixed, request a review in Google Search Console. Google rechecks the site and usually lifts the warning within a day or two. If you skip the review request, the warning can sit there for weeks even on a clean site.",
        },
      },
      {
        "@type": "Question",
        name: "Can I recover a hacked site without losing my content?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Usually yes. Posts and pages live in the database and usually survive a hack. A backup made before the hack keeps everything. The backup you take of the hacked site is for evidence and safety, not for restoring, so keep it separate from your clean backups.",
        },
      },
      {
        "@type": "Question",
        name: "How do I stop my WordPress site getting hacked again?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most hacks come through the same doors: an outdated plugin, a weak admin password, or a nulled theme. Keep WordPress, themes and plugins updated, use a strong password with two-factor login, delete what you do not use, put a firewall in front of the site, and keep automated backups off the server.",
        },
      },
    ],
  },
];

// --- --- Data --- ---
const SIGNS = [
  {
    icon: ShieldAlert,
    title: "Google shows a warning",
    desc: "Visitors see a red warning page, or Search Console flags the site as hacked. That is Google telling you the site is serving something it should not.",
  },
  {
    icon: Search,
    title: "Visitors land somewhere odd",
    desc: "Links on your site send people to scam pages, or new pages appear that you never wrote. A hacked site often looks normal to its owner and strange to everyone else.",
  },
  {
    icon: Lock,
    title: "Logins you do not recognise",
    desc: "New admin users appear, your own password stops working, or plugins and settings change on their own. If someone else has an admin account, they own the site.",
  },
  {
    icon: Globe,
    title: "Your host suspends the account",
    desc: "The host may shut the site down when it starts sending spam or hosting malware. That is the host protecting its other customers, and it is a sure sign the site is hacked.",
  },
];

const FIRST_HOUR = [
  {
    icon: Wrench,
    title: "Put the site in maintenance mode",
    desc: "Stop visitors hitting hacked pages while you work. A maintenance page is honest and quick. Do not leave the hacked site live while you decide what to do.",
  },
  {
    icon: DatabaseBackup,
    title: "Back up the hacked site, as it is",
    desc: "Copy files and database before you touch anything. This backup is your safety net and your evidence. If a cleanup goes wrong, this copy is what you fall back on.",
  },
  {
    icon: Phone,
    title: "Tell your host what happened",
    desc: "Your host has seen this before. They can tell you when the hack started, whether other sites on the account are affected, and whether they have a clean backup of yours.",
  },
  {
    icon: Lock,
    title: "Do not wipe anything yet",
    desc: "Deleting files in a panic is the one move that cannot be undone. Malware hides inside real files, so deleting blindly can break the site and destroy the only copy of your content.",
  },
];

const RECOVERY = [
  {
    label: "Find how they got in",
    step: "STEP 1",
  },
  {
    label: "Restore a clean backup, or clean in place",
    step: "STEP 2",
  },
  {
    label: "Remove unknown admin users",
    step: "STEP 3",
  },
  {
    label: "Reset every password, salt and key",
    step: "STEP 4",
  },
  {
    label: "Update WordPress, themes and plugins",
    step: "STEP 5",
  },
  {
    label: "Request the Google review",
    step: "STEP 6",
  },
];

const GOOGLE = [
  {
    icon: Search,
    title: "Check Search Console",
    desc: "Open the Security Issues report in Search Console. It lists the hacked URLs Google found. Fix those pages first, then check the rest of the site before you ask for a review.",
  },
  {
    icon: ShieldCheck,
    title: "Request a review",
    desc: "Once the site is clean and the cause is fixed, request a review in Search Console. Google rechecks the site and usually lifts the warning within a day or two.",
  },
  {
    icon: CheckCircle2,
    title: "Do not skip the review",
    desc: "If you skip the review request, the warning can sit there for weeks even on a clean site. Visitors keep seeing it, and clicks keep dropping, long after the hack is gone.",
  },
];

const HARDEN = [
  {
    icon: KeyRound,
    title: "Strong passwords and 2FA",
    desc: "Every admin gets a long unique password and two-factor login. Most hacks start with a weak or reused password, and 2FA stops the stolen ones from working.",
  },
  {
    icon: RefreshCw,
    title: "Updates, every week",
    desc: "WordPress, themes and plugins are updated on a schedule, and anything unused is deleted. An outdated plugin is the most common door a hacker walks through.",
  },
  {
    icon: ShieldCheck,
    title: "A firewall in front of the site",
    desc: "A web application firewall blocks the automated attacks that probe WordPress sites all day. It is cheap protection against the most common attacks.",
  },
  {
    icon: DatabaseBackup,
    title: "Backups off the server",
    desc: "Automated backups stored away from the site, so a hack cannot take the backup with it. Test a restore once, so you know the backup actually works when you need it.",
  },
];

const PICKS = [
  {
    icon: Wrench,
    title: "Fix it yourself when",
    desc: "It is a small site, you have a clean backup from before the hack, and the scan shows a simple infection. Restore the backup, change the passwords, update everything, then request the Google review. If there is no clean backup, do not guess.",
    point: "Best for: small sites with a clean backup and a simple hack.",
  },
  {
    icon: ShieldCheck,
    title: "Hire someone when",
    desc: "It is a store, it takes bookings or payments, Google already shows a warning, or you have no clean backup. A store with stolen customer data is a legal problem, not just a technical one, and a rushed restore leaves the backdoor open.",
    point: "Best for: stores, booking sites and any site Google flagged.",
  },
];

const GUIDE_FAQS = [
  {
    q: "How long does it take to recover a hacked WordPress site?",
    a: "A small site with a clean backup from before the hack is usually back online the same day. Without a clean backup, cleaning takes a day or more, and the Google review request adds a day or two on top. Stores and booking sites take longer because every order and booking has to be checked.",
  },
  {
    q: "Should I restore from a backup or clean the hacked site?",
    a: "Restore from a backup made before the hack if you have one. It is faster and cleaner than picking malware out file by file. Clean in place when there is no clean backup. Either way, find and close the entry point first, or the attacker comes straight back in.",
  },
  {
    q: "Will Google remove the hacked warning after I fix it?",
    a: "Yes, but you have to ask. Once the site is clean and the cause is fixed, request a review in Google Search Console. Google rechecks the site and usually lifts the warning within a day or two. If you skip the review request, the warning can sit there for weeks even on a clean site.",
  },
  {
    q: "Can I recover a hacked site without losing my content?",
    a: "Usually yes. Posts and pages live in the database and usually survive a hack. A backup made before the hack keeps everything. The backup you take of the hacked site is for evidence and safety, not for restoring, so keep it separate from your clean backups.",
  },
  {
    q: "How do I stop my WordPress site getting hacked again?",
    a: "Most hacks come through the same doors: an outdated plugin, a weak admin password, or a nulled theme. Keep WordPress, themes and plugins updated, use a strong password with two-factor login, delete what you do not use, put a firewall in front of the site, and keep automated backups off the server.",
  },
];

export default function RecoverHackedWordPressSitePage() {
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
                How to Recover a Hacked WordPress Site
              </h1>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Your WordPress site is hacked. That is a bad morning, but
                it is not the end of the site. A hacked site can be
                recovered: locked down, restored clean, and protected so it
                does not happen again. What matters is the order you do it
                in, because the wrong first move can wipe the one backup
                that would have saved you.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                This guide is the recovery in order, for business owners in
                the US and UK. It starts with the first hour, then the
                restore, then the Google warning, then the hardening that
                stops the next hack. The cleaning detail lives in my{" "}
                <a
                  href="/guides/wordpress-malware-removal"
                  className="font-medium text-[var(--primary)] underline"
                >
                  WordPress malware removal guide
                </a>
                , so this guide does not repeat it.
              </p>
              <p className="mt-4 max-w-2xl text-[var(--text-secondary)]">
                Short answer: put the site in maintenance mode, back it up
                as it is, restore from a clean backup if you have one,
                reset every password, then ask Google to lift the warning.
                The rest of this guide walks through each step.
              </p>
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <HackedWordPressRecoveryVisual />
            </div>
          </div>
        </section>

        {/* -- The signs -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE SIGNS
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              How to Tell Your Site Is Hacked
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Hacked sites rarely look broken. They look normal, while
              quietly working for someone else. Here is what to watch for.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SIGNS.map((item) => (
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

        {/* -- The first hour -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE FIRST HOUR
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              The First Hour: Stop the Damage
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Four moves, in this order, before any cleaning starts. The
              goal in the first hour is not to fix the site. It is to stop
              the damage and protect the one copy that can save you.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {FIRST_HOUR.map((item) => (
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

        {/* -- The recovery -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                  THE RECOVERY
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
                  The Recovery Checklist, in Order
                </h2>
                <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
                  Six steps, and the order is the whole trick. Restore
                  from a backup made before the hack if you have one. It is
                  faster and cleaner than picking malware out file by file.
                  If there is no clean backup, clean in place instead. My{" "}
                  <a
                    href="/guides/wordpress-malware-removal"
                    className="font-medium text-[var(--primary)] underline"
                  >
                    malware removal guide
                  </a>{" "}
                  covers the cleaning step in detail.
                </p>
                <p className="mt-6 max-w-xl text-[var(--text-secondary)]">
                  Whichever route you take, do not skip step one. If you
                  restore or clean without closing the entry point, the
                  attacker comes straight back in, and the second hack is
                  usually worse than the first.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                {RECOVERY.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 last:border-b-0 dark:border-white/10"
                  >
                    <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316]" />
                      {row.label}
                    </span>
                    <span className="font-mono text-sm font-bold text-[var(--text-primary)]">
                      {row.step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -- The Google warning -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE GOOGLE WARNING
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Clear the Google Warning
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              A clean site with a warning still on it loses visitors every
              day. The warning comes down only when you ask Google to look
              again.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GOOGLE.map((item) => (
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

        {/* -- Hardening -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              HARDENING
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Make It Hard to Hack Twice
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              Recovery is not finished when the site is back online. It is
              finished when the next attack fails. Four habits cover most
              of it.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {HARDEN.map((item) => (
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -- The decision -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              THE DECISION
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Fix It Yourself or Hire Someone?
            </h2>
            <p className="mt-4 max-w-xl text-[var(--text-secondary)]">
              It depends on what the site does and whether you have a clean
              backup.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PICKS.map((item) => (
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
                  Rather have it handled?
                </p>
                <p className="mt-4 text-sm text-black/60 dark:text-white/60">
                  Tell me what happened and I will recover the site, close
                  the entry point and harden it, then give you a fixed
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

        {/* -- FAQ -- */}
        <section className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Hacked WordPress Site Questions, Answered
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
              Need your site back online?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--text-secondary)]">
              Tell me what happened and I will send a clear recovery plan,
              timeline and price.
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
