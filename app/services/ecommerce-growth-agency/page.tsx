import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ecommerce Growth Agency Services",
  description:
    "Work with an ecommerce growth agency that aligns acquisition, conversion rate optimization, and retention for sustainable growth."
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Ecommerce Growth Agency",
  provider: {
    "@type": "Organization",
    name: "3Craft Digital"
  },
  areaServed: "Global",
  description: "Integrated growth planning for ecommerce brands across paid media and onsite conversion."
};

export default function EcommerceGrowthAgencyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <h1>Ecommerce Growth Agency</h1>
      <p>Our ecommerce growth team connects offer strategy, media buying, and funnel optimization to maximize lifetime value.</p>
    </main>
  );
}
