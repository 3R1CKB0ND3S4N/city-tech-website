"use client";
import { useEffect, useRef, useState } from "react";
export function useMotionState() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false),
    [reduced, setReduced] = useState(true);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(q.matches);
    change();
    q.addEventListener("change", change);
    let intersecting = false;
    const sync = () => setVisible(intersecting && !document.hidden);
    document.addEventListener("visibilitychange", sync);
    const io = new IntersectionObserver(
      ([e]) => {
        intersecting = e.isIntersecting;
        sync();
      },
      {
        rootMargin: "100px",
      },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      q.removeEventListener("change", change);
      document.removeEventListener("visibilitychange", sync);
      io.disconnect();
    };
  }, []);
  return { ref, visible, reduced };
}
