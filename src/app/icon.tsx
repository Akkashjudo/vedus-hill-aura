import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #0f2a1e 0%, #1f4d37 100%)",
          borderRadius: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "serif",
            fontSize: 34,
            fontWeight: 700,
            color: "#e3c576",
          }}
        >
          V
        </div>
      </div>
    ),
    { ...size }
  );
}
