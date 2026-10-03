import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";
import { publicRoutes } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return seo.url ? publicRoutes.map(path => ({ url: new URL(path, seo.url).href })) : [];
}
