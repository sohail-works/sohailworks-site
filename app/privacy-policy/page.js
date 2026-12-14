// ─── ─── Privacy policy page ─── ───
import dynamic from "next/dynamic";
const Footer = dynamic(() => import("@/components/Footer"));
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Privacy Policy | SohailWorks",
  description:
    "How SohailWorks collects, uses and protects personal information sent through this website.",
  alternates: { canonical: "https://www.sohailworks.com/privacy-policy" },
};

const SECTIONS = [
  {
    title: "What I collect",
    body: "When you use the contact form, book a call or message me on WhatsApp, I receive the details you choose to send: your name, email address, company, website, project details and any document you upload. The site also records basic technical data such as page visits and email opens for messages I send, so I can see whether my outreach is reaching people.",
  },
  {
    title: "How I use it",
    body: "I use your details only to reply to your enquiry, prepare a quote, deliver work you hire me for, and improve this website. I do not sell personal information, and I do not add you to a marketing list without your permission.",
  },
  {
    title: "Cookies and tracking",
    body: "This website uses minimal tracking to understand visits and measure whether pages and emails are working. You can block cookies in your browser settings and the site will still work.",
  },
  {
    title: "Third-party services",
    body: "Some services process data on my behalf: website hosting, email delivery for form submissions, Cal.com for call booking, and WhatsApp if you message me there. Each provider handles data under its own privacy policy.",
  },
  {
    title: "How long I keep it",
    body: "Enquiry details are kept while we are discussing or delivering work, and for a reasonable period afterwards for records. You can ask me to delete your details at any time.",
  },
  {
    title: "Your rights",
    body: "You can ask what personal information I hold about you, ask for corrections, or ask for deletion. Email sohail@sohailworks.com and I will respond within a reasonable time.",
  },
  {
    title: "Contact",
    body: "SohailWorks, 3 North Street, Falkirk, FK2 7NF, United Kingdom. Email: sohail@sohailworks.com. Phone and WhatsApp: +44 7512 281222.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="relative pt-32 pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
            PRIVACY
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-[var(--text-secondary)]">
            Last updated 14 December 2026. This page explains, in plain
            language, what happens to information you send through
            sohailworks.com.
          </p>
          <div className="mt-12 space-y-10">
            {SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {section.title}
                </h2>
                <p className="mt-3 text-[var(--text-secondary)]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
