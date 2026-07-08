"use client";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

const experiences = [
  {
    year: "2023",
    period: "Oct 2023 – Present",
    company: "DevStrings",
    role: "Full Stack Developer",
    desc: "Building scalable full-stack systems — a SaaS website builder platform, machine production management dashboards, and map-based applications — using React, Next.js, NestJS, Node.js, and MongoDB.",
  },
  {
    year: "2022",
    period: "Aug 2022 – Sept 2023",
    company: "Gamica Cloud",
    role: "Backend Developer",
    desc: "Developed and optimized RESTful APIs with Node.js, Express.js, and MongoDB, implementing authentication, authorization, and database schemas.",
  },
];

const PATH =
  "M 300 0 C 380 90, 20 160, 100 300 C 180 440, 580 520, 500 700 C 420 880, 200 860, 300 1000";
const DOT_T = [0.22, 0.72];
const DOT_POSITIONS = [
  { x: 100, y: 300 },
  { x: 500, y: 700 },
];
const CARD_SIDE = ["right", "left"] as const;

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [visibleCards, setVisibleCards] = useState([false, false]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { theme } = useTheme();

  const dark = theme === "dark";
  const strokeColor = dark ? "#7c8cff" : "#1a1f3a";

  useEffect(() => {
    const pathEl = pathRef.current;
    const svgEl = svgRef.current;
    if (!pathEl || !svgEl) return;

    const len = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${len}`;
    pathEl.style.strokeDashoffset = `${len}`;

    const onScroll = () => {
      const svgRect = svgEl.getBoundingClientRect();
      const vH = window.innerHeight;

      // p=0: SVG top enters the viewport bottom (svgRect.top === vH)
      // p=1: SVG bottom reaches the viewport bottom (svgRect.top === vH - svgRect.height)
      // So: raw = (vH - svgRect.top) / svgRect.height
      const raw = (vH - svgRect.top) / svgRect.height;
      const p = Math.max(0, Math.min(1, raw));

      pathEl.style.strokeDashoffset = `${len * (1 - p)}`;

      const dotEl = dotRef.current;
      if (dotEl) {
        const pt = pathEl.getPointAtLength(len * p);
        dotEl.setAttribute("cx", String(pt.x));
        dotEl.setAttribute("cy", String(pt.y));
      }

      setActiveIndex(
        DOT_T.reduce((acc, t, i) => (p >= t - 0.04 ? i : acc), -1),
      );
      setVisibleCards(DOT_T.map((t) => p >= t - 0.02));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="grid-bg relative">

      {/* Timeline canvas */}
      <div className="relative max-w-220 mx-auto px-6 md:px-12 pb-2">
        <div className="relative w-full">
          <svg
            ref={svgRef}
            viewBox="0 0 600 1000"
            width="100%"
            className="block overflow-visible"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Animated path */}
            <path
              ref={pathRef}
              d={PATH}
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{
                transition: "stroke-dashoffset 0.04s linear, stroke 0.3s ease",
              }}
            />

            {/* Milestone markers */}
            {DOT_POSITIONS.map((pos, i) => (
              <g
                key={i}
                style={{
                  opacity: visibleCards[i] ? 1 : 0,
                  transition: "opacity 0.4s ease",
                }}
              >
                {/* Halo — cuts the dot out from the path/grid behind it */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={22}
                  fill="var(--bg)"
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  style={{
                    transform: visibleCards[i] ? "scale(1)" : "scale(0)",
                    transformOrigin: `${pos.x}px ${pos.y}px`,
                    transition:
                      "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), stroke 0.3s ease, fill 0.3s ease",
                  }}
                />
                {/* Inner dot */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={13}
                  fill={strokeColor}
                  style={{
                    transform: visibleCards[i] ? "scale(1)" : "scale(0)",
                    transformOrigin: `${pos.x}px ${pos.y}px`,
                    transition:
                      "transform 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.08s, fill 0.3s ease",
                  }}
                />
                {/* Connector line toward the info card */}
                <line
                  x1={CARD_SIDE[i] === "right" ? pos.x + 24 : pos.x - 24}
                  y1={pos.y}
                  x2={CARD_SIDE[i] === "right" ? pos.x + 95 : pos.x - 95}
                  y2={pos.y}
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  style={{
                    opacity: visibleCards[i] ? 1 : 0,
                    transition: "opacity 0.4s ease 0.15s, stroke 0.3s ease",
                  }}
                />
                {/* Year label */}
                <text
                  x={CARD_SIDE[i] === "right" ? pos.x - 55 : pos.x + 55}
                  y={pos.y - 32}
                  textAnchor={CARD_SIDE[i] === "right" ? "end" : "start"}
                  fontFamily="'Space Mono', monospace"
                  fontSize="40"
                  fontWeight="700"
                  fill={strokeColor}
                  opacity="0.88"
                  style={{ transition: "fill 0.3s ease" }}
                >
                  {experiences[i].year}
                </text>
              </g>
            ))}

            {/* Traveling dot */}
            <circle
              ref={dotRef}
              cx="300"
              cy="0"
              r="7"
              fill={strokeColor}
              style={{
                filter: `drop-shadow(0 0 6px ${strokeColor}66)`,
                transition: "fill 0.3s ease",
              }}
            />
          </svg>

          {/* Info cards overlay */}
          {DOT_POSITIONS.map((pos, i) => {
            const side = CARD_SIDE[i];
            const xPct = (pos.x / 600) * 100;
            const yPct = (pos.y / 1000) * 100;
            const isActive = activeIndex === i;

            return (
              <div
                key={i}
                className="absolute rounded-xl p-5 z-10 border"
                style={{
                  top: `${yPct}%`,
                  left: side === "right" ? `${xPct + 7}%` : "auto",
                  right: side === "left" ? `${100 - xPct + 7}%` : "auto",
                  width: "clamp(170px, 25%, 250px)",
                  transform: `translateY(-50%) translateX(${visibleCards[i] ? "0" : side === "right" ? "-12px" : "12px"})`,
                  opacity: visibleCards[i] ? 1 : 0,
                  transition:
                    "opacity 0.45s ease, transform 0.45s ease, box-shadow 0.3s ease",
                  background: "var(--card-info-bg)",
                  borderColor: isActive ? "var(--accent)" : "var(--border)",
                  boxShadow: isActive
                    ? `0 8px 32px rgba(var(--accent-rgb),0.18)`
                    : `0 2px 16px var(--shadow)`,
                }}
              >
                <p
                  className="text-[0.62rem] tracking-wide mb-1"
                  style={{
                    fontFamily: "'Space Mono',monospace",
                    color: "var(--text-muted)",
                  }}
                >
                  {experiences[i].period}
                </p>
                <p
                  className="text-[0.83rem] leading-snug"
                  style={{ color: "var(--text-primary)" }}
                >
                  {experiences[i].company}:{" "}
                  <strong className="font-bold">{experiences[i].role}</strong>
                </p>
                <p
                  className="text-[0.76rem] mt-1.5 leading-relaxed"
                  style={{ color: "var(--text-sec)" }}
                >
                  {experiences[i].desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
