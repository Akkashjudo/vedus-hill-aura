import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vedu's Hill Aura — Luxury Villa in Kodaikanal";

export default async function OgImage() {
  const imgBuffer = await readFile(
    join(process.cwd(), "public/images/villa-exterior-night-glass-facade-kodaikanal.jpg")
  );
  const imgSrc = `data:image/jpeg;base64,${imgBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0f2a1e",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt=""
          width={1200}
          height={630}
          style={{ objectFit: "cover", position: "absolute", inset: 0 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(0deg, rgba(10,20,15,0.92) 0%, rgba(10,20,15,0.35) 55%, rgba(10,20,15,0.55) 100%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "64px",
            width: "100%",
            height: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#e3c576",
              marginBottom: 18,
            }}
          >
            Kodaikanal · Bear Shola Road
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "serif",
              fontSize: 68,
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.05,
            }}
          >
            Vedu&rsquo;s Hill Aura
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 26,
              color: "#f4f6f3",
            }}
          >
            Luxury 3BHK Villa · 500m from Kodaikanal Lake
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
