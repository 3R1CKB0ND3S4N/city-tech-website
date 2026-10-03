import { servicesFor } from "./services";
import { site } from "@/config/site";
export const contact = site.contact;
export const expertise = [
  {
    id: "digital",
    href: "/digital",
    number: "01",
    name: "Digital",
    title: "Produtos digitais que funcionam tão bem quanto parecem.",
    description:
      "Sites, landing pages, aplicativos, sistemas e interfaces construídos para transformar necessidades reais em experiências digitais claras, rápidas e memoráveis.",
    services: ["Sites", "Landing Pages", "Aplicativos", "Sistemas", "UX/UI"],
    cta: "Explore Digital",
  },
  {
    id: "ai",
    href: "/ai-automation",
    number: "02",
    name: "AI & Automation",
    title: "Inteligência aplicada a problemas reais.",
    description:
      "Criamos soluções de inteligência artificial e automação para reduzir processos manuais, conectar informações e transformar tecnologia em eficiência real para negócios e projetos.",
    services: servicesFor("ai").map(s => s.name),
    cta: "Explore AI",
  },
  {
    id: "audiovisual",
    href: "/audiovisual",
    number: "03",
    name: "Audiovisual",
    title: "Ideias que ganham movimento, volume e presença.",
    description:
      "Produção audiovisual para apresentar empresas, produtos, marcas e ideias com clareza, impacto e identidade.",
    services: servicesFor("audiovisual").map(s => s.name),
    cta: "Explore Audiovisual",
  },
];
export const assets = site.brand;
