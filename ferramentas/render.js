// Converte cada <section class="sr-slide"> de um HTML em um PNG do tamanho exato da peça.
// Uso: node ferramentas/render.js templates/exemplo-citacao.html saida/_teste/post-
// Requer: npm i playwright && npx playwright install chromium
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const [file, prefix] = process.argv.slice(2);
  if (!file || !prefix) { console.log('Uso: node ferramentas/render.js <arquivo.html> <prefixo-de-saida>'); process.exit(1); }
  fs.mkdirSync(path.dirname(prefix), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(file));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  const slides = await page.$$('section.sr-slide');
  let i = 1;
  for (const el of slides) {
    const out = `${prefix}${String(i).padStart(2, '0')}.png`;
    await el.screenshot({ path: out });
    console.log(out);
    i++;
  }
  await browser.close();
})();
