import Link from "next/link";

export default function CookiePolicyPage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p>This policy explains how cookies and similar technologies are used.</p>

      <section>
        <h2>Types of Cookies</h2>
        <p>
          We use essential and analytics cookies to support performance,
          functionality, and user insights.
        </p>
      </section>

      <section>
        <h2>Cookie Controls</h2>
        <p>
          You can manage cookie preferences in your browser settings at any
          time.
        </p>
      </section>

      <section>
        <h2>Need Help?</h2>
        <p>Contact our team with any questions regarding cookie usage.</p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
