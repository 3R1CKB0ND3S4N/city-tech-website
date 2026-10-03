"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function DigitalJourney() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "center 50%",
              scrub: 1,
            },
          })
          .fromTo(".journey-point", { scale: 1 }, { scale: 0, duration: 0.2 })
          .fromTo(
            ".journey-grid",
            { clipPath: "inset(50%)" },
            { clipPath: "inset(0%)", duration: 0.4 },
            0,
          )
          .fromTo(
            ".journey-block",
            { scaleY: 0.02, opacity: 0.2 },
            { scaleY: 1, opacity: 1, stagger: 0.06, duration: 0.5 },
            0.25,
          )
          .to(
            ".journey-frame",
            {
              borderColor: "#91e8fb",
              backgroundColor: "#102f45",
              duration: 0.3,
            },
            0.7,
          )
          .fromTo(
            ".journey-product",
            { clipPath: "inset(50% 0 50% 0)", scale: 0.9 },
            { clipPath: "inset(0%)", scale: 1, duration: 0.7 },
            1,
          )
          .to(".journey-grid", { opacity: 0.12, duration: 0.5 }, 1);
      }, ref);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="digital-journey section-pad" ref={ref}>
      <div>
        <span className="eyebrow">DA ESTRUTURA À EXPERIÊNCIA</span>
        <h2>
          Uma interface
          <br />
          não nasce pronta.
        </h2>
        <p>
          Organização, hierarquia e movimento transformam uma estrutura em um
          produto que faz sentido para quem usa.
        </p>
        <ol>
          <li>01 / Estrutura</li>
          <li>02 / Interface</li>
          <li>03 / Interação</li>
        </ol>
      </div>
      <div className="journey-frame">
        <i className="journey-point" />
        <div className="journey-grid">
          {Array.from({ length: 12 }, (_, i) => (
            <i className="journey-block" key={i} />
          ))}
        </div>
        <div className="journey-product">
          <div>
            <b>órbita®</b>
            <span>IDEIAS EM MOVIMENTO</span>
          </div>
          <h3>
            Seu próximo
            <br />
            movimento.
          </h3>
          <p>
            Uma interface conecta o que você imagina ao que as pessoas podem
            fazer.
          </p>
          <a href="#experiencia">Experimente a interface ↗</a>
        </div>
        <strong>IDEIA → PRODUTO</strong>
      </div>
    </section>
  );
}
