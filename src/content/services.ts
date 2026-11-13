import {
  Code2,
  Database,
  Globe2,
  Workflow,
  ShieldCheck,
  BarChart3,
  Layers,
} from "lucide-react";

export const services = [
  {
    icon: Code2,
    title: "Sistemas Web",
    description:
      "Aplicações completas com autenticação, dashboards, relatórios e regras de negócio.",
    items: ["Dashboards", "Login e permissões", "Relatórios", "Deploy"],
  },
  {
  icon: Layers,
  title: "SAAS",
  description:
    "Plataformas SaaS escaláveis com gestão de usuários, assinaturas, pagamentos, dashboards e automações.",
  items: ["Gestão de usuários", "Planos e assinaturas", "Pagamentos", "Dashboards e métricas"],
},
  {
    icon: Database,
    title: "APIs e Backend",
    description:
      "Backends robustos, banco de dados, integrações e arquitetura para crescimento.",
    items: ["Node.js", "PostgreSQL", "APIs REST", "Integrações"],
  },
  {
    icon: Globe2,
    title: "Sites Profissionais",
    description:
      "Sites institucionais e landing pages com SEO, performance e foco em conversão.",
    items: ["SEO", "Responsivo", "Performance", "Captação"],
  },
  {
    icon: Workflow,
    title: "Automação",
    description:
      "Automação de tarefas, fluxos internos, relatórios e processos repetitivos.",
    items: ["Fluxos", "Rotinas", "Relatórios", "Integrações"],
  },
  {
    icon: ShieldCheck,
    title: "Segurança e Manutenção",
    description:
      "Correções, melhorias, boas práticas, revisão técnica e evolução de sistemas.",
    items: ["Refatoração", "Correções", "Monitoramento", "Suporte"],
  },
  {
    icon: BarChart3,
    title: "Dashboards",
    description:
      "Painéis gerenciais com dados organizados para tomada de decisão.",
    items: ["Indicadores", "Gráficos", "Filtros", "Exportação"],
  },
];
