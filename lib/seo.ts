import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata with canonical + OG + Twitter (child openGraph replaces the parent's, so siteName/locale are repeated). */
export function pageMeta({
  title,
  description,
  path,
  images = true,
}: {
  title: string;
  description: string;
  path: string;
  /** Set false when the route has its own opengraph-image / twitter-image files. */
  images?: boolean;
}): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title: full,
      description,
      ...(images ? { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      ...(images ? { images: ["/twitter-image"] } : {}),
    },
  };
}
