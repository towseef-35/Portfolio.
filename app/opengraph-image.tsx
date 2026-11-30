import { ImageResponse } from "next/og";

export const alt = "Towseef Ahmad Lone, Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#080B12",
          color: "#F5F7FA",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              border: "1px solid rgba(85,214,232,0.8)",
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              letterSpacing: 1,
            }}
          >
            TL
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#55D6E8", letterSpacing: 4 }}>
            FULL-STACK DEVELOPER
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 0.95, letterSpacing: -2 }}>Towseef Ahmad Lone</div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#A0A8B7", maxWidth: 860 }}>
            React, Next.js, JavaScript, Node.js, C#, and .NET Core.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
