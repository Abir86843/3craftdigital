import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance Marketing Agency",
  description:
    "Performance marketing agency driving measurable ecommerce growth through paid media, creative testing, and conversion optimization."
};

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <h1>Performance Marketing Agency for Ecommerce Growth</h1>
        <p>
          We help direct-to-consumer brands scale with full-funnel paid acquisition and ongoing conversion optimization.
        </p>
        <Image
          src="/images/dashboard-preview.svg"
          alt="Performance dashboard preview"
          width={960}
          height={540}
          priority
          sizes="(max-width: 768px) 100vw, 960px"
        />
      </section>

      <section>
        <h2>Core Services</h2>
        <div className="card-grid">
          <article className="card">
            <h3>Performance Marketing Agency</h3>
            <p>Strategy and execution to improve MER, CAC, and blended ROAS.</p>
            <Link href="/services/performance-marketing-agency">Learn more</Link>
          </article>
          <article className="card">
            <h3>Ecommerce Growth Agency</h3>
            <p>Growth frameworks aligned to catalog, offer, and retention lifecycle.</p>
            <Link href="/services/ecommerce-growth-agency">Learn more</Link>
          </article>
          <article className="card">
            <h3>Paid Ads Scaling Expert</h3>
            <p>Rapid testing and budget scaling with guardrails for efficiency.</p>
            <Link href="/services/paid-ads-scaling-expert">Learn more</Link>
          </article>
          <article className="card">
            <h3>Conversion Optimization Agency</h3>
            <p>Continuous CRO programs across landing pages, checkout, and UX.</p>
            <Link href="/services/conversion-optimization-agency">Learn more</Link>
          </article>
        </div>
      </section>
    </main>
  );
}
