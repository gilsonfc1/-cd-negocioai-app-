export const CATEGORIES = ["Serviço", "Insumos", "Contas fixas", "Transporte", "Marketing", "Outros"] as const;

const CATEGORY_RULES: { keywords: string[]; category: (typeof CATEGORIES)[number] }[] = [
  {
    keywords: ["corte", "barba", "cabelo", "manicure", "unha", "sobrancelha", "massagem", "consulta", "atendimento", "sessão"],
    category: "Serviço",
  },
  {
    keywords: ["produto", "insumo", "compra", "material", "estoque", "fornecedor", "mercadoria"],
    category: "Insumos",
  },
  {
    keywords: ["luz", "água", "aluguel", "internet", "telefone", "conta", "energia", "condomínio"],
    category: "Contas fixas",
  },
  {
    keywords: ["transporte", "combustível", "uber", "gasolina", "passagem", "estacionamento"],
    category: "Transporte",
  },
  {
    keywords: ["marketing", "propaganda", "anúncio", "instagram", "facebook", "impulsionar"],
    category: "Marketing",
  },
];

export function suggestCategoryFromRules(description: string): string {
  const normalized = description.toLowerCase();
  for (const rule of CATEGORY_RULES) {
    if (rule.keywords.some((keyword) => normalized.includes(keyword))) {
      return rule.category;
    }
  }
  return "Outros";
}
