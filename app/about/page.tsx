import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <h1>About 3Craft Digital</h1>
      <p>
        We are a strategic growth partner focused on helping teams turn complex
        marketing activity into measurable business outcomes.
      </p>

      <section>
        <h2>Our Approach</h2>
        <p>
          We combine clear strategy, operational discipline, and rapid testing
          to create sustainable growth systems.
        </p>
      </section>

      <section>
        <h2>Who We Work With</h2>
        <p>
          We support B2B, SaaS, ecommerce, and service businesses that want to
          scale with stronger fundamentals.
        </p>
      </section>

      <section>
        <h2>Work With Us</h2>
        <p>
          If you need a growth partner who can diagnose, build, and scale,
          let&apos;s start with a strategy conversation.
        </p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
