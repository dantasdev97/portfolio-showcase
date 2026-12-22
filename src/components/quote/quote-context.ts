import { createContext, useContext } from "react";
import type { Plano } from "@/data/planos";

export interface QuoteSelection {
  planoKey?: string;
  addons?: string[];
}

export interface QuoteContextValue {
  planos: Plano[];
  /** Preço mais baixo entre os planos. */
  minPrice: number;
  openQuote: (selection?: QuoteSelection) => void;
}

export const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuote(): QuoteContextValue {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("useQuote precisa de QuoteProvider");
  return value;
}
