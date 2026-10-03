"use client";
import { useEffect, useId, useRef } from "react";
import { assets } from "@/lib/content";
import { useMotionState } from "./useMotionState";
export default function LiveBrand() {
  const { ref, visible, reduced } = useMotionState();
  const core = useRef<SVGGElement>(null),
    surface = useRef<SVGSVGElement>(null);
  const id = useId().replaceAll(":", "");
  const angle = useRef(0);
  useEffect(() => {
    if (reduced) {
      core.current?.removeAttribute("transform");
      surface.current?.style.removeProperty("transform");
      return;
    }
    if (!visible) return;
    let frame = 0,
      last = 0,
      velocity = 1,
      target = 1,
      depthX = 0,
      depthY = 0,
      x = 0,
      y = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right),
        dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / 150);
      target = 1 + proximity * 0.9;
      const hover = dx === 0 && dy === 0;
      depthX = hover ? ((e.clientY - r.top - r.height / 2) / r.height) * -3 : 0;
      depthY = hover ? ((e.clientX - r.left - r.width / 2) / r.width) * 3 : 0;
      ref.current.style.setProperty("--edge-light", hover ? ".35" : "0");
    };
    const leave = () => {
      target = 1;
      depthX = depthY = 0;
      ref.current?.style.setProperty("--edge-light", "0");
    };
    const tick = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      const ease = 1 - Math.exp(-dt * 3);
      velocity += (target - velocity) * ease;
      x += (depthX - x) * ease;
      y += (depthY - y) * ease;
      angle.current = (angle.current + 22.5 * velocity * dt) % 360;
      core.current?.setAttribute(
        "transform",
        `rotate(${angle.current} 146 145)`,
      );
      if (surface.current)
        surface.current.style.transform = `perspective(600px) rotateX(${x}deg) rotateY(${y}deg)`;
      frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", leave);
    document.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", leave);
      document.removeEventListener("pointerleave", leave);
    };
  }, [visible, reduced, ref]);
  return (
    <div ref={ref} className="live-brand">
      <svg
        ref={surface}
        viewBox="45 47 432 195"
        role="img"
        aria-label="City Tech"
      >
        <defs>
          <mask id={`base-${id}`}>
            <rect width="508" height="270" fill="white" />
            <circle cx="146" cy="145" r="26" fill="black" />
          </mask>
          <clipPath id={`core-${id}`}>
            <circle cx="146" cy="145" r="26" />
          </clipPath>
        </defs>
        <image
          href={assets.logo2d}
          width="508"
          height="270"
          mask={`url(#base-${id})`}
        />
        <g ref={core}>
          <image
            href={assets.logo2d}
            width="508"
            height="270"
            clipPath={`url(#core-${id})`}
          />
        </g>
        <path
          className="living-edge"
          d="M56 153Q46 124 69 106L113 63Q137 40 157 58L209 100"
          fill="none"
          stroke="#a6e7ff"
          strokeWidth="1.1"
        />
      </svg>
    </div>
  );
}
