// Interfaz de las poblaciones mixtas: desglose del planeta, elegir quién embarca, fundar con otra especie y guardar.
const { abre } = require('./comun');
const assert = require('node:assert/strict'),
  path = require('node:path');
(async () => {
  const browser = await abre();
  try {
    for (const [lang, mobile] of [
      ['es', false],
      ['es', true],
      ['en', false],
      ['de', false],
    ]) {
      const context = await browser.newContext({
          viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
          isMobile: mobile,
          hasTouch: mobile,
        }),
        p = await context.newPage(),
        errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
      await p.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
      await p.evaluate(l => localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l })), lang);
      await p.reload();
      const K = 'imperios-vacio-v2',
        ids = await p.evaluate(K => {
          newGame(0, { seed: 'POBUI', rivals: 3 });
          initMeta();
          save();
          const g = JSON.parse(localStorage.getItem(K));
          const foe = g.planets.find(q => q.owner === 1),
            c = g.ships.find(s => s.owner === 0);
          foe.owner = 0;
          foe.temp = 20;
          foe.pop = 180;
          foe.mix = { 4: 0.7, 0: 0.3 };
          const fr = g.planets.find(
            q =>
              q.owner === -1 &&
              q.ptype !== 'gaseoso' &&
              q.sys !== foe.sys &&
              !g.ships.some(s => s.at === q.id) &&
              !g.planets.some(x => x.sys === q.sys && x.owner !== -1),
          );
          Object.assign(c, {
            type: 'col',
            at: foe.id,
            sys: foe.sys,
            x: foe.x,
            y: foe.y,
            dest: null,
            goal: null,
            cargo: { pop: 0, ore: 0 },
          });
          g.events = [];
          g.dip.forEach(d => {
            if (d) d.met = true;
          });
          localStorage.setItem(K, JSON.stringify(g));
          return { foe: foe.id, fr: fr.id, col: c.id };
        }, K);
      const go = (a, v) =>
        p.evaluate(
          ([a, v]) => {
            const e = document.createElement('button');
            e.dataset[a] = v;
            document.body.append(e);
            e.click();
            e.remove();
          },
          [a, v],
        );
      const saved = () =>
        p.evaluate(K => {
          save();
          return JSON.parse(localStorage.getItem(K));
        }, K);
      await p.reload();
      await p.click('#tcont');
      await p.waitForTimeout(400);
      await go('sp', ids.foe);
      assert.equal(await p.locator('.mixl .mixr').count(), 2);
      const txt = await p.locator('.mixl').first().innerText();
      assert(txt.includes('Lumini') && txt.includes('70 %'), txt);
      if (lang === 'en') assert(!/Clima \d|Eruditos/.test(await p.locator('.mixl').first().innerText()));
      // elegir a los Lumini, cargar 25 % y comprobar la nave
      await go('ss', ids.col);
      assert.equal(await p.locator('[data-a="emb"]').count(), 3);
      await p.locator('[data-a="emb"][data-k="4"]').click();
      await p.locator('[data-a="xset"][data-k="pop"][data-f="0.25"]').click();
      await p.locator('[data-a="xfer"]').click();
      let g = await saved(),
        c = g.ships.find(s => s.id === ids.col);
      assert(c.cargo.pop > 0);
      assert.deepEqual(c.cargo.mix, { 4: 1 });
      const foe = g.planets[ids.foe];
      assert(Math.abs(foe.mix[0] * foe.pop - 54) < 0.01, 'los humanos no embarcan');
      // fundar en un mundo libre
      await p.evaluate(
        ([K, i]) => {
          const g = JSON.parse(localStorage.getItem(K)),
            c = g.ships.find(s => s.id === i.col),
            q = g.planets[i.fr];
          Object.assign(c, { at: q.id, sys: q.sys, x: q.x, y: q.y });
          g.known[q.id] = { o: -1, pop: 0, def: 0, yard: false, t: g.turn };
          localStorage.setItem(K, JSON.stringify(g));
        },
        [K, ids],
      );
      await p.reload();
      await p.click('#tcont');
      await p.waitForTimeout(400);
      await go('ss', ids.col);
      await p.locator('[data-a="un"]').click();
      g = await saved();
      assert.equal(g.planets[ids.fr].owner, 0);
      assert.deepEqual(g.planets[ids.fr].mix, { 4: 1 });
      await go('v', 'emp');
      assert((await p.locator('.mixl.row .mixr').count()) >= 2);
      // derechos y migración en Gobierno
      await p.evaluate(K => {
        const g = JSON.parse(localStorage.getItem(K));
        g.f[0].coh = 200;
        localStorage.setItem(K, JSON.stringify(g));
      }, K);
      await p.reload();
      await p.click('#tcont');
      await p.waitForTimeout(400);
      await go('sp', ids.foe);
      await p.locator('[data-a="goright"]').click();
      assert.equal(await p.locator('.rgt').count(), 1);
      assert.equal(await p.locator('.rgt [data-r="res"]').getAttribute('aria-pressed'), 'true');
      const rt = await p.locator('.rgt').innerText();
      if (lang !== 'es') assert(!/Ciudadan|Residencia|Servidumbre|Incompatible con |tensión/.test(rt), rt);
      await p.locator('.rgt [data-r="ciu"]').click();
      g = await saved();
      assert.equal(g.f[0].rights[4], 'ciu');
      assert.equal(Math.round(g.f[0].coh), 175);
      assert(await p.locator('.rgt [data-r="res"]').isDisabled());
      await p.locator('[data-a="mig"]').click();
      g = await saved();
      assert.equal(g.f[0].mig, false);
      assert.deepEqual(errors, []);
      await context.close();
    }
    console.log('OK poblaciones UI: desglose, embarque, colonia, panel del imperio, derechos y migración');
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e);
  process.exit(1);
});
