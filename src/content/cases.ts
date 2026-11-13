import {
  Bot,
  Code2,
  Languages,
  Monitor,
  Snowflake,
  Smartphone,
} from "lucide-react";

export const cases = [
  {
    title: "Sistema de Gestão de Frotas",
    category: "Sistema web · Gestão pública",
    description:
      "Sistema para gestão de frotas públicas, reunindo veículos, motoristas, viagens, mapas, auditoria e relatórios em uma única plataforma.",
    techs: ["React", "Node.js", "PostgreSQL", "OpenStreetMap"],
    icon: Monitor,
    image: "/images/projects/sistema-frotas.png",
    url: undefined,
  },
  {
    title: "Russo Parfum",
    category: "E-commerce · Perfumaria",
    description:
      "Loja virtual de perfumes com catálogo, busca, painel administrativo, controle de estoque e acompanhamento de pedidos.",
    techs: ["React", "Node.js", "PostgreSQL", "E-commerce"],
    icon: Monitor,
    image: undefined,
    url: undefined,
  },
  {
    title: "Delled",
    category: "Catálogo digital & geração de leads",
    description:
      "Site institucional para apresentar produtos e serviços com clareza, fortalecer a credibilidade da empresa e gerar contatos comerciais qualificados.",
    techs: ["React", "Tailwind CSS", "Node.js"],
    icon: Monitor,
    image: "/images/projects/delled.jpg",
    url: "https://delledproduct.tecnologia.ws/",
    status: "Em desenvolvimento",
  },
  {
    title: "AER Refrigeração",
    category: "Catálogo interativo",
    description:
      "Plataforma para refrigeração comercial e industrial, com equipamentos, manutenção preventiva e projetos personalizados para o setor alimentício.",
    techs: ["React", "Three.js", "Hospedagem"],
    icon: Snowflake,
    image: "/images/projects/aer.jpg",
    url: "https://www.aerrefrigeracao.com.br/",
  },
  {
    title: "Yixin Traduções",
    category: "Editora & tradução",
    description:
      "Plataforma para uma editora independente de literatura chinesa, com interpretação, legendagem, localização de games e catálogo de publicações.",
    techs: ["Remix", "Three.js", "Localização"],
    icon: Languages,
    image: "/images/projects/yixin.jpg",
    url: "https://yixin.com.br/",
  },
  {
    title: "Chatbot Delled",
    category: "Automação & atendimento",
    description:
      "Chatbot que automatiza o atendimento, qualifica leads e responde dúvidas frequentes a qualquer hora, ajudando a equipe a ganhar agilidade.",
    techs: ["Node.js", "React", "Automação"],
    icon: Bot,
    image: "/images/projects/chatbot.jpg",
    url: "https://chatbot-29e6d.web.app/",
  },
  {
    title: "Talk About It",
    category: "Aplicativo mobile",
    description:
      "Aplicativo em React Native para aproximar pessoas por meio de conversas significativas, com interface intuitiva e experiência nativa.",
    techs: ["React Native", "Node.js", "Mobile"],
    icon: Smartphone,
    image: "/images/projects/talkaboutit.jpg",
    url: "https://play.google.com/store/apps/details?id=com.talkaboutit&hl=pt",
    status: "Em desenvolvimento",
  },
];
