import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Service terms including data usage expectations, cookie notices, and no-earnings-guarantee disclaimer."
};

export default function TermsPage() {
  return (
    <main>
      <h1>Terms and Conditions</h1>
      <h2>Data and Cookie Notice</h2>
      <p>
        By using this website, you acknowledge that strictly necessary cookies may be used for core functionality, while optional
        analytics cookies require your consent.
      </p>
      <h2>No Earnings Guarantees</h2>
      <p>
        Marketing outcomes vary by industry, product, economics, and execution. We provide strategy and implementation services,
        but we do not guarantee specific revenue, ROAS, profit, or business growth results.
      </p>
      <h2>Service Information</h2>
      <p>All case studies and projections are illustrative and should not be interpreted as guaranteed future performance.</p>
    </main>
  );
}
