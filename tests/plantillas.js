// Comprueba el diseñador de naves: crear una plantilla, construirla, editarla y modernizar la nave.
// Uso: node tests/plantillas.js
const { abre } = require('./comun');
const recargar = require('./recargar.js');
const path = require('path');
(async () => {
  const browser = await abre();
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('dialog', d => d.accept());
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
  await page.click('#tnew');
  await page.click('[data-nstep="2"]');
  await page.fill('#seedi', 'PLANTILLAS');
  await page.click('#bfound');
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  const resolve = async () => {
    for (let k = 0; k < 30 && (await page.locator('#evc').isVisible()); k++)
      await page.locator('#evo button:not(:disabled)').first().click();
  };
  await page.click('#endb');
  await resolve();
  // recursos y ciencia para desbloquear cascos y componentes
  await page.evaluate(() => {
    const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
    Object.assign(G.f[0], { cr: 4000, cry: 2000 });
    G.f[0].tech = { fis: 4, ing: 3, bio: 1 };
    for (const p of G.planets) if (p.owner === 0) p.ore = 20000;
    localStorage.setItem('imperios-vacio-v2', JSON.stringify(G));
  });
  await recargar(page);
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  await page.keyboard.press('b');
  await page.waitForTimeout(150);
  await page.click('[data-a="dsgnew"][data-k="cru"]');
  await page.fill('[data-dsn]', 'Rompeescudos');
  const pick = async (slot, k) => {
    await page.click(`[data-a="dsgslot"][data-k="${slot}"]`);
    await page.click(`[data-a="dsgpick"][data-k="${k}"]`);
  };
  await pick('w:0', 'cinetica');
  await pick('w:1', 'cinetica');
  await pick('w:2', 'lanza');
  await pick('d:0', 'placas');
  await pick('a:0', 'nano');
  await page.click('[data-a="dsgslot"][data-k="w:2"]');
  await page.screenshot({ path: path.join(__dirname, 'plantillas-1.png') });
  await page.click('[data-a="dsgsave"]');
  await page.screenshot({ path: path.join(__dirname, 'plantillas-0.png') });
  const tpl = await page.evaluate(() => JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].tpls);
  // construir la plantilla en el mundo natal
  await page.evaluate(() => {
    const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
    const h = G.planets.filter(p => p.owner === 0).sort((a, b) => b.pop - a.pop)[0];
    const b = document.createElement('button');
    b.dataset.sp = h.id;
    document.body.appendChild(b);
    b.click();
    b.remove();
  });
  await page.click('[data-ptab="ast"]');
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(__dirname, 'plantillas-2.png') });
  await page.click('[data-a="ship"][data-id^="cru@"]');
  const built = await page.evaluate(() => {
    const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
    return G.ships.filter(s => s.owner === 0 && s.ds).map(s => ({ n: s.name, ds: s.ds, mhp: s.mhp }));
  });
  // editar la plantilla: la nave queda pendiente de modernizar
  await page.keyboard.press('b');
  await page.waitForTimeout(100);
  await page.click('[data-a="dsgedit"]');
  await pick('w:2', 'cinetica');
  await page.click('[data-a="dsgsave"]');
  await page.click('[data-ss]:has-text("Rompeescudos")');
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(__dirname, 'plantillas-3.png') });
  const canUp = await page.locator('[data-a="upg"]:not(:disabled)').count();
  if (canUp) await page.click('[data-a="upg"]');
  const after = await page.evaluate(() => {
    const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
    return G.ships.filter(s => s.owner === 0 && s.ds).map(s => s.ds.w);
  });
  try {
    for (let i = 0; i < 5; i++) {
      await resolve();
      await page.click('#endb', { timeout: 8000 });
    }
  } catch (e) {
    errors.push('turno bloqueado');
    await page.screenshot({ path: path.join(__dirname, 'plantillas-err.png') });
  }
  const ok =
    tpl.length === 1 &&
    built.length === 1 &&
    built[0].ds.w.includes('lanza') &&
    canUp &&
    after[0].every(w => w === 'cinetica') &&
    !errors.length;
  console.log(ok ? 'OK' : 'FALLO', JSON.stringify({ tpl, built, canUp, after, errors }));
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
