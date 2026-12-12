import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/site";

// Set at build/deploy time; pages are static so this is when content last shipped.
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.8 },
    { path: "/work", priority: 0.8 },
    ...projects.map((p) => ({ path: `/work/${p.slug}`, priority: 0.7 })),
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
  ];
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified,
    changeFrequency: r.path === "" || r.path === "/work" ? "weekly" : "monthly",
    priority: r.priority,
  }));
}
