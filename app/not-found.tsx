import type { Metadata } from "next";
import Link from "next/link";
import GridBackdrop from "@/components/GridBackdrop";
import { nav } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center">
      <GridBackdrop />
      <div className="relative max-w-275 mx-auto w-full px-6 md:px-12">
        <p className="font-brand text-sm mb-3" style={{ color: "var(--accent)" }}>404</p>
        <h1 className="font-brand font-bold text-4xl mb-4" style={{ color: "var(--text-primary)" }}>Page not found</h1>
        <p className="mb-8" style={{ color: "var(--text-sec)" }}>The page you are looking for doesn&apos;t exist or has moved.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/" className="btn-outline">Back home</Link>
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className="btn-outline" style={{ borderColor: "var(--border-str)", color: "var(--text-sec)" }}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
