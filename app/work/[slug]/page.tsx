import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CallToAction from "@/components/CallToAction";
import { projects, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.name} — Case Study`, description: project.summary, url: `/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
      { "@type": "ListItem", position: 3, name: project.name, item: `${site.url}/work/${project.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHeader title={project.name} intro={project.summary} />
      <div className="max-w-275 mx-auto px-6 md:px-12 py-12 grid md:grid-cols-[1fr_300px] gap-10 items-start">
        <section aria-labelledby="delivered-heading">
          <h2 id="delivered-heading" className="font-brand text-sm uppercase tracking-[0.18em] mb-6" style={{ color: "var(--text-sec)" }}>
            What we delivered
          </h2>
          <ul className="flex flex-col gap-3">
            {project.delivered.map((d) => (
              <li key={d} className="flex gap-3 leading-relaxed" style={{ color: "var(--text-sec)" }}>
                <span aria-hidden="true" style={{ color: "var(--accent)" }}>▸</span>
                {d}
              </li>
            ))}
          </ul>
        </section>
        <aside className="card rounded-xl p-8" style={{ transform: "none" }} aria-label="Project details">
          <h2 className="font-brand text-xs uppercase tracking-[0.18em] mb-2" style={{ color: "var(--text-muted)" }}>Category</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-sec)" }}>{project.category}</p>
          <h2 className="font-brand text-xs uppercase tracking-[0.18em] mb-3" style={{ color: "var(--text-muted)" }}>Stack</h2>
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <li key={t} className="font-brand text-[0.65rem] px-2.5 py-0.5 rounded-sm" style={{ color: "var(--accent)", background: "rgba(var(--accent-rgb),0.1)" }}>
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <div className="max-w-275 mx-auto px-6 md:px-12 pb-6">
        <Link href="/work" className="nav-link font-brand text-xs uppercase tracking-widest">← All work</Link>
      </div>
      <CallToAction />
    </>
  );
}
