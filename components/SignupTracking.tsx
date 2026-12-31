"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";
import { useEffect } from "react";

const SIGNUP_PREFIX = "https://app.boundpro.app/signup";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const STORAGE_KEY = "bp_attribution";

/** Which part of the page a CTA sits in, from the nearest known wrapper. */
function ctaLocation(el: Element): string {
  const zones: [string, string][] = [
    [".mobile-cta", "mobile_bar"],
    [".nav", "nav"],
    [".hero", "hero"],
    [".page-hero", "hero"],
    [".pricing-card", "pricing_card"],
    [".final-cta", "final_cta"],
    [".compare-cta", "compare_cta"],
    [".footer", "footer"],
  ];
  for (const [selector, name] of zones) {
    if (el.closest(selector)) return name;
  }
  return "body";
}

/** UTM params from the first landing of this visit, kept for later pages. */
function landingAttribution(): Record<string, string> {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as Record<string, string>;
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 120);
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    return found;
  } catch {
    return {};
  }
}

/**
 * Funnel step 1, for every signup link on the site without touching each one:
 *  - fires a `signup_cta_click` analytics event (which page section, which plan)
 *  - appends `src=<page path>` and the visit's UTM params to the signup URL, so
 *    the app can store where each new account came from
 * Also reports clicks on sales/contact mailto links as `contact_click`.
 */
export function SignupTracking() {
  useEffect(() => {
    const attribution = landingAttribution();

    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";

      if (href.startsWith("mailto:")) {
        const contactProps = {
          location: ctaLocation(link),
          to: href.slice(7).split("?")[0],
        };
        track("contact_click", contactProps);
        sendGAEvent("event", "contact_click", contactProps);
        return;
      }
      if (!href.startsWith(SIGNUP_PREFIX)) return;

      const url = new URL(href);
      if (!url.searchParams.has("src")) {
        url.searchParams.set("src", window.location.pathname);
      }
      for (const [key, value] of Object.entries(attribution)) {
        if (!url.searchParams.has(key)) url.searchParams.set(key, value);
      }
      // Rewrite before the browser follows the link (also covers new-tab clicks).
      link.href = url.toString();

      const signupProps = {
        location: ctaLocation(link),
        plan: url.searchParams.get("plan") ?? "none",
      };
      track("signup_cta_click", signupProps);
      sendGAEvent("event", "signup_cta_click", signupProps);
    }

    // Capture phase + auxclick: runs before navigation, and on middle-click.
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
