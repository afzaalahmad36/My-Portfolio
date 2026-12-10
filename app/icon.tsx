import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1a1f3a", color: "#7c8cff", fontSize: 320, fontWeight: 700 }}>
        Q
      </div>
    ),
    size,
  );
}
