import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Solémarek — Plombier à Arras, dépannage 89 € TTC";

// Purely typographic — no stock imagery, ever (SPEC §9).
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F4F7F8", padding: 72 }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: "#55616B" }}>Solémarek. · Plombier-chauffagiste · Arras</div>
        <div style={{ fontSize: 84, fontWeight: 800, color: "#1A2630", lineHeight: 1.1, maxWidth: 1000 }}>
          Une fuite ce soir. Un prix connu avant qu&apos;on vienne.
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#1A2630", background: "#FFC72C", border: "3px solid #1A2630", borderRadius: 16, padding: "16px 32px" }}>
            89 € TTC — prix annoncé = prix payé
          </div>
        </div>
      </div>
    ),
    size,
  );
}
