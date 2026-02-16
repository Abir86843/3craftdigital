import Link from "next/link";

export default function RefundPolicyPage() {
  return (
    <>
      <h1>Refund Policy</h1>
      <p>This policy outlines refund conditions for 3Craft Digital services.</p>

      <section>
        <h2>Project-Based Work</h2>
        <p>
          Refund eligibility for project engagements depends on milestones,
          completed work, and contract terms.
        </p>
      </section>

      <section>
        <h2>Retainer Services</h2>
        <p>
          Monthly retainers are billed for reserved capacity and are generally
          non-refundable after service periods begin.
        </p>
      </section>

      <section>
        <h2>Discuss Your Agreement</h2>
        <p>
          If you have billing concerns, contact us so we can review your
          engagement details.
        </p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </>
  );
}
