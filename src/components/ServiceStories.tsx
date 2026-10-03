import ServiceDemo from "./services/ServiceDemo";
import { servicesFor, familyLabels, type Pillar } from "@/lib/services";
export default function ServiceStories({ pillar }: { pillar: Pillar }) {
  const items = servicesFor(pillar);
  return (
    <section id="experiencia" className={`service-stories territory-${pillar}`}>
      <div className="service-index section-pad">
        <span className="eyebrow">SERVIÇOS / ENTENDA E EXPERIMENTE</span>
        <h2>
          O que podemos
          <br />
          <span className="muted">construir juntos.</span>
        </h2>
        <nav aria-label="Serviços desta competência">
          {items.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.name}
              <span>↘</span>
            </a>
          ))}
        </nav>
      </div>
      {items.map((s, i) => (
        <article
          className="service-story section-pad"
          id={s.id}
          key={s.id}
          data-service={s.id}
        >
          <div className="story-copy">
            <span className="eyebrow">
              {String(i + 1).padStart(2, "0")} / {familyLabels[s.family]}
            </span>
            <h2>{s.name}</h2>
            <dl>
              <dt>O que é</dt>
              <dd>{s.what}</dd>
              <dt>Como ajuda</dt>
              <dd>{s.benefit}</dd>
              <dt>Exemplo ilustrativo</dt>
              <dd>{s.example}</dd>
            </dl>
          </div>
          <div className="story-demonstration">
            <p className="story-prompt">{s.prompt}</p>
            <ServiceDemo id={s.id} />
            <span className="demo-disclaimer">
              DEMONSTRAÇÃO CONCEITUAL · SEM CLIENTE ASSOCIADO
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
