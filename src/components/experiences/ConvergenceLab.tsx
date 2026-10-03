"use client";
import { useMotionState } from "./useMotionState";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function ConvergenceLab() {
  const { ref, visible } = useMotionState();
  const [combined, setCombined] = useState(false);
  useEffect(() => {
    const element=ref.current;
    if(!element)return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 50%",
              scrub: 1,
            },
          })
          .fromTo(
            ".converge-ui",
            { xPercent: -18, rotateY: 25, rotateZ: -12 },
            { xPercent: 0, rotateY: 0, rotateZ: 0 },
            0,
          )
          .fromTo(
            ".converge-media",
            { xPercent: 22, yPercent: 20, rotateZ: 10 },
            { xPercent: 0, yPercent: 0, rotateZ: 0 },
            0,
          )
          .fromTo(
            ".converge-network",
            { scale: 0.6, opacity: 0.3 },
            { scale: 1, opacity: 1 },
            0,
          );
      }, element);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);
  return (
    <div
      ref={ref}
      data-playing={visible}
      className={`convergence-lab ${combined ? "combined" : ""}`}
    >
      <div className="converge-ui">
        <div className="mini-chrome">
          ● ● ● <span>SEU PROJETO</span>
        </div>
        <div className="converge-media">
          <svg viewBox="0 0 400 210" role="img" aria-label="Estudo de direção: luz e enquadramento"><rect width="400" height="210" fill="#172027"/><path d="M110 160V60L170 30V135Z" fill="#80929f"/><path d="M170 135V30L240 72V175Z" fill="#415460"/><path d="M110 160L170 135L240 175L180 202Z" fill="#263540"/><path d="M35 28H75M35 28V65M365 182H325M365 182V145" fill="none" stroke="#cadbe5"/></svg>
          <span>DIREÇÃO / IMAGEM</span>
        </div>
        <div className="mini-interface">
          <i />
          <i />
          <i />
          <span>SITE + EXPERIÊNCIA</span>
        </div>
      </div>
      <svg
        className="converge-network"
        viewBox="0 0 500 420"
        aria-label="IA conecta interface e audiovisual"
      >
        <path
          d="M60 310 C100 60 280 60 250 210 S420 300 450 90 M60 310 L250 210 L450 90"
          fill="none"
          stroke="#b894ff"
          strokeWidth="1.5"
        />
        {[
          [60, 310],
          [250, 210],
          [450, 90],
          [170, 108],
          [385, 230],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="11" fill="#281252" stroke="#bc93ff" />
            <circle cx={x} cy={y} r="3" fill="#ede0ff" />
          </g>
        ))}
      </svg>
      <span className="converge-ai-label">AI / AUTOMAÇÃO</span>
      <button
        className="converge-toggle"
        aria-pressed={combined}
        onClick={() => setCombined(!combined)}
      >
        {combined ? "Uma solução conectada ✓" : "Conectar competências ↗"}
      </button>
    </div>
  );
}
