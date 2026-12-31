import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BoundPro collects, uses, and protects information from Federal Firearms Licensees who use our bound book software, and from the buyers whose records they keep.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "BoundPro Privacy Policy",
    description: "How BoundPro collects, uses, and protects information.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <article className="blog-post container">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <header>
        <h1>Privacy Policy</h1>
        <div className="blog-meta">Last updated: December 31, 2026</div>
      </header>

      <div className="blog-prose">
        <p>
          This Privacy Policy explains what information BoundPro Software, LLC
          (&ldquo;BoundPro,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects through the website
          at boundpro.app and the application at app.boundpro.app (together, the
          &ldquo;Service&rdquo;), how we use it, and the choices you have. BoundPro is software for
          Federal Firearms Licensees (&ldquo;FFLs&rdquo;) in the United States.
        </p>

        <h2>1. Who this policy covers</h2>
        <ul>
          <li>
            <strong>Customers.</strong> FFLs and their staff who create and use BoundPro accounts.
          </li>
          <li>
            <strong>Buyers and transferees.</strong> People whose information an FFL enters into
            BoundPro, or who complete their part of an ATF Form 4473 through a link or QR code the
            FFL gives them.
          </li>
          <li>
            <strong>Website visitors.</strong> People who browse boundpro.app.
          </li>
        </ul>

        <h2>2. Information we collect</h2>
        <h3>Account information</h3>
        <p>
          Your name, business name, email address, phone number, and password (stored by our
          authentication provider in hashed form). If you invite team members, we collect their
          email addresses.
        </p>
        <h3>FFL business information</h3>
        <p>
          Your license number and type, license expiration date, licensed premises address,
          Special Occupational Tax registration details, and similar information you enter about
          your business.
        </p>
        <h3>Firearm records</h3>
        <p>
          The acquisition and disposition records you keep in the Service: manufacturer, importer,
          model, serial number, type, caliber or gauge, dates, and the names, addresses, and
          license numbers of the people and businesses you acquire firearms from and transfer them
          to. This also includes related records such as NFA items, transfers, trace requests,
          stolen-gun checks, and multiple-sale reports.
        </p>
        <h3>Form 4473 buyer information</h3>
        <p>
          The information a buyer or the FFL enters on ATF Form 4473. This can include the
          buyer&rsquo;s name, address, date and place of birth, physical description,
          government-issued identification details, answers to the form&rsquo;s eligibility
          questions, an optional Social Security number if the buyer chooses to provide one,
          background check results, and the buyer&rsquo;s signature. Completed forms are stored as
          records in the FFL&rsquo;s account.
        </p>
        <h3>Billing information</h3>
        <p>
          Payments are processed by Stripe. Stripe collects your payment card details directly; we
          do not store full card numbers. We keep your subscription plan, billing status, and
          Stripe customer identifiers.
        </p>
        <h3>Usage and device information</h3>
        <p>
          We use Vercel Web Analytics and Speed Insights, and Google Analytics 4, to understand how
          the website and application are used and how they perform: pages viewed, referring page,
          approximate location derived from IP address, browser and device type, and events such as
          clicking a sign-up button. Google Analytics is provided by Google and sets its own
          cookies; it may process this usage data on Google&rsquo;s servers, including in the United
          States. We also record the page and campaign parameters that led to a sign-up, and
          milestones inside the application such as confirming an email address or starting
          checkout. We use this analytics data only in aggregate to measure and improve the Service,
          not for advertising. Our servers and providers keep standard logs.
        </p>
        <h3>Communications</h3>
        <p>What you send us when you email us or ask for support.</p>

        <h2>3. How we use information</h2>
        <ul>
          <li>To provide, maintain, and support the Service.</li>
          <li>To create and secure accounts and authenticate users.</li>
          <li>To process subscriptions and payments.</li>
          <li>
            To send service messages: account confirmation, password reset, compliance reminders
            such as license-expiration and overdue-report alerts, billing notices, and notices
            about changes to the Service.
          </li>
          <li>To understand how the Service is used so we can improve it.</li>
          <li>To detect, investigate, and prevent abuse and security incidents.</li>
          <li>To comply with the law and enforce our <Link href="/terms">Terms of Service</Link>.</li>
        </ul>
        <p>
          We do not use firearm records or Form 4473 buyer information for advertising or
          marketing.
        </p>

        <h2>4. Buyer information is processed on the FFL&rsquo;s behalf</h2>
        <p>
          When an FFL keeps firearm records and Forms 4473 in BoundPro, the FFL decides what is
          collected and why, as federal law requires of licensees. We store and process that
          information on the FFL&rsquo;s behalf and under the FFL&rsquo;s instructions. If you are
          a buyer and want to access or correct your information, contact the FFL you dealt with.
          If you contact us, we will refer your request to that FFL.
        </p>

        <h2>5. How we share information</h2>
        <p>
          <strong>We do not sell personal information, and we do not share it for advertising.</strong>{" "}
          We share information only in these cases:
        </p>
        <ul>
          <li>
            <strong>Service providers</strong> that process information for us:
            <ul>
              <li>Supabase: database, authentication, and file storage</li>
              <li>Stripe: payment processing</li>
              <li>Resend: transactional email delivery</li>
              <li>Vercel: hosting and analytics</li>
              <li>Google: website and product analytics (Google Analytics)</li>
            </ul>
          </li>
          <li>
            <strong>At your direction</strong>, for example when you invite a team member, create
            an API key, or configure a webhook that sends your data to a system you choose.
          </li>
          <li>
            <strong>Legal requirements.</strong> We may disclose information when we believe in
            good faith that the law requires it, such as in response to a valid subpoena, court
            order, or other legal process. Where the law allows, we will tell the affected
            customer first.
          </li>
          <li>
            <strong>Business transfers.</strong> If BoundPro is involved in a merger, acquisition,
            or sale of assets, information may be transferred as part of that transaction, subject
            to this policy.
          </li>
        </ul>

        <h2>6. Retention</h2>
        <ul>
          <li>We keep Customer information for as long as the account exists.</li>
          <li>
            We will not delete a customer&rsquo;s records without at least 60 days&rsquo; notice
            and a way to download an export.
          </li>
          <li>
            FFLs have their own legal duties to retain A&amp;D records and Forms 4473. Each FFL is
            responsible for meeting those duties, including by exporting its records before
            closing an account.
          </li>
        </ul>

        <h2>7. Your choices</h2>
        <ul>
          <li>
            <strong>Access and correction.</strong> Customers can view and update account and
            business information in Settings.
          </li>
          <li>
            <strong>Export.</strong> Customers can export their bound book from the application as
            CSV or PDF.
          </li>
          <li>
            <strong>Deletion.</strong> Customers can ask us to delete their account and data by
            emailing <a href="mailto:hello@boundpro.app">hello@boundpro.app</a>. Because firearm
            records are subject to legal retention requirements, we will confirm the request with
            the account owner before deleting anything, and the FFL remains responsible for
            keeping its own copies of records the law requires it to retain.
          </li>
          <li>
            <strong>Email.</strong> Account, compliance, and billing messages are part of the
            Service and are sent while your account is open.
          </li>
        </ul>
        <p>
          Depending on where you live, you may have additional rights under state privacy law. To
          make a request, email <a href="mailto:hello@boundpro.app">hello@boundpro.app</a>.
        </p>

        <h2>8. Security</h2>
        <p>
          We use technical and organizational measures intended to protect information, including
          encrypted connections to the Service, access controls that limit each account to its own
          records, and a log of changes to records. No system is perfectly secure, and we cannot
          guarantee that information will never be accessed, disclosed, or lost. If we learn of a
          breach that affects your information, we will notify you as the law requires.
        </p>

        <h2>9. Cookies</h2>
        <p>
          The application uses cookies that are necessary to keep you signed in and to complete
          sign-in and password-reset links. The website stores sign-up campaign parameters in your
          browser&rsquo;s session storage for the length of your visit. We also use analytics
          cookies set by Google Analytics to measure how the website and application are used; these
          help us understand traffic and improve the Service. Analytics cookies are set only after
          you accept them in the cookie banner shown on your first visit, and you can change your
          choice at any time using &ldquo;Cookie preferences&rdquo; in the footer. We do not use
          third-party advertising cookies and do not use analytics data for advertising.
        </p>

        <h2>10. Children</h2>
        <p>
          The Service is for businesses and is not directed to children. We do not knowingly
          collect personal information from anyone under 18 outside of records an FFL is legally
          required to keep.
        </p>

        <h2>11. Where information is processed</h2>
        <p>
          BoundPro is offered to businesses in the United States. Information is processed by us
          and by the service providers listed above.
        </p>

        <h2>12. Changes to this policy</h2>
        <p>
          We may update this policy. If we make a material change, we will notify customers by
          email or in the application before it takes effect, and we will update the date at the
          top of this page.
        </p>

        <h2>13. Contact</h2>
        <p>
          Questions or requests about privacy: BoundPro Software, LLC,{" "}
          <a href="mailto:hello@boundpro.app">hello@boundpro.app</a>.
        </p>
      </div>
    </article>
  );
}
