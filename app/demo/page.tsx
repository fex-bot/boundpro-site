import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a BoundPro Demo — See the A&D Software Live",
  description:
    "Book a live demo of BoundPro, the ATF-compliant bound book software for FFLs. Walk through the electronic A&D ledger, e-4473, NICS tracking, and NFA registry with our team — or start a free trial instead.",
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "Book a BoundPro Demo",
    description:
      "See BoundPro's electronic bound book, e-4473, and ATF compliance tools live with our team.",
    url: "/demo",
  },
};

const expectations = [
  {
    title: "A walkthrough of your workflow",
    body: "We start from how your shop runs the back counter today — paper book, FastBound, Orchid, a spreadsheet — and show the BoundPro equivalent, not a generic tour.",
  },
  {
    title: "The compliance details, up close",
    body: "See 3310.4 / 3310.12 detection, business-day NICS math, the hash-chained audit log, and one-click ATF export — the parts that actually matter at inspection time.",
  },
  {
    title: "Migration and multi-FFL answers",
    body: "Bring your real questions about importing history, running multiple licenses or SOT registrations, and what switching actually takes. Most migrations finish in under an hour.",
  },
  {
    title: "Straight pricing, no pressure",
    body: "One transparent price per FFL, no per-4473 fees. If a free trial is the better next step, we'll say so — the demo is about fit, not a hard sell.",
  },
];

export default function DemoPage() {
  const hasScheduler = siteConfig.demoSchedulerUrl.length > 0;
  const demoMailto = `mailto:${siteConfig.salesEmail}?subject=${encodeURIComponent(
    "BoundPro demo request",
  )}&body=${encodeURIComponent(
    "Hi BoundPro team — I'd like to book a demo.\n\nShop / FFL name:\nNumber of FFLs / locations:\nWhat you use today (paper, FastBound, Orchid, Easybound, other):\nBest days/times for a 30-minute call:\nTime zone:\n",
  )}`;

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Book a demo", path: "/demo" },
        ])}
      />

      <section className="page-hero">
        <div className="container">
          <span className="hero-eyebrow">
            <span className="dot" aria-hidden="true" /> Live demo
          </span>
          <h1>See BoundPro with your own bound book in mind.</h1>
          <p>
            Book a 30-minute walkthrough with our team. We&apos;ll show the electronic A&amp;D
            ledger, the e-4473 flow, NICS tracking, and the one-click ATF compliance pack — and
            answer the migration and multi-FFL questions specific to your shop.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="demo-layout">
            <div className="demo-booker">
              {hasScheduler ? (
                <iframe
                  src={siteConfig.demoSchedulerUrl}
                  title="Schedule a BoundPro demo"
                  className="demo-scheduler"
                  loading="lazy"
                />
              ) : (
                <div className="demo-fallback">
                  <h2>Request your demo</h2>
                  <p>
                    Email us a couple of times that work and we&apos;ll confirm a 30-minute call,
                    usually same day. Tell us what you run today so we can tailor the walkthrough.
                  </p>
                  <a href={demoMailto} className="btn btn-amber btn-lg">
                    Email {siteConfig.salesEmail}
                  </a>
                  <p className="demo-fallback-note">
                    Prefer to look around first? You can{" "}
                    <a href="https://app.boundpro.app/signup">start a free trial</a> and book the
                    demo later.
                  </p>
                </div>
              )}
            </div>

            <div className="demo-aside">
              <h2>What to expect</h2>
              <ul className="demo-expect">
                {expectations.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <h2>Not ready for a call?</h2>
          <p>
            Start the 14-day free trial and bring BoundPro up on your own book. No credit card, no
            per-transaction fees, and real humans on email if you get stuck during migration.
          </p>
          <div className="hero-ctas">
            <a href="https://app.boundpro.app/signup" className="btn btn-amber btn-lg">
              Start your free trial
            </a>
            <Link
              href="/comparison"
              className="btn btn-ghost btn-lg"
              style={{ color: "#fff", background: "rgba(255,255,255,0.08)" }}
            >
              Compare to FastBound &amp; Orchid →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
