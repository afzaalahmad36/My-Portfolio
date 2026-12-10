import SectionHeading from "./SectionHeading";
import { services } from "@/lib/site";

export default function Services({ asPage = false }: { asPage?: boolean }) {
  return (
    <section aria-labelledby="services-heading" className="max-w-275 mx-auto px-6 md:px-12 py-20">
      {!asPage && <SectionHeading><span id="services-heading">What we build</span></SectionHeading>}
      <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))" }}>
        {services.map((s, i) => (
          <article key={s.name} className="card reveal grid p-8 rounded-xl" style={{ ["--i" as string]: i, gridRow: "span 2", gridTemplateRows: "subgrid", rowGap: "0.75rem" }}>
            <h3 className="font-brand font-bold text-[1.05rem]" style={{ color: "var(--text-primary)" }}>
              {s.name}
            </h3>
            <p className="text-[0.88rem] leading-relaxed" style={{ color: "var(--text-sec)" }}>
              {s.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
