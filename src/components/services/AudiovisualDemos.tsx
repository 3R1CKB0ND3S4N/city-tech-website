"use client";
import { useEffect, useId, useRef, useState } from "react";
import dynamic from "next/dynamic";
const LampScene = dynamic(() => import("./LampScene"), { ssr: false });
import gsap from "gsap";
import VideoSurface from "../experiences/VideoSurface";
import { media } from "@/lib/media";
import { useMotionState } from "../experiences/useMotionState";
export function NarrativeFilm({ brand = false }: { brand?: boolean }) {
  const [chapter, setChapter] = useState(0);
  const clip = brand ? media.brandStory : media.architecture;
  const names = brand
    ? ["Pessoas", "Processo", "Cultura", "História"]
    : ["Empresa", "Pessoas", "Processo", "Estrutura", "Proposta"];
  const copy = brand
    ? [
        "Toda peça começa com uma pessoa.",
        "O gesto revela o cuidado com a matéria.",
        "A maneira de fazer também expressa valores.",
        "Fragmentos constroem uma história de marca.",
      ]
    : [
        "Apresentar o contexto de atuação.",
        "Dar lugar a quem torna a operação possível.",
        "Mostrar como o trabalho acontece.",
        "Revelar a escala e os recursos da operação.",
        "Conectar o que foi visto ao valor da empresa.",
      ];
  return (
    <div className="service-demo narrative-film">
      <div className="narrative-screen">
        <VideoSurface
          src={clip.src}
          poster={clip.poster}
          label={clip.label}
          cueTime={chapter * 2.4}
        />
        <div className="film-chapter">
          <span>
            0{chapter + 1} / {names[chapter]}
          </span>
          <strong>{copy[chapter]}</strong>
        </div>
      </div>
      <div
        className="chapter-buttons"
        aria-label={
          brand
            ? "Fragmentos da narrativa de marca"
            : "Capítulos do filme institucional"
        }
      >
        {names.map((n, i) => (
          <button
            aria-pressed={chapter === i}
            onClick={() => setChapter(i)}
            key={n}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="demo-feedback">
        {brand
          ? "Uma referência de processo artesanal ajuda a explorar a narrativa."
          : "Referência de estrutura industrial. Os capítulos demonstram um roteiro; não representam uma empresa cliente."}
      </p>
    </div>
  );
}
export function ProductFilm() {
  const [detail, setDetail] = useState(-1);
  return (
    <div className="service-demo product-film">
      <div className={`product-screen detail-${detail}`}>
        <VideoSurface
          src="/media/product/film.mp4"
          poster="/media/product/poster.webp"
          label="Fone de ouvido conceitual — ilustração original em movimento"
          referenceLabel="CONCEITO ORIGINAL"
        />
        <span className="product-marker" aria-hidden="true">
          +
        </span>
      </div>
      <div className="chapter-buttons" aria-label="Detalhes do produto">
        {["Material", "Função", "Design"].map((n, i) => (
          <button
            key={n}
            aria-pressed={detail === i}
            onClick={() => setDetail(detail === i ? -1 : i)}
          >
            {n} +
          </button>
        ))}
      </div>
      <p className="demo-feedback" aria-live="polite">
        {detail < 0
          ? "Explore os detalhes. Clique novamente para retornar ao enquadramento completo."
          : [
              "A luz percorre a superfície e evidencia o acabamento metálico.",
              "O detalhe destaca o controle lateral e o indicador luminoso.",
              "Arco, apoios e proporções compõem a leitura do objeto.",
            ][detail]}
      </p>
    </div>
  );
}
export function AdvertisingDemo() {
  const { ref, visible, reduced } = useMotionState();
  const [mode, setMode] = useState(1);
  return (
    <div
      ref={ref}
      className={`service-demo advertising-demo ad-${mode}`}
      data-playing={visible && !reduced}
    >
      <div className="advertising-screen">
        <VideoSurface
          src={media.advertising.src}
          poster={media.advertising.poster}
          label={media.advertising.label}
          playbackRate={[1.35, 0.75, 1][mode]}
          cueTime={[4, 0, 7][mode]}
        />
        <div className="ad-title">
          <span>{["AGORA.", "TEMPO.", "ESSENCIAL."][mode]}</span>
          <small>
            {
              [
                "PRESENÇA EM MOVIMENTO",
                "A FORÇA DE UMA PAUSA",
                "SÓ O QUE IMPORTA",
              ][mode]
            }
          </small>
        </div>
        <div className="rhythm-cues" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ animationDelay: `${i * 0.08}s` }} />
          ))}
        </div>
      </div>
      <div className="chapter-buttons" aria-label="Direção da campanha">
        {["Energia", "Premium", "Minimal"].map((n, i) => (
          <button key={n} onClick={() => setMode(i)} aria-pressed={mode === i}>
            {n}
          </button>
        ))}
      </div>
      <p className="demo-feedback">
        {
          [
            "Cortes sugeridos e tipografia mais rápida concentram energia.",
            "Planos mais longos e pausas dão espaço à presença.",
            "Menos elementos e uma mensagem direta.",
          ][mode]
        }{" "}
        Estudo de direção sobre vídeo licenciado, sem áudio.
      </p>
    </div>
  );
}
export function MotionDemo() {
  const { ref, visible, reduced } = useMotionState();
  const [run, setRun] = useState(0),
    [playing, setPlaying] = useState(false);
  const tl = useRef<gsap.core.Timeline | null>(null);
  useEffect(() => {
    if (!run || !ref.current) return;
    const element=ref.current;
    const context = gsap.context(() => {
      if (reduced) {
        setPlaying(false);
        return;
      }
      setPlaying(true);
      tl.current = gsap
        .timeline({ onComplete: () => setPlaying(false) })
        .fromTo(
          ".motion-type",
          { y: 45, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        )
        .fromTo(
          ".motion-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65 },
          0.25,
        )
        .fromTo(
          ".motion-block",
          { x: 100, rotate: 15, opacity: 0 },
          { x: 0, rotate: 0, opacity: 1, duration: 0.9 },
          0.45,
        )
        .to(".motion-type", { letterSpacing: ".05em", duration: 1.1 }, 1.1)
        .to(".motion-block", { x: -100, opacity: 0, duration: 0.6 }, 3)
        .to(".motion-type", { y: -30, opacity: 0, duration: 0.6 }, 3.2)
        .to(".motion-rule", { scaleX: 0, duration: 0.5 }, 3.2)
        .set(".motion-type", { y: 0, opacity: 1, letterSpacing: "-.06em" })
        .set(".motion-block", { x: 0, opacity: 1 })
        .set(".motion-rule", { scaleX: 1 });
    }, element);
    return () => context.revert();
  }, [run, reduced, ref]);
  useEffect(() => {
    tl.current?.paused(!visible);
  }, [visible]);
  return (
    <div ref={ref} className="service-demo motion-demo">
      <div className="motion-composition">
        <span className="eyebrow">TEXTO / FORMA / TEMPO</span>
        <div className="motion-rule" />
        <strong className="motion-type">
          Uma ideia
          <br />
          em movimento.
        </strong>
        <div className="motion-block" aria-hidden="true">
          <span>CT</span>
        </div>
        <span className="motion-signature">CITY TECH / ESTUDO ORIGINAL</span>
      </div>
      <button className="demo-primary" onClick={() => setRun((v) => v + 1)}>
        {playing ? "Reiniciar motion" : "Play motion"} ▷
      </button>
      <p className="demo-feedback">
        Timing organiza a leitura: entrada, destaque, pausa e saída.
      </p>
    </div>
  );
}
export function CGIDemo() {
  const [view, setView] = useState(0),
    [angle, setAngle] = useState(0);
  const { ref, visible } = useMotionState();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (visible) setLoaded(true);
  }, [visible]);
  const id = useId().replaceAll(":", "");
  return (
    <div ref={ref} className="service-demo cgi-demo">
      <div
        className={`cgi-stage cgi-${view}`}
        role="img"
        aria-label={`Luminária 3D em ${["render final", "material", "wireframe", "geometria"][view]}`}
      >
        {loaded ? (
          <LampScene view={view} angle={angle} />
        ) : (
          <svg
            viewBox="0 0 560 370"
            role="img"
            aria-label={`Luminária conceitual: ${["render final", "material", "wireframe", "geometria"][view]}`}
          >
            <defs>
              <linearGradient id={id}>
                <stop stopColor="#71838e" />
                <stop offset=".45" stopColor="#e3edf1" />
                <stop offset="1" stopColor="#25323c" />
              </linearGradient>
            </defs>
            <ellipse
              className="lamp-light"
              cx="290"
              cy="314"
              rx="155"
              ry="30"
              fill="#b6d9e6"
              opacity=".12"
            />
            <g
              className="lamp-object"
              fill={
                view === 2 ? "none" : view === 3 ? "#87929a" : `url(#${id})`
              }
              stroke={view === 2 ? "#a4d9ee" : "#71818d"}
              strokeWidth={view === 2 ? 1 : 0.5}
            >
              <ellipse cx="280" cy="311" rx="83" ry="14" />
              <path d="M276 310V124L286 123V310Z" />
              <path d="M188 166Q190 65 278 64Q367 67 371 166Z" />
              <ellipse cx="279" cy="167" rx="92" ry="20" />
              {view === 2 &&
                Array.from({ length: 7 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${201 + i * 25} 168Q${228 + i * 12} 62 279 65M198 ${87 + i * 12}Q280 ${102 + i * 11} 361 ${87 + i * 12}`}
                  />
                ))}
            </g>
            <text x="24" y="28" fill="#91a8b7" fontSize="9" letterSpacing="2">
              LUMINÁRIA / CONCEITO CGI
            </text>
          </svg>
        )}
      </div>
      <div className="cgi-angle">
        <span>MODELO 3D / LUMINÁRIA CONCEITUAL</span>
        <button
          aria-label="Girar luminária"
          onClick={() => setAngle((a) => a + Math.PI / 4)}
        >
          Girar 45° ↻
        </button>
      </div>
      <div className="chapter-buttons">
        {["Final", "Material", "Wireframe", "Geometria"].map((n, i) => (
          <button key={n} aria-pressed={view === i} onClick={() => setView(i)}>
            {n}
          </button>
        ))}
      </div>
      <p className="demo-feedback">
        {
          [
            "Forma, superfície e luz trabalham juntas.",
            "O material define como a superfície responde à iluminação.",
            "A malha organiza a superfície e sua construção.",
            "Antes do acabamento, existe uma estrutura de formas.",
          ][view]
        }
      </p>
    </div>
  );
}
export function VFXDemo() {
  const [mix, setMix] = useState(50);
  return (
    <div className="service-demo vfx-demo">
      <div className="vfx-screen">
        <VideoSurface
          src={media.precision.src}
          poster={media.precision.poster}
          label="Máquina industrial — referência exclusiva da demonstração VFX"
        />
        <div
          className="vfx-overlay"
          style={{ clipPath: `inset(0 ${100 - mix}% 0 0)` }}
          aria-hidden="true"
        >
          <div className="tracking-grid" />
          <span>TRACKING / COMPOSIÇÃO</span>
          <i />
          <i />
          <i />
        </div>
        <div
          className="vfx-divider"
          style={{ left: `${mix}%` }}
          aria-hidden="true"
        >
          <span>↔</span>
        </div>
      </div>
      <label className="vfx-comparison">
        Original / composição
        <input
          aria-label="Comparar imagem original e composição"
          type="range"
          min="0"
          max="100"
          value={mix}
          onChange={(e) => setMix(+e.target.value)}
        />
      </label>
    </div>
  );
}
export function AudiovisualIntro() {
  const [shot, setShot] = useState(0);
  return (
    <div className="service-demo audiovisual-intro">
      <div className={`intro-frame intro-shot-${shot}`}>
        <span className="eyebrow">ENQUADRAR UMA IDEIA</span>
        <strong>{["O todo.", "O detalhe.", "A intenção."][shot]}</strong>
        <div className="intro-composition" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="intro-coordinate">
          {["01 / PLANO ABERTO", "02 / APROXIMAÇÃO", "03 / DIREÇÃO"][shot]}
        </span>
      </div>
      <div
        className="chapter-buttons"
        aria-label="Explorar linguagem audiovisual"
      >
        {["Contexto", "Detalhe", "Mensagem"].map((n, i) => (
          <button key={n} aria-pressed={shot === i} onClick={() => setShot(i)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
