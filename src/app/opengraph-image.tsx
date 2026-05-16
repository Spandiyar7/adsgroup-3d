import { ImageResponse } from "next/og";

export const alt = "ADS Group — Engineering plumbing systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** Генерируемое OG-изображение (латиница — для совместимости со шрифтом). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07111f",
          padding: 80,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 22,
              height: 22,
              background: "#22d3ee",
              transform: "rotate(45deg)",
            }}
          />
          <div style={{ fontSize: 34, letterSpacing: 8, color: "#b8c2cc" }}>
            ADS GROUP
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 86,
              fontWeight: 700,
              color: "#e6edf3",
              lineHeight: 1.05,
            }}
          >
            Engineering plumbing systems
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 32,
              width: 180,
              height: 5,
              background: "#22d3ee",
            }}
          />
        </div>

        <div style={{ display: "flex", fontSize: 27, color: "#8b97a1", letterSpacing: 3 }}>
          PEX-A · FITTINGS · MANIFOLDS · VALVES · ASTANA
        </div>
      </div>
    ),
    size,
  );
}
