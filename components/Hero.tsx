"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/afzaalahmad36",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/afzaal-ahmad-253373168/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:afzaalbd@gmail.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        width={20}
        height={20}
      >
        <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export default function Hero() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => {
      if (leftRef.current) {
        leftRef.current.style.opacity = "1";
        leftRef.current.style.transform = "translateY(0)";
      }
    }, 100);
    setTimeout(() => {
      if (rightRef.current) {
        rightRef.current.style.opacity = "1";
        rightRef.current.style.transform = "translateY(0)";
      }
    }, 350);
  }, []);

  return (
    <section className="grid-bg min-h-screen flex items-center justify-between gap-12 flex-wrap px-6 md:px-24 pt-28 pb-20 max-w-300 mx-auto">
      {/* Left */}
      <div
        ref={leftRef}
        className="flex-1 min-w-70 max-w-150"
        style={{
          opacity: 0,
          transform: "translateY(30px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        {/* Socials column */}
        <div className="flex flex-col gap-4 mb-10">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex transition-all duration-200 hover:translate-x-1"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              {s.icon}
            </a>
          ))}
        </div>

        <p
          className="text-base mb-1"
          style={{
            fontFamily: "'Space Mono',monospace",
            color: "var(--accent)",
          }}
        >
          Hi! ✌🏼
        </p>
        <p
          className="text-sm mb-1"
          style={{
            fontFamily: "'Space Mono',monospace",
            color: "var(--text-sec)",
          }}
        >
          my name is
        </p>
        <h1
          className="font-bold leading-none mb-4"
          style={{
            fontFamily: "'Space Mono',monospace",
            fontSize: "clamp(2.4rem,6vw,4.2rem)",
            color: "var(--text-primary)",
          }}
        >
          Afzaal Ahmad
        </h1>
        <p
          className="mb-6"
          style={{
            fontFamily: "'Space Mono',monospace",
            fontSize: "clamp(0.95rem,2.5vw,1.3rem)",
            color: "var(--text-sec)",
          }}
        >
          Full Stack MERN Developer
        </p>
        <p
          className="text-base leading-relaxed mb-10 max-w-115"
          style={{ color: "var(--text-sec)" }}
        >
          I&apos;m a Full Stack MERN Developer from Faisalabad, Pakistan,
          building scalable web applications with React, Next.js, Node.js,
          NestJS, and MongoDB — from SaaS platforms to role-based systems and
          API-driven solutions.
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-3 text-xs uppercase tracking-widest rounded-sm border transition-all duration-200 hover:-translate-y-0.5"
          style={{
            fontFamily: "'Space Mono',monospace",
            border: "1px solid var(--accent)",
            color: "var(--accent)",
            background: "transparent",
            letterSpacing: "0.12em",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = `rgba(var(--accent-rgb),0.08)`)
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          GET IN TOUCH
        </a>
      </div>

      {/* Right – photo */}
      <div
        ref={rightRef}
        className="shrink-0"
        style={{
          opacity: 0,
          transform: "translateY(20px)",
          transition: "opacity 0.9s ease 0.35s, transform 0.9s ease 0.35s",
        }}
      >
        <div
          className="relative"
          style={{
            width: "clamp(260px,34vw,380px)",
            height: "clamp(260px,34vw,380px)",
          }}
        >
          <div
            className="absolute rounded-xl pointer-events-none"
            style={{
              inset: -8,
              border: "2px solid var(--border-str)",
              zIndex: 0,
            }}
          />
          <Image
            src="/me.png"
            alt="Afzaal Ahmad"
            fill
            className="object-cover rounded-lg"
            style={{ filter: "grayscale(15%)", zIndex: 1 }}
          />
        </div>
      </div>
    </section>
  );
}
