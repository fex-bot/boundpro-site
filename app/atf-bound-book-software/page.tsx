import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "ATF Bound Book Software for FFLs — Compliance-First A&D",
  description:
    "ATF bound book software that mirrors 27 CFR § 478.125, catches 3310.4 and 3310.12, counts NICS by business day, and produces a one-click compliance pack for inspections. Start free.",
  alternates: { canonical: "/atf-bound-book-software" },
  openGraph: {
    title: "ATF Bound Book Software — BoundPro",
    description:
      "Compliance-first bound book software for FFLs — 478.125-aligned ledger, 3310 detection, and inspection-ready exports.",
    url: "/atf-bound-book-software",
  },
};

const faqs = [
  {
    question: "What makes bound book software ATF-compliant?",
    answer:
      "The software must let you keep a complete Acquisition & Disposition record as defined by 27 CFR § 478.125, and — if kept electronically — meet the conditions of ATF Ruling 2016-1. In practice that means regulation-aligned fields, preserved line numbers, a tamper-evident change history, and records you can produce on demand for inspection. BoundPro is built around all four.",
  },
  {
    question: "Is BoundPro approved by the ATF?",
    answer:
      "The ATF does not 'approve' or certify individual software products. What it authorizes is electronic recordkeeping that meets the regulation and Ruling 2016-1. BoundPro is designed to satisfy those requirements, but the FFL holder remains the responsible party for the accuracy and completeness of their records.",
  },
  {
    question: "Does it handle ATF Form 3310.4 and 3310.12?",
    answer:
      "Yes. BoundPro automatically flags multiple-handgun sales that require Form 3310.4 and multiple long-gun sales to border-state residents that require Form 3310.12, so those reports are never missed at the counter.",
  },
  {
    question: "How does it help during an ATF inspection?",
    answer:
      "Audit mode produces a single, timestamped compliance pack — the ledger PDF, every 4473 in the date range, NICS records, and 3310 reports — while hiding everything an inspector doesn't need. You hand over one file instead of hunting through binders.",
  },
];

export default function AtfBoundBookSoftwarePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "ATF Bound Book Software", path: "/atf-bound-book-software" },
        ])}
      />
      <JsonLd data={faqLd(faqs)} />

      <section className="page-hero">
        <div className="container">
          <span className="hero-eyebrow">
            <span className="dot" aria-hidden="true" /> Compliance-first
          </span>
          <h1>ATF bound book software that keeps you inspection-ready.</h1>
          <p>
            BoundPro is bound book software built around the ATF regulations FFLs live by — a
            478.125-aligned A&amp;D ledger, automatic 3310.4 and 3310.12 detection, business-day NICS
            math, and a one-click compliance pack for inspection day.
          </p>
          <div className="hero-ctas">
            <a href="https://app.boundpro.app/signup" className="btn btn-amber btn-lg">
              Start 14-day free trial
            </a>
            <a href="/comparison" className="btn btn-secondary btn-lg">
              Compare to FastBound &amp; Orchid →
            </a>
          </div>
          <p className="hero-meta">No credit card required · No per-4473 fees</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Built to the regulation</span>
            <h2>The compliance work, handled at the source.</h2>
            <p>
              Most bound book software stores your records. BoundPro is designed to keep them
              <em> correct</em> — watching each transaction for the ATF reports you used to track by
              hand.
            </p>
          </div>

          <div className="features-grid">
            <article className="feature-card">
              <h3>27 CFR § 478.125 ledger</h3>
              <p>
                Columns and structure mirror the regulation exactly, with line numbers preserved and
                every change hash-chained for tamper-evident inspection.
              </p>
              <a href="/features#ledger">Inside the ledger →</a>
            </article>
            <article className="feature-card">
              <h3>3310.4 &amp; 3310.12 detection</h3>
              <p>
                Multiple-handgun sales and border-state multiple long-gun sales are flagged
                automatically, so the reporting forms are never missed.
              </p>
              <a href="/features#compliance">Compliance detail →</a>
            </article>
            <article className="feature-card">
              <h3>Business-day NICS math</h3>
              <p>
                BoundPro counts the 3-business-day proceed window the way ATF actually counts it —
                holiday-aware — and alerts you before it expires.
              </p>
              <a href="/features#compliance">See NICS tracking →</a>
            </article>
            <article className="feature-card">
              <h3>One-click compliance pack</h3>
              <p>
                Audit mode assembles the ledger, 4473s, NICS records, and 3310 reports into a single
                timestamped export for inspection day.
              </p>
              <a href="/features#audit">Audit mode →</a>
            </article>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--slate-50)", borderTop: "1px solid var(--slate-200)", borderBottom: "1px solid var(--slate-200)" }}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">A note on &ldquo;ATF-approved&rdquo;</span>
            <h2>The ATF authorizes electronic records — it doesn&rsquo;t certify software.</h2>
            <p>
              You&rsquo;ll see plenty of products claim to be &ldquo;ATF-approved.&rdquo; The ATF
              doesn&rsquo;t certify individual software. What it authorizes, under ATF Ruling 2016-1,
              is electronic A&amp;D recordkeeping that meets 27 CFR § 478.125. BoundPro is designed to
              satisfy those requirements — and we&rsquo;d rather show you exactly how than lean on a
              badge. Read{" "}
              <Link href="/blog/atf-compliant-electronic-bound-books">
                what &ldquo;ATF-compliant&rdquo; actually means
              </Link>{" "}
              for the plain-language version.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">FAQ</span>
            <h2>ATF bound book software questions.</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details className="faq-item" key={f.question}>
                <summary>{f.question}</summary>
                <div className="faq-body">{f.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <h2>Stop dreading inspection day.</h2>
          <p>14-day free trial. No credit card. No per-transaction fees. Free migration from any competitor.</p>
          <div className="hero-ctas">
            <a href="https://app.boundpro.app/signup" className="btn btn-amber btn-lg">
              Start your free trial
            </a>
            <a href="/pricing" className="btn btn-ghost btn-lg" style={{ color: "#fff", background: "rgba(255,255,255,0.08)" }}>
              View pricing →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
