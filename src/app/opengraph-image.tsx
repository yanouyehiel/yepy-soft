import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.title}`;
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
          padding: 80,
          background:
            "radial-gradient(circle at 15% 20%, rgba(124,92,255,0.45), transparent 50%), radial-gradient(circle at 90% 90%, rgba(34,211,238,0.3), transparent 50%), #06070b",
          color: "#eef0f6",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, fontFamily: "monospace" }}>
          <span style={{ color: "#7c5cff" }}>&lt;</span>
          {site.brand}
          <span style={{ color: "#7c5cff" }}>/&gt;</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: "#9097ab", marginTop: 16 }}>{site.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#22d3ee" }}>
          Web · Mobile · Fintech · DevOps — yepy-soft.tech
        </div>
      </div>
    ),
    size,
  );
}
