import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/site";

export default function Experience() {
  return (
    <section aria-labelledby="experience-heading" className="max-w-275 mx-auto px-6 md:px-12 py-16">
      <SectionHeading><span id="experience-heading">Track record</span></SectionHeading>
      <ol className="relative flex flex-col gap-6 pl-8 border-l" style={{ borderColor: "var(--border-str)" }}>
        {experience.map((e, i) => (
          <li key={e.company} className="reveal relative" style={{ ["--i" as string]: i }}>
            <span
              aria-hidden="true"
              className="absolute -left-10.5 top-1.5 w-3 h-3 rounded-full"
              style={{ background: "var(--accent)", boxShadow: "0 0 0 4px var(--bg)" }}
            />
            <p className="font-brand text-[0.7rem] tracking-wide mb-1" style={{ color: "var(--text-muted)" }}>
              {e.period}
            </p>
            <h3 className="text-base" style={{ color: "var(--text-primary)" }}>
              {e.company}: <strong className="font-bold">{e.role}</strong>
            </h3>
            <p className="text-[0.9rem] leading-relaxed mt-2 max-w-160" style={{ color: "var(--text-sec)" }}>
              {e.desc}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
