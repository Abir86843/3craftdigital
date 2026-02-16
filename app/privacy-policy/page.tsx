import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>We explain what information we collect and how it is used.</p>

      <section>
        <h2>Information We Collect</h2>
        <p>
          We may collect contact details and usage analytics required to deliver
          our services and improve site experience.
        </p>
      </section>

      <section>
        <h2>How We Use Information</h2>
        <p>
          Data is used for communication, service delivery, and performance
          reporting.
        </p>
      </section>

      <section>
        <h2>Questions About Privacy</h2>
        <p>Contact us to discuss privacy or data handling questions.</p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
