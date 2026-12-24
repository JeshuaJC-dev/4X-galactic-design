// Mundos especiales en pantalla: panel, botón, fases, mapa del sistema y textos en otros idiomas.
const { abre, continua } = require('./comun');
const assert = require('node:assert/strict'),
  path = require('path');
const K = 'imperios-vacio-v2',
  D = process.env.FOTOS;
(async () => {
  const b = await abre();
  await Promise.all(
    [
      ['es', 1440, 900],
      ['es', 390, 844],
      ['en', 1440, 900],
      ['de', 1440, 900],
    ].map(async ([lang, w, h]) => {
      const cx = await b.newContext({ viewport: { width: w, height: h } }),
        p = await cx.newPage(),
        errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
      await p.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
      await p.evaluate(l => localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l })), lang);
      await p.reload();
      // sistema con más cuerpos: ciudad, vergel, gigante gaseoso libre y megaproyecto
      const ids = await p.evaluate(k => {
        newGame(0, { seed: 'MUI', rivals: 2 });
        save();
        const g = JSON.parse(localStorage.getItem(k)),
          hp = g.planets.find(x => x.owner === 0),
          S = g.sys[hp.sys];
        while (S.pl.length < 4) {
          const q = g.planets.find(x => x.sys !== S.id && x.owner < 0 && g.sys[x.sys].pl.length > 1);
          g.sys[q.sys].pl = g.sys[q.sys].pl.filter(i => i !== q.id);
          q.sys = S.id;
          S.pl.push(q.id);
        }
        S.pl.forEach((i, n) => {
          const q = g.planets[i],
            a = n * 1.6 + 0.4,
            r = 18 + n * 9;
          q.orb = n;
          q.x = S.x + Math.cos(a) * r;
          q.y = S.y + Math.sin(a) * r;
          g.visited[i] = 1;
          g.known[i] = g.known[i] || { o: -1, t: 1, pop: 0, def: 0 };
        });
        const o = S.pl.filter(i => i !== hp.id),
          f = g.f[0];
        Object.assign(f, { cr: 9000, cry: 400, gas: 300, mo: 90 });
        f.tech = { fis: 6, ing: 6, bio: 6 };
        hp.ore = 4000;
        hp.yard = true;
        const V = g.planets[o[0]];
        Object.assign(V, { owner: 0, pop: 90, ptype: 'volcanico', temp: hp.temp, feats: [], ore: 900, tax: 10 });
        Object.assign(g.planets[o[1]], { ptype: 'gaseoso', owner: -1, pop: 0, feats: [], size: 9, dOre: 0 });
        Object.assign(g.planets[o[2]], { owner: 0, pop: 80, ptype: 'arido', feats: [], tax: 10, mega: { k: 'megaast', left: 4 } });
        g.dip.forEach(d => {
          if (d) d.met = true;
        });
        g.missions = [];
        g.events = [];
        localStorage.setItem(k, JSON.stringify(g));
        return { hp: hp.id, v: o[0], g: o[1], m: o[2], sys: S.id };
      }, K);
      await continua(p);
      await p.waitForTimeout(700);
      const go = async i => {
        const ev = p.locator('#evc:not([hidden])');
        if (await ev.count()) throw new Error('suceso abierto: ' + (await ev.innerText()));
        await p.evaluate(v => {
          const e = document.createElement('button');
          e.dataset.sp = v;
          document.body.append(e);
          e.click();
          e.remove();
        }, i);
        await p.waitForTimeout(250);
        const t = p.locator('[data-ptab="mas"]');
        if (await t.count()) {
          await t.first().click();
          await p.waitForTimeout(150);
        }
      };
      const shot = n => (D && w > 500 && lang === 'es' ? p.screenshot({ path: `${D}/mun-${n}.png` }) : 0);
      await go(ids.hp);
      const btn = k => p.locator(`[data-a="wcls"][data-k="${k}"]`);
      await btn('ciudad').scrollIntoViewIfNeeded();
      await shot('panel');
      const tx = await p.evaluate(() =>
        [...document.querySelectorAll('[data-a="wcls"]')].map(e => e.closest('.tile').innerText).join('\n'),
      );
      if (lang !== 'es') assert(!/planeta|estabilidad|consume 12 de|Empezar|cualquier/i.test(tx), tx);
      assert(await btn('ciudad').isEnabled());
      await btn('ciudad').click();
      await p.waitForTimeout(200);
      assert.equal(await p.locator('.phb i').count(), 4);
      assert.equal(await p.locator('.phb i.cur').count(), 1);
      await go(ids.g);
      assert(await btn('habitat').isDisabled(), 'una sola obra a la vez');
      await shot('gas');
      // fases en curso y resultado final
      const put = async f => {
        await p.evaluate(
          ([k, src, ids]) => {
            const g = JSON.parse(localStorage.getItem(k));
            new Function('g', 'ids', src)(g, ids);
            g.events = [];
            localStorage.setItem(k, JSON.stringify(g));
          },
          [K, f, ids],
        );
        await continua(p);
        await p.waitForTimeout(700);
      };
      await p.evaluate(() => save()).catch(() => 0);
      await put(
        `g.planets[ids.hp].wk={k:'ciudad',left:5,t:12,o:0};g.planets[ids.v].wk={k:'vergel',left:8,t:12,o:0};g.planets[ids.g].wk={k:'habitat',left:2,t:10,o:0}`,
      );
      await go(ids.hp);
      await p.waitForTimeout(300);
      await shot('fases');
      await put(
        `for(const i of [ids.hp,ids.v,ids.g])g.planets[i].wk=null;g.planets[ids.hp].wc='ciudad';Object.assign(g.planets[ids.v],{wc:'vergel',ptype:'continental'});Object.assign(g.planets[ids.g],{wc:'habitat',owner:0,pop:60,tax:10});g.planets[ids.m].mega=null;g.planets[ids.m].megaDone='megaast'`,
      );
      await go(ids.g);
      await p.waitForTimeout(300);
      await shot('hechos');
      const t2 = await p.evaluate(() => document.body.innerText);
      assert({ es: /Hábitat orbital/i, en: /Orbital Habitat/i, de: /Orbitalhabitat/i }[lang].test(t2));
      assert(!/Kein.*undefined|NaN|undefined/.test(t2));
      await put(`g.planets[ids.m].megaDone='matriz';g.planets[ids.v].megaDone='recolector'`);
      await go(ids.v);
      await p.waitForTimeout(300);
      await shot('megas');
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      assert.deepEqual(errors, []);
      await cx.close();
    }),
  );
  await b.close();
  console.log('OK mundos UI: panel, obra, fases, mapa e idiomas');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
