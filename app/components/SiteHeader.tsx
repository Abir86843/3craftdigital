import Link from "next/link";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header>
      <nav aria-label="Primary navigation">
        <Link href="/" aria-label="3Craft Digital home">
          3Craft Digital
        </Link>
        <ul>
          {primaryLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <Link href="/contact#strategy-call">Book a Strategy Call</Link>
      </nav>
    </header>
  );
}
