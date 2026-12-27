import { Check } from "lucide-react";
import Seo from "@/components/Seo";
import ServicePage, { Points, ServiceSection, TextLink } from "@/components/ServicePage";
import { useQuote } from "@/components/quote/quote-context";
import { planosFallback } from "@/data/planos";
import { projectImage, projects } from "@/data/projects";
import { serviceJsonLd } from "@/lib/seo";

const PATH = "/lojas-online";
const publicado = planosFallback.find((p) => p.key === "loja")!;
const TITLE = `Lojas online em Leiria, desde ${publicado.preco_base} € | Augusto Dantas`;
const DESCRIPTION = `Criação de lojas online em Leiria e à distância, desde ${publicado.preco_base} €: produtos ilimitados, pagamentos integrados e gestão de stock. Peça orçamento sem compromisso.`;

const LojasOnline = () => {
  const { planos } = useQuote();
  const loja = planos.find((p) => p.key === "loja") ?? publicado;
  const site = planos.find((p) => p.key === "landing");
  const mimiart = projects.find((p) => p.id === "mimiart");
  const image = mimiart && projectImage(mimiart);

  return (
    <ServicePage
      title="Criação de lojas online"
      planoKey="loja"
      lead={
        <>
          Desenho e programo a sua loja, dos produtos ao pagamento, desde{" "}
          <span className="font-medium text-foreground">{loja.preco_base}{"\u00a0"}€</span>. Estou em Leiria e trabalho
          também à distância.
        </>
      }
    >
      <Seo title={TITLE} description={DESCRIPTION} path={PATH} image="/og/mimiart.jpg" jsonLd={serviceJsonLd(PATH, "Criação de lojas online", DESCRIPTION, [publicado])} />

      <ServiceSection title="O que a loja inclui.">
        <ul className="divide-y divide-border border-t border-border md:text-lg">
          {[...(site?.features ?? []), ...loja.features.filter((f) => !f.text.startsWith("Tudo de"))].map((f) => (
            <li key={f.text} className="flex items-center gap-3 py-4">
              <Check size={18} strokeWidth={2.5} className="shrink-0 text-primary" aria-hidden="true" />
              {f.text}
            </li>
          ))}
        </ul>
        {loja.addons.length > 0 && (
          <p className="border-t border-border pt-5 text-muted-foreground">
            Pode juntar: {loja.addons.map((a) => a.text).join(", ")}.
          </p>
        )}
      </ServiceSection>

      {mimiart && image && (
        <section className="shell pt-20 md:pt-32">
          <h2 className="title max-w-[18ch]">Uma loja que já está no ar.</h2>
          <div className="panel mt-9 overflow-hidden md:grid md:grid-cols-[1.35fr_1fr]">
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 768px) 640px, calc(100vw - 2.5rem)"
              alt="Loja online da MimiArt em dois telemóveis, com a coleção de produtos para bebé"
              width={1280}
              height={1030}
              loading="lazy"
              decoding="async"
              className="aspect-[5/4] h-full w-full object-cover"
            />
            <div className="p-6 md:self-center md:p-9">
              <h3 className="subtitle">MimiArt</h3>
              <p className="mt-3 text-muted-foreground md:text-lg">
                Produtos artesanais para bebé, com categorias, pesquisa e pagamento por cartão ou MB Way. O prazo das
                peças personalizadas aparece logo no topo, antes da compra.
              </p>
              <p className="mt-5"><TextLink to="/projeto/mimiart">Ver como fiz a loja da MimiArt</TextLink></p>
            </div>
          </div>
        </section>
      )}

      <ServiceSection title="O que ajuda a acertar no preço.">
        <Points
          items={[
            { title: "Os produtos", text: "Quantos são, em que categorias e se têm tamanhos, cores ou personalização." },
            { title: "As fotografias", text: "Numa loja, é a fotografia que vende. Diga-me se já as tem ou se ainda vai tirá-las." },
            { title: "Os pagamentos", text: "Como quer receber: cartão, MB Way ou outra forma que os seus clientes já usem." },
            { title: "Os envios", text: "Para onde envia, quanto cobra e se também entrega em mão." },
          ]}
        />
      </ServiceSection>

      <ServiceSection title="Precisa mesmo de uma loja?">
        <div className="space-y-5 text-muted-foreground md:text-lg">
          <p>
            Se vende muitos artigos, quer receber pagamentos no site ou precisa de controlar stock, sim. A loja trata da
            encomenda sem trocas de mensagens.
          </p>
          <p>
            Se faz poucas peças, ou só por encomenda, um site de apresentação com formulário pode chegar para começar e
            custa menos. Veja <TextLink to="/quanto-custa-um-site">quanto custa um site</TextLink> e compare.
          </p>
        </div>
      </ServiceSection>
    </ServicePage>
  );
};

export default LojasOnline;
