import { pageMetadata } from "@/config/seo";
import { site } from "@/config/site";
import ServiceStories from "@/components/ServiceStories";
import type { Metadata } from "next";
import CompetencePage from "@/components/CompetencePage";
export const metadata: Metadata = pageMetadata("/digital", `Digital — Sites, aplicativos e interfaces | ${site.name}`, "Explore interfaces responsivas, sites, landing pages, aplicativos, sistemas e UX/UI.");
export default function Digital() {
  return (
    <CompetencePage index={0}>
      <ServiceStories pillar="digital" />
      <section className="principles section-pad">
        <span className="eyebrow">O QUE CONECTAMOS</span>
        <h2>
          Clareza para usar.
          <br />
          Estrutura para evoluir.
        </h2>
        <div>
          <p>
            <b>Experiência</b>Conteúdo, navegação e desenho de interação
            pensados em conjunto.
          </p>
          <p>
            <b>Construção</b>Interfaces responsivas, acessíveis e cuidadosas com
            o tempo de carregamento.
          </p>
          <p>
            <b>Continuidade</b>Uma base modular para o produto crescer junto com
            a ideia.
          </p>
        </div>
      </section>
    </CompetencePage>
  );
}
