"use client";
import { useEffect } from "react";
/** Opt-in local QA only. No network, analytics, storage or visible product UI. */
export default function PerformanceProbe() {
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "development" ||
      !new URLSearchParams(location.search).has("qa")
    )
      return;
    const meta = document.createElement("meta");
    meta.name = "city-tech-local-qa";
    document.head.appendChild(meta);
    let frames = 0,
      start = performance.now(),
      id = 0,
      cls = 0,
      longTasks = 0,
      longestTask = 0;
    const observers: PerformanceObserver[] = [];
    for (const type of ["layout-shift", "longtask"]) {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) continue;
      const observer = new PerformanceObserver((list) =>
        list.getEntries().forEach((entry) => {
          if (type === "layout-shift") {
            const shift = entry as PerformanceEntry & {
              value: number;
              hadRecentInput: boolean;
            };
            if (!shift.hadRecentInput) cls += shift.value;
          } else {
            longTasks++;
            longestTask = Math.max(longestTask, entry.duration);
          }
        }),
      );
      observer.observe({ type, buffered: true });
      observers.push(observer);
    }
    const tick = (now: number) => {
      frames++;
      if (now - start >= 3000) {
        const heap = (
          performance as Performance & { memory?: { usedJSHeapSize: number } }
        ).memory?.usedJSHeapSize;
        meta.content = JSON.stringify({
          fps: Math.round((frames * 1000) / (now - start)),
          cls: Number(cls.toFixed(4)),
          longTasks,
          longestTaskMs: Math.round(longestTask),
          heapMB: heap ? Math.round(heap / 1048576) : null,
          viewport: [innerWidth, innerHeight],
          videos: [...document.querySelectorAll("video")].map((v) => ({
            playing: !v.paused,
            readyState: v.readyState,
            error: v.error?.code || null,
          })),
        });
        frames = 0;
        start = now;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    const reset = () => {
      frames = 0;
      start = performance.now();
    };
    document.addEventListener("visibilitychange", reset);
    return () => {
      cancelAnimationFrame(id);
      observers.forEach((o) => o.disconnect());
      meta.remove();
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return null;
}
