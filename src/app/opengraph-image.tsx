import { ImageResponse } from "next/og";

export const alt = "MR. MONEY FC USA | Independent Asake Fan Community";
export const size = { width: 1200, height: 630 };

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#10100f", color: "#f4f0e7", padding: 84, borderLeft: "18px solid #bda786" }}>
      <div style={{ fontSize: 28, color: "#bda786", letterSpacing: 6 }}>INDEPENDENT ASAKE FAN COMMUNITY</div>
      <div style={{ fontSize: 108, fontWeight: 700, letterSpacing: -5, margin: "52px 0" }}>MR. MONEY FC USA</div>
      <div style={{ fontSize: 44 }}>From Omo Ope to the World.</div>
    </div>, size
  );
}
