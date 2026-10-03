"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionState } from "./useMotionState";
const origins = Array.from({ length: 12 }, (_, i) => {
  const group = Math.floor(i / 4),
    j = i % 4;
  return {
    x: 195 + group * 350 + (j % 2 ? 53 : -53),
    y: 245 + (j > 1 ? 114 : 0) + (group === 1 ? -40 : 0),
  };
});
const destinations = Array.from({ length: 12 }, (_, i) => {
  const a = ((48 + i * 24) * Math.PI) / 180;
  return { x: 560 + 285 * Math.cos(a), y: 322 - 223 * Math.sin(a) };
});
const connections = [
  [0, 1],
  [1, 3],
  [3, 2],
  [2, 0],
  [4, 5],
  [5, 7],
  [7, 6],
  [6, 4],
  [8, 9],
  [9, 11],
  [11, 10],
  [10, 8],
  [1, 4],
  [7, 8],
  [10, 2],
];
const captions = [
  "Tudo começa com espaço.",
  "Três competências. Cada uma com sua linguagem.",
  "Informação, decisão e imagem se conectam.",
  "Uma solução passa a funcionar como um todo.",
  "Diferentes competências. Uma identidade.",
];
export default function CityUniverse() {
  const { ref, visible, reduced } = useMotionState();
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const q = matchMedia("(max-width:600px)");
    const sync = () => setMobile(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);
  const positions = mobile
    ? origins.map((_, i) => ({
        x: 310 + (i % 2 ? 58 : -58),
        y: 140 + Math.floor(i / 4) * 230 + (i % 4 > 1 ? 90 : 0),
      }))
    : origins;
  const targets = mobile
    ? destinations.map((p) => ({
        x: 310 + (p.x - 560) * 0.76,
        y: 390 + (p.y - 322) * 1.12,
      }))
    : destinations;
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [paused, setPaused] = useState(false),
    [phase, setPhase] = useState(0);
  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      const root = ref.current!,
        q = gsap.utils.selector(root),
        progress = { p: 0 };
      const modules = Array.from(
        root.querySelectorAll<SVGGElement>(".universe-module"),
      );
      const paths = Array.from(
        root.querySelectorAll<SVGPathElement>(".universe-link"),
      );
      function arrange() {
        const pos = positions.map((o, i) => ({
          x: o.x + (targets[i].x - o.x) * progress.p,
          y: o.y + (targets[i].y - o.y) * progress.p,
        }));
        modules.forEach((el, i) =>
          el.setAttribute("transform", `translate(${pos[i].x} ${pos[i].y})`),
        );
        paths.forEach((el, i) => {
          const [a, b] = connections[i];
          el.setAttribute(
            "d",
            `M${pos[a].x} ${pos[a].y}L${pos[b].x} ${pos[b].y}`,
          );
        });
      }
      const t = gsap.timeline({ repeat: -1, paused: true });
      tl.current = t;
      t.call(() => setPhase(0))
        .set(
          ".universe-module,.universe-labels,.universe-links,.universe-packet,.universe-exchange",
          { opacity: 0 },
        )
        .set(".universe-system", {
          scale: 1,
          transformOrigin: "50% 50%",
          opacity: 1,
        })
        .set(progress, { p: 0, onUpdate: arrange })
        .call(() => setPhase(1), [], 1.2)
        .to(
          ".universe-module",
          { opacity: 1, duration: 1.2, stagger: 0.12 },
          1.2,
        )
        .to(".universe-labels", { opacity: 1, duration: 1 }, 2)
        .call(() => setPhase(2), [], 5)
        .to(".universe-links", { opacity: 0.75, duration: 1.2 }, 5)
        .fromTo(
          ".universe-packet",
          { strokeDashoffset: 1100, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 4,
            ease: "none",
            stagger: 0.45,
          },
          5.3,
        )
        .to(
          ".universe-exchange",
          { opacity: 1, duration: 0.8, stagger: 0.65 },
          6.5,
        )
        .call(() => setPhase(3), [], 10)
        .to(".universe-module", { opacity: 0.85, duration: 1 }, 10)
        .to(".universe-links", { opacity: 0.95, duration: 1 }, 10)
        .to(
          ".universe-labels,.universe-packet,.universe-exchange",
          { opacity: 0, duration: 1 },
          12,
        )
        .to(
          progress,
          { p: 1, duration: 3.5, ease: "power2.inOut", onUpdate: arrange },
          12.5,
        )
        .to(
          ".universe-system",
          { scale: 0.83, duration: 3.5, ease: "power2.inOut" },
          12.5,
        )
        .to(".universe-links", { opacity: 0.16, duration: 2 }, 13)
        .call(() => setPhase(4), [], 16)
        .to(".universe-module", { opacity: 1, duration: 1 }, 16)
        .to(".universe-system", { opacity: 0, duration: 2.5 }, 20)
        .call(() => setPhase(0), [], 22.5)
        .to({}, { duration: 2 });
    }, ref);
    return () => {
      ctx.revert();
      tl.current = null;
    };
  }, [reduced, ref, mobile]);
  useEffect(() => {
    tl.current?.paused(!visible || paused || reduced);
  }, [visible, paused, reduced, mobile]);
  return (
    <section className="universe section-pad" id="universo">
      <div className="universe-heading">
        <span className="eyebrow">CITY TECH / UM UNIVERSO CONECTADO</span>
        <h2>
          O todo nasce
          <br />
          <span className="muted">das conexões.</span>
        </h2>
        <p>
          Uma interface recebe. A inteligência interpreta. O audiovisual dá
          forma à mensagem. Juntas, essas competências ampliam o que uma ideia
          pode se tornar.
        </p>
      </div>
      <div ref={ref} className="universe-visual">
        <svg
          viewBox={mobile ? "0 0 620 820" : "0 0 1100 650"}
          role="img"
          aria-label={
            reduced
              ? "Digital, Inteligência e Audiovisual conectados em uma única solução"
              : captions[phase]
          }
        >
          <g className="universe-system">
            <g
              className="universe-links"
              fill="none"
              stroke="#647a8e"
              strokeWidth=".8"
            >
              {connections.map(([a, b], i) => (
                <path
                  className="universe-link"
                  key={i}
                  d={`M${positions[a].x} ${positions[a].y}L${positions[b].x} ${positions[b].y}`}
                />
              ))}
            </g>
            {positions.map((p, i) => (
              <g
                key={i}
                className={`universe-module module-${Math.floor(i / 4)}`}
                transform={`translate(${p.x} ${p.y})`}
              >
                <rect
                  x="-46"
                  y="-34"
                  width="92"
                  height="68"
                  rx="4"
                  fill="#0e171e"
                  stroke={i < 4 ? "#6e9cac" : i < 8 ? "#9485ae" : "#9aa8b3"}
                  strokeWidth=".9"
                />
                {i < 4 ? (
                  <g fill="none" stroke="#80a6b8" strokeWidth="2">
                    <path d="M-34 -20H34M-34 -5H-8M-34 5H-14M-34 18H-4" />
                    <rect
                      x="6"
                      y="-7"
                      width="27"
                      height="28"
                      fill="#273e4b"
                      stroke="none"
                    />
                  </g>
                ) : i < 8 ? (
                  <g fill="#282435" stroke="#ae9bc9" strokeWidth="1">
                    <path d="M-28 0L0 -17L28 0L0 18Z" fill="none" />
                    {[
                      [-28, 0],
                      [0, -17],
                      [28, 0],
                      [0, 18],
                    ].map(([x, y]) => (
                      <circle key={`${x}${y}`} cx={x} cy={y} r="4" />
                    ))}
                  </g>
                ) : (
                  <g>
                    <rect
                      x="-35"
                      y="-23"
                      width="70"
                      height="43"
                      fill="#28313b"
                    />
                    <path
                      d={
                        i % 2
                          ? "M-32 17L-10 -14L28 17Z"
                          : "M-29 17L10 -9L31 17Z"
                      }
                      fill="#7d8c98"
                    />
                    <path d="M-34 27H34" stroke="#8397a5" />
                    <path d="M-34 27H-6" stroke="#d7e7ee" strokeWidth="2" />
                  </g>
                )}
                <g className="universe-exchange">
                  {i < 4 ? (
                    <path d="M8 17L20 -2L32 17Z" fill="#c4bfd6" />
                  ) : i < 8 ? (
                    <path
                      d="M-19 0L-5 12L21 -13"
                      fill="none"
                      stroke="#d8e6e9"
                      strokeWidth="2"
                    />
                  ) : (
                    <g fill="#cadfea">
                      <rect x="-8" y="-9" width="4" height="14" />
                      <rect x="3" y="-9" width="4" height="14" />
                    </g>
                  )}
                </g>
              </g>
            ))}
            <g
              className="universe-labels"
              fill="#b9c6d0"
              fontSize={mobile ? 18 : 11}
              letterSpacing="2"
              textAnchor="middle"
            >
              {["DIGITAL", "INTELIGÊNCIA", "AUDIOVISUAL"].map((n, i) => (
                <g
                  key={n}
                  transform={`translate(${mobile ? 310 : 195 + i * 350} ${mobile ? 292 + i * 230 : i === 1 ? 415 : 455})`}
                >
                  <text>{n}</text>
                  <text y="24" fontSize="8" letterSpacing=".5" fill="#718594">
                    {
                      [
                        "INTERFACE / AÇÃO",
                        "CONTEXTO / DECISÃO",
                        "IMAGEM / MENSAGEM",
                      ][i]
                    }
                  </text>
                </g>
              ))}
            </g>
            <g
              stroke="#bfdbe8"
              strokeWidth="2"
              fill="none"
              strokeDasharray="12 1100"
            >
              <path
                className="universe-packet"
                d={`M${positions[4].x} ${positions[4].y}L${positions[1].x} ${positions[1].y}L${positions[8].x} ${positions[8].y}`}
              />
              <path
                className="universe-packet"
                d={`M${positions[10].x} ${positions[10].y}L${positions[2].x} ${positions[2].y}L${positions[4].x} ${positions[4].y}`}
              />
            </g>
          </g>
        </svg>
        <div className="narrative-caption">
          <span>
            {reduced ? "INTERFACE → CONTEXTO → MENSAGEM" : captions[phase]}
          </span>
          {!reduced && (
            <div>
              <button
                aria-label={
                  paused
                    ? "Retomar City Tech Universe"
                    : "Pausar City Tech Universe"
                }
                onClick={() => setPaused(!paused)}
              >
                {paused ? "Continuar ▷" : "Pausar Ⅱ"}
              </button>
              <button
                aria-label="Reiniciar City Tech Universe"
                onClick={() => {
                  tl.current?.restart();
                  setPaused(false);
                }}
              >
                ↺
              </button>
            </div>
          )}
        </div>
        {reduced && (
          <p className="universe-static-copy">
            Digital transforma a intenção em ação. Inteligência conecta
            informação e decisão. Audiovisual transforma a mensagem em
            experiência.
          </p>
        )}
      </div>
    </section>
  );
}
