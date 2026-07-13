import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Solémarek — Chauffagiste à Arras, devis ligne à ligne";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F4F7F8", padding: 72 }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: "#55616B" }}>Solémarek. · Installation & chauffage · Arras</div>
        <div style={{ fontSize: 80, fontWeight: 800, color: "#1A2630", lineHeight: 1.1, maxWidth: 1000 }}>
          Votre chaudière fatigue. Le devis, lui, peut être clair.
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: "#1A2630", background: "#FFC72C", border: "3px solid #1A2630", borderRadius: 16, padding: "14px 28px" }}>
            Devis ligne à ligne — zéro surprise
          </div>
        </div>
      </div>
    ),
    size,
  );
}
