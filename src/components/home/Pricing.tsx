import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check } from "lucide-react";
import { useQuote } from "@/components/quote/quote-context";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const SHORT: Record<string, string> = { landing: "Landing", loja: "Loja", app: "App" };

const Pricing = () => {
  const { planos, openQuote } = useQuote();
  const [key, setKey] = useState(planos[0].key);
  const [addons, setAddons] = useState<string[]>([]);
  const index = Math.max(0, planos.findIndex((p) => p.key === key));
  const plano = planos[index];

  const select = (next: string) => {
    if (next === key) return;
    setKey(next);
    setAddons([]);
  };

  return (
    <section id="precos" className="shell pt-24 md:pt-36">
      <h2 className="title max-w-[15ch]">Um preço de partida claro.</h2>
      <p className="lead mt-4 max-w-[46ch]">Escolha o que mais se aproxima. O valor final depende do que precisar, e sabe-o antes de começarmos.</p>

      <div className="panel mt-9 p-2.5 md:mt-14">
        <div role="group" aria-label="Escolher plano" className="relative grid rounded-full bg-background p-1" style={{ gridTemplateColumns: `repeat(${planos.length}, 1fr)` }}>
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 rounded-full bg-foreground transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none"
            style={{ width: `calc((100% - 0.5rem) / ${planos.length})`, transform: `translateX(${index * 100}%)` }}
          />
          {planos.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={p.key === plano.key}
              aria-label={p.name}
              onClick={() => select(p.key)}
              className={cn(
                "relative min-h-12 rounded-full px-2 text-[0.9375rem] font-semibold transition-colors duration-200",
                p.key === plano.key ? "text-background" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="md:hidden">{SHORT[p.key] ?? p.name}</span>
              <span className="hidden md:inline">{p.name}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-8 px-4 pb-5 pt-8 md:grid-cols-2 md:gap-12 md:px-8 md:pb-8 md:pt-12">
          <div className="flex flex-col">
            <p className="text-muted-foreground">{plano.name}, desde</p>
            <div className="mt-1 h-[5.5rem] md:h-[8rem]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <m.p
                  key={plano.key}
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(6px)", transition: { duration: 0.12 } }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="text-[5rem] font-semibold leading-none tracking-[-0.06em] tabular-nums md:text-[7.5rem]"
                >
                  {plano.preco_base}
                  <span className="ml-1 text-[0.5em] tracking-normal text-muted-foreground">€</span>
                </m.p>
              </AnimatePresence>
            </div>
            <p className="mt-3 max-w-[36ch] text-lg leading-snug">{plano.descricao}</p>
            <button
              type="button"
              onClick={() => openQuote({ planoKey: plano.key, addons })}
              className="btn btn-primary mt-7 w-full md:mt-auto md:w-auto md:self-start"
            >
              Pedir orçamento
            </button>
          </div>

          <div>
            <ul className="divide-y divide-border">
              {plano.features.map((f, i) => (
                <m.li
                  key={`${plano.key}-${f.text}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT, delay: i * 0.03 }}
                  className="flex items-center gap-3 py-3.5"
                >
                  <Check size={18} strokeWidth={2.5} className="shrink-0 text-primary" aria-hidden="true" />
                  {f.text}
                </m.li>
              ))}
            </ul>
            {plano.addons.length > 0 && (
              <fieldset className="mt-5">
                <legend className="mb-3 text-sm text-muted-foreground">Extras que pode juntar</legend>
                <div className="flex flex-wrap gap-2">
                  {plano.addons.map((a) => {
                    const on = addons.includes(a.text);
                    return (
                      <button
                        key={a.text}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setAddons(on ? addons.filter((x) => x !== a.text) : [...addons, a.text])}
                        className={cn("press min-h-11 rounded-full px-4 text-sm font-medium", on ? "bg-foreground text-background" : "bg-secondary")}
                      >
                        {a.text}
                        {a.preco ? ` +${a.preco} €` : ""}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
