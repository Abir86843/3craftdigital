import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p>These terms describe expectations for using our website and services.</p>

      <section>
        <h2>Service Scope</h2>
        <p>
          Engagement details, deliverables, and timelines are defined in signed
          project agreements.
        </p>
      </section>

      <section>
        <h2>User Responsibilities</h2>
        <p>
          Users agree to provide accurate information and use the website in
          compliance with applicable laws.
        </p>
      </section>

      <section>
        <h2>Need Clarification?</h2>
        <p>Reach out and we&apos;ll guide you through any terms-related questions.</p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
