// Interfaz de guerra: motivos, reclamar, marcador, condiciones de paz y firma, en escritorio, móvil y otros idiomas.
const { abre, continua } = require('./comun');
const assert = require('node:assert/strict'),
  path = require('path');
const K = 'imperios-vacio-v2',
  D = process.env.FOTOS;
(async () => {
  const b = await abre();
  for (const [lang, w, h] of [
    ['es', 1440, 1000],
    ['es', 390, 844],
    ['en', 1440, 1000],
    ['de', 1440, 1000],
  ]) {
    const cx = await b.newContext({ viewport: { width: w, height: h } }),
      p = await cx.newPage(),
      errors = [];
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => {
      if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errors.push(m.text());
    });
    await p.addInitScript(l => {
      localStorage.setItem('imperios-vacio-tutorial', '1');
      const o = JSON.parse(localStorage.getItem('imperios-vacio-opciones') || '{}');
      o.lang = l;
      localStorage.setItem('imperios-vacio-opciones', JSON.stringify(o));
    }, lang);
    await p.goto('file://' + path.join(__dirname, '..', 'index.html').replace(/\\/g, '/'));
    await p.evaluate(() => newGame(0, { seed: 'GUERRA-UI', rivals: 3 }));
    const saved = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)), K);
    await p.evaluate(k => {
      save();
      const g = JSON.parse(localStorage.getItem(k));
      g.events = [];
      g.turn = 30;
      g.f[0].coh = 300;
      g.f[0].cr = 4000;
      const d = g.dip[1];
      Object.assign(d, { met: true, state: 'paz', op: 0, truce: 0, since: 0, ask: 0 });
      for (const q of g.planets.filter(x => x.owner === -1 && x.ptype !== 'gigante').slice(0, 4)) {
        q.owner = 1;
        q.pop = 60;
      }
      for (const q of g.planets) if (q.owner === 1) g.known[q.id] = { o: 1, t: 30, pop: 60, def: 0 };
      localStorage.setItem(k, JSON.stringify(g));
    }, K);
    const open = async () => {
      await continua(p);
      await p.waitForTimeout(400);
      if (await p.locator('#help').isVisible()) await p.click('#help [data-close]');
      await p.keyboard.press('p');
      await p.waitForTimeout(300);
    };
    await open();
    const act = (a, k) => p.locator(`[data-a="${a}"][data-id="1"]${k ? `[data-k="${k}"]` : ''}`);
    await act('dclaim').click();
    let g = await saved();
    assert.equal(g.dip[1].clms.length, 1);
    await act('dwar').click();
    assert.equal(await p.locator('.cbs button').count(), 6);
    assert(await act('dwarcb', 'rec').isEnabled());
    assert(await act('dwarcb', 'ame').isDisabled());
    const t1 = await p.locator('.cbs').innerText();
    if (lang !== 'es') assert(!/motivo|Reclamación|desgaste|opinión|Nadie/i.test(t1), t1);
    if (D) {
      await p.locator('.cbs').scrollIntoViewIfNeeded();
      await p.screenshot({ path: `${D}/gue1-${lang}-${w}.png` });
    }
    await act('dwarcb', 'rec').click();
    g = await saved();
    assert.equal(g.dip[1].state, 'war');
    assert.equal(g.dip[1].war.cb, 'rec');
    // la guerra avanza: dos planetas ocupados y el rival cansado
    await p.evaluate(k => {
      const g = JSON.parse(localStorage.getItem(k)),
        l = g.planets.filter(x => x.owner === 1 && !g.dip[1].clms.includes(x.id)).slice(-2);
      for (const q of l) {
        q.owner = 0;
        q.occ = { f: 1, t: 30 };
      }
      g.turn = 45;
      g.f[1].wx = 80;
      Object.assign(g.dip[2], { met: true, state: 'war', since: 44, truce: 0 });
      g.f[0].wx = 45;
      g.events = [];
      g.dip[1].war.k = 900;
      localStorage.setItem(k, JSON.stringify(g));
    }, K);
    await open();
    const ask = 'a' + g.dip[1].clms[0];
    assert.equal(await act('pz', 'quo').getAttribute('aria-pressed'), 'true');
    await act('pz', ask).click();
    assert.equal(await act('pz', ask).getAttribute('aria-pressed'), 'true');
    const t2 = await p.locator('.warx').first().innerText();
    assert.equal(await p.locator('.lrow .war').count(), 2, 'dos guerras a la vez');
    if (lang !== 'es') assert(!/desgaste|Marcador|Condiciones|Exigir|Disposici|Aceptar|negar|ocupa/i.test(t2), t2);
    if (D) {
      await p.locator('.pzr').first().scrollIntoViewIfNeeded();
      await p.screenshot({ path: `${D}/gue2-${lang}-${w}.png` });
    }
    await act('pzsign').click();
    g = await saved();
    assert.equal(g.dip[1].state, 'paz', t2);
    assert.equal(g.planets[+ask.slice(1)].owner, 0);
    assert(!g.planets.some(q => q.occ));
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(errors, []);
    await cx.close();
  }
  await b.close();
  console.log('OK guerra UI: motivos, reclamar, marcador y tratado de paz');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
