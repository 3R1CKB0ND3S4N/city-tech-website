"use client";
import {
  SiteDemo,
  LandingDemo,
  AppDemo,
  SystemsDemo,
  UXDemo,
} from "./DigitalDemos";
import { ManualIntelligent, IntegrationsDemo, KnowledgeDemo } from "./AIDemos";
import AILab from "../experiences/AILab";
import {
  NarrativeFilm,
  ProductFilm,
  AdvertisingDemo,
  MotionDemo,
  CGIDemo,
  VFXDemo,
} from "./AudiovisualDemos";
export default function ServiceDemo({ id }: { id: string }) {
  switch (id) {
    case "sites":
      return <SiteDemo />;
    case "landing-pages":
      return <LandingDemo />;
    case "aplicativos":
      return <AppDemo />;
    case "sistemas":
      return <SystemsDemo />;
    case "ux-ui":
      return <UXDemo />;
    case "agentes-de-ia":
      return <AILab />;
    case "automacao-de-processos":
      return <ManualIntelligent />;
    case "integracoes-inteligentes":
      return <IntegrationsDemo />;
    case "ia-sob-medida":
      return <KnowledgeDemo />;
    case "institucionais":
      return <NarrativeFilm />;
    case "produto":
      return <ProductFilm />;
    case "publicidade":
      return <AdvertisingDemo />;
    case "conteudo-de-marca":
      return <NarrativeFilm brand />;
    case "motion-design":
      return <MotionDemo />;
    case "cgi":
      return <CGIDemo />;
    case "vfx":
      return <VFXDemo />;
    default:
      return (
        <div className="story-stage">
          <p>Imagem, direção e construção.</p>
        </div>
      );
  }
}
