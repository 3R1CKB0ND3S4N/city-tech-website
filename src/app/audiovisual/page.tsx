import { pageMetadata } from "@/config/seo";
import { site } from "@/config/site";
import ServiceStories from "@/components/ServiceStories";
import type { Metadata } from "next";
import CompetencePage from "@/components/CompetencePage";
export const metadata: Metadata = pageMetadata("/audiovisual", `Audiovisual — Imagem, motion, CGI e VFX | ${site.name}`, "Explore produção audiovisual, filmes de produto, motion design, 3D, CGI e VFX.");
export default function Audiovisual() {
  return (
    <CompetencePage index={2}>
      <ServiceStories pillar="audiovisual" />
      <section className="principles section-pad">
        <span className="eyebrow">DA DIREÇÃO À ENTREGA</span>
        <h2>
          Cada imagem
          <br />
          tem uma intenção.
        </h2>
        <div>
          <p>
            <b>Direção visual</b>Composição, luz e linguagem alinhadas ao que
            precisa ser comunicado.
          </p>
          <p>
            <b>Produção e construção</b>Imagem captada, animação e 3D podem
            participar da mesma narrativa.
          </p>
          <p>
            <b>Finalização</b>Montagem, motion e composição conectam as partes
            em uma experiência.
          </p>
        </div>
      </section>
    </CompetencePage>
  );
}
