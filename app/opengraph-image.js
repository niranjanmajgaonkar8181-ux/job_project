import { ImageResponse } from "next/og";
import { siteConfig } from "@/src/config/site";

export const size = {
  width: 1200,
  height: 630,
};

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
          background: "#eff6ff",
          color: "#0f172a",
          padding: 72,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 22,
              background: "#2563eb",
              color: "#ffffff",
              fontSize: 52,
              fontWeight: 800,
            }}
          >
            N
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 34, color: "#1e40af", fontWeight: 800 }}>
              {siteConfig.name}
            </div>
            <div style={{ fontSize: 24, color: "#475569" }}>
              Maharashtra jobs, results, admit cards
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1.04 }}>
            Latest Maharashtra recruitment updates
          </div>
          <div style={{ fontSize: 30, color: "#334155" }}>
            Government and private job alerts in Marathi and English
          </div>
        </div>
      </div>
    ),
    size,
  );
}
