import Link from "next/link";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-4 py-10 px-6 text-center border-t" style={{ borderColor: "var(--border)" }}>
      <Link href="/" aria-label={`${site.name} — home`}><Logo size={34} /></Link>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-6">
          {nav.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="nav-link font-brand text-xs uppercase tracking-widest">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-xs tracking-wide" style={{ color: "var(--text-muted)" }}>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
