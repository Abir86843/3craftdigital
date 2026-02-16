import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section>
        <h1>Grow Revenue with Better Strategy, Systems, and Execution</h1>
        <p>
          3Craft Digital helps ambitious teams move from inconsistent marketing
          to predictable growth.
        </p>
        <Link href="/contact#strategy-call">Book Your Strategy Call</Link>
      </section>

      <section>
        <h2>The Problem: Marketing Is Busy, but Growth Is Stalled</h2>
        <p>
          Most teams are running campaigns, publishing content, and testing
          channels, yet pipeline quality and conversion rates stay flat.
        </p>
      </section>

      <section>
        <h2>The Solution: Audit, Build, Scale</h2>
        <article>
          <h3>Audit</h3>
          <p>
            We diagnose performance blockers across positioning, funnel, and
            measurement.
          </p>
        </article>
        <article>
          <h3>Build</h3>
          <p>
            We launch focused systems for demand generation, conversion, and
            retention.
          </p>
        </article>
        <article>
          <h3>Scale</h3>
          <p>
            We optimize channels and workflows so growth compounds with less
            operational drag.
          </p>
        </article>
      </section>

      <section>
        <h2>Services Snapshot</h2>
        <article>
          <h3>Growth Strategy</h3>
          <p>Roadmaps and priorities tailored to your revenue goals.</p>
        </article>
        <article>
          <h3>Website + Funnel Optimization</h3>
          <p>Conversion-first user journeys backed by testing.</p>
        </article>
        <article>
          <h3>Performance Marketing</h3>
          <p>Paid and organic channel execution that improves CAC efficiency.</p>
        </article>
        <Link href="/services">See Full Services</Link>
      </section>

      <section>
        <h2>Case Study Highlights</h2>
        <ul>
          <li>B2B SaaS: 42% lift in qualified demos in 90 days.</li>
          <li>Ecommerce: 31% increase in blended ROAS after funnel redesign.</li>
          <li>Professional Services: 2.4x increase in inbound SQLs.</li>
        </ul>
        <Link href="/case-studies">Explore Case Studies</Link>
      </section>

      <section>
        <h2>Testimonials</h2>
        <blockquote>
          "3Craft helped us simplify our message and double high-intent leads."
        </blockquote>
        <p>- VP Marketing, B2B SaaS Company</p>
        <blockquote>
          "Their team is strategic and execution-focused. We saw momentum fast."
        </blockquote>
        <p>- Founder, DTC Brand</p>
      </section>

      <section>
        <h2>Frequently Asked Questions</h2>
        <h3>How quickly can we start?</h3>
        <p>Most engagements begin within two weeks of the strategy call.</p>
        <h3>Do you work with in-house teams?</h3>
        <p>
          Yes. We embed with internal stakeholders and transfer knowledge while
          we build.
        </p>
        <h3>What does success look like?</h3>
        <p>
          We align on pipeline, conversion, and customer value metrics from day
          one.
        </p>
      </section>

      <section>
        <h2>Ready for Predictable Growth?</h2>
        <p>
          Get a tailored plan for your next growth stage with a 45-minute
          strategy session.
        </p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
