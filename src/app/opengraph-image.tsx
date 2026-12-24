import { ImageResponse } from "next/og";

// The card LinkedIn, WhatsApp and X show when someone shares the site.
export const alt = "Aniket Gupta, AI Full Stack Engineer";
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
          justifyContent: "center",
          padding: 88,
          background: "#ffffff",
          color: "#1d1d1f",
        }}
      >
        <div style={{ fontSize: 92, letterSpacing: -3 }}>Aniket Gupta</div>
        <div style={{ fontSize: 50, color: "#0066cc", marginTop: 12 }}>AI Full Stack Engineer</div>
        <div style={{ width: 120, height: 6, background: "#0066cc", margin: "44px 0" }} />
        <div style={{ fontSize: 36, color: "#333333" }}>Python, FastAPI, React, Next.js, LangGraph, PostgreSQL</div>
      </div>
    ),
    size
  );
}
