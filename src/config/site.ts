/** Public identity only. Never put credentials in this module. */
export const site = {
  name: "City Tech",
  ecosystem: "City Hub",
  title: "City Tech — Ideias em experiências",
  description: "Digital, inteligência artificial e audiovisual. A City Tech conecta competências para transformar ideias em experiências. Parte do ecossistema City Hub.",
  locale: "pt_BR",
  language: "pt-BR",
  contact: {
    email: "ericksilvabondesan@gmail.com",
    phone: "+55 12 98861-8420",
    whatsapp: "https://wa.me/5512988618420?text=" + encodeURIComponent("Olá! Vim pelo site da City Tech e gostaria de conversar sobre um projeto."),
  },
  brand: { master: "/brand/logo%20definida.png", logo2d: "/brand/Logo%202d.jpg" },
} as const;
export const publicRoutes = ["/", "/digital", "/ai-automation", "/audiovisual"] as const;
