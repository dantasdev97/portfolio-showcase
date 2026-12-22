/**
 * Corre no fim de `npm run build`. Escreve cada página já montada em dist/,
 * com o CSS incluído e as letras principais adiantadas, mais 404.html e sitemap.xml.
 * Um projeto novo em projects.json entra aqui sozinho.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { render, routes, sitemapRoutes, SITE_URL } from "../dist-ssr/entry-server.js";

const DIST = "dist";
let template = readFileSync(join(DIST, "index.html"), "utf8");

const link = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!link) throw new Error("CSS não encontrado em dist/index.html");
const css = readFileSync(join(DIST, link[1]), "utf8");
const fonts = [...new Set(css.match(/\/assets\/(?:geist|funnel)[^)"']+\.woff2/g))];
if (fonts.length !== 2) throw new Error(`Esperava 2 letras para adiantar, encontrei ${fonts.length}`);

const preload = fonts.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`).join("\n    ");
template = template.replace(link[0], () => `<style>${css}</style>`).replace("<!--preload-->", preload);
for (const mark of ["<!--head-->", '<div id="root"></div>']) {
  if (!template.includes(mark)) throw new Error(`Falta ${mark} em index.html`);
}

const write = (url, file) => {
  const { html, head } = render(url);
  if (!html.includes("<h1")) throw new Error(`Página sem título: ${url}`);
  const out = join(DIST, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, template.replace("<!--head-->", () => head).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`));
};

for (const url of routes) write(url, url === "/" ? "index.html" : `${url.slice(1)}.html`);
write("/404", "404.html");

const urls = sitemapRoutes.map((u) => `  <url>\n    <loc>${SITE_URL}${u}</loc>\n  </url>`).join("\n");
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Páginas geradas: ${routes.length} + 404`);
