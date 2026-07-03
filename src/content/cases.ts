import { BarChart3, Code2, ShoppingBag, Truck } from "lucide-react";

export const cases = [
  {
    title: "Sistema de Gestão de Frotas",
    category: "Sistema Web",
    icon: Truck,
    description:
      "Sistema completo para gestão de frotas públicas, com veículos, motoristas, viagens, mapas, auditoria e relatórios.",
    features: [
      "Controle de veículos",
      "Mapa em tempo real",
      "Gestão de motoristas",
      "Relatórios",
    ],
    techs: ["React", "Node.js", "PostgreSQL", "OpenStreetMap"],
  },
  {
    title: "Loja Virtual de Perfumes",
    category: "E-commerce",
    icon: ShoppingBag,
    description:
      "Plataforma de e-commerce para venda de perfumes, com catálogo, busca, painel administrativo, estoque e pedidos.",
    features: ["Catálogo", "Painel Admin", "Pedidos", "Estoque"],
    techs: ["React", "Node", "PostgreSQL", "E-commerce"],
  },
  {
    title: "Dashboard Administrativo",
    category: "Business Intelligence",
    icon: BarChart3,
    description:
      "Painel para acompanhamento de indicadores, filtros, gráficos e visualização de dados em tempo real.",
    features: ["Indicadores", "Gráficos", "Filtros avançados", "Exportação"],
    techs: ["Next.js", "Node.js", "PostgreSQL", "Charts"],
  },
  {
    title: "Integrações e APIs",
    category: "Backend",
    icon: Code2,
    description:
      "APIs REST e integrações entre sistemas corporativos, automatizando processos e comunicação entre plataformas.",
    features: ["APIs REST", "Webhooks", "Autenticação", "Integrações"],
    techs: ["Node.js", "REST API", "Webhooks", "PostgreSQL"],
  },
];
