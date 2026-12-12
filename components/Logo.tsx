import { useId } from "react";
import { MARK, MARK_GRADIENT as G } from "@/lib/logo";
import { site } from "@/lib/site";

/** Brand mark (and optional wordmark). Colours follow the light/dark theme via --logo-a / --logo-b. */
export default function Logo({
  variant = "full",
  size = 30,
}: {
  variant?: "full" | "mark";
  size?: number;
}) {
  const gid = `qx-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { ring, tail, viewBox } = MARK;
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${viewBox} ${viewBox}`}
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={G.x1} y1={G.y1} x2={G.x2} y2={G.y2}>
            <stop offset="0" style={{ stopColor: "var(--logo-a)" }} />
            <stop offset="1" style={{ stopColor: "var(--logo-b)" }} />
          </linearGradient>
        </defs>
        <circle cx={ring.cx} cy={ring.cy} r={ring.r} stroke={`url(#${gid})`} strokeWidth={ring.strokeWidth} />
        <line
          x1={tail.x1}
          y1={tail.y1}
          x2={tail.x2}
          y2={tail.y2}
          stroke={`url(#${gid})`}
          strokeWidth={tail.strokeWidth}
          strokeLinecap="round"
        />
      </svg>
      {variant === "full" ? (
        <span className="font-brand font-bold text-xl tracking-wider" style={{ color: "var(--text-primary)" }}>
          {site.name.slice(0, -1)}
          <span style={{ color: "var(--accent)" }}>{site.name.slice(-1)}</span>
        </span>
      ) : (
        <span className="sr-only">{site.name}</span>
      )}
    </span>
  );
}
