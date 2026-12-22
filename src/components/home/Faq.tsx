import { Plus } from "lucide-react";
import { useQuote } from "@/components/quote/quote-context";

const Faq = () => {
  const { planos } = useQuote();
  const prices = planos.map((p) => `${p.name} desde ${p.preco_base} €`).join(", ");
  const items = [
    { q: "Quanto custa um site?", a: `${prices}. O valor final depende das páginas e funções que precisar, e recebe-o por escrito antes de começarmos.` },
    { q: "O site vai funcionar bem no telemóvel?", a: "Sim. Começo sempre pelo ecrã do telemóvel e só depois adapto ao computador." },
    { q: "Não sou de Leiria. Pode trabalhar comigo?", a: "Sim. Tratamos de tudo por mensagem e videochamada." },
    { q: "Ainda não sei bem o que preciso. E agora?", a: "Escolha “Ainda não sei” no pedido de orçamento e conte-me o que faz. A partir daí, sugiro o que faz sentido." },
  ];

  return (
    <section className="shell pt-24 md:grid md:grid-cols-[1fr_1.25fr] md:gap-16 md:pt-36">
      <h2 className="title max-w-[10ch]">Antes de perguntar.</h2>
      <div className="mt-7 md:mt-1">
        {items.map((item) => (
          <details key={item.q} name="faq" className="group border-t border-border">
            <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold leading-snug tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus size={22} aria-hidden="true" className="shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45 motion-reduce:transition-none" />
            </summary>
            <p className="max-w-[56ch] pb-6 text-muted-foreground md:text-lg">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
