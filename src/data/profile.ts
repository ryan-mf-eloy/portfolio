export const profile = {
  name: "Ryan Eloy",
  role: "Senior software engineer",
  city: "São Paulo",
  email: "developer@ryaneloy.dev",
  bio: {
    lead: "I own the messy middle between product, engineering, and infrastructure.",
    // The rest is left out on short phone screens.
    detail:
      "For seven years I’ve turned rough ideas into production systems: payments, loyalty, ticketing, and AI-powered support at scale.",
    stack: "Mostly TypeScript, Node.js, React, and AWS.",
  },
  links: {
    github: "https://github.com/ryan-mf-eloy",
    linkedin: "https://linkedin.com/in/ryan-eloy-5906b91a5",
    whatsapp: "https://wa.me/5511973041534",
  },
  cv: [
    {
      lang: "en",
      label: "English",
      short: "CV EN",
      href: "/ryan-eloy-cv.pdf",
      title: "Download CV in English (PDF)",
    },
    {
      lang: "pt-BR",
      label: "Português",
      short: "CV PT",
      href: "/ryan-eloy-curriculo.pdf",
      title: "Baixar currículo em português (PDF)",
    },
  ],
} as const;
