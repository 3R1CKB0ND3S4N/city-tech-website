import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import Motion from "./Motion";
import { ContactLink } from "./Sections";
import { expertise, contact } from "@/lib/content";
import Ambient from "./experiences/Ambient";
export default function CompetencePage({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const e = expertise[index],
    next = expertise[(index + 1) % 3];
  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <Header />
      <Ambient />
      <main id="main" className={`competence-page territory-${e.id}`}>
        <section className="competence-hero section-pad" data-atmosphere={e.id}>
          <Link href="/" className="back-link">
            ← City Tech / início
          </Link>
          <div className="competence-word" aria-hidden="true">
            {e.id === "ai" ? "AI" : e.name}
          </div>
          <span className="eyebrow">
            0{index + 1} / {e.name}
          </span>
          <h1>{e.title}</h1>
          <div className="competence-hero-bottom">
            <p>{e.description}</p>
            <a href="#experiencia" className="text-link">
              Explore a experiência <span>↓</span>
            </a>
          </div>
        </section>
        {children}
        <section className="competence-contact section-pad">
          <span className="eyebrow">DA POSSIBILIDADE AO SEU PROJETO</span>
          <h2>
            Vamos construir
            <br />a próxima ideia?
          </h2>
          <div className="contact-links">
            <ContactLink>Iniciar um projeto</ContactLink>
            <a className="email-link" href={"mailto:" + contact.email}>
              {contact.email} ↗
            </a>
          </div>
        </section>
        <Link className={`next-competence next-${next.id}`} href={next.href}>
          <span className="eyebrow">EXPLORE OUTRA COMPETÊNCIA</span>
          <strong>{next.name}</strong>
          <span className="next-arrow">↗</span>
        </Link>
      </main>
      <Footer />
      <Motion />
    </>
  );
}
