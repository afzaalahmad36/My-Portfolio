import { notFound } from "next/navigation";
import { renderOg } from "./og";
import { projects, site } from "./site";

type Params = { params: Promise<{ slug: string }> | { slug: string } };

export const caseOgSize = { width: 1200, height: 630 };
export const caseOgContentType = "image/png";

export function caseOgStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Per-project alt text for the generated social image. */
export async function caseOgMetadata({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return [
    {
      id: "card",
      alt: project ? `${project.name} — case study by ${site.name}` : `${site.name} case study`,
      size: caseOgSize,
      contentType: caseOgContentType,
    },
  ];
}

export async function caseOgImage({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return renderOg({ eyebrow: `Case study · ${project.category}`, title: project.name, tags: project.tags });
}
