import { planosFallback, type Plano } from "@/data/planos";
import { CONTACT_EMAIL, socialLinks } from "@/lib/contact";

// O domínio sem "www" reencaminha para este; os endereços oficiais têm de ser os finais.
export const SITE_URL = "https://www.dantasdev.pt";
export const SITE_NAME = "Augusto Dantas";
/** Imagem das partilhas (WhatsApp, redes sociais). */
export const DEFAULT_IMAGE = "/og/inicio.jpg";
/** Imagem para os resultados do Google, que desaconselha texto por cima e logótipos. */
const SEARCH_IMAGES = ["1x1", "4x3", "16x9"].map((r) => `/img/criacao-de-sites-leiria-${r}.jpg`);

const price = (key: string) => planosFallback.find((p) => p.key === key)?.preco_base;

export const DEFAULT_TITLE = "Criação de sites em Leiria | Augusto Dantas, web designer";
export const DEFAULT_DESCRIPTION = `Web designer em Leiria. Sites desde ${price("landing")} € e lojas online desde ${price("loja")} €, rápidos no telemóvel e preparados para o Google. Peça orçamento sem compromisso.`;

/** Resolve a path or relative URL to an absolute URL on the production domain. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

const PERSON = `${SITE_URL}/#augusto`;
const BUSINESS = `${SITE_URL}/#negocio`;

/** Referência ao autor, para as páginas de projeto. */
export const authorRef = { "@type": "Person", "@id": PERSON, name: SITE_NAME, url: `${SITE_URL}/` };

const offer = (p: Plano) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name: p.name, description: p.descricao },
  priceSpecification: { "@type": "PriceSpecification", minPrice: p.preco_base, priceCurrency: "EUR" },
});

const areaServed = [
  { "@type": "City", name: "Leiria" },
  { "@type": "Country", name: "Portugal" },
];

/** Páginas de serviço: o que é, por quanto e onde fica no site. */
export const serviceJsonLd = (path: string, name: string, description: string, planos: Plano[]) => [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@type": "ProfessionalService", "@id": BUSINESS, name: "Augusto Dantas, web designer", url: `${SITE_URL}/` },
    areaServed,
    offers: planos.map(offer),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
    ],
  },
];

/** Quem é, o que vende, onde e por quanto: só dados que estão visíveis na página. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ["dantasdev", "dantasdev.pt"],
      inLanguage: "pt-PT",
      publisher: { "@id": PERSON },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#pagina`,
      url: `${SITE_URL}/`,
      name: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      inLanguage: "pt-PT",
      isPartOf: { "@id": `${SITE_URL}/#site` },
      about: { "@id": BUSINESS },
      mainEntity: { "@id": BUSINESS },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl(SEARCH_IMAGES[0]),
        width: 1200,
        height: 1200,
        caption: "Sites da Kromacar, Barbearia Of Brothers e MimiArt em três telemóveis",
      },
    },
    {
      ...authorRef,
      image: absoluteUrl("/perfil.jpg"),
      jobTitle: "Web designer e programador",
      worksFor: { "@id": BUSINESS },
      knowsLanguage: "pt",
      knowsAbout: ["Criação de sites", "Lojas online", "SEO", "WordPress", "React", "Next.js", "Automação"],
      sameAs: Object.values(socialLinks).filter(Boolean),
    },
    {
      "@type": "ProfessionalService",
      "@id": BUSINESS,
      name: "Augusto Dantas, web designer",
      alternateName: "dantasdev",
      url: `${SITE_URL}/`,
      image: SEARCH_IMAGES.map(absoluteUrl),
      description: DEFAULT_DESCRIPTION,
      founder: { "@id": PERSON },
      email: CONTACT_EMAIL,
      telephone: "+351913821065",
      priceRange: `Desde ${Math.min(...planosFallback.map((p) => p.preco_base))} €`,
      address: { "@type": "PostalAddress", addressLocality: "Leiria", addressCountry: "PT" },
      areaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: planosFallback.map(offer),
      },
    },
  ],
};
