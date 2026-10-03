import Link from "next/link";
import IdeaNarrative from "./experiences/IdeaNarrative";
import {SiteDemo} from "./services/DigitalDemos";
import {ManualIntelligent} from "./services/AIDemos";
import {AudiovisualIntro} from "./services/AudiovisualDemos";
import LiveBrand from "./experiences/LiveBrand";
import ConvergenceLab from "./experiences/ConvergenceLab";
import { contact, expertise } from "@/lib/content";
export function ContactLink({
  children,
  className = "button",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-topline">
        <span className="eyebrow">
          <i className="status-dot" />
          Tecnologia. Digital. Audiovisual.
        </span>
        <span className="mono">PARTE DO ECOSSISTEMA CITY HUB</span>
      </div>
      <div className="hero-live-brand">
        <LiveBrand />
      </div>
      <div className="hero-services" aria-label="Competências">
        <Link href="/digital">
          <span>01</span>Digital ↗
        </Link>
        <Link href="/ai-automation">
          <span>02</span>AI & Automation ↗
        </Link>
        <Link href="/audiovisual">
          <span>03</span>Audiovisual ↗
        </Link>
      </div>
      <div className="hero-copy">
        <h1 className="hero-title">
          <span className="line">Transformamos</span>
          <span className="line">ideias em</span>
          <span className="line outlined">experiências.</span>
        </h1>
        <div className="hero-bottom">
          <p>
            Digital. Inteligência Artificial. Audiovisual.
            <br />
            <span className="muted">
              Competências conectadas. Ideias em movimento.
            </span>
          </p>
          <ContactLink>Entre em contato</ContactLink>
        </div>
      </div>
      <div className="hero-foot">
        <a href="#manifesto">
          EXPLORAR <span>↓</span>
        </a>
        <span>TECNOLOGIA COM INTENÇÃO.</span>
        <span className="mono">01 — 09</span>
      </div>
    </section>
  );
}
export function Manifesto() {
  return (
    <section id="manifesto" className="manifesto section-pad">
      <span className="eyebrow">01 / O que nos move</span>
      <h2>
        <span>Tecnologia não é o fim.</span>
        <br />
        <span>É o que transforma</span>
        <br />
        <span>uma ideia em algo real.</span>
      </h2>
      <IdeaNarrative />
      <div className="manifesto-bottom">
        <span className="tiny-cross">+</span>
        <p>
          Criamos soluções digitais, inteligência aplicada e experiências
          audiovisuais para empresas, marcas, projetos e pessoas.
        </p>
      </div>
    </section>
  );
}
export function Expertise() {
  return (
    <section id="servicos" className="expertise">
      <div className="expertise-intro section-pad">
        <span className="eyebrow">02 / Nossas competências</span>
        <h2 className="section-heading">
          Três perspectivas.
          <br />
          <span className="muted">Infinitas conexões.</span>
        </h2>
      </div>
      {expertise.map((e, i) => (
        <article
          className={`expertise-row expertise-${e.id}`}
          id={e.id}
          key={e.id}
        >
          <div className="expertise-content">
            <div className="expertise-name">
              <span className="mono">/{e.number}</span>
              <h3>{e.name}</h3>
              <span className="tiny-cross">+</span>
            </div>
            <h4 className="section-heading">{e.title}</h4>
            <p>{e.description}</p>
            <ul className="services-list">
              {e.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <Link href={e.href} className="text-link">
              {e.cta}
              <span>↗</span>
            </Link>
          </div>
          <div className="expertise-media">
            {i === 0 ? (
              <SiteDemo compact />
            ) : i === 1 ? (
              <ManualIntelligent compact />
            ) : (
              <AudiovisualIntro />
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
export function Convergence() {
  return (
    <section id="convergencia" className="convergence section-pad">
      <div>
        <span className="eyebrow">03 / Convergência</span>
        <h2 className="section-heading">
          E quando um projeto
          <br />
          precisa de <em>tudo isso?</em>
        </h2>
        <p>Nem toda ideia cabe em uma única disciplina.</p>
        <p>
          Um lançamento pode precisar de um site, um filme de produto, CGI e uma
          automação trabalhando juntos.
        </p>
        <p>
          A City Tech conecta diferentes competências para construir uma solução
          coerente do início ao fim.
        </p>
      </div>
      <ConvergenceLab />
    </section>
  );
}
export function About() {
  return (
    <section id="city-tech" className="about section-pad">
      <span className="eyebrow">05 / City Tech</span>
      <h2 className="section-heading">
        Tecnologia para
        <br />
        tirar ideias <span className="muted">do papel.</span>
      </h2>
      <div className="about-bottom">
        <div className="about-statement">
          Uma ideia.
          <br />
          Diferentes competências.
          <br />
          <span className="muted">Uma solução.</span>
        </div>
        <div>
          <p>
            A City Tech é o braço de tecnologia e produção digital do
            ecossistema City Hub.
          </p>
          <p>
            Desenvolvemos soluções para empresas, marcas, projetos e pessoas —
            da primeira ideia à entrega.
          </p>
          <p>
            Desenvolvimento digital, inteligência artificial e produção
            audiovisual convivem dentro da mesma estrutura para resolver
            problemas que nem sempre cabem em uma única disciplina.
          </p>
        </div>
      </div>
    </section>
  );
}
export function Hub() {
  return (
    <section id="city-hub" className="hub section-pad">
      <div className="hub-graphic" aria-hidden="true">
        <span>
          CITY
          <br />
          <b>HUB</b>
          <i>↗</i>
        </span>
        <div className="hub-grid" />
      </div>
      <div className="hub-copy">
        <span className="eyebrow">06 / Part of City Hub</span>
        <h2 className="section-heading">
          Tecnologia encontra produção, conhecimento e negócios.
        </h2>
        <p>
          A City Tech faz parte do City Hub, um ecossistema que conecta
          comunicação, produção, conhecimento, negócios e inovação.
        </p>
        <p>
          A estrutura permite aproximar tecnologia, criação e produção dentro de
          um mesmo ambiente.
        </p>
        <a className="text-link" href="#contato">
          Conecte sua próxima ideia <span>↗</span>
        </a>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section id="contato" className="contact section-pad">
      <span className="eyebrow">
        <i className="status-dot" />
        07 / Vamos conversar
      </span>
      <h2 className="section-heading">
        Tem uma ideia?
        <br />
        <span className="muted">Vamos construí-la.</span>
      </h2>
      <div className="contact-links">
        <ContactLink>Falar pelo WhatsApp</ContactLink>
        <a className="email-link" href={"mailto:" + contact.email}>
          {contact.email}
          <span>↗</span>
        </a>
      </div>
    </section>
  );
}
