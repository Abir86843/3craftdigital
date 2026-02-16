import type { Metadata } from "next";
import "./globals.css";
import { ConsentAnalytics } from "./components/consent-analytics";
import { ConsentBanner } from "./components/consent-banner";

const orgStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "3Craft Digital",
  url: "https://www.3craftdigital.com",
  description: "Performance marketing agency and ecommerce growth agency focused on paid ads scaling and conversion optimization.",
  sameAs: ["https://www.linkedin.com/company/3craftdigital"],
  areaServed: "Global",
  services: [
    "Performance marketing",
    "Ecommerce growth strategy",
    "Paid ads scaling",
    "Conversion rate optimization"
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.3craftdigital.com"),
  title: {
    default: "3Craft Digital | Performance Marketing Agency for Ecommerce Growth",
    template: "%s | 3Craft Digital"
  },
  description:
    "Performance marketing agency and ecommerce growth agency helping brands scale paid ads profitably with conversion optimization expertise."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgStructuredData)
          }}
        />
        <ConsentAnalytics />
        {children}
        <ConsentBanner />
        <footer>
          © {new Date().getFullYear()} 3Craft Digital · <a href="/legal/privacy-policy">Privacy Policy</a> ·{" "}
          <a href="/legal/terms">Terms</a>
        </footer>
      </body>
    </html>
  );
}
