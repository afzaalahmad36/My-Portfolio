import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "Services — Web, SaaS & API Development",
  description:
    "Custom web applications, SaaS platforms, backend APIs, dashboards and cloud deployment built with React, Next.js, Node.js and NestJS.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Software development services"
        intro="From first prototype to production, we build web applications, SaaS platforms and APIs that scale."
      />
      <Services asPage />
      <CallToAction />
    </>
  );
}
