// Comprueba los idiomas: cambia el idioma desde Opciones, juega unos turnos sin errores y lista los textos de la interfaz que siguen en español.
// Uso: node tests/idiomas.js [en|pt|fr|de]   (capturas en tests/idioma-*.png)
const { chromium } = require('playwright-core');
const path = require('path');
const L = process.argv[2] || 'en';
(async () => {
  const browser = await chromium.launch({ channel: process.env.CANAL || 'msedge' });
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
  await page.evaluate(() => localStorage.clear()); await page.reload();
  // cambiar el idioma desde Opciones (recarga la página y vuelve a abrir Opciones)
  await page.click('#topt');
  if (await page.evaluate(() => document.documentElement.lang) === L) await page.click(`[data-lang="${L}"]`);
  else await Promise.all([page.waitForEvent('load'), page.click(`[data-lang="${L}"]`)]);
  await page.waitForTimeout(300);
  const lang = await page.evaluate(() => document.documentElement.lang);
  if (lang !== L) errors.push('idioma no aplicado: ' + lang);
  await page.screenshot({ path: path.join(__dirname, `idioma-${L}-opciones.png`) });
  await page.click('#optc [data-close]');
  await page.screenshot({ path: path.join(__dirname, `idioma-${L}-portada.png`) });
  await page.click('#tpatch'); await page.screenshot({ path: path.join(__dirname, `idioma-${L}-parches.png`) }); await page.click('#patc [data-close]');
  await page.click('#tnew'); await page.fill('#seedi', 'IDIOMAS'); await page.click('#bfound');
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  const resolve = async () => { for (let k = 0; k < 30 && await page.locator('#evc').isVisible(); k++) await page.locator('#evo button:not(:disabled)').first().click(); };
  for (let i = 0; i < 8; i++) { await resolve(); await page.click('#endb'); }
  await resolve();
  await page.keyboard.press('h'); await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(__dirname, `idioma-${L}-juego.png`) });
  // textos visibles que parecen españoles
  const left = await page.evaluate(() => {
    const out = new Set(), rx = /[áéíóúñ¿¡]|\b(de|del|los|las|una|con|para|sin|por|tus?|naves?|planeta)\b/i;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) { const e = n.parentElement; if (!e || e.closest('[hidden],script,style,[data-notr]') || !e.offsetParent) continue; const t = n.nodeValue.trim(); if (t.length > 2 && rx.test(t)) out.add(t.slice(0, 80)) }
    return [...out];
  });
  console.log(JSON.stringify({ lang: L, errors, spanishLeft: left.length }, null, 1));
  if (process.env.VER) console.log(left.join('\n'));
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})();
