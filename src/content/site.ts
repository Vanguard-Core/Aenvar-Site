export const site = {
  brand: "GWT - Gracelli Web Tech",
  tagline: "Desenvolvimento de software sob medida para empresas",
  description:
    "Criação de sistemas web, APIs e Integrações com foco em performance, segurança e entregas objetivas",
  city: "Mairiporã",
  state: "SP",
  cnpj: "53.461.946/0001-11",
  email: "gracellialec@gmail.com",
  whatsapp: {
    phoneE164: "5511976053974",
    message:
      "Olá! Vim pelo site e quero um orçamento. Podemos conversar sobre meu projeto?",
  },
  nav: [
    { label: "Serviços", href: "/servicos" },
    { label: "Cases", href: "/cases" },
    { label: "Sobre", href: "/sobre" },
    { label: "Serviços", href: "/contato" },
  ],
  services: [
    {
      title: "Sistemas Web",
      desc: "Aplicações com autenticação, dashboards, regras de negócio e relatórios.",
      bullets: ["Login/Perfis", "Painéis e métricas", "Deploy e manutenção"],
    },
    {
      title: "APIs e Integrações",
      desc: "Integrações com ERPs, gateways de pagamento, CRMs, automação e dados.",
      bullets: ["REST/GraphQL", "Webhooks", "Observabilidade"],
    },
    {
      title: "Sites e Lading Pages",
      desc: "Presença digital rápida, responsiva, com SEO e foco em conversão.",
      bullets: ["SEO técnico", "Performance", "Formulários e captação"],
    },
  ],
  cases: [
    {
      title: "Gestão de Frota",
      desc: "Sistema web para agendamento, veículos, motoristas e auditoria de uso.",
      stack: ["React", "Node.js", "PostgreSQL"],
      result: "Centralização de solicitações e reastreabilidade operacional.",
    },
    {
      title: "Dashboard Operacional",
      desc: "Painel com indicadores, filtros e exportação para tomada de decisão.",
      stack: ["Next.js", "API", "SQL"],
      result: "Redução de tempo na geração de relatórios e maior visibilidade.",
    },
  ],
  process: [
    {
      title: "Descoberta",
      desc: "Levantamento de requisitos, contexto, riscos e prioridades.",
    },
    {
      title: "Proposta",
      desc: "Escopo, prazos, marcos e custos com transparência.",
    },
    {
      title: "Implementação",
      desc: "Entrega incremental com validação contínua.",
    },
    {
      title: "Entrega e Suporte",
      desc: "Deploy, documentação e suporte pós-entrega.",
    },
  ],
  differentials: [
    {
      title: "Entrega objetiva",
      desc: "Escopo e prazos claros, com comunicação direta.",
    },
    {
      title: "Qualidade técnica",
      desc: "Código organizado, testes quando necessário e boas práticas.",
    },
    {
      title: "Visão de produto",
      desc: "Foco em resolver o problema com eficiência.",
    },
  ],
};

export function whatsappLink() {
  const base = `https://wa.me/${site.whatsapp.phoneE164}`;
  const text = encodeURIComponent(site.whatsapp.message);
  return `${base}?text=${text}`;
}
