import fallback from "./planos.json";

export interface Plano {
  key: string;
  name: string;
  preco_base: number;
  descricao: string;
  features: { text: string; novo?: boolean }[];
  addons: { text: string; preco?: number }[];
  ordem: number;
}

const sorted = (list: Plano[]) => [...list].sort((a, b) => a.ordem - b.ordem);

export const planosFallback: Plano[] = sorted(fallback as Plano[]);

/** Preços atuais, geridos fora do site. Devolve null se não estiverem disponíveis. */
export async function fetchPlanos(): Promise<Plano[] | null> {
  try {
    const res = await fetch("/api/planos");
    const data = await res.json();
    return res.ok && Array.isArray(data) && data.length > 0 ? sorted(data) : null;
  } catch {
    return null;
  }
}
