"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (document.querySelector(".hero-title .line"))
        gsap.from(".hero-title .line", {
          y: 65,
          duration: 1.2,
          stagger: 0.12,
          ease: "power3.out",
        });
      if (document.querySelector(".manifesto h2 span"))
        gsap.fromTo(
          ".manifesto h2 span",
          { opacity: 0.5 },
          {
            opacity: 1,
            stagger: 0.2,
            scrollTrigger: {
              trigger: ".manifesto",
              start: "top 80%",
              end: "bottom 65%",
              scrub: 1,
            },
          },
        );
      gsap.utils.toArray<HTMLElement>(".competence-word").forEach((el) => {
        gsap.to(el, {
          xPercent: -8,
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
      gsap.utils.toArray<HTMLElement>(".section-heading").forEach((el) =>
        gsap.from(el, {
          y: 28,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        }),
      );
    });
    const fine = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    const disposers: (() => void)[] = [];
    if (fine)
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          gsap.to(el, {
            rotateY: ((e.clientX - b.left) / b.width - 0.5) * 8,
            rotateX: -((e.clientY - b.top) / b.height - 0.5) * 7,
            duration: 0.8,
            transformPerspective: 1000,
            overwrite: "auto",
          });
        };
        const leave = () =>
          gsap.to(el, { rotateX: 0, rotateY: 0, duration: 1 });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        disposers.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    if (fine)
      document.querySelectorAll<HTMLElement>(".button").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * 0.075,
            y: (e.clientY - r.top - r.height / 2) * 0.12,
            duration: 0.4,
            overwrite: "auto",
          });
        };
        const leave = () =>
          gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        disposers.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
          gsap.killTweensOf(el);
        });
      });
    return () => {
      mm.revert();
      disposers.forEach((fn) => fn());
    };
  }, [pathname]);
  return null;
}
