import SectionHeading from "./SectionHeading";
import { skills } from "@/lib/site";

export default function Skills() {
  return (
    <section aria-labelledby="stack-heading" className="max-w-275 mx-auto px-6 md:px-12 py-20">
      <SectionHeading><span id="stack-heading">Technologies we build with</span></SectionHeading>
      <ul className="flex flex-wrap gap-4">
        {skills.map((s, i) => (
          <li
            key={s.name}
            className="card reveal flex flex-col items-center gap-2 px-6 py-5 min-w-22.5 rounded-lg"
            style={{ ["--i" as string]: i }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.logo} alt="" width={48} height={48} loading="lazy" decoding="async" className={`object-contain${s.invertOnDark ? " logo-invert-dark" : ""}`} />
            <span className="font-brand text-[0.68rem] tracking-wide" style={{ color: "var(--text-sec)" }}>
              {s.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
