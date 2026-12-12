import { ImageResponse } from "next/og";
import { BRAND_COLORS as C, MARK } from "./logo";
import { site } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared 1200×630 social card used by the Open Graph and Twitter images. */
export function renderOg({ eyebrow, title, tags = [] }: { eyebrow?: string; title: string; tags?: string[] }) {
  const { ring, tail } = MARK;
  const domain = site.url.replace(/^https?:\/\//, "");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#e2e8f0",
          backgroundColor: C.bg,
          backgroundImage: "radial-gradient(circle at 88% 12%, rgba(124,140,255,0.30), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="92" height="92" viewBox="0 0 64 64" fill="none">
            <circle cx={ring.cx} cy={ring.cy} r={ring.r} stroke={C.accentFrom} strokeWidth={ring.strokeWidth} />
            <line x1={tail.x1} y1={tail.y1} x2={tail.x2} y2={tail.y2} stroke={C.accentTo} strokeWidth={tail.strokeWidth} strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: 2 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {eyebrow ? <div style={{ fontSize: 28, color: C.accentFrom, letterSpacing: 4, textTransform: "uppercase" }}>{eyebrow}</div> : null}
          <div style={{ fontSize: title.length > 48 ? 58 : 72, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>{title}</div>
          {tags.length ? (
            <div style={{ display: "flex", gap: 12 }}>
              {tags.slice(0, 5).map((t) => (
                <div key={t} style={{ display: "flex", fontSize: 24, padding: "6px 16px", borderRadius: 6, color: C.accentFrom, background: "rgba(124,140,255,0.14)" }}>
                  {t}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#94a3b8" }}>
          <div>{site.tagline}</div>
          <div>{domain}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

/** Home-page card shared by opengraph-image and twitter-image. */
export function renderHomeOg() {
  return renderOg({ title: "Custom software, SaaS & web application development" });
}
