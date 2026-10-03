import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", ...(seo.index ? { allow: "/" } : { disallow: "/" }) }, ...(seo.index && seo.url ? { sitemap: new URL("/sitemap.xml", seo.url).href } : {}) };
}
