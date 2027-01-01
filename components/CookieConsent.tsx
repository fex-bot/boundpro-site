"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

export const CONSENT_KEY = "bp_consent";
const CHANGE_EVENT = "bp:consent-change";
const COOKIE_MAX_AGE = 15552000; // 180 days

/**
 * Mirror the choice into a cookie on the parent domain. app.boundpro.app can't
 * read this site's localStorage, and loads GA4 only when it sees
 * bp_consent=granted. Passing null deletes the cookie.
 */
function writeConsentCookie(value: "granted" | "denied" | null) {
  // Browsers reject Domain=.boundpro.app on localhost and preview hosts, so
  // those get a host-only cookie.
  const { hostname } = window.location;
  const shared = hostname === "boundpro.app" || hostname.endsWith(".boundpro.app");
  document.cookie = [
    `${CONSENT_KEY}=${value ?? ""}`,
    ...(shared ? ["Domain=.boundpro.app"] : []),
    "Path=/",
    `Max-Age=${value ? COOKIE_MAX_AGE : 0}`,
    "SameSite=Lax",
    "Secure",
  ].join("; ");
}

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
  writeConsentCookie(value);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Cookie-consent gate for Google Analytics. GA4 (which sets cookies) is not
 * mounted until the visitor accepts, so no analytics cookies are set before
 * consent. The choice is stored in localStorage, mirrored to a cookie for the
 * app, and can be reopened from the footer (setConsentChoice(null)). When NEXT_PUBLIC_GA_ID is unset, nothing
 * sets analytics cookies, so neither the banner nor GA is rendered.
 */
export function CookieConsent() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const stored = useSyncExternalStore(subscribe, readConsent, serverConsent);

  // Re-write the cookie on each visit: it covers choices made before the cookie
  // existed, and Safari expires script-set cookies after 7 days.
  useEffect(() => {
    if (stored === "granted" || stored === "denied") writeConsentCookie(stored);
  }, [stored]);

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
