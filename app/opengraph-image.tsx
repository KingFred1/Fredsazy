import { ImageResponse } from "next/og";

export const alt = "Fredsazy — thoughtful perspectives on technology and engineering";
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
          padding: "76px",
          background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 52%, #dbeafe 100%)",
          color: "#0f172a",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, fontWeight: 700 }}>
          <div style={{ display: "flex", width: 52, height: 52, borderRadius: 16, alignItems: "center", justifyContent: "center", background: "#0f172a", color: "white", fontSize: 30 }}>F</div>
          FREDSAZY
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ color: "#1d4ed8", fontSize: 22, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase" }}>Ideas for people building what’s next</div>
          <div style={{ fontSize: 68, lineHeight: 1.08, fontWeight: 700, letterSpacing: -3 }}>Technology, engineering, and the ideas shaping tomorrow.</div>
        </div>
        <div style={{ color: "#475569", fontSize: 22 }}>fredsazy.com</div>
      </div>
    ),
    { ...size },
  );
}
