"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { useSyncExternalStore } from "react";

export const CONSENT_KEY = "bp_consent";
const CHANGE_EVENT = "bp:consent-change";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readConsent(): string {
  try {
    return localStorage.getItem(CONSENT_KEY) ?? "";
  } catch {
    return "";
  }
}

function serverConsent(): string {
  return "";
}

/** Persist a consent choice (or clear it) and notify the store in this tab. */
export function setConsentChoice(value: "granted" | "denied" | null) {
  try {
    if (value) localStorage.setItem(CONSENT_KEY, value);
    else localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Cookie-consent gate for Google Analytics. GA4 (which sets cookies) is not
 * mounted until the visitor accepts, so no analytics cookies are set before
 * consent. The choice is stored in localStorage and can be reopened from the
 * footer (setConsentChoice(null)). When NEXT_PUBLIC_GA_ID is unset, nothing
 * sets analytics cookies, so neither the banner nor GA is rendered.
 */
export function CookieConsent() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const stored = useSyncExternalStore(subscribe, readConsent, serverConsent);

  if (!gaId) return null;

  const granted = stored === "granted";
  const decided = stored === "granted" || stored === "denied";

  return (
    <>
      {granted ? <GoogleAnalytics gaId={gaId} /> : null}
      {!decided ? (
        <div className="cookie-consent" role="region" aria-label="Cookie consent">
          <p className="cookie-consent-text">
            We use analytics cookies to understand how the site is used and improve it. No
            advertising, and we never use firearm records for marketing. See our{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <div className="cookie-consent-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setConsentChoice("denied")}
            >
              Decline
            </button>
            <button
              type="button"
              className="btn btn-amber"
              onClick={() => setConsentChoice("granted")}
            >
              Accept
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
