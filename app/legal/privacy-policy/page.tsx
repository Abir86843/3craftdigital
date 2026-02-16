import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "GDPR-aligned privacy policy detailing analytics, cookie usage, lawful basis, and data subject rights."
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <h1>Privacy Policy</h1>
      <p>
        We process personal data according to GDPR principles of lawfulness, fairness, and transparency. Data may include contact
        details, browser metadata, and website interaction events.
      </p>
      <h2>Analytics and Cookies</h2>
      <p>
        Non-essential cookies for Google Analytics and Meta Pixel are loaded only after consent. You can decline tracking cookies,
        and essential website functionality remains available.
      </p>
      <h2>How We Use Data</h2>
      <p>
        We use data to respond to inquiries, improve website performance, and evaluate marketing effectiveness. We do not sell
        personal data.
      </p>
      <h2>Data Subject Rights</h2>
      <p>
        You may request access, correction, deletion, restriction, portability, or objection by contacting our privacy team.
      </p>
    </main>
  );
}
