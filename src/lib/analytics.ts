import { publicRoutes } from "@/config/site";
import { servicesFor } from "@/lib/services";
export const gaId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "") ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID : undefined;
const pillars: Record<string,string> = { "/digital": "explore_digital", "/ai-automation": "explore_ai", "/audiovisual": "explore_audiovisual" };
const serviceIds = new Set(["digital", "ai", "audiovisual"].flatMap(p => servicesFor(p as "digital" | "ai" | "audiovisual").map(s => s.id)));
export function navigationEvent(href: string, origin: string): string | undefined {
  try {
    const url = new URL(href, origin);
    if (url.protocol === "mailto:") return "email_click";
    if (url.protocol === "https:" && url.hostname === "wa.me") return "whatsapp_click";
    if (url.origin === origin) return pillars[url.pathname];
  } catch { /* Ignore invalid/unrelated destinations. */ }
}
export function serviceEvent(id: string | undefined) {
  return id && serviceIds.has(id) ? { service_name: id } : undefined;
}
export function safePage(pathname: string) {
  return (publicRoutes as readonly string[]).includes(pathname) ? pathname : "/";
}
