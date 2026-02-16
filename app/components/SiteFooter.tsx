import Link from "next/link";

const keyPages = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const legalPages = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/refund-policy", label: "Refund Policy" },
];

export default function SiteFooter() {
  return (
    <footer>
      <section aria-label="Footer navigation">
        <h2>Explore</h2>
        <ul>
          {keyPages.map((page) => (
            <li key={page.href}>
              <Link href={page.href}>{page.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Legal links">
        <h2>Legal</h2>
        <ul>
          {legalPages.map((page) => (
            <li key={page.href}>
              <Link href={page.href}>{page.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Ready to grow?</h2>
        <p>Schedule a strategy call and get a practical growth roadmap.</p>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </section>
    </footer>
  );
}
