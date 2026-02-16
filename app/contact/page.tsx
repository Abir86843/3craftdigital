import Link from "next/link";

export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>
      <p>
        Let&apos;s discuss your growth targets, funnel constraints, and the fastest
        path to results.
      </p>

      <section id="strategy-call">
        <h2>Book a Strategy Call</h2>
        <p>
          Choose a convenient time and we&apos;ll prepare recommendations for your
          specific business goals.
        </p>
        <Link href="mailto:hello@3craftdigital.com?subject=Strategy%20Call%20Request">
          Request a Strategy Call
        </Link>
      </section>

      <section>
        <h2>General Inquiries</h2>
        <p>Email: hello@3craftdigital.com</p>
      </section>
    </>
  );
}
