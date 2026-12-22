import { Helmet } from "react-helmet-async";
import { DEFAULT_DESCRIPTION, DEFAULT_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/seo";

interface SeoProps {
  title: string;
  description?: string;
  /** Caminho da página, p. ex. "/" ou "/projeto/mimiart". Define o endereço oficial. */
  path?: string;
  /** Imagem de partilha, 1200x630. */
  image?: string;
  noindex?: boolean;
  jsonLd?: object | object[];
}

/** Título, descrição e partilha de cada página. Fica no HTML, visível sem JavaScript. */
const Seo = ({ title, description = DEFAULT_DESCRIPTION, path = "/", image = DEFAULT_IMAGE, noindex = false, jsonLd }: SeoProps) => {
  const url = absoluteUrl(path);
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex" : "index, follow, max-image-preview:large"} />
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pt_PT" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteUrl(image)} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(block).replace(/</g, "\\u003c")}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
