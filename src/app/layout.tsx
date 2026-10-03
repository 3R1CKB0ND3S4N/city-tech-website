import PerformanceProbe from "@/components/PerformanceProbe";
import Analytics from "@/components/Analytics";
import { pageMetadata } from "@/config/seo";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
const manrope = localFont({ src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800", display: "swap", preload: true });
import "./globals.css";
import "./experiences.css";
import "./batch03.css";
import "./refinement.css";
export const metadata: Metadata = pageMetadata("/");
export const viewport: Viewport = { themeColor: "#090b0d" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className={manrope.className}>
        {children}
        {process.env.NODE_ENV === "development" && <PerformanceProbe />}
        {process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview" && <Analytics />}
      </body>
    </html>
  );
}
