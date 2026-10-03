"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { servicesFor, type Pillar } from "@/lib/services";
import { Brand } from "./Brand";
import { contact, expertise } from "@/lib/content";
export default function Header() {
  const [open, setOpen] = useState(false),
    [mobile, setMobile] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    mobileTrigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    setMobile(false);
  };
  useEffect(() => {
    const resize = () => {
      setOpen(false);
      setMobile(false);
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        close();
        (mobile ? mobileTrigger : trigger).current?.focus();
      }
      if (mobile && e.key === "Tab") {
        const nodes =
          root.current?.querySelectorAll<HTMLElement>("a[href],button");
        const visible = Array.from(nodes || []).filter(
          (n) => n.getClientRects().length,
        );
        const first = visible[0],
          last = visible[visible.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      document.body.style.overflow = "";
    };
  }, [mobile]);
  return (
    <header
      ref={root}
      className={`header ${scrolled || open || mobile ? "solid" : ""}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navegação principal">
          <button
            ref={trigger}
            aria-expanded={open}
            aria-controls="services-menu"
            onClick={() => setOpen(!open)}
          >
            Serviços <span className={open ? "rotate" : ""}>⌄</span>
          </button>
          <Link
            href="/#city-tech"
            onClick={close}
            title="Quem somos, como pensamos e como construímos."
          >
            City Tech
          </Link>
          <Link
            href="/#city-hub"
            onClick={close}
            title="Conheça o ecossistema por trás da City Tech."
          >
            City Hub
          </Link>
          <Link href="/#contato" onClick={close}>
            Contato
          </Link>
        </nav>
        <Link
          className="header-cta"
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Entre em contato <span>↗</span>
        </Link>
        <button
          ref={mobileTrigger}
          className="mobile-toggle"
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? "Fechar ×" : "Menu ☰"}
        </button>
      </div>
      {open && (
        <div className="mega-menu" id="services-menu">
          <div className="menu-intro">
            <span className="eyebrow">Nossas competências</span>
            <p>
              Uma ideia.
              <br />
              Múltiplas possibilidades.
            </p>
          </div>
          <div className="menu-columns">
            {expertise.map((e) => (
              <div className={`menu-column menu-${e.id}`} key={e.id}>
                <span className="mono">{e.number} /</span>
                <h2><Link href={e.href} onClick={close}>{e.name} ↗</Link></h2>
                {e.id === "audiovisual" && <div className="menu-media-preview" aria-hidden="true"><i/><i/><i/></div>}
                {e.id === "digital" && (
                  <div className="menu-ui-preview" aria-hidden="true">
                    <span>● ● ●</span>
                    <i />
                    <i />
                    <b />
                  </div>
                )}
                {e.id === "ai" && (
                  <svg
                    className="menu-network-preview"
                    viewBox="0 0 110 100"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 70L45 20L65 65L98 30M10 70L65 65L95 90M45 20L98 30"
                      fill="none"
                      stroke="currentColor"
                    />
                    {[
                      [10, 70],
                      [45, 20],
                      [65, 65],
                      [98, 30],
                      [95, 90],
                    ].map(([x, y], i) => (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={i === 2 ? 8 : 4}
                        fill="#25113a"
                        stroke="currentColor"
                      />
                    ))}
                  </svg>
                )}
                <ul>
                  {servicesFor(e.id as Pillar).map((s) => (
                    <li key={s.id}><Link href={`${e.href}#${s.id}`} onClick={close}>{s.name}</Link></li>
                  ))}
                </ul>
                <Link className="text-link" href={e.href} onClick={close}>{e.cta} <span>↗</span></Link>
              </div>
            ))}
          </div>
        </div>
      )}
      {mobile && (
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Navegação mobile"
        >
          <span className="eyebrow">Explore City Tech</span>
          {expertise.map((e) => (
            <Link key={e.id} href={e.href} onClick={close}>
              <small>{e.number}</small>
              {e.name}
              <span>↗</span>
            </Link>
          ))}
          {[
            ["city-tech", "City Tech"],
            ["city-hub", "City Hub"],
            ["contato", "Contato"],
          ].map(([id, label]) => (
            <Link key={id} href={"/#" + id} onClick={close}>
              {label}
              <span>↗</span>
            </Link>
          ))}
          <p>Digital. Inteligência Artificial. Audiovisual.</p>
        </nav>
      )}
    </header>
  );
}
