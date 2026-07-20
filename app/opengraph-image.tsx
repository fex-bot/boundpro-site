import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "BoundPro — Bound Book Software for Federal Firearms Licensees";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "linear-gradient(135deg, #0b1120 0%, #111c33 55%, #0b1120 100%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#f59e0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 800,
              color: "#0b1120",
            }}
          >
            B
          </div>
          <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>BoundPro</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            <span>Bound Book Software for</span>
            <span style={{ color: "#f59e0b" }}>Federal Firearms Licensees</span>
          </div>
          <div style={{ fontSize: 30, color: "#94a3b8", lineHeight: 1.35, maxWidth: 900 }}>
            Electronic A&D book, Form 4473 with QR-code signing, NFA tracking, and one-click ATF
            compliance packs.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#cbd5e1" }}>
          <span>ATF-compliant</span>
          <span style={{ color: "#475569" }}>·</span>
          <span>No per-4473 fees</span>
          <span style={{ color: "#475569" }}>·</span>
          <span>14-day free trial</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
