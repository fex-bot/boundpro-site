import type { Metadata } from "next";
import { HomeBody } from "@/components/pages/HomeBody";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Bound Book Software for FFLs — Electronic A&D Book | BoundPro" },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BoundPro",
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo-icon.svg`,
  description:
    "BoundPro is modern A and D Software built for Federal Firearms Licensees. Electronic bound book, ATF Form 4473, NFA tracking, and one-click compliance reporting.",
  sameAs: [],
};

const softwareLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "BoundPro",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Bound book software for Federal Firearms Licensees — electronic A&D book, Form 4473, NFA registry, NICS tracking, and ATF-ready compliance reports.",
  offers: {
    "@type": "Offer",
    price: "29.00",
    priceCurrency: "USD",
  },
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BoundPro",
  url: siteConfig.url,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationLd} />
      <JsonLd data={softwareLd} />
      <JsonLd data={websiteLd} />
      <HomeBody />
    </>
  );
}
