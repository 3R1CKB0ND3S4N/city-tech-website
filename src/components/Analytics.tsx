"use client";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gaId, navigationEvent, safePage, serviceEvent } from "@/lib/analytics";
import { site } from "@/config/site";
declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; } }
export default function Analytics() {
  const pathname = usePathname();
  const started = useRef(false);
  useEffect(() => {
    if (!gaId) return;
    window.dataLayer ??= [];
    window.gtag ??= function () { window.dataLayer!.push(arguments); };
    const location = window.location.origin + safePage(pathname);
    if (!started.current) {
      started.current = true;
      window.gtag("js", new Date());
      window.gtag("config", gaId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location, page_referrer: "", page_title: site.name });
    }
    window.gtag("set", { page_location: location, page_referrer: "", page_title: site.name });
    window.gtag("event", "page_view", { page_location: location, page_title: site.name });
  }, [pathname]);
  useEffect(() => {
    if (!gaId) return;
    const handler = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      const name = link && navigationEvent(link.href, location.origin);
      if (name) window.gtag?.("event", name);
      else if (event.target.closest(event.type === "click" ? "button" : "input[type=range],select")) {
        const id = event.target.closest<HTMLElement>("[data-service]")?.dataset.service;
        const parameters = serviceEvent(id);
        if (parameters) window.gtag?.("event", "service_interaction", parameters);
      }
    };
    document.addEventListener("click", handler);
    document.addEventListener("change", handler);
    return () => { document.removeEventListener("click", handler); document.removeEventListener("change", handler); };
  }, []);
  return gaId ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" /> : null;
}
