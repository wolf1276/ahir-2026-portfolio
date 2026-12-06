import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const alt = "Ahir Sarkar | Backend & Blockchain Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 88, background: "#faf9f7", color: "#231e22", borderTop: "16px solid #8d2241" }}>
      <div style={{ fontSize: 27, color: "#8d2241" }}>KOLKATA, INDIA</div>
      <div style={{ fontSize: 98, fontWeight: 700, letterSpacing: "-5px", lineHeight: 1.2 }}>{DATA.name}</div>
      <div style={{ fontSize: 33, color: "#625a60" }}>Backend &amp; Blockchain Developer</div>
    </div>,
    size,
  );
}
