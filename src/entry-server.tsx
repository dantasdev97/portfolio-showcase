import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { projects } from "./data/projects";
import { SITE_URL } from "./lib/seo";

/** Páginas geradas em cada publicação (scripts/prerender.mjs). */
export const routes = ["/", ...projects.map((p) => `/projeto/${p.id}`), "/privacidade", "/termos"];
export const sitemapRoutes = ["/", ...projects.map((p) => `/projeto/${p.id}`)];
export { SITE_URL };

export function render(url: string): { html: string; head: string } {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  const h = context.helmet!;
  return { html, head: [h.title, h.meta, h.link, h.script].map(String).filter(Boolean).join("\n    ") };
}
