"use client";

import { setConsentChoice } from "@/components/CookieConsent";

/** Footer control that reopens the cookie-consent banner so a visitor can
 * change their analytics choice. Rendered only when GA is configured. */
export function CookiePreferencesLink() {
  return (
    <button
      type="button"
      className="footer-linklike"
      onClick={() => setConsentChoice(null)}
    >
      Cookie preferences
    </button>
  );
}
