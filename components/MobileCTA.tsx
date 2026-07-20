/** Sticky bottom call-to-action bar, shown on small screens only (see .mobile-cta in globals.css). */
export function MobileCTA() {
  return (
    <div className="mobile-cta" aria-label="Start a free trial">
      <div className="mobile-cta-copy">
        <strong>Start free — no credit card</strong>
        <span>14-day trial · Cancel anytime</span>
      </div>
      <a href="https://app.boundpro.app/signup" className="btn btn-amber">
        Start trial
      </a>
    </div>
  );
}
