import { pageMetadata } from "@/config/seo";
import { site } from "@/config/site";
import ServiceStories from "@/components/ServiceStories";
import type { Metadata } from "next";
import CompetencePage from "@/components/CompetencePage";
export const metadata: Metadata = pageMetadata("/ai-automation", `AI & Automation — Inteligência aplicada | ${site.name}`, "Agentes, automações e integrações para conectar informações e transformar processos.");
export default function AI() {
  return (
    <CompetencePage index={1}>
      <ServiceStories pillar="ai" />
      <section className="principles section-pad">
        <span className="eyebrow">AUTOMAÇÃO COM INTENÇÃO</span>
        <h2>
          Conectar processos.
          <br />
          Preservar o controle.
        </h2>
        <div>
          <p>
            <b>Contexto antes de tecnologia</b>O ponto de partida é o processo:
            entradas, decisões e resultado esperado.
          </p>
          <p>
            <b>Exceções visíveis</b>Etapas que precisam de revisão devem
            encontrar as pessoas certas.
          </p>
          <p>
            <b>Integração coerente</b>Uma solução deve fazer sentido dentro das
            ferramentas e rotinas do projeto.
          </p>
        </div>
      </section>
    </CompetencePage>
  );
}
