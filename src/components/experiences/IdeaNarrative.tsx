"use client";
import { useEffect, useRef, useState, useId } from "react";
import gsap from "gsap";
import { useMotionState } from "./useMotionState";
const stages = [
  "Uma ideia.",
  "Uma experiência digital.",
  "Inteligência que conecta.",
  "Uma história em diferentes telas.",
];
export default function IdeaNarrative() {
  const { ref, visible, reduced } = useMotionState();
  const id = useId().replaceAll(":", "");
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [paused, setPaused] = useState(false),
    [stage, setStage] = useState(0);
  useEffect(() => {
    if (reduced || !ref.current) return;
    const root = ref.current;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root),
        t = gsap.timeline({ repeat: -1, paused: true });
      timeline.current = t;
      const origin = { x: 0, y: 0 };
      const path = root.querySelector<SVGPathElement>(".idea-axon")!;
      const total = path.getTotalLength();
      const impulse = { p: 0 };
      t.set(".idea-stage", {
        opacity: 0,
        scale: 0.08,
        transformOrigin: "50% 50%",
      })
        .set(".idea-seed", { opacity: 1, scale: 1, transformOrigin: "50% 50%" })
        .call(() => setStage(0))
        .to(".idea-seed", { scale: 1.25, duration: 1.5, ease: "sine.inOut" })
        .to(".idea-grid", { opacity: 0.8, scale: 1, duration: 1.2 }, 1.5)
        .to(".idea-seed", { opacity: 0, scale: 0.2, duration: 0.7 }, 1.8)
        .call(() => setStage(1), [], 2.4)
        .to(
          ".idea-interface",
          { opacity: 1, scale: 1, duration: 1.3, ease: "power3.out" },
          2.4,
        )
        .to(".idea-grid", { opacity: 0.12, duration: 0.7 }, 3.3)
        .fromTo(
          ".idea-ui-line",
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: "left", duration: 0.7, stagger: 0.18 },
          3.7,
        )
        .to(
          ".idea-interface,.idea-grid",
          { scale: 0.02, opacity: 0, duration: 1.2, ease: "power3.in" },
          7,
        )
        .to(".idea-seed", { opacity: 1, scale: 1, duration: 0.6 }, 7.8)
        .call(() => setStage(2), [], 9)
        .to(".idea-neural", { opacity: 1, scale: 1, duration: 1.2 }, 9)
        .to(".idea-seed", { opacity: 0, duration: 0.6 }, 9)
        .set(".idea-impulse", { opacity: 1 }, 10.2)
        .fromTo(
          impulse,
          { p: 0 },
          {
            p: 1,
            duration: 4.8,
            ease: "none",
            onUpdate: () => {
              const p = path.getPointAtLength(impulse.p * total);
              gsap.set(q(".idea-impulse"), { attr: { cx: p.x, cy: p.y } });
            },
          },
          10.2,
        )
        .to(
          ".idea-neuron-0",
          { stroke: "#bee9fa", duration: 0.35, yoyo: true, repeat: 1 },
          10.5,
        )
        .to(
          ".idea-neuron-1",
          { stroke: "#d5c3fa", duration: 0.35, yoyo: true, repeat: 1 },
          12.1,
        )
        .to(
          ".idea-neuron-2",
          { stroke: "#d5c3fa", duration: 0.35, yoyo: true, repeat: 1 },
          13.6,
        )
        .to(".idea-neural", { opacity: 0, scale: 0.02, duration: 1.1 }, 16)
        .to(".idea-seed", { opacity: 1, scale: 1, duration: 0.6 }, 16.7)
        .call(() => setStage(3), [], 18)
        .set(".idea-devices", { scale: 1, opacity: 1 }, 18)
        .set(
          ".idea-device",
          { x: 310, y: 230, rotation: 0, scale: 0.08, transformOrigin: "0 0" },
          18,
        )
        .to(".idea-seed", { opacity: 0, duration: 0.5 }, 18)
        .to(".idea-device", { scale: 1, duration: 1 }, 18)
        .to(
          ".idea-phone",
          { x: 160, rotation: 90, duration: 1.2, ease: "power2.inOut" },
          19,
        )
        .to(".idea-laptop", { x: 415, duration: 1.2, ease: "power2.inOut" }, 19)
        .fromTo(
          ".idea-device-content,.idea-laptop-base",
          { opacity: 0 },
          { opacity: 1, duration: 0.7 },
          20.2,
        )
        .fromTo(
          ".idea-video-progress",
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: "left", duration: 5.5, ease: "none" },
          20.7,
        )
        .fromTo(
          ".idea-video-shape",
          { x: -18 },
          { x: 18, duration: 2.75, yoyo: true, repeat: 1, ease: "sine.inOut" },
          20.7,
        )
        .to(
          ".idea-device-content,.idea-laptop-base",
          { opacity: 0, duration: 0.5 },
          26.5,
        )
        .to(
          ".idea-device",
          {
            ...origin,
            x: 310,
            y: 230,
            rotation: 0,
            scale: 0.03,
            duration: 1.2,
            ease: "power3.inOut",
          },
          27,
        )
        .to(".idea-devices", { opacity: 0, duration: 0.3 }, 28)
        .to(".idea-seed", { opacity: 1, scale: 1, duration: 0.6 }, 28)
        .call(() => setStage(0), [], 28.5)
        .to({}, { duration: 2.5 });
    }, root);
    return () => {
      ctx.revert();
      timeline.current = null;
    };
  }, [reduced, ref]);
  useEffect(() => {
    timeline.current?.paused(!visible || paused || reduced);
  }, [visible, paused, reduced]);
  return (
    <div
      ref={ref}
      className="idea-narrative"
      aria-label="Uma ideia se transforma em Digital, Inteligência e Audiovisual"
    >
      {reduced ? (
        <div className="idea-static">
          <span className="static-seed">●</span>
          <strong>Uma ideia, muitas possibilidades.</strong>
          <ol>
            <li>
              Digital <span>Uma interface para agir.</span>
            </li>
            <li>
              Inteligência <span>Contexto orienta decisões.</span>
            </li>
            <li>
              Audiovisual <span>Uma história em diferentes telas.</span>
            </li>
          </ol>
        </div>
      ) : (
        <svg viewBox="0 0 620 460" role="img" aria-label={stages[stage]}>
          <defs>
            <clipPath id={`phone-${id}`}>
              <rect x="-40" y="-71" width="80" height="142" rx="5" />
            </clipPath>
            <clipPath id={`laptop-${id}`}>
              <rect x="-72" y="-40" width="144" height="80" />
            </clipPath>
          </defs>
          <g
            className="idea-grid idea-stage"
            stroke="#6a9eaf"
            strokeWidth=".7"
            fill="none"
          >
            {[130, 190, 250, 310, 370, 430, 490].map((x) => (
              <path key={x} d={`M${x} 100V360M100 ${x - 30}H520`} />
            ))}
          </g>
          <g
            className="idea-interface idea-stage"
            fill="#0f171c"
            stroke="#7295a6"
          >
            <rect x="120" y="112" width="380" height="234" rx="7" />
            <path d="M120 143H500" />
            <circle cx="136" cy="127" r="2" fill="#7295a6" />
            <path d="M148 127H180" />
            <rect
              x="338"
              y="166"
              width="137"
              height="145"
              fill="#283c46"
              stroke="none"
            />
            <path d="M340 282L395 186L473 290" fill="#658897" stroke="none" />
            <g stroke="#bed9e5" strokeWidth="7">
              <path className="idea-ui-line" d="M148 184H279" />
              <path className="idea-ui-line" d="M148 205H252" />
            </g>
            <g stroke="#718897" strokeWidth="3">
              <path className="idea-ui-line" d="M148 236H292" />
              <path className="idea-ui-line" d="M148 247H270" />
            </g>
            <rect x="148" y="281" width="91" height="24" fill="#a9cddd" />
            <text x="157" y="297" fontSize="8" fill="#11202a" stroke="none">
              EXPLORAR →
            </text>
          </g>
          <g
            className="idea-neural idea-stage"
            fill="none"
            stroke="#48535f"
            strokeWidth="1.3"
          >
            <path
              className="idea-axon"
              d="M62 265C88 265 110 205 155 212S230 290 305 225S416 157 452 228S529 286 561 235"
            />
            {[
              [155, 212],
              [305, 225],
              [452, 228],
            ].map(([x, y], i) => (
              <g key={i} className={`idea-neuron-${i}`}>
                <path
                  d={`M${x - 18} ${y}l9 -8 5 -18 8 14 15 -2 -8 14 12 17 -22 -4 -11 15 -1 -19Z`}
                  fill="#18212b"
                />
                <path
                  d={`M${x - 4} ${y - 22}l-17 -36 -18 -11m18 11l8 -24M${x + 12} ${y - 13}l26 -30 32 -2m-32 2l7 -23M${x + 6} ${y + 19}l15 33 24 8m-24 -8l-10 19M${x - 15} ${y + 7}l-28 27 -23 -5`}
                />
                <circle cx={x} cy={y} r="4" fill="#8c89a0" stroke="none" />
              </g>
            ))}
            <circle
              className="idea-impulse"
              r="5"
              fill="#d7d9fa"
              stroke="#d7d9fa"
              strokeWidth="4"
              strokeOpacity=".2"
            />
            {["ENTRADA", "CONTEXTO", "DECISÃO", "AÇÃO"].map((n, i) => (
              <text
                key={n}
                x={80 + i * 140}
                y="340"
                fill="#91a0ad"
                stroke="none"
                fontSize="8"
                textAnchor="middle"
                letterSpacing="1"
              >
                {n}
              </text>
            ))}
          </g>
          <g className="idea-devices idea-stage">
            <g className="idea-device idea-phone">
              <rect
                x="-80"
                y="-48"
                width="160"
                height="96"
                rx="9"
                fill="#0e171e"
                stroke="#91a4b3"
              />
              <g
                className="idea-device-content"
                transform="rotate(-90)"
                clipPath={`url(#phone-${id})`}
              >
                <rect
                  x="-40"
                  y="-71"
                  width="80"
                  height="142"
                  rx="5"
                  fill="#1d303b"
                />
                <g className="idea-video-shape">
                  <path d="M-38 42L-12 -35 32 38" fill="#88adbc" />
                  <path d="M-24 42L23 -8 40 42" fill="#496876" />
                </g>
                <path d="M-26 57H26" stroke="#405865" strokeWidth="2" />
                <path
                  className="idea-video-progress"
                  d="M-26 57H26"
                  stroke="#d2e6ed"
                  strokeWidth="2"
                />
                <text x="-27" y="-54" fill="#acc6d3" fontSize="6">
                  HISTÓRIA VERTICAL
                </text>
                <text x="-28" y="66" fill="#aec1cc" fontSize="5">
                  Ⅱ • ━━━━━
                </text>
              </g>
            </g>
            <g className="idea-device idea-laptop">
              <rect
                x="-80"
                y="-48"
                width="160"
                height="96"
                rx="5"
                fill="#0e171e"
                stroke="#91a4b3"
              />
              <g
                className="idea-device-content"
                clipPath={`url(#laptop-${id})`}
              >
                <rect x="-72" y="-40" width="144" height="80" fill="#242231" />
                <g className="idea-video-shape">
                  <circle cx="-5" cy="0" r="26" fill="#8c82a2" />
                  <path d="M-67 24L-12 -2 68 24" fill="#50475f" />
                </g>
                <text x="-61" y="-28" fill="#c3b9d3" fontSize="6">
                  FILME / OUTRO PONTO DE VISTA
                </text>
                <path d="M-60 30H60" stroke="#494052" strokeWidth="2" />
                <path
                  className="idea-video-progress"
                  d="M-60 30H60"
                  stroke="#e3d6f4"
                  strokeWidth="2"
                />
                <text x="-61" y="39" fill="#c9c0d7" fontSize="5">
                  Ⅱ • ━━━━━━━━━━━
                </text>
              </g>
              <path
                className="idea-laptop-base"
                d="M-80 49L-98 65H98L80 49Z"
                fill="#35414c"
                stroke="#91a4b3"
              />
            </g>
          </g>
          <g className="idea-seed">
            <circle cx="310" cy="230" r="20" fill="#acdeed" opacity=".04" />
            <circle cx="310" cy="230" r="11" fill="#b7e0ef" opacity=".13" />
            <circle cx="310" cy="230" r="5" fill="#e0f5fc" />
          </g>
        </svg>
      )}
      <div className="narrative-caption">
        <span>{reduced ? "IDEIA → EXPERIÊNCIA" : stages[stage]}</span>
        {!reduced && (
          <div>
            <button
              aria-label={
                paused
                  ? "Retomar narrativa da ideia"
                  : "Pausar narrativa da ideia"
              }
              onClick={() => setPaused(!paused)}
            >
              {paused ? "Continuar ▷" : "Pausar Ⅱ"}
            </button>
            <button
              aria-label="Reiniciar narrativa da ideia"
              onClick={() => {
                timeline.current?.restart();
                setPaused(false);
              }}
            >
              ↺
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
