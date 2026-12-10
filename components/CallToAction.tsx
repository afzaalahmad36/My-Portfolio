import Link from "next/link";
import GridBackdrop from "./GridBackdrop";

export default function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="relative py-28">
      <GridBackdrop both />
      <div className="relative max-w-275 mx-auto px-6 md:px-12">
        <h2 id="cta-heading" className="font-brand font-bold text-2xl mb-4" style={{ color: "var(--text-primary)" }}>
          Have a product in mind?
        </h2>
        <p className="mb-8 max-w-145 leading-relaxed" style={{ color: "var(--text-sec)" }}>
          Tell us what you&apos;re building and we&apos;ll get back to you with a plan.
        </p>
        <Link href="/contact" className="btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
