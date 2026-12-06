import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const alt = "Ahir Sarkar | Backend & Blockchain Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 86, background: "#fdf1e2", color: "#252f38", borderTop: "16px solid #8bcbea" }}>
      <div style={{ fontSize: 26, color: "#23688d" }}>KOLKATA, INDIA</div>
      <div style={{ fontSize: 95, fontWeight: 700, letterSpacing: "-5px" }}>{DATA.name}</div>
      <div style={{ fontSize: 39 }}>Backend &amp; Blockchain Developer</div>
      <div style={{ fontSize: 24, color: "#23688d", marginTop: 34 }}>ahirrr.in</div>
    </div>,
    size,
  );
}
