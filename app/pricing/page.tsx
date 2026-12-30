import type { Metadata } from "next";
import { PricingBody } from "@/components/pages/PricingBody";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Bound Book Software Pricing for FFLs",
  description:
    "BoundPro bound book software pricing for FFLs — Starter $29, Professional $79, Enterprise $199. No per-4473 fees. 14-day free trial.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "BoundPro Pricing — A and D Software for FFLs",
    description: "One transparent monthly price per FFL. No per-transaction fees. Cancel anytime.",
    url: "/pricing",
  },
};

const productLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "BoundPro",
  description: "A and D Software for Federal Firearms Licensees",
  brand: { "@type": "Brand", "name": "BoundPro" },
  offers: [
    {
      "@type": "Offer",
      name: "Starter",
      price: "29.00",
      priceCurrency: "USD",
      description:
        "A and D Software for single-location dealers. 1 FFL, up to 500 Form 4473s/year.",
      brand: { "@type": "Brand", name: "BoundPro" },
      offers: {
        "@type": "Offer",
        price: "29.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "Offer",
      name: "Professional",
      price: "79.00",
      priceCurrency: "USD",
      description:
        "A and D Software for multi-FFL retailers and SOT dealers. Up to 3 FFLs, unlimited 4473s, NFA registry, REST API.",
      brand: { "@type": "Brand", name: "BoundPro" },
      offers: {
        "@type": "Offer",
        price: "79.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "Offer",
      name: "Enterprise",
      price: "199.00",
      priceCurrency: "USD",
      description:
        "A and D Software for chains, distributors, and manufacturers. Unlimited FFLs, webhooks, dedicated account manager.",
      brand: { "@type": "Brand", name: "BoundPro" },
      offers: {
        "@type": "Offer",
        price: "199.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    },
  ],
};

const pricingFaqLd = faqLd([
  {
    question: "Is BoundPro ATF-compliant?",
    answer:
      "Yes. BoundPro is electronic bound book (A&D) software designed to satisfy 27 CFR § 478.125 and ATF Ruling 2016-1 (the rulings that authorize cloud-based bound books). The ledger structure mirrors the regulation column-for-column, every record change is hash-chained for tamper evidence, and the compliance-pack export is built specifically for ATF inspection. As with any electronic system, the FFL holder remains the responsible party for record accuracy.",
  },
  {
    question: "Is my data secure? Where is it stored?",
    answer:
      "BoundPro is hosted on US-based infrastructure with encryption at rest (AES-256) and in transit (TLS 1.3), nightly backups with point-in-time recovery, and per-account access logs. We never sell or share customer data. You can export your full bound book as CSV or PDF at any time.",
  },
  {
    question: "Can I import from FastBound, Orchid, Easybound, or AIM?",
    answer:
      "Yes. Export your book to CSV from FastBound, Orchid eBound, Easybound, AIM, or your own spreadsheet and upload it. BoundPro imports the full record — open inventory and closed dispositions — and keeps your original line numbers. Common column names are matched automatically and you assign the rest. Every file is checked first, with row-by-row problems listed, and nothing is saved until you confirm. Migration help is free on every plan, even Starter.",
  },
  {
    question: "What happens after my 14-day trial?",
    answer:
      "Your account is paused until you choose a plan — you can't add new entries, and nothing is deleted. Subscribe from Settings → Billing and everything is where you left it. We'll never delete your data without 60 days' notice and an export download link.",
  },
  {
    question: "Are there per-transaction or per-4473 fees?",
    answer:
      "No. The monthly subscription is the only charge. Starter has a 500/year 4473 cap; Professional and Enterprise are unlimited. We never charge per acquisition, per 4473, per signature, or per NICS submission.",
  },
  {
    question: "Do you support NFA / Class III dealers?",
    answer:
      "Yes — Professional and Enterprise plans include the full NFA registry (Form 1, 3, 4 status tracking, tax-stamp vault), SOT year tracking with renewal alerts, and a dedicated dealer-sample workflow for loaner suppressors and post-86 samples.",
  },
  {
    question: "What if I run multiple FFLs?",
    answer:
      "Professional includes up to 3 FFLs in one workspace. Enterprise is unlimited. Each FFL gets its own bound book(s) and per-user permissions, but search, reporting, and the audit pack can roll up across the org.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Cancel from Settings → Billing — no phone call, no retention email. Export your bound book as CSV or PDF before you cancel; if you need a copy afterward, email us and we'll send it.",
  },
]);

const pricingBreadcrumbLd = breadcrumbLd([
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
]);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={productLd} />
      <JsonLd data={pricingFaqLd} />
      <JsonLd data={pricingBreadcrumbLd} />
      <PricingBody />
    </>
  );
}
