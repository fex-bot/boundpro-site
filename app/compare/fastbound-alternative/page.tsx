import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "The Best FastBound Alternative for FFLs",
  description:
    "Looking for a FastBound alternative? BoundPro is modern bound book software with QR-code 4473 signing, business-day NICS tracking, built-in 3310 detection, and free migration from FastBound. Start free.",
  alternates: { canonical: "/compare/fastbound-alternative" },
  openGraph: {
    title: "The Best FastBound Alternative — BoundPro",
    description:
      "Modern bound book software with free FastBound migration, QR-code 4473 signing, and business-day NICS tracking.",
    url: "/compare/fastbound-alternative",
  },
};

const faqs = [
  {
    question: "Can I migrate my data from FastBound to BoundPro?",
    answer:
      "Yes. Export your A&D records from FastBound as CSV and upload the file. BoundPro imports open inventory and closed dispositions and keeps your original line numbers. Common column names are matched automatically and you assign the rest. Every file is checked first, and nothing is saved until you confirm. Migration help is free on every plan, even Starter.",
  },
  {
    question: "How is BoundPro different from FastBound?",
    answer:
      "Both keep a compliant electronic A&D book. BoundPro adds QR-code buyer signing on the customer's own phone (no kiosk), business-day NICS countdown, built-in 3310.4 and 3310.12 detection, a hash-chained audit log, and flat per-FFL pricing with no per-transaction fees.",
  },
  {
    question: "Is BoundPro cheaper than FastBound?",
    answer:
      "BoundPro uses simple flat pricing per FFL — Starter $29, Professional $79, Enterprise $199 per month — with no per-4473, per-signature, or per-transaction charges. Whether it's cheaper depends on your volume, but there are no usage surprises.",
  },
  {
    question: "Will I lose my history if I switch?",
    answer:
      "No. Your imported acquisitions and dispositions keep their original line numbers and dates, so your full record stays intact and searchable in one place alongside new entries.",
  },
];

export default function FastBoundAlternativePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Compare", path: "/comparison" },
          { name: "FastBound Alternative", path: "/compare/fastbound-alternative" },
        ])}
      />
      <JsonLd data={faqLd(faqs)} />

      <section className="page-hero">
        <div className="container">
          <span className="hero-eyebrow">
            <span className="dot" aria-hidden="true" /> FastBound alternative
          </span>
          <h1>The modern FastBound alternative for FFLs.</h1>
          <p>
            If you&rsquo;re outgrowing FastBound, BoundPro is bound book software built for 2026:
            QR-code 4473 signing on the buyer&rsquo;s own phone, business-day NICS tracking, built-in
            3310 detection, and flat pricing with no per-transaction fees. We&rsquo;ll migrate your
            book for free.
          </p>
          <div className="hero-ctas">
            <a href="https://app.boundpro.app/signup" className="btn btn-amber btn-lg">
              Start 14-day free trial
            </a>
            <a href="/comparison" className="btn btn-secondary btn-lg">
              See the full comparison →
            </a>
          </div>
          <p className="hero-meta">No credit card required · Free white-glove migration from FastBound</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Why dealers switch</span>
            <h2>What you get by moving off FastBound.</h2>
            <p>
              FastBound covers the basics well. BoundPro is for dealers who want the counter workflow
              and the compliance safety net to be faster and quieter.
            </p>
          </div>

          <div className="features-grid">
            <article className="feature-card">
              <h3>QR-code buyer signing</h3>
              <p>
                The buyer reviews and signs the 4473 on their own phone via an on-screen QR code — no
                kiosk tablet to buy, share, or wipe down between customers.
              </p>
            </article>
            <article className="feature-card">
              <h3>Compliance caught automatically</h3>
              <p>
                Built-in 3310.4 and 3310.12 detection plus a business-day NICS countdown mean the
                reports and deadlines surface on their own, not after the fact.
              </p>
            </article>
            <article className="feature-card">
              <h3>Flat, predictable pricing</h3>
              <p>
                One price per FFL. No per-4473, per-signature, or per-transaction fees — so a busy
                month never turns into a surprise invoice.
              </p>
            </article>
            <article className="feature-card">
              <h3>Free migration, history intact</h3>
              <p>
                Upload your FastBound CSV and we bring over open and closed entries with their
                original line numbers. Every file is checked before anything is saved.
              </p>
            </article>
          </div>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <a href="/comparison" className="btn btn-amber btn-lg">
              See BoundPro vs FastBound, Orchid, Easybound &amp; AIM →
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">FAQ</span>
            <h2>Switching from FastBound.</h2>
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
          <h2>Try the FastBound alternative for yourself.</h2>
          <p>14-day free trial. No credit card. We&rsquo;ll handle the FastBound migration in the background.</p>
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
