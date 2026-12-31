import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";
import { Nav } from "@/components/Nav";
import { SignupTracking } from "@/components/SignupTracking";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "BoundPro — The #1 A and D Software for Federal Firearms Licensees",
    template: "%s — BoundPro",
  },
  description: siteConfig.description,
  authors: [{ name: "BoundPro" }],
  openGraph: {
    type: "website",
    siteName: "BoundPro",
    title: "BoundPro — Bound Book Software for Federal Firearms Licensees",
    description:
      "Modern bound book software for FFLs. Electronic A&D book, 4473 with QR-code buyer signing, NFA tracking, and one-click ATF compliance packs.",
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "BoundPro — Bound Book Software for FFLs",
    description: "Modern bound book software built for Federal Firearms Licensees.",
  },
  icons: {
    icon: [{ url: "/images/logo.svg", type: "image/svg+xml" }],
    apple: "/images/logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <MobileCTA />
        <SignupTracking />
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        ) : null}
      </body>
    </html>
  );
}
