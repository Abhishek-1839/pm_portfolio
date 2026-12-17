import Link from "next/link";
import { profile } from "@/lib/content";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const initials = profile.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("");

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${profile.name}, home`}>
          <span className="brand-mark" aria-hidden="true">
            {initials}
          </span>
          <span className="brand-name">{profile.name}</span>
        </Link>
        <nav aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
