import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conversion Optimization Agency",
  description:
    "Conversion optimization agency services including UX analysis, experiment roadmaps, and checkout improvements for higher CVR."
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Conversion Optimization Agency",
  provider: {
    "@type": "Organization",
    name: "3Craft Digital"
  },
  areaServed: "Global",
  description: "Data-informed conversion optimization programs for ecommerce websites and landing pages."
};

export default function ConversionOptimizationAgencyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <h1>Conversion Optimization Agency</h1>
      <p>From hypothesis generation to experiment analysis, we run structured CRO programs that increase revenue per visitor.</p>
    </main>
  );
}
