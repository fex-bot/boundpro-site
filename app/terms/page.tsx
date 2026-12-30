import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of BoundPro, the electronic A&D bound book and Form 4473 software for Federal Firearms Licensees.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "BoundPro Terms of Service",
    description: "The terms that govern your use of BoundPro.",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <article className="blog-post container">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <header>
        <h1>Terms of Service</h1>
        <div className="blog-meta">Last updated: December 30, 2026</div>
      </header>

      <div className="blog-prose">
        <p>
          These Terms of Service (the &ldquo;Terms&rdquo;) are an agreement between BoundPro
          Software, LLC (&ldquo;BoundPro,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) and the
          business or person who creates a BoundPro account (&ldquo;you&rdquo;). They cover the
          BoundPro website at boundpro.app and the BoundPro application at app.boundpro.app
          (together, the &ldquo;Service&rdquo;). By creating an account or using the Service, you
          agree to these Terms. If you are using the Service for a business, you confirm that you
          have authority to accept these Terms for that business.
        </p>

        <h2>1. The Service</h2>
        <p>
          BoundPro is software for Federal Firearms Licensees (&ldquo;FFLs&rdquo;) in the United
          States. It provides an electronic Acquisition and Disposition (A&amp;D) bound book,
          electronic ATF Form 4473 completion and storage, and related recordkeeping, reporting,
          and export tools. We may add, change, or remove features over time.
        </p>

        <h2>2. Your account</h2>
        <ul>
          <li>You must give accurate information when you sign up and keep it current.</li>
          <li>
            You are responsible for your password, for everyone you give access to your account,
            and for all activity that happens under it.
          </li>
          <li>
            Tell us promptly at <a href="mailto:hello@boundpro.app">hello@boundpro.app</a> if you
            believe your account has been accessed without your permission.
          </li>
        </ul>

        <h2>3. Free trial</h2>
        <p>
          New accounts start with a 14-day free trial. No credit card is required to start the
          trial. When the trial ends, your account is paused until you choose a paid plan. While
          paused you cannot add new entries. Your records are not deleted because a trial ended.
        </p>

        <h2>4. Subscriptions, billing, and cancellation</h2>
        <ul>
          <li>
            Paid plans are monthly subscriptions. Current plans and prices are listed on our{" "}
            <Link href="/pricing">pricing page</Link>. Prices are in US dollars.
          </li>
          <li>
            Payments are processed by Stripe. Billing starts on the day you complete checkout, and
            your subscription renews each month until you cancel. You authorize us, through
            Stripe, to charge your payment method for each billing period.
          </li>
          <li>
            You can cancel at any time from Settings → Billing in the application. We do not
            charge per-transaction or per-Form-4473 fees.
          </li>
          <li>
            If a payment fails, access to the Service may be paused until the payment method is
            updated.
          </li>
          <li>
            Except where the law requires otherwise, payments already made are not refundable.
          </li>
          <li>
            We may change our prices. If a price change affects your subscription, we will notify
            you by email before it takes effect, and you can cancel before then.
          </li>
        </ul>

        <h2>5. Your data</h2>
        <p>
          You own the records and other content you put into the Service (&ldquo;Customer
          Data&rdquo;). You give us permission to host, store, process, and display Customer Data
          only as needed to provide and support the Service. Our{" "}
          <Link href="/privacy">Privacy Policy</Link> explains how we handle personal information.
        </p>
        <ul>
          <li>You can export your bound book from the application as CSV or PDF.</li>
          <li>
            We will not delete your Customer Data without at least 60 days&rsquo; notice and a way
            to download an export.
          </li>
          <li>
            You are responsible for having the right to enter the information you put into the
            Service, including information about your customers.
          </li>
        </ul>

        <h2>6. Your compliance responsibilities</h2>
        <p>
          BoundPro is a recordkeeping tool. It does not replace your own obligations as a
          licensee.
        </p>
        <ul>
          <li>
            You remain solely responsible for the accuracy, completeness, and timeliness of your
            A&amp;D records, Forms 4473, background check records, multiple-sale reports, and every
            other record or filing that federal, state, or local law requires of you.
          </li>
          <li>
            You are responsible for confirming that your use of an electronic bound book and
            electronic Form 4473 meets the requirements that apply to your license, including any
            ATF rulings, variances, and record-retention rules.
          </li>
          <li>
            Alerts, reminders, calculations, and reports in the Service are aids. They may not
            catch every situation, and you should not rely on them as your only control.
          </li>
          <li>
            BoundPro is not affiliated with, endorsed by, or approved by the Bureau of Alcohol,
            Tobacco, Firearms and Explosives (ATF) or any other government agency.
          </li>
          <li>
            Nothing in the Service or on our website is legal advice. Talk to a qualified attorney
            or your ATF Industry Operations Investigator about your specific obligations.
          </li>
        </ul>

        <h2>7. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>use the Service for anything unlawful, or to record transactions you know to be unlawful;</li>
          <li>enter information you know to be false;</li>
          <li>try to access another customer&rsquo;s account or data;</li>
          <li>probe, scan, or test the Service for vulnerabilities without our written permission, or interfere with its operation;</li>
          <li>copy, resell, or reverse engineer the Service, except where the law allows it despite this restriction;</li>
          <li>use the API or automated tools in a way that places an unreasonable load on the Service.</li>
        </ul>

        <h2>8. Third-party services</h2>
        <p>
          The Service relies on third-party providers, including Supabase (database,
          authentication, and file storage), Stripe (payments), Resend (transactional email), and
          Vercel (hosting and analytics). The Service may also link to government websites and
          other resources we do not control. We are not responsible for third-party websites or
          services.
        </p>

        <h2>9. Our intellectual property</h2>
        <p>
          We own the Service, including its software, design, and branding. These Terms give you a
          limited, non-exclusive, non-transferable right to use the Service for your own business
          while your account is in good standing. If you send us feedback, we may use it without
          obligation to you.
        </p>

        <h2>10. Suspension and termination</h2>
        <ul>
          <li>You may stop using the Service and cancel at any time.</li>
          <li>
            We may suspend or close an account that violates these Terms, that creates a security
            or legal risk, or that has unpaid amounts. Where it is reasonable to do so, we will
            give you notice and a chance to fix the problem first.
          </li>
          <li>
            If your account is closed, the data commitments in section 5 continue to apply. You
            are responsible for exporting and retaining your records for as long as the law
            requires you to keep them.
          </li>
        </ul>

        <h2>11. Disclaimers</h2>
        <p>
          The Service is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; To the
          fullest extent the law allows, we disclaim all warranties, express or implied, including
          warranties of merchantability, fitness for a particular purpose, and non-infringement. We
          do not warrant that the Service will be uninterrupted or error-free, or that using it
          will ensure that you pass an inspection or comply with any law.
        </p>

        <h2>12. Limitation of liability</h2>
        <p>
          To the fullest extent the law allows, BoundPro will not be liable for indirect,
          incidental, special, consequential, or punitive damages, or for lost profits, lost
          revenue, license actions, fines, or penalties, arising from or related to the Service or
          these Terms. Our total liability for all claims related to the Service or these Terms
          will not exceed the amount you paid us for the Service in the 12 months before the event
          that gave rise to the claim. Some jurisdictions do not allow certain limitations, so
          parts of this section may not apply to you.
        </p>

        <h2>13. Indemnification</h2>
        <p>
          You agree to defend and indemnify BoundPro against third-party claims, and related costs
          and reasonable attorneys&rsquo; fees, that arise from your Customer Data, your violation
          of these Terms, or your violation of any law, including firearms laws and regulations.
        </p>

        <h2>14. Changes to these Terms</h2>
        <p>
          We may update these Terms. If we make a material change, we will notify you by email or
          in the application before the change takes effect. If you keep using the Service after
          the change takes effect, you accept the updated Terms.
        </p>

        <h2>15. Governing law</h2>
        <p>
          These Terms are governed by the laws of the state in which BoundPro Software, LLC is
          organized, without regard to its conflict-of-laws rules. Disputes will be brought in the
          state or federal courts located in that state, and both of us consent to those courts.
        </p>

        <h2>16. General</h2>
        <p>
          These Terms, together with the Privacy Policy, are the entire agreement between us about
          the Service. If any part of these Terms is found unenforceable, the rest stays in
          effect. You may not assign these Terms without our consent; we may assign them as part of
          a merger, acquisition, or sale of our business. Our not enforcing a provision is not a
          waiver of it.
        </p>

        <h2>17. Contact</h2>
        <p>
          Questions about these Terms: BoundPro Software, LLC,{" "}
          <a href="mailto:hello@boundpro.app">hello@boundpro.app</a>.
        </p>
      </div>
    </article>
  );
}
