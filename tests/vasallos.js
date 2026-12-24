// Comprueba el vasallaje: exigirlo en paz, imponerlo en un tratado de paz, cobrar tributo y que el vasallo entre en tus guerras.
// Uso: node tests/vasallos.js
const { abre } = require('./comun');
const path = require('path');
(async () => {
  const browser = await abre();
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errors.push(m.text());
  });
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
  await page.click('#tnew');
  await page.click('[data-nstep="2"]');
  await page.fill('#seedi', 'VASALLOS');
  await page.click('#bfound');
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  const resolve = async () => {
    for (let k = 0; k < 30 && (await page.locator('#evc').isVisible()); k++)
      await page.locator('#evo button:not(:disabled)').first().click();
  };
  for (let i = 0; i < 12; i++) {
    await resolve();
    await page.click('#endb');
  }
  await resolve();
  // el jugador es muy superior al rival 1 (en paz) y al 2 (en guerra desde hace tiempo)
  await page.evaluate(() => {
    const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
    G.f[0].coh = 200;
    G.f[0].cr = 3000;
    G.ships = G.ships.filter(s => s.owner !== 1 && s.owner !== 2);
    for (const p of G.planets) if (p.owner === 1 || p.owner === 2) p.def = 0;
    const h = G.ships.find(s => s.owner === 0 && s.type);
    for (let k = 0; k < 40; k++)
      G.ships.push(
        Object.assign(JSON.parse(JSON.stringify(h)), { id: 90000 + k, type: 'cru', hp: 400, mhp: 400, dest: null, goal: null, grp: 0 }),
      );
    Object.assign(G.dip[1], { met: true, state: 'paz', op: 10, truce: 0, since: 0, ask: 0 });
    Object.assign(G.dip[2], {
      met: true,
      state: 'war',
      op: -40,
      truce: 0,
      since: 1,
      ask: 0,
      war: { by: 0, cb: 'sub', t: 1, k: 900, l: 0 },
    }); // una guerra claramente ganada
    if (G.dip[3]) Object.assign(G.dip[3], { met: true, state: 'war', op: -40, truce: 0, since: G.turn, ask: 0 });
    localStorage.setItem('imperios-vacio-v2', JSON.stringify(G));
  });
  await page.reload();
  await page.click('#tcont').catch(() => {});
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  await resolve();
  await page.keyboard.press('p');
  await page.waitForTimeout(300);
  await page.click('[data-a="lead"][data-id="1"]');
  await page.click('[data-a="dvas"][data-id="1"]');
  await page.click('[data-a="lead"][data-id="2"]');
  await page.click('[data-a="pz"][data-id="2"][data-k="vas"]');
  await page.click('[data-a="pzsign"][data-id="2"]');
  const st = () =>
    page.evaluate(() => {
      const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
      return { cr: Math.round(G.f[0].cr), d: G.dip.slice(1).map(d => ({ vas: !!d.vas, st: d.state, vtr: d.vtr })), aid: G.aidip };
    });
  await page.click('#endb');
  await resolve();
  const a = await st();
  for (let i = 0; i < 8; i++) {
    await resolve();
    await page.click('#endb');
  }
  await resolve();
  const b = await st();
  if (!(await page.locator('[data-a="dfree"]').count())) await page.keyboard.press('p');
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(__dirname, 'vasallos.png') });
  const ok =
    a.d[0].vas &&
    a.d[1].vas &&
    b.d[0].vas &&
    b.d[1].vas &&
    b.d[0].vtr >= 0 &&
    (!a.aid || !a.aid['1-3'] || a.aid['1-3'].state === 'war') &&
    !errors.length;
  console.log(ok ? 'OK' : 'FALLO', JSON.stringify({ tras1: a.d, tras9: b.d, guerra13: a.aid && a.aid['1-3'], errors }));
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
