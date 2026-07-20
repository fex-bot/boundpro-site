import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Electronic Bound Book for FFLs — ATF-Compliant A&D Book",
  description:
    "An electronic bound book replaces your paper A&D record with a searchable, tamper-evident ledger. See how BoundPro keeps your electronic FFL bound book ATF-compliant under 27 CFR § 478.125 and Ruling 2016-1.",
  alternates: { canonical: "/electronic-bound-book" },
  openGraph: {
    title: "Electronic Bound Book for FFLs — BoundPro",
    description:
      "Replace your paper bound book with a searchable, ATF-compliant electronic A&D ledger.",
    url: "/electronic-bound-book",
  },
};

const faqs = [
  {
    question: "Is an electronic bound book legal for FFLs?",
    answer:
      "Yes. ATF Ruling 2016-1 authorizes FFLs to maintain their Acquisition & Disposition record in an electronic system, provided the system meets the conditions in the ruling and the record contains everything required by 27 CFR § 478.125. BoundPro is built around those requirements.",
  },
  {
    question: "What is the difference between a bound book and an A&D book?",
    answer:
      "They are the same thing. 'Bound book' is the traditional term for the paper ledger; 'A&D book' (Acquisition and Disposition record) is the regulatory term. An electronic bound book is simply that record kept in software instead of on paper.",
  },
  {
    question: "Can I switch from a paper bound book to an electronic one?",
    answer:
      "Yes. You can transition to an electronic A&D record at any time. BoundPro imports your existing entries — from a spreadsheet, a competitor's CSV export, or a scanned paper book — while preserving line numbers and acquisition dates so your history stays intact.",
  },
  {
    question: "Do I still need to keep my old paper bound book?",
    answer:
      "You must retain your historical records per ATF retention rules, but once you move to a compliant electronic system you record new acquisitions and dispositions there. BoundPro stores your imported historical entries alongside new ones so everything is searchable in one place.",
  },
];

export default function ElectronicBoundBookPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Electronic Bound Book", path: "/electronic-bound-book" },
        ])}
      />
      <JsonLd data={faqLd(faqs)} />

      <section className="page-hero">
        <div className="container">
          <span className="hero-eyebrow">
            <span className="dot" aria-hidden="true" /> Electronic A&amp;D book
          </span>
          <h1>The electronic bound book built for Federal Firearms Licensees.</h1>
          <p>
            Retire the paper A&amp;D ledger. BoundPro is a fully searchable, tamper-evident
            electronic bound book that mirrors 27 CFR § 478.125 column-for-column and is authorized
            under ATF Ruling 2016-1.
          </p>
          <div className="hero-ctas">
            <a href="https://app.boundpro.app/signup" className="btn btn-amber btn-lg">
              Start 14-day free trial
            </a>
            <a href="/features#ledger" className="btn btn-secondary btn-lg">
              See the ledger →
            </a>
          </div>
          <p className="hero-meta">No credit card required · Free migration from paper or any competitor</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">What it is</span>
            <h2>Your paper bound book, made searchable and inspection-ready.</h2>
            <p>
              An electronic bound book is your Acquisition &amp; Disposition record kept in software
              instead of on paper. Done right, it is faster to write to, impossible to lose, and far
              easier to hand to an ATF inspector — without changing a single thing the regulation
              requires you to capture.
            </p>
          </div>

          <div className="features-grid">
            <article className="feature-card">
              <h3>Regulation-mirrored columns</h3>
              <p>
                Manufacturer/importer, model, serial, type, caliber/gauge, acquisition and
                disposition — the exact fields required by 27 CFR § 478.125, with line numbers
                preserved so your record reads like the paper book it replaces.
              </p>
            </article>
            <article className="feature-card">
              <h3>Tamper-evident by design</h3>
              <p>
                Every entry and edit is hash-chained and timestamped, so the record carries its own
                proof of integrity. Corrections are logged, not overwritten — exactly what an
                inspector wants to see.
              </p>
            </article>
            <article className="feature-card">
              <h3>Search any field instantly</h3>
              <p>
                Find any serial number, buyer, or open disposition across every bound book you keep.
                No flipping pages, no squinting at handwriting, no re-counting for a report.
              </p>
            </article>
            <article className="feature-card">
              <h3>One-click ATF export</h3>
              <p>
                Produce a print-perfect ledger PDF or an ATF-ready ZIP for any date range. Audit mode
                shows the inspector the record and nothing else.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--slate-50)", borderTop: "1px solid var(--slate-200)", borderBottom: "1px solid var(--slate-200)" }}>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Is it compliant?</span>
            <h2>Electronic bound books are ATF-authorized — when done to the rule.</h2>
            <p>
              ATF Ruling 2016-1 permits a cloud-based A&amp;D record, and 27 CFR § 478.125 defines
              what that record must contain. BoundPro is designed to satisfy both: structured fields,
              retained line numbers, a tamper-evident change log, and an export built for inspection.
              As with any system, the FFL holder remains the responsible party for record accuracy —
              we just make getting it right the path of least resistance. Read the plain-language
              breakdown in{" "}
              <Link href="/blog/atf-compliant-electronic-bound-books">
                What &ldquo;ATF-compliant&rdquo; means for electronic A&amp;D books
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">FAQ</span>
            <h2>Electronic bound book questions.</h2>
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
          <h2>Move your bound book off paper this week.</h2>
          <p>14-day free trial. No credit card. Free white-glove migration from paper or any competitor.</p>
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
