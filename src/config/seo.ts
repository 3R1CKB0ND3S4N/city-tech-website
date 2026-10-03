import type { Metadata } from "next";
import { site } from "./site";
export function resolveSEO(env: Record<string, string | undefined>) {
  const candidate = env.SITE_URL || (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : "");
  let url: URL | undefined;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "https:" && !parsed.username && !parsed.password) url = new URL(parsed.origin);
  } catch { /* An unset URL is legitimate during local development. */ }
  const provisional = !url || url.hostname.endsWith(".vercel.app");
  const index = env.ALLOW_INDEXING === "true" && env.VERCEL_ENV !== "preview" && !provisional;
  return { url, index };
}
export const seo = resolveSEO(process.env);
export function pageMetadata(path: string, title: string = site.title, description: string = site.description): Metadata {
  return {
    title, description,
    ...(seo.url ? { metadataBase: seo.url, alternates: { canonical: path } } : {}),
    robots: { index: seo.index, follow: seo.index },
    openGraph: { title, description, siteName: site.name, locale: site.locale, type: "website", ...(seo.url ? { url: new URL(path, seo.url), images: [{ url: new URL('/opengraph-image', seo.url), width: 1200, height: 630, alt: site.name }] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(seo.url ? { images: [new URL('/opengraph-image', seo.url).href] } : {}) },
    icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "64x64" }] },
  };
}
