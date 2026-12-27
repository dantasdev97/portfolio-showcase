import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Closing from "@/components/home/Closing";
import { useQuote } from "@/components/quote/quote-context";
import { WHATSAPP_URL } from "@/lib/contact";

interface ServicePageProps {
  title: string;
  lead: ReactNode;
  /** Plano que o formulário já traz escolhido. */
  planoKey?: string;
  children: ReactNode;
}

/** Página de serviço: resposta logo no topo, conteúdo e convite no fim. */
const ServicePage = ({ title, lead, planoKey, children }: ServicePageProps) => {
  const { openQuote } = useQuote();
  return (
    <main>
      <div className="shell pt-24 md:pt-40">
        <h1 className="display max-w-[14ch]">{title}</h1>
        <p className="lead mt-6 max-w-[48ch]">{lead}</p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <button type="button" onClick={() => openQuote({ planoKey })} className="btn btn-primary">Pedir orçamento</button>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
      {children}
      <Closing />
    </main>
  );
};

/** Título à esquerda, conteúdo à direita, como na página inicial. */
export const ServiceSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="shell pt-20 md:grid md:grid-cols-[1fr_1.25fr] md:gap-16 md:pt-32">
    <h2 className="title max-w-[13ch]">{title}</h2>
    <div className="mt-7 md:mt-1">{children}</div>
  </section>
);

/** Lista de pontos com título e explicação. */
export const Points = ({ items }: { items: { title: string; text: ReactNode }[] }) => (
  <ul>
    {items.map((i) => (
      <li key={i.title} className="border-t border-border py-6">
        <h3 className="subtitle">{i.title}</h3>
        <p className="mt-2 max-w-[54ch] text-muted-foreground md:text-lg">{i.text}</p>
      </li>
    ))}
  </ul>
);

export const TextLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="font-medium text-foreground underline underline-offset-4">{children}</Link>
);

export default ServicePage;
