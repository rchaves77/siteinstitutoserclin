export const SERCLIN = {
  name: "Instituto SerClin",
  tagline: "Clínica de neuropsicologia e psicologia",
  address: "Rua Sorocaba, 140, Doca Furtado, Rio Branco (AC)",
  addressLine1: "Rua Sorocaba, 140",
  addressLine2: "Doca Furtado, Rio Branco (AC)",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Sorocaba+140+Doca+Furtado+Rio+Branco+AC",
  phoneDisplay: "(68) 99216-1717",
  phoneHref: "tel:+5568992161717",
  whatsappDigits: "5568992161717",
  email: "institutoserclin@gmail.com",
  instagramUrl: "https://www.instagram.com/institutoserclin/",
  siteUrl: "institutoserclin.vercel.app",
  hours: "segunda a sexta, das 8h às 12h e das 14h às 18h",
  responsible: {
    name: "Dra. Helenara Chaves",
    role: "Neuropsicóloga e responsável técnica",
    crp: "CRP 24/02216",
    education: "Formação em neuropsicologia pela USP de São Paulo",
    experience: "Mais de 10 anos de atuação clínica",
    reports: "Mais de 2.500 laudos emitidos",
  },
  regions: [
    "Rio Branco",
    "Senador Guiomard",
    "Acrelândia",
    "Distrito de Extrema",
    "Nova Califórnia",
    "Vista Alegre do Abunã",
    "Porto Acre",
    "Vila do V",
    "Vila do INCRA",
  ],
  surroundingRegions: [
    "Senador Guiomard",
    "Acrelândia",
    "Distrito de Extrema",
    "Nova Califórnia",
    "Vista Alegre do Abunã",
    "Porto Acre",
    "Vila do V",
    "Vila do INCRA",
  ],
} as const;

export type WhatsAppOrigin =
  | "geral"
  | "empresas"
  | "escolas"
  | "familias"
  | "social"
  | "escritorios"
  | "ficha-escolar";

const WHATSAPP_MESSAGES: Record<WhatsAppOrigin, string> = {
  geral:
    "Olá! Vim pelo site do Instituto SerClin e gostaria de falar com a equipe.",
  empresas:
    "Olá! Vim pela página de empresas do site do Instituto SerClin e gostaria de solicitar uma proposta técnica para riscos psicossociais.",
  escolas:
    "Olá! Vim pela página de escolas do site do Instituto SerClin e gostaria de apresentar as modalidades à coordenação.",
  familias:
    "Olá! Vim pela página de famílias do site do Instituto SerClin e gostaria de entender qual avaliação faz sentido para o meu caso.",
  social:
    "Olá! Vim pela página do SerClin Social e gostaria de saber sobre a inscrição do próximo ciclo.",
  escritorios:
    "Olá! Vim pela página de escritórios e órgãos públicos do site do Instituto SerClin e gostaria de falar sobre convênio institucional.",
  "ficha-escolar":
    "Olá! Vim pela página de escolas do site do Instituto SerClin e gostaria de enviar uma ficha de encaminhamento.",
};

export function getWhatsAppUrl(
  origin: WhatsAppOrigin = "geral",
  customMessage?: string
): string {
  const text = customMessage ?? WHATSAPP_MESSAGES[origin];
  return `https://wa.me/${SERCLIN.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export interface PageMeta {
  title: string;
  description: string;
}

export const SEO_BY_ROUTE: Record<string, PageMeta> = {
  "/": {
    title: "Neuropsicologia em Rio Branco (AC) | Instituto SerClin",
    description:
      "Avaliação neuropsicológica com método, prazo e documento em Rio Branco (AC). Responsável técnica Dra. Helenara Chaves, CRP 24/02216.",
  },
  "/sobre": {
    title: "Dra. Helenara Chaves | Instituto SerClin",
    description:
      "Neuropsicóloga, CRP 24/02216, formação em neuropsicologia pela USP, mais de 10 anos de atuação e mais de 2.500 laudos emitidos.",
  },
  "/empresas": {
    title: "Riscos psicossociais e NR-1 | Instituto SerClin",
    description:
      "Apoio técnico em riscos psicossociais para o PGR: escopo em nove etapas, entrega em 45 dias e resultados anônimos. Fale com a equipe.",
  },
  "/escolas": {
    title: "Neuropsicologia para escolas | Instituto SerClin",
    description:
      "Avaliação com relatório escolar, laudo institucional e assessoria pedagógica continuada para a equipe pedagógica de Rio Branco (AC).",
  },
  "/escritorios": {
    title: "Laudo para escritórios e órgãos públicos | SerClin",
    description:
      "Apoio técnico a escritórios previdenciários e órgãos públicos: prazo em contrato e laudo com descrição funcional. Instituto SerClin.",
  },
  "/familias": {
    title: "Avaliação neuropsicológica para famílias | SerClin",
    description:
      "Avaliação, laudo e acompanhamento para crianças, adolescentes e adultos em Rio Branco (AC). Devolutiva com plano escrito e relatório escolar.",
  },
  "/laudos": {
    title: "Laudo, relatório e declaração | Instituto SerClin",
    description:
      "Cada documento serve a uma finalidade. Entenda a diferença entre laudo, relatório e declaração antes de fazer o pedido à escola ou à empresa.",
  },
  "/serclin-social": {
    title: "SerClin Social: acesso ampliado | Instituto SerClin",
    description:
      "Programa de acesso ampliado da clínica, com vagas por ciclo trimestral, critério objetivo e seleção por comissão. Veja os critérios publicados.",
  },
  "/conteudo": {
    title: "Conteúdo sobre cognição e documentos | SerClin",
    description:
      "Artigos da equipe do Instituto SerClin sobre função cognitiva, sinais no dia a dia, avaliação, escola, documentos e direitos.",
  },
  "/contato": {
    title: "Contato e endereço | Instituto SerClin, Rio Branco",
    description:
      "Fale com a equipe: Rua Sorocaba, 140, Doca Furtado, Rio Branco (AC). WhatsApp (68) 99216-1717. Atendimento de segunda a sexta.",
  },
  "/portal": {
    title: "Portal do Paciente | Instituto SerClin",
    description:
      "Retire laudos com token, acesse informativos da clínica e conheça os e-books da Dra. Helenara Chaves (CRP 24/02216).",
  },
};

export const PUBLIC_NAV_ITEMS = [
  { label: "Início", to: "/" },
  { label: "Sobre", to: "/sobre" },
  { label: "Famílias", to: "/familias" },
  { label: "Empresas", to: "/empresas" },
  { label: "Escolas", to: "/escolas" },
  { label: "Escritórios", to: "/escritorios" },
  { label: "Laudos", to: "/laudos" },
  { label: "SerClin Social", to: "/serclin-social" },
  { label: "Conteúdo", to: "/conteudo" },
  { label: "Contato", to: "/contato" },
] as const;
