"use client";
import { useEffect, useRef } from "react";

const projects = [
  {
    name: "SaaS Website Builder Platform",
    desc: "A scalable multi-tenant SaaS platform for dynamic website generation, with a role-based admin panel, framework and theme presets, domain/DNS management, and AWS S3-backed media storage.",
    tags: [
      "Next.js",
      "React",
      "Vue.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS-S3",
    ],
  },
  {
    name: "Machine Production Management System",
    desc: "A full-stack system to manage machine production data and factory workflows, with real-time analytics dashboards and reporting.",
    tags: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "Map-Based Application",
    desc: "A NestJS backend integrating map libraries and geolocation APIs, built with a modular architecture following NestJS best practices.",
    tags: ["NestJS", "Node.js", "TypeScript"],
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = ref.current?.querySelectorAll<HTMLElement>(".proj-card");
    if (!cards) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const i = parseInt(el.dataset.index ?? "0");
            setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, i * 80);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.08 },
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="work" className="max-w-275 mx-auto px-6 md:px-12 py-24">
      <h2
        className="flex items-center gap-5 uppercase tracking-[0.18em] text-sm mb-12"
        style={{
          fontFamily: "'Space Mono',monospace",
          color: "var(--text-sec)",
        }}
      >
        THINGS, I WORKED ON
        <span
          className="flex-1 max-w-75 h-px"
          style={{ background: "var(--border)" }}
        />
      </h2>

      <div
        ref={ref}
        className="grid gap-5"
        style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))" }}
      >
        {projects.map((p, i) => (
          <div
            key={p.name}
            className="proj-card flex flex-col gap-4 p-8 rounded-xl border"
            data-index={i}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              opacity: 0,
              transform: "translateY(20px)",
              transition:
                "opacity 0.5s ease, transform 0.5s ease, border-color 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--accent)";
              el.style.transform = "translateY(-5px)";
              el.style.boxShadow = `0 16px 48px rgba(var(--accent-rgb),0.12)`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--border)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            <h3
              className="font-bold text-[1.05rem]"
              style={{
                fontFamily: "'Space Mono',monospace",
                color: "var(--text-primary)",
              }}
            >
              {p.name}
            </h3>
            <p
              className="text-[0.88rem] leading-relaxed flex-1"
              style={{ color: "var(--text-sec)" }}
            >
              {p.desc}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-[0.65rem] px-2.5 py-0.5 rounded-sm tracking-wide"
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    color: "var(--accent)",
                    background: `rgba(var(--accent-rgb),0.1)`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
