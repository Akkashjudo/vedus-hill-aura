import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #0f2a1e 0%, #1f4d37 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "serif",
            fontSize: 84,
            fontWeight: 700,
            color: "#e3c576",
            lineHeight: 1,
          }}
        >
          V
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 6,
            fontFamily: "sans-serif",
            fontSize: 12,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#f4f6f3",
          }}
        >
          Hill Aura
        </div>
      </div>
    ),
    { ...size }
  );
}
