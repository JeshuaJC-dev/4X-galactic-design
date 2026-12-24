// Panel del gestor de flotas: crear, pedir naves, reforzar, dividir, unir, mover desde la lista y recargar.
const { abre, continua } = require('./comun');
const path = require('path'),
  assert = require('node:assert/strict'),
  D = process.env.FOTOS;
async function one(b, lang, W, H) {
  const cx = await b.newContext({ viewport: { width: W, height: H } }),
    p = await cx.newPage(),
    er = [];
  p.setDefaultTimeout(8000);
  p.setDefaultNavigationTimeout(40000);
  p.on('pageerror', e => er.push(e.message));
  p.on('dialog', d => d.accept('Guardia'));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.addInitScript(l => {
    localStorage.setItem('imperios-vacio-tutorial', '1');
    localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l }));
  }, lang);
  await p.goto('file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/'));
  const G = () =>
    p.evaluate(() => {
      const g = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
      return {
        fl: g.flts,
        mine: g.ships.filter(s => s.owner === 0).map(s => ({ t: s.type, fl: s.fl, jn: s.jn, at: s.at, dest: s.dest })),
        q: g.planets.flatMap(q => (q.owner === 0 ? q.queue || [] : [])),
        home: g.planets.find(q => q.owner === 0).id,
      };
    });
  await p.evaluate(() => {
    newGame(0, { seed: 'FLU', rivals: 3, size: 's' });
    save();
    const k = 'imperios-vacio-v2',
      g = JSON.parse(localStorage.getItem(k)),
      h = g.planets.find(q => q.owner === 0);
    Object.assign(g.f[0], { cr: 9000, cry: 900 });
    g.f[0].tech = { fis: 3, ing: 2, bio: 1 };
    h.ore = 9000;
    h.yard = true;
    for (let i = 0; i < 7; i++) {
      const t = i < 5 ? 'fra' : 'cru',
        m = i < 5 ? 45 : 120;
      g.ships.push({
        id: g.nid++,
        owner: 0,
        type: t,
        lv: { fis: 0, ing: 0 },
        x: h.x,
        y: h.y,
        at: h.id,
        sys: h.sys,
        dest: null,
        hp: m * 0.6,
        mhp: m,
        cargo: { pop: 0, ore: 0 },
        name: t + i,
      });
    }
    localStorage.setItem(k, JSON.stringify(g));
  });
  await continua(p);
  const mob = W <= 760,
    foto = async n => {
      if (lang !== 'es') {
        const l = await p.evaluate(L => {
          const o = new Set(),
            rx = /[áíóúñ¿¡]|\b(de|del|los|las|una|con|sin|por|tus?|naves?|flotas?)\b/i;
          for (const q of ['#cmdb', '#side .fln', '#cmdt', '#rail'])
            for (const r of document.querySelectorAll(q)) {
              const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
              for (let n; (n = w.nextNode());) {
                const t = n.nodeValue.trim();
                if (t && !n.parentElement.closest('[data-notr]') && (tr(t) !== t || (['en', 'de'].includes(L) && rx.test(t)))) o.add(t);
              }
              for (const e of r.querySelectorAll('[title],[aria-label]'))
                for (const x of ['title', 'aria-label']) {
                  const t = e.getAttribute(x);
                  if (t && ['en', 'de'].includes(L) && rx.test(t)) o.add(t);
                }
            }
          return [...o];
        }, lang);
        assert.deepEqual(l, [], `${lang} ${n}: textos sin traducir`);
      }
      if (D) await p.screenshot({ path: path.join(D, `flotas-${lang}-${W}-${n}.png`) });
    };
  const act = (a, x = '') => p.locator(`#cmd [data-a="${a}"]${x}`).first().click();
  await p.keyboard.press('f');
  assert(await p.locator('#cmd').isVisible(), 'se abre con la tecla');
  await act('fltmk');
  let g = await G();
  assert.equal(g.fl.length, 1);
  const n0 = g.mine.filter(s => s.fl === 1).length;
  assert(n0 >= 7);
  await act('fltwant', '[data-k="cru"][data-n="1"]');
  await act('fltwant', '[data-k="cru"][data-n="1"]');
  await act('fltren');
  await foto('composicion');
  await act('fltreinf');
  g = await G();
  assert.equal(g.fl[0].n, 'Guardia');
  assert.equal(g.fl[0].want.cru, 4);
  assert.equal(g.mine.filter(s => s.fl === 1).length + g.q.length, n0 + 2);
  await p.locator('[data-fltauto]').check();
  assert.equal((await G()).fl[0].auto, true);
  await foto('auto');
  await act('flttab', '[data-k="split"]');
  await act('fltsp', '[data-k="fra"][data-n="1"]');
  await act('fltsp', '[data-k="fra"][data-n="1"]');
  await foto('dividir');
  await act('fltsplit');
  g = await G();
  assert.equal(g.fl.length, 2);
  assert.equal(g.mine.filter(s => s.fl === 2).length, 2);
  await foto('dos');
  assert(
    await p.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll('#cmdb *')].every(e => {
          const r = e.getBoundingClientRect();
          return !r.width || r.right <= document.querySelector('#cmd').getBoundingClientRect().right + 1;
        }),
    ),
    'nada se sale del panel',
  );
  if (!mob) {
    await p.locator('#ol [data-sg]:has-text("Guardia")').click();
    assert(await p.locator('#side .fln').isVisible(), 'el panel de la flota dice cuál es');
    await foto('seleccion');
    await p.locator('#side [data-a="fltview"]').click();
  } else await p.locator('#cmd [data-a="fltopen"][data-id="1"]').click();
  await act('flttab', '[data-k="join"]');
  await act('fltmerge');
  g = await G();
  assert.equal(g.fl.length, 1);
  assert(g.mine.filter(s => s.t !== 'exp' && s.t !== 'col' && s.t !== 'car').every(s => s.fl === 1));
  await continua(p);
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 20 && (await p.locator('#evc').isVisible()); k++) await p.locator('#evo button:not(:disabled)').first().click();
    await p.evaluate(() => document.querySelector('#endb').click());
    await p.waitForTimeout(1300);
  }
  g = await G();
  assert.equal(g.fl.length, 1, 'se guarda');
  assert(g.mine.filter(s => s.fl === 1).length >= n0);
  for (let k = 0; k < 20 && (await p.locator('#evc').isVisible()); k++) await p.locator('#evo button:not(:disabled)').first().click();
  await p.keyboard.press('f');
  if (await p.locator('#cmd [data-a="fltopen"][aria-expanded="false"]').count()) await act('fltopen');
  await act('fltdrop');
  g = await G();
  assert.equal(g.fl.length, 0);
  assert(g.mine.every(s => s.fl == null));
  assert.deepEqual(er, []);
  console.log(`  ✓ ${lang} ${W}×${H}`);
  await cx.close();
}
const one0 = one;
async function run1(...a) {
  try {
    await one0(...a);
  } catch (e) {
    e.message = a.slice(1).join(' ') + ': ' + e.message.slice(0, 500);
    throw e;
  }
}
(async () => {
  const b = await abre();
  try {
    for (const a of [
      ['es', 1440, 900],
      ['es', 390, 844],
      ['de', 1280, 720],
      ['en', 1280, 720],
      ['fr', 1280, 720],
      ['pt', 1280, 720],
    ])
      await run1(b, ...a);
    console.log('Gestor de flotas correcto.');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
