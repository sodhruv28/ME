import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "Dhruv Solanki | Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", background: "#f7f7f7", color: "#202020", padding: 72,
    }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 30 }}>
        <div style={{ width: 22, height: 22, background: "#26c166", marginRight: 18, transform: "rotate(45deg)" }} />
        {new URL(siteConfig.url).hostname}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 130, letterSpacing: -7, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 54, color: "#505050" }}>Full Stack Developer</div>
      </div>
      <div style={{ borderTop: "2px solid #ccc", paddingTop: 24, fontSize: 30 }}>React  ·  Next.js  ·  Flutter  ·  Node.js</div>
    </div>,
    size,
  );
}
