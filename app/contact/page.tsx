import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Us",
  description: `Tell us about your project. Get in touch with ${site.name} for web, SaaS and API development.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Tell us about your product, timeline and goals. We read every message and reply with next steps."
      />
      <div className="max-w-275 mx-auto px-6 md:px-12 py-16 grid lg:grid-cols-[1fr_320px] gap-12 items-start">
        <Contact />
        <aside className="card rounded-xl p-8 flex flex-col gap-6" style={{ transform: "none" }} aria-label="Contact details">
          <div>
            <h2 className="font-brand text-xs uppercase tracking-[0.18em] mb-2" style={{ color: "var(--text-muted)" }}>Email</h2>
            <a href={`mailto:${site.email}`} className="nav-link text-sm break-all">{site.email}</a>
          </div>
          <div>
            <h2 className="font-brand text-xs uppercase tracking-[0.18em] mb-2" style={{ color: "var(--text-muted)" }}>Location</h2>
            <p className="text-sm" style={{ color: "var(--text-sec)" }}>{site.address.locality}, Pakistan</p>
          </div>
          <div>
            <h2 className="font-brand text-xs uppercase tracking-[0.18em] mb-2" style={{ color: "var(--text-muted)" }}>Response time</h2>
            <p className="text-sm" style={{ color: "var(--text-sec)" }}>We usually reply within one business day.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
