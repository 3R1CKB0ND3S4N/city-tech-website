"use client";
import { useEffect, useRef, useState } from "react";
import { useMotionState } from "./useMotionState";
export default function VideoSurface({
  src,
  poster,
  label,
  className = "",
  controls = true,
  startTime = 0,
  cueTime,
  playbackRate = 1,
  referenceLabel = "VISUAL REFERENCE",
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  controls?: boolean;
  startTime?: number;
  cueTime?: number;
  playbackRate?: number;
  referenceLabel?: string;
}) {
  const { ref, visible, reduced } = useMotionState();
  const video = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false),
    [paused, setPaused] = useState(false),
    [blocked, setBlocked] = useState(false),
    [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (visible) setLoaded(true);
  }, [visible]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const sync = () => {
      if (visible && !reduced && !paused && !document.hidden) {
        v.play()
          .then(() => setBlocked(false))
          .catch(() => setBlocked(true));
      } else v.pause();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [visible, reduced, paused, loaded, src]);
  useEffect(() => {
    if (video.current) video.current.playbackRate = playbackRate;
  }, [playbackRate, loaded]);
  useEffect(() => {
    const v = video.current;
    if (v && v.readyState >= 1 && cueTime !== undefined)
      v.currentTime = Math.min(cueTime, Math.max(0, v.duration - 0.1));
  }, [cueTime]);

  return (
    <div ref={ref} className={`video-surface ${className}`}>
      <video
        ref={video}
        src={loaded ? src : undefined}
        poster={poster}
        preload="none"
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = playbackRate;
          if ((cueTime ?? startTime) > 0)
            e.currentTarget.currentTime = Math.min(
              cueTime ?? startTime,
              e.currentTarget.duration - 0.1,
            );
        }}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={label}
      />
      {controls && (
        <button
          className="video-toggle"
          aria-label={
            !playing
              ? "Reproduzir vídeo demonstrativo"
              : "Pausar vídeo demonstrativo"
          }
          onClick={() => {
            const v = video.current;
            if (v?.paused) {
              v.play()
                .then(() => {
                  setPaused(false);
                  setBlocked(false);
                })
                .catch(() => setBlocked(true));
            } else {
              v?.pause();
              setPaused(true);
            }
          }}
        >
          {!playing ? "Reproduzir ▷" : "Pausar Ⅱ"}
        </button>
      )}
      <span className="video-reference">{referenceLabel}</span>
    </div>
  );
}
