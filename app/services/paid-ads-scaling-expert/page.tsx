import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paid Ads Scaling Expert",
  description:
    "Hire a paid ads scaling expert to increase spend confidently with creative testing, audience expansion, and efficiency controls."
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Paid Ads Scaling Expert",
  provider: {
    "@type": "Organization",
    name: "3Craft Digital"
  },
  areaServed: "Global",
  description: "Paid social and search scaling expertise for ecommerce and lead generation brands."
};

export default function PaidAdsScalingExpertPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <h1>Paid Ads Scaling Expert</h1>
      <p>We scale budgets through disciplined experimentation and financial guardrails that protect profitability.</p>
    </main>
  );
}
