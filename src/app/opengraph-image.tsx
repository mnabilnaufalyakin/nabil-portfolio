import { ImageResponse } from "next/og";
import { AUTHOR, ROLE } from "@/lib/site";

export const alt = `${AUTHOR} | ${ROLE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex", width: "100%", height: "100%", padding: 40,
        background: "#0a0a0a", color: "#fafafa",
      }}
    >
      <div
        style={{
          display: "flex", flexDirection: "column", width: "100%",
          padding: "56px 68px", border: "2px solid #14563f", borderRadius: 32,
          backgroundImage: "radial-gradient(circle at 100% 0%, #10362b, #0a0a0a 58%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#6ee7b7" }}>
          nabil.dev
        </div>
        <div style={{ display: "flex", marginTop: 56, fontSize: 84, lineHeight: 1.08,
          letterSpacing: "-3px", fontWeight: 700, maxWidth: 850 }}>
          {AUTHOR}
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 38,
          fontSize: 36, color: "#d4d4d8" }}>
          <div style={{ width: 52, height: 3, background: "#34d399", marginRight: 20 }} />
          {ROLE}
        </div>
      </div>
    </div>,
    size,
  );
}
