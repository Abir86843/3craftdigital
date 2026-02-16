import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance Marketing Agency Services",
  description:
    "Partner with a performance marketing agency focused on profitable paid media strategy, creative iteration, and full-funnel attribution."
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Performance Marketing Agency",
  provider: {
    "@type": "Organization",
    name: "3Craft Digital"
  },
  areaServed: "Global",
  description: "Paid media strategy and channel optimization designed for profitable growth."
};

export default function PerformanceMarketingAgencyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <h1>Performance Marketing Agency</h1>
      <p>
        We build channel strategy, ad account architecture, and creative testing systems that improve contribution margin while
        scaling spend.
      </p>
    </main>
  );
}
