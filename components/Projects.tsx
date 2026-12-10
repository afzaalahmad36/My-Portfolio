import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/site";

export default function Projects({ asPage = false, limit }: { asPage?: boolean; limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <section aria-labelledby="work-heading" className="max-w-275 mx-auto px-6 md:px-12 py-20">
      {!asPage && <SectionHeading><span id="work-heading">Selected work</span></SectionHeading>}
      <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))" }}>
        {list.map((p, i) => (
          <article key={p.name} className="card reveal relative grid p-8 rounded-xl" style={{ ["--i" as string]: i, gridRow: "span 3", gridTemplateRows: "subgrid", rowGap: "1rem" }}>
            <h3 className="font-brand font-bold text-[1.05rem]" style={{ color: "var(--text-primary)" }}>
              <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">
                {p.name}
              </Link>
            </h3>
            <p className="text-[0.88rem] leading-relaxed" style={{ color: "var(--text-sec)" }}>
              {p.desc}
            </p>
            <ul className="flex flex-wrap content-start gap-1.5" aria-label="Technologies">
              {p.tags.map((t) => (
                <li
                  key={t}
                  className="font-brand text-[0.65rem] px-2.5 py-0.5 rounded-sm tracking-wide"
                  style={{ color: "var(--accent)", background: "rgba(var(--accent-rgb),0.1)" }}
                >
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
