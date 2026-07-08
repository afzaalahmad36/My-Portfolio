"use client";
import { useEffect, useRef } from "react";

const skills = [
  {
    name: "TypeScript",
    href: "https://www.typescriptlang.org/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "React",
    href: "https://react.dev/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    href: "https://nextjs.org/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "Vue.js",
    href: "https://vuejs.org/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  },
  {
    name: "Node.js",
    href: "https://nodejs.org/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "NestJS",
    href: "https://nestjs.com/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
  },
  {
    name: "Express",
    href: "https://expressjs.com/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "MongoDB",
    href: "https://www.mongodb.com/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "PostgreSQL",
    href: "https://www.postgresql.org/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "AWS",
    href: "https://aws.amazon.com/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
  {
    name: "Tailwind CSS",
    href: "https://tailwindcss.com/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Git",
    href: "https://git-scm.com/",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll<HTMLElement>(".skill-card");
    if (!items) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const i = parseInt(el.dataset.index ?? "0");
            setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, i * 60);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.1 },
    );
    items.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="max-w-275 mx-auto px-6 md:px-12 py-24">
      {/* Section heading */}
      <h2
        className="flex items-center gap-5 uppercase tracking-[0.18em] text-sm mb-12"
        style={{
          fontFamily: "'Space Mono',monospace",
          color: "var(--text-sec)",
        }}
      >
        I&apos;M GOOD AT THIS
        <span
          className="flex-1 max-w-75 h-px"
          style={{ background: "var(--border)" }}
        />
      </h2>

      <div ref={ref} className="flex flex-wrap gap-4">
        {skills.map((s, i) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="skill-card flex flex-col items-center gap-2 px-6 py-5 min-w-22.5 rounded-lg border cursor-pointer transition-all duration-200"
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
              el.style.transform = "translateY(-4px)";
              el.style.boxShadow = `0 8px 24px rgba(var(--accent-rgb),0.15)`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--border)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.logo}
              alt={s.name}
              width={48}
              height={48}
              className="object-contain"
            />
            <span
              className="text-[0.68rem] tracking-wide"
              style={{
                fontFamily: "'Space Mono',monospace",
                color: "var(--text-sec)",
              }}
            >
              {s.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
