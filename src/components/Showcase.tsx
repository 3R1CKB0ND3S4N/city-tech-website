"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const acts = [
  [0, "Origem", "A City Tech nasce do City Hub."],
  [5, "Isolamento", "Tudo começa com um Play."],
  [10, "Profundidade", "O símbolo encontra a terceira dimensão."],
  [15, "Primeira lâmina", "A mesma forma se curva. Uma nova função surge."],
  [23, "Multiplicação", "Uma lâmina dá origem às próximas."],
  [31, "Íris", "Rotação, sobreposição e um núcleo comum."],
  [37, "Emissão", "Do núcleo, nascem linhas de construção."],
  [41, "Curvas", "A identidade começa pelo contorno."],
  [46, "Estrutura", "A forma revela sua profundidade."],
  [52, "Chapa frontal", "As linhas se tornam superfície."],
  [58, "Volume interno", "Entre as chapas, um corpo arredondado."],
  [63, "Chapa traseira", "A terceira peça fecha a construção."],
  [67, "Vista explodida", "Três partes. Uma identidade."],
  [74, "Encaixe", "Cada parte encontra seu lugar."],
  [79, "Forma", "A geometria está completa."],
  [82, "Material", "A cor percorre a superfície."],
  [88, "Arestas", "A luz revela cada transição."],
  [91, "Luz", "Profundidade, cor e presença."],
  [94, "Perspectiva", "Uma última mudança de ponto de vista."],
  [98, "City Tech", "O Play vive no movimento do núcleo."],
] as const;
const chapters = [
  ["Play", 12],
  ["Íris", 35],
  ["Estrutura", 49],
  ["Montagem", 71],
  ["City Tech", 100],
] as const;
const TOTAL = 200;
export default function Showcase() {
  const root = useRef<HTMLElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    p = useRef(0),
    manual = useRef(false),
    drawRef = useRef<() => void>(() => {}),
    loadRef = useRef<() => void>(() => {});
  const [value, setValue] = useState(0),
    [ready, setReady] = useState(false),
    [reduced, setReduced] = useState(false);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let alive = true,
      active = false,
      raf = 0,
      started = false;
    const mobile = innerWidth < 768,
      cache = new Map<number, HTMLImageElement>(),
      pending = new Set<number>();
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    let base: HTMLImageElement | undefined, core: HTMLImageElement | undefined;
    let coreElapsed = 0,
      coreTick: number | null = null;
    const index = () => {
      const n = Math.min(TOTAL - 1, Math.round(p.current * (TOTAL - 1)));
      return mobile && n !== TOTAL - 1 ? Math.floor(n / 2) * 2 : n;
    };
    const draw = () => {
      const c = canvas.current,
        ctx = c?.getContext("2d");
      if (!c || !ctx || !alive) return;
      const r = c.getBoundingClientRect(),
        dpr = Math.min(devicePixelRatio, 1.5);
      if (
        c.width !== Math.round(r.width * dpr) ||
        c.height !== Math.round(r.height * dpr)
      ) {
        c.width = Math.round(r.width * dpr);
        c.height = Math.round(r.height * dpr);
      }
      const n = index();
      if (p.current < 0.985) {
        coreElapsed = 0;
        coreTick = null;
      }
      let im = cache.get(n);
      if (!im) {
        let distance = Infinity;
        for (const [k, img] of cache) {
          if (Math.abs(k - n) < distance) {
            im = img;
            distance = Math.abs(k - n);
          }
        }
      }
      if (p.current >= 0.985 && base && core) im = base;
      if (!im) return;
      ctx.fillStyle = "#070a10";
      ctx.fillRect(0, 0, c.width, c.height);
      const scale = Math.min(c.width / im.width, c.height / im.height),
        w = im.width * scale,
        h = im.height * scale,
        x = (c.width - w) / 2,
        y = (c.height - h) / 2;
      ctx.drawImage(im, x, y, w, h);
      if (p.current >= 0.985 && base && core) {
        const now = performance.now();
        if (active && !document.hidden && !q.matches) {
          if (coreTick !== null) coreElapsed += now - coreTick;
          coreTick = now;
        } else coreTick = null;
        const cx = x + w * 0.544,
          cy = y + h * 0.5032;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(
          q.matches ? 0 : ((coreElapsed % 24000) / 24000) * Math.PI * 2,
        );
        ctx.drawImage(core, x - cx, y - cy, w, h);
        ctx.restore();
      }
      if (
        active &&
        !document.hidden &&
        !q.matches &&
        p.current >= 0.985 &&
        !raf
      )
        raf = requestAnimationFrame(tick);
    };
    drawRef.current = draw;
    const load = () => {
      if (!active || q.matches || !alive || document.hidden) return;
      const n = index(),
        stride = mobile ? 2 : 1;
      for (const offset of [0, 1, -1, 2, -2, 3, -3, 5, -5]) {
        const raw = Math.max(0, Math.min(TOTAL - 1, n + offset * stride)),
          k = mobile && raw !== TOTAL - 1 ? Math.floor(raw / 2) * 2 : raw;
        if (cache.has(k) || pending.has(k) || pending.size >= 4) continue;
        pending.add(k);
        const im = new Image();
        im.decoding = "async";
        im.onload = () => {
          pending.delete(k);
          if (!alive) return;
          cache.set(k, im);
          while (cache.size > (mobile ? 12 : 20)) {
            const far = [...cache.keys()].sort(
              (a, b) => Math.abs(b - index()) - Math.abs(a - index()),
            )[0];
            cache.delete(far);
          }
          setReady(true);
          draw();
          load();
        };
        im.onerror = () => pending.delete(k);
        im.src = `/media/brand-v3/${mobile ? "sequence-mobile" : "sequence"}/${String(k + 1).padStart(4, "0")}.webp`;
      }
    };
    loadRef.current = load;
    const tick = () => {
      raf = 0;
      if (
        alive &&
        active &&
        !document.hidden &&
        !q.matches &&
        p.current >= 0.985
      )
        draw();
    };
    const observe = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        if (!active) coreTick = null;
        if (active) {
          load();
          if (!started) {
            started = true;
            for (const kind of ["body", "iris"]) {
              const im = new Image();
              im.onload = () => {
                if (!alive) return;
                if (kind === "body") base = im;
                else core = im;
                draw();
              };
              im.src = `/media/brand-v3/final-${kind}.webp`;
            }
          }
        }
      },
      { rootMargin: "150px" },
    );
    if (root.current) observe.observe(root.current);
    const change = () => {
      setReduced(q.matches);
      if (q.matches) {
        p.current = 1;
        setValue(100);
      } else load();
      draw();
    };
    change();
    q.addEventListener("change", change);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion:no-preference)", () => {
      const driver = { p: 0 };
      const tween = gsap.to(driver, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
        onUpdate: () => {
          if (manual.current) return;
          p.current = driver.p;
          setValue(Math.round(driver.p * 100));
          load();
          draw();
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
    const resize = new ResizeObserver(draw);
    if (canvas.current) resize.observe(canvas.current);
    document.addEventListener("visibilitychange", draw);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", draw);
      observe.disconnect();
      resize.disconnect();
      mm.revert();
      q.removeEventListener("change", change);
      window.removeEventListener("wheel", resume);
      window.removeEventListener("touchstart", resume);
      cache.clear();
    };
  }, []);
  function seek(value: number) {
    manual.current = true;
    p.current = value / 100;
    setValue(value);
    loadRef.current();
    drawRef.current();
  }
  const act = [...acts].reverse().find(([start]) => value >= start) ?? acts[0];
  return (
    <section
      ref={root}
      id="showcase"
      className={`brand-assembly assembly-v2 ${reduced ? "is-reduced" : ""}`}
      data-atmosphere="ai"
    >
      <div className="assembly-sticky">
        <div className="assembly-title">
          <span className="eyebrow">CITY HUB → CITY TECH</span>
          <h2>
            Um Play.
            <br />
            <span className="muted">Novas formas.</span>
          </h2>
        </div>
        <div className="assembly-visual">
          {(!ready || reduced) && (
            <img
              className="assembly-poster"
              src={
                reduced
                  ? "/media/brand-v3/poster.webp"
                  : "/media/brand-v3/origin.webp"
              }
              alt={
                reduced
                  ? "City Tech — construção tridimensional da marca"
                  : "City Hub — origem do Play"
              }
              loading="lazy"
            />
          )}
          <canvas
            ref={canvas}
            className="assembly-canvas"
            aria-label="Transformação do Play em íris e construção tridimensional da City Tech"
            style={{ visibility: ready && !reduced ? "visible" : "hidden" }}
          />
        </div>
        <p className="assembly-description">{act[2]}</p>
        <span className="assembly-status">
          {String(acts.indexOf(act) + 1).padStart(2, "0")} / {act[1]}{" "}
          <b>{String(value).padStart(3, "0")}%</b>
        </span>
        <nav className="assembly-chapters" aria-label="Etapas da construção">
          {chapters.map(([name, target]) => (
            <button key={name} disabled={reduced} onClick={() => seek(target)}>
              {name}
            </button>
          ))}
        </nav>
        <div className="assembly-progress">
          <label htmlFor="assembly-range">
            <span>ROLE PARA CONSTRUIR. VOLTE PARA EXPLORAR.</span>
            <span>ESTUDO DE IDENTIDADE / BLENDER</span>
          </label>
          <input
            id="assembly-range"
            type="range"
            min="0"
            max="100"
            value={value}
            disabled={reduced}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Progresso da construção da marca"
          />
        </div>
      </div>
    </section>
  );
}
