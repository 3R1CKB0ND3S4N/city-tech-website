"use client";
import { useEffect, useRef, useState, Component, type ReactNode } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionState } from "./useMotionState";
import VideoSurface from "./VideoSurface";
const Scene = dynamic(() => import("./KineticScene"), { ssr: false });
class CanvasFallback extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
const words = [
  "PONTO",
  "TRAJETÓRIA",
  "RASTRO",
  "SUPERFÍCIE",
  "FRAMES NO ESPAÇO",
  "VOLUME → FRAME",
  "AUDIOVISUAL",
];
export default function MediaTakeover() {
  const { ref, visible, reduced } = useMotionState();
  const [progress, setProgress] = useState(0);
  const [mobile, setMobile] = useState(true);
  const [pointer, setPointer] = useState<[number, number]>([0, 0]);
  const manual = useRef(false);
  useEffect(() => {
    const q = matchMedia("(max-width:767px)");
    const change = () => setMobile(q.matches);
    change();
    q.addEventListener("change", change);
    return () => q.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion:no-preference)", () => {
      const driver = { p: 0 };
      const tween = gsap.to(driver, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
        },
        onUpdate: () => {
          if (!manual.current) setProgress(driver.p);
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    const resume = () => (manual.current = false);
    window.addEventListener("wheel", resume, { passive: true });
    window.addEventListener("touchstart", resume, { passive: true });
    return () => {
      mm.revert();
      window.removeEventListener("wheel", resume);
      window.removeEventListener("touchstart", resume);
    };
  }, [ref]);
  const p = reduced ? 1 : progress;
  const flat = Math.max(0, Math.min(1, (p - 0.7) / 0.25));
  const fallback = (
    <div className="kinetic-fallback" aria-hidden="true">
      <svg
        viewBox="0 0 700 400"
        className="kinetic-path"
        style={{ opacity: 1 - flat }}
      >
        <circle
          cx="70"
          cy="250"
          r="4"
          fill="#d7f5ff"
          opacity={1 - Math.min(1, p / 0.15)}
        />
        <path
          d="M70 250 C170 30 270 70 350 210 S520 370 630 130"
          pathLength="1"
          fill="none"
          stroke="#bbdbe9"
          strokeWidth={2 + p * 8}
          strokeDasharray="1"
          strokeDashoffset={1 - Math.min(1, p / 0.5)}
        />
      </svg>
      {Array.from({ length: 8 }, (_, i) => (
        <img
          key={i}
          loading="lazy"
          decoding="async"
          src={`/media/kinetic-original/frame-${i + 1}.webp`}
          alt=""
          style={{
            opacity: Math.min(1, Math.max(0, (p - 0.35 - i * 0.035) * 10)),
            transform: `translate(${(i - 3.5) * (1 - flat) * (mobile ? 8 : 18)}px,${Math.sin(i) * (1 - flat) * 40}px) perspective(700px) rotateY(${(1 - flat) * -30}deg) translateZ(${i * (1 - flat) * (mobile ? 6 : 16)}px)`,
          }}
        />
      ))}
    </div>
  );
  return (
    <section
      ref={ref}
      className={`kinetic-section ${reduced ? "is-reduced" : ""}`}
      data-atmosphere="audiovisual"
    >
      <div className="kinetic-sticky">
        <div className="kinetic-heading">
          <span className="eyebrow">TEMPO / TRAJETÓRIA / MATÉRIA</span>
          <h2>
            O movimento
            <br />
            <span>ocupa espaço.</span>
          </h2>
          <p>
            Um percurso deixa um rastro. O rastro ganha superfície.
            <br />
            Cada frame acrescenta uma camada de tempo.
          </p>
        </div>
        <div
          className="kinetic-stage"
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || reduced) return;
            const r = e.currentTarget.getBoundingClientRect();
            setPointer([
              (e.clientX - r.left) / r.width - 0.5,
              (e.clientY - r.top) / r.height - 0.5,
            ]);
          }}
          onPointerLeave={() => setPointer([0, 0])}
        >
          {!mobile && !reduced && visible ? (
            <CanvasFallback fallback={fallback}>
              <Scene progress={p} pointer={pointer} />
            </CanvasFallback>
          ) : (
            fallback
          )}
          <div
            className="kinetic-final"
            style={{
              opacity: Math.max(0, (p - 0.99) / 0.01),
              pointerEvents: p > 0.97 ? "auto" : "none",
            }}
          >
            {p >= 0.99 && (
              <VideoSurface
                startTime={9.6}
                src="/media/kinetic-original/film.mp4"
                poster="/media/kinetic-original/frame-8.webp"
                label="O percurso se transforma em imagem audiovisual"
                referenceLabel="ESTUDO ORIGINAL"
              />
            )}
          </div>
        </div>
        <div className="kinetic-footer">
          <span>{words[Math.min(6, Math.floor(p * 7))]}</span>
          <span>ESTUDO CONCEITUAL / MOVIMENTO → IMAGEM</span>
          <label className="sr-only" htmlFor="kinetic-progress">
            Evolução da escultura cinética
          </label>
          <input
            id="kinetic-progress"
            type="range"
            min="0"
            max="100"
            disabled={reduced}
            value={Math.round(p * 100)}
            onChange={(e) => {
              manual.current = true;
              setProgress(Number(e.target.value) / 100);
            }}
          />
        </div>
      </div>
    </section>
  );
}
