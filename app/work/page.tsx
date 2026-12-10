import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import CallToAction from "@/components/CallToAction";

export const metadata: Metadata = {
  title: "Our Work — SaaS, Dashboards & Map Apps",
  description:
    "Selected projects: a multi-tenant SaaS website builder, a machine production management system and a NestJS map-based application.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Selected work"
        intro="A look at the platforms, dashboards and APIs we have designed and shipped."
      />
      <Projects asPage />
      <Experience />
      <CallToAction />
    </>
  );
}
