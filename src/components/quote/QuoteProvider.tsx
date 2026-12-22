import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { fetchPlanos, planosFallback } from "@/data/planos";
import { QuoteContext, type QuoteSelection } from "./quote-context";

const loadSheet = () => import("./QuoteSheet");
const QuoteSheet = lazy(loadSheet);

const QuoteProvider = ({ children }: { children: ReactNode }) => {
  const [planos, setPlanos] = useState(planosFallback);
  const [open, setOpen] = useState(false);
  // A chave muda a cada abertura para o formulário começar limpo, com a seleção certa.
  const [request, setRequest] = useState<{ id: number; selection: QuoteSelection } | null>(null);

  useEffect(() => {
    let active = true;
    fetchPlanos().then((p) => active && p && setPlanos(p));
    // Adianta o código do formulário ao primeiro gesto, sem pesar na abertura da página.
    const gestures = ["scroll", "pointerdown", "keydown"] as const;
    const preload = () => {
      gestures.forEach((g) => window.removeEventListener(g, preload));
      loadSheet().catch(() => {});
    };
    gestures.forEach((g) => window.addEventListener(g, preload, { passive: true }));
    return () => {
      active = false;
      gestures.forEach((g) => window.removeEventListener(g, preload));
    };
  }, []);

  const openQuote = useCallback((selection: QuoteSelection = {}) => {
    setRequest((r) => ({ id: (r?.id ?? 0) + 1, selection }));
    setOpen(true);
  }, []);

  const value = useMemo(
    () => ({ planos, minPrice: Math.min(...planos.map((p) => p.preco_base)), openQuote }),
    [planos, openQuote]
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}
      {request && (
        <Suspense fallback={null}>
          <QuoteSheet
            key={request.id}
            open={open}
            onOpenChange={setOpen}
            planos={planos}
            selection={request.selection}
          />
        </Suspense>
      )}
    </QuoteContext.Provider>
  );
};

export default QuoteProvider;
