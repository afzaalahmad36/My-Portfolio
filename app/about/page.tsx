import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import CallToAction from "@/components/CallToAction";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description: `Learn about ${site.name}, a software team in ${site.address.locality}, Pakistan building scalable web applications and SaaS products.`,
  path: "/about",
});

// TODO: replace with the real company story, team and values.
const steps = [
  { n: "01", name: "Discover", desc: "We start with your users and goals, then agree on scope, milestones and a clear definition of done." },
  { n: "02", name: "Build", desc: "Typed, tested, maintainable code shipped in small increments you can review every week." },
  { n: "03", name: "Ship & support", desc: "Production-ready deployment, monitoring and ongoing improvements after launch." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={`About ${site.name}`}
        intro={`${site.name} is a software team based in ${site.address.locality}, Pakistan, building scalable web applications, SaaS platforms and API-driven systems.`}
      />
      <section aria-labelledby="process-heading" className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <SectionHeading><span id="process-heading">How we work</span></SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <article key={s.n} className="card reveal rounded-xl p-8" style={{ ["--i" as string]: i }}>
              <p className="font-brand text-sm mb-3" style={{ color: "var(--accent)" }}>{s.n}</p>
              <h3 className="font-brand font-bold text-[1.05rem] mb-3" style={{ color: "var(--text-primary)" }}>{s.name}</h3>
              <p className="text-[0.88rem] leading-relaxed" style={{ color: "var(--text-sec)" }}>{s.desc}</p>
            </article>
          ))}
        </div>
      </section>
      <Experience />
      <Skills />
      <CallToAction />
    </>
  );
}
