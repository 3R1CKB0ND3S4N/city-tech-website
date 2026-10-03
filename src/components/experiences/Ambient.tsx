"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
export default function Ambient() {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const colors: Record<string, string> = {
      digital: "#087fb0",
      ai: "#6335ae",
      audiovisual: "#996036",
    };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            const key = (e.target as HTMLElement).dataset.atmosphere || "";
            gsap.to(element, {
              backgroundColor: colors[key] || "#243139",
              duration: reduced ? 0 : 1.4,
              overwrite: true,
            });
          }
      },
      { rootMargin: "-30% 0px -40% 0px" },
    );
    document
      .querySelectorAll("[data-atmosphere],#city-tech,#city-hub,#contato")
      .forEach((e) => observer.observe(e));
    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return;
      gsap.to(element, {
        x: (e.clientX / innerWidth - 0.5) * 90,
        y: (e.clientY / innerHeight - 0.5) * 45,
        rotate: (e.clientX / innerWidth - 0.5) * 6,
        duration: 1.8,
        overwrite: "auto",
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      gsap.killTweensOf(element);
    };
  }, [path]);
  return (
    <div className="ambient-system" aria-hidden="true">
      <div ref={ref} className="ambient-plane" />
    </div>
  );
}
