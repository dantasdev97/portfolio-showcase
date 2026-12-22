import { Link, useLocation } from "react-router-dom";
import { useQuote } from "@/components/quote/quote-context";

const LINKS = [
  { to: "/#projetos", label: "Projetos" },
  { to: "/#precos", label: "Preços" },
  { to: "/#sobre", label: "Sobre" },
  { to: "/#contacto", label: "Contacto" },
];

/** Topo: marca sempre, navegação completa a partir do tablet. */
export const SiteHeader = () => {
  // No telemóvel, o cartão de perfil já abre a página inicial com o nome.
  const home = useLocation().pathname === "/";
  const { openQuote } = useQuote();
  return (
    <header className={`absolute inset-x-0 top-0 z-50 md:fixed md:block ${home ? "hidden" : ""}`}>
      <div className="shell flex h-16 items-center justify-between md:mt-3 md:h-auto">
        <Link to="/" className="whitespace-nowrap rounded-full py-2.5 text-[1.0625rem] font-semibold tracking-[-0.02em] md:material md:flex md:h-14 md:items-center md:px-6">
          Augusto Dantas
        </Link>
        <nav aria-label="Principal" className="material hidden h-14 items-center gap-1 rounded-full pl-3 pr-1.5 md:flex">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="press flex h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium text-foreground/85 hover:text-foreground">
              {l.label}
            </Link>
          ))}
          <button type="button" onClick={() => openQuote()} className="btn btn-primary ml-2 min-h-11 px-5 text-[0.9375rem]">
            Pedir orçamento
          </button>
        </nav>
      </div>
    </header>
  );
};

/** Telemóvel: barra no alcance do polegar, com o orçamento sempre à mão. */
export const MobileBar = () => {
  const { openQuote } = useQuote();
  return (
    <nav aria-label="Atalhos" className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="material flex h-[3.75rem] items-center justify-between rounded-full pl-2 pr-1.5">
        {LINKS.slice(0, 3).map((l) => (
          <Link key={l.to} to={l.to} className="press flex h-12 items-center rounded-full px-3 text-[0.9375rem] font-medium max-[380px]:px-2 max-[380px]:text-sm max-[340px]:last-of-type:hidden">
            {l.label}
          </Link>
        ))}
        <button type="button" onClick={() => openQuote()} className="btn btn-primary min-h-12 px-5 text-[0.9375rem] max-[380px]:px-4">
          Orçamento
        </button>
      </div>
    </nav>
  );
};
