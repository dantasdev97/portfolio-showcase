// Exporta cada <section class="p"> de um HTML para PNG.
// Uso: node exportar.cjs <ficheiro.html> <pasta-de-saída>
// Precisa do Playwright (já vem nas sessões na nuvem; no computador: npm i -g playwright).
const { mkdirSync } = require("node:fs");
const { join, resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const [file, out] = process.argv.slice(2);
if (!file || !out) {
  console.error("Uso: node exportar.cjs <ficheiro.html> <pasta-de-saída>");
  process.exit(1);
}

(async () => {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    page.on("requestfailed", (r) => {
      console.error(`Não carregou: ${r.url()}`);
      process.exitCode = 1;
    });
    await page.goto(pathToFileURL(resolve(file)).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);

    const sections = await page.$$("section.p");
    if (!sections.length) throw new Error('Nenhuma <section class="p"> encontrada');
    for (const [i, section] of sections.entries()) {
      const cut = await section.evaluate((el) => {
        const box = el.getBoundingClientRect();
        return [...el.querySelectorAll("h1,h2,h3,p,li,span,strong,text")]
          .filter((n) => {
            const r = n.getBoundingClientRect();
            return r.right > box.right + 1 || r.bottom > box.bottom + 1 || r.left < box.left - 1 || r.top < box.top - 1;
          })
          .map((n) => n.textContent.trim().slice(0, 40));
      });
      if (cut.length) {
        console.error(`Imagem ${i + 1}, texto cortado: ${cut.join(" | ")}`);
        process.exitCode = 1;
      }
      const target = join(out, `${String(i + 1).padStart(2, "0")}.png`);
      await section.screenshot({ path: target });
      console.log(target);
    }
  } finally {
    await browser.close();
  }
})();
