import Link from "next/link";

export default function ServicesPage() {
  return (
    <>
      <h1>Services</h1>
      <p>
        We provide practical growth services designed to improve demand,
        conversion, and retention.
      </p>

      <section>
        <h2>Growth Strategy</h2>
        <p>
          Market positioning, offer design, and quarterly planning aligned to
          revenue outcomes.
        </p>
      </section>

      <section>
        <h2>Funnel and Website Optimization</h2>
        <p>
          Customer journey mapping, page optimization, and experimentation that
          increases conversion quality.
        </p>
      </section>

      <section>
        <h2>Acquisition and Scaling</h2>
        <p>
          Multi-channel programs, analytics instrumentation, and optimization
          loops for efficient growth.
        </p>
      </section>

      <section>
        <h2>Next Step</h2>
        <p>Book a strategy call to map the right service mix for your goals.</p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
