import { planosFallback } from "@/data/planos";
import { CONTACT_EMAIL, socialLinks } from "@/lib/contact";

// O domínio sem "www" reencaminha para este; os endereços oficiais têm de ser os finais.
export const SITE_URL = "https://www.dantasdev.pt";
export const SITE_NAME = "Augusto Dantas";
export const DEFAULT_IMAGE = "/og/inicio.jpg";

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

/** Quem é, o que vende, onde e por quanto: só dados que estão visíveis na página. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "pt-PT",
      publisher: { "@id": PERSON },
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
      url: `${SITE_URL}/`,
      image: absoluteUrl(DEFAULT_IMAGE),
      description: DEFAULT_DESCRIPTION,
      founder: { "@id": PERSON },
      email: CONTACT_EMAIL,
      telephone: "+351913821065",
      priceRange: `Desde ${Math.min(...planosFallback.map((p) => p.preco_base))} €`,
      address: { "@type": "PostalAddress", addressLocality: "Leiria", addressCountry: "PT" },
      areaServed: [
        { "@type": "City", name: "Leiria" },
        { "@type": "Country", name: "Portugal" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: planosFallback.map((p) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: p.name, description: p.descricao },
          priceSpecification: { "@type": "PriceSpecification", minPrice: p.preco_base, priceCurrency: "EUR" },
        })),
      },
    },
  ],
};
