// Sucesos en pantalla: se muestran, se resuelven, llega la consecuencia y se ven los efectos en el planeta.
const { abre } = require('./comun');
const assert = require('node:assert/strict'),
  path = require('path');
const K = 'imperios-vacio-v2',
  D = process.env.FOTOS;
(async () => {
  const b = await abre();
  for (const [lang, w, h] of [
    ['es', 1440, 900],
    ['es', 390, 844],
    ['en', 1440, 900],
    ['fr', 1440, 900],
  ]) {
    const cx = await b.newContext({ viewport: { width: w, height: h } }),
      p = await cx.newPage(),
      errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await p.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
    await p.evaluate(l => localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l })), lang);
    await p.reload();
    const id = await p.evaluate(k => {
      newGame(0, { seed: 'SUCUI', rivals: 3 });
      save();
      const g = JSON.parse(localStorage.getItem(k)),
        q = g.planets.find(x => x.owner === 1);
      Object.assign(q, { owner: 0, pop: 150, mix: { 4: 0.7, 0: 0.3 } });
      g.dip.forEach(d => {
        if (d) d.met = true;
      });
      g.turn = 30;
      g.f[0].cr = 900;
      g.f[0].coh = 200;
      g.events = [
        { k: 's_marcha', p: q.id, sp: '4' },
        { k: 's_frontera', o: 2, p: g.planets.find(x => x.owner === 0 && x !== q && x.pop > 0).id },
      ];
      localStorage.setItem(k, JSON.stringify(g));
      return q.id;
    }, K);
    const saved = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)), K);
    await p.reload();
    await p.click('#tcont');
    await p.waitForTimeout(400);
    await p.waitForSelector('#evc:not([hidden])');
    const t = await p.locator('#evc').innerText();
    assert(t.includes('Lumini'), t);
    if (lang !== 'es') assert(!/ciudadan|avenidas|estabilidad|durante|cohesión de/i.test(t), t);
    if (D) await p.screenshot({ path: `${D}/suc1-${lang}-${w}.png` });
    await p.locator('#evo [data-ev="1"]').click();
    const r = await p.locator('#evo .res').innerText();
    if (lang === 'en') assert(/banners are put away/.test(r), r);
    if (lang === 'fr') assert(/banderoles/.test(r), r);
    let g = await saved();
    assert.equal(g.evq[0].k, 's_promesa');
    assert.equal(g.planets[id].tm.length, 1);
    await p.locator('#evo [data-ev="next"]').click();
    if (D) await p.screenshot({ path: `${D}/suc2-${lang}-${w}.png` });
    await p.locator('#evo [data-ev="2"]').click();
    const r2 = await p.locator('#evo .res').innerText();
    if (lang === 'en') assert(/It (works out|goes wrong)\. · [+−]\d+ their opinion/.test(r2), r2);
    await p.locator('#evo [data-ev="next"]').click();
    await p.evaluate(v => {
      const e = document.createElement('button');
      e.dataset.sp = v;
      document.body.append(e);
      e.click();
      e.remove();
    }, id);
    await p.waitForTimeout(300);
    const body = await p.evaluate(() => document.body.innerText);
    assert(
      {
        es: /Efectos recientes: \+5 de estabilidad durante 12/,
        en: /Recent effects: \+5 stability for 12/,
        fr: /Effets récents: \+5 de stabilité pendant 12/,
      }[lang].test(body),
      'efectos en el planeta',
    );
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(errors, []);
    await cx.close();
  }
  await b.close();
  console.log('OK sucesos UI: mostrar, decidir, consecuencia y efectos en el planeta');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
