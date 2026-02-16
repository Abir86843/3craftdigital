import Link from "next/link";

export default function CaseStudiesPage() {
  return (
    <>
      <h1>Case Studies</h1>
      <p>
        See how strategy-led execution helped clients grow pipeline and revenue.
      </p>

      <section>
        <h2>B2B SaaS Demand Generation</h2>
        <p>
          Repositioned messaging and rebuilt demo funnel to grow qualified
          meetings by 42%.
        </p>
      </section>

      <section>
        <h2>Ecommerce Conversion Recovery</h2>
        <p>
          Improved checkout flow and lifecycle campaigns to increase blended
          ROAS by 31%.
        </p>
      </section>

      <section>
        <h2>Professional Services Pipeline</h2>
        <p>
          Launched thought leadership and lead qualification workflows to 2.4x
          inbound SQL volume.
        </p>
      </section>

      <section>
        <h2>Discuss Your Growth Opportunity</h2>
        <p>
          Share your current goals and challenges, and we&apos;ll map a strategic
          path forward.
        </p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
