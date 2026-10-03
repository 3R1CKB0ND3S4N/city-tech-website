import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/config/site";
export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/Logo 2d.jpg"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 90px", background: "#050607", color: "#f4f5f6" }}>
      <img src={`data:image/jpeg;base64,${logo.toString("base64")}`} width={508} height={270} alt={site.name} />
      <div style={{ display: "flex", fontSize: 49, marginTop: 25 }}>Ideias em experiências.</div>
      <div style={{ display: "flex", fontSize: 24, color: "#adb7c0", marginTop: 24 }}>Digital · AI & Automation · Audiovisual</div>
    </div>, size,
  );
}
