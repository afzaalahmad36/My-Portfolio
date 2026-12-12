import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import CallToAction from "@/components/CallToAction";
import { services, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Services — Web, SaaS & API Development",
  description:
    "Custom web applications, SaaS platforms, backend APIs, dashboards and cloud deployment built with React, Next.js, Node.js and NestJS.",
  path: "/services",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${site.name} services`,
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "Service", name: s.name, description: s.desc, provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: site.url } },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        title="Software development services"
        intro="From first prototype to production, we build web applications, SaaS platforms and APIs that scale."
      />
      <Services asPage />
      <CallToAction />
    </>
  );
}
