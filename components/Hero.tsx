import Link from "next/link";
import HireButton from "./HireButton";
import GridBackdrop from "./GridBackdrop";
import { site } from "@/lib/site";

const code = [
  ["const ", "product", " = await ", "qunatelyx", ".build({"],
  ["  stack: [", '"Next.js", "NestJS", "MongoDB"', "],"],
  ["  scale: ", '"multi-tenant"', ","],
  ["  ship:  ", '"production-ready"', ","],
  ["});"],
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20">
      <GridBackdrop />
      <div className="relative max-w-275 mx-auto w-full px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-brand text-sm mb-4 reveal" style={{ color: "var(--accent)" }}>
            {site.name}
          </p>
          <h1
            className="font-brand font-bold leading-tight mb-6 reveal"
            style={{ fontSize: "clamp(1.8rem,3.6vw,2.6rem)", color: "var(--text-primary)", ["--i" as string]: 1 }}
          >
            Custom software, SaaS &amp; web application development
          </h1>
          <p className="text-base leading-relaxed mb-10 max-w-125 reveal" style={{ color: "var(--text-sec)", ["--i" as string]: 2 }}>
            We design and build scalable products with React, Next.js, Node.js,
            NestJS and MongoDB — from SaaS platforms to role-based systems and
            API-driven solutions.
          </p>
          <div className="flex flex-wrap gap-4 reveal" style={{ ["--i" as string]: 3 }}>
            <Link href="/contact" className="btn-outline">Start a project</Link>
            <Link href="/work" className="btn-outline" style={{ borderColor: "var(--border-str)", color: "var(--text-sec)" }}>
              See our work
            </Link>
            <HireButton />
          </div>
        </div>

        {/* Decorative code window */}
        <div
          aria-hidden="true"
          className="reveal rounded-xl overflow-hidden"
          style={{
            ["--i" as string]: 3,
            background: "var(--bg-card)",
            border: "1px solid var(--border-str)",
            boxShadow: "0 24px 60px var(--shadow)",
          }}
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <span key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
            ))}
            <span className="font-brand text-[0.65rem] ml-3" style={{ color: "var(--text-muted)" }}>
              build.ts
            </span>
          </div>
          <pre className="font-brand text-[0.66rem] sm:text-[0.78rem] leading-7 p-4 sm:p-6 overflow-x-auto" style={{ color: "var(--text-sec)" }}>
            {code.map((line, i) => (
              <div key={i}>
                {line.map((part, j) => (
                  <span key={j} style={{ color: j % 2 === 1 ? "var(--accent)" : undefined }}>
                    {part}
                  </span>
                ))}
              </div>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}
