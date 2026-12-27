import { Check } from "lucide-react";
import Seo from "@/components/Seo";
import ServicePage, { Points, ServiceSection, TextLink } from "@/components/ServicePage";
import { useQuote } from "@/components/quote/quote-context";
import { planosFallback } from "@/data/planos";
import { serviceJsonLd } from "@/lib/seo";

const PATH = "/quanto-custa-um-site";
const preco = (key: string) => planosFallback.find((p) => p.key === key)?.preco_base;
const TITLE = `Quanto custa um site? Preços desde ${preco("landing")} € | Augusto Dantas`;
const DESCRIPTION = `Um site desde ${preco("landing")} €, uma loja online desde ${preco("loja")} € e uma aplicação desde ${preco("app")} €. Veja o que inclui cada preço e o que o faz mudar.`;

const QuantoCusta = () => {
  const { planos, openQuote } = useQuote();
  const de = (key: string) => planos.find((p) => p.key === key)?.preco_base;

  return (
    <ServicePage
      title="Quanto custa um site?"
      lead={
        <>
          Comigo, um site começa nos <strong className="font-medium text-foreground">{de("landing")}{"\u00a0"}€</strong>, uma
          loja online nos <strong className="font-medium text-foreground">{de("loja")}{"\u00a0"}€</strong> e uma aplicação com
          automação nos <strong className="font-medium text-foreground">{de("app")}{"\u00a0"}€</strong>. O valor final
          recebe-o por escrito, antes de começarmos.
        </>
      }
    >
      <Seo title={TITLE} description={DESCRIPTION} path={PATH} jsonLd={serviceJsonLd(PATH, "Criação de sites", DESCRIPTION, planosFallback)} />

      <section className="shell pt-20 md:pt-32">
        <h2 className="title max-w-[16ch]">O que inclui cada preço.</h2>
        <div className="mt-9 grid gap-4 md:mt-14 md:grid-cols-3">
          {planos.map((p) => (
            <article key={p.key} className="panel flex flex-col p-6 md:p-8">
              <h3 className="subtitle">{p.name}</h3>
              <p className="mt-4 text-muted-foreground">desde</p>
              <p className="font-heading text-[3.25rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                {p.preco_base}{"\u00a0"}€
              </p>
              <p className="mt-4">{p.descricao}</p>
              <ul className="mt-5 divide-y divide-border border-t border-border">
                {p.features.map((f) => (
                  <li key={f.text} className="flex items-center gap-3 py-3">
                    <Check size={18} strokeWidth={2.5} className="shrink-0 text-primary" aria-hidden="true" />
                    {f.text}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <button type="button" onClick={() => openQuote({ planoKey: p.key })} className="btn btn-quiet w-full" aria-label={`Pedir orçamento: ${p.name}`}>
                  Pedir orçamento
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ServiceSection title="O que faz o preço mudar.">
        <Points
          items={[
            { title: "As páginas", text: "Uma página que apresenta o negócio dá menos trabalho do que um site com uma página para cada serviço." },
            {
              title: "As funções",
              text: (
                <>
                  Marcações, simuladores e painéis de gestão pedem programação à medida. Foi o caso da{" "}
                  <TextLink to="/projeto/kromacar">Kromacar</TextLink> e da{" "}
                  <TextLink to="/projeto/barbearia-of-brothers">Barbearia Of Brothers</TextLink>.
                </>
              ),
            },
            { title: "As vendas", text: <>Vender no site exige produtos, pagamentos e stock. Expliquei tudo na página de <TextLink to="/lojas-online">lojas online</TextLink>.</> },
            { title: "Os extras", text: "Blog, mais idiomas, SEO mais completo ou integração com inteligência artificial, só se fizerem sentido para si." },
          ]}
        />
      </ServiceSection>

      <ServiceSection title="Perguntas a fazer antes de aceitar.">
        <p className="mb-6 text-muted-foreground md:text-lg">
          Dois orçamentos com o mesmo valor podem incluir coisas muito diferentes. Faça estas perguntas a qualquer web designer, incluindo a mim.
        </p>
        <Points
          items={[
            { title: "O domínio fica em meu nome?", text: "O endereço do site é do seu negócio. Confirme quem fica como titular." },
            { title: "Quanto pago por ano?", text: "Domínio, alojamento e manutenção continuam depois de o site estar pronto. Peça esses valores à parte." },
            { title: "O preço já tem IVA?", text: "Compare sempre valores com a mesma base." },
            { title: "Quem escreve os textos e trata das fotografias?", text: "Costuma ser o que mais atrasa um site. Vale a pena combinar logo no início." },
          ]}
        />
      </ServiceSection>
    </ServicePage>
  );
};

export default QuantoCusta;
