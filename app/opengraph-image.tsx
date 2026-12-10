import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0d0f1a", color: "#e2e8f0" }}>
        <div style={{ fontSize: 40, color: "#7c8cff", marginBottom: 24 }}>{site.name}</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
