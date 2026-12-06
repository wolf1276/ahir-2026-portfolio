import { ImageResponse } from "next/og";

export const alt = "Ahir Sarkar · Blockchain & Backend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", backgroundColor: "#101412", color: "#eff4ed", padding: "72px" }}>
      <div style={{ display: "flex", alignItems: "center", color: "#a5edbc", fontSize: 24 }}>DEVELOPER PORTFOLIO / KOLKATA</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 112, fontWeight: 700, letterSpacing: "-6px" }}>Ahir Sarkar<span style={{ color: "#a5edbc" }}>.</span></div>
        <div style={{ fontSize: 44, color: "#b0bcb2" }}>Blockchain &amp; backend developer</div>
      </div>
      <div style={{ borderTop: "2px solid #354139", paddingTop: 24, fontSize: 25, color: "#a5edbc" }}>PROTOCOLS / BACKEND SYSTEMS / DATA INFRASTRUCTURE</div>
    </div>,
    size,
  );
}
