// Compañías en el navegador: suceso, pestaña del Mercado, compra y venta, órdenes, mapa e idiomas. FOTOS=carpeta guarda capturas.
const { abre } = require('./comun');
const recargar = require('./recargar.js');
const path = require('path'),
  assert = require('node:assert/strict'),
  D = process.env.FOTOS,
  K = 'imperios-vacio-v2';
async function one(b, lang, W, H) {
  const cx = await b.newContext({ viewport: { width: W, height: H } }),
    p = await cx.newPage(),
    er = [];
  p.setDefaultTimeout(15000);
  p.on('pageerror', e => er.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.addInitScript(l => {
    localStorage.setItem('imperios-vacio-tutorial', '1');
    localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l }));
  }, lang);
  await p.goto('file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/') + '?menu=fija');
  const foto = async n => {
      if (D) {
        await p.waitForTimeout(500);
        await p.screenshot({ path: path.join(D, `co-${lang}-${n}.png`) });
      }
    },
    G = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)), K);
  const pon = async fn => {
    await p.evaluate(
      ({ K, fn }) => {
        const g = JSON.parse(localStorage.getItem(K));
        (0, eval)('(' + fn + ')')(g);
        localStorage.setItem(K, JSON.stringify(g));
      },
      { K, fn: fn.toString() },
    );
    await recargar(p);
  };
  const limpio = async sel => {
    if (lang === 'es' || lang === 'pt') return;
    const t = await p.locator(sel).innerText(),
      l = t.split('\n').filter(x => /[ñ¿¡]|\b(las|una|con|tus|turnos|créditos|acciones|filiales en|compañías|hasta|para)\b/i.test(x));
    assert.deepEqual(l, [], 'sin traducir');
  };
  const a = (k, x = '') => p.locator(`#cmdb [data-a="${k}"]${x}`),
    dentro = () =>
      p.evaluate(() => {
        const R = document.querySelector('#cmd').getBoundingClientRect().right + 1;
        return [...document.querySelectorAll('#cmdb *')].filter(e => {
          const r = e.getBoundingClientRect();
          return r.width && !e.closest('svg') && r.right > R;
        }).length;
      });
  await p.evaluate(() => {
    newGame(0, { seed: 'VER', rivals: 3, size: 'm' });
    save();
  });
  await pon(g => {
    g.turn = 20;
    g.corp = { at: 20, l: [] };
    g.f[0].cr = 5000;
    for (const i of [1, 2, 3]) {
      delete g.dip[i].ct;
      Object.assign(g.dip[i], { met: true, state: 'paz', op: 30, since: 20 });
    }
    g.events = [];
  });
  // antes de abrir lo explica; al pasar turno llega el suceso, y su botón lleva a las compañías
  await p.keyboard.press('k');
  await a('cotab', '[data-k="co"]').click();
  assert.equal(await p.locator('.corow').count(), 0);
  await limpio('#cmdb');
  await p.evaluate(() => document.querySelector('#endb').click());
  await p.locator('#evc').waitFor();
  for (
    let i = 0;
    i < 9 && !(await p.locator('#evc').innerText()).match(/bolsa galáctica|galactic exchange|bourse galactique|galaktische Börse/i);
    i++
  )
    await p.locator('#evo button:not(:disabled)').last().click();
  await limpio('#evc');
  await foto('suceso');
  await p.locator('#evo .opt').first().click();
  for (let i = 0; i < 9 && (await p.locator('#evc').isVisible()); i++) await p.locator('#evo button:not(:disabled)').last().click();
  assert.equal(await p.locator('.corow').count(), 6);
  await limpio('#cmdb');
  assert.equal(await dentro(), 0, 'nada se sale');
  await foto('lista');
  // comprar, controlar y dar órdenes sobre una compañía con filial ajena
  await pon(g => {
    const c = g.corp.l[0],
      h = o => g.planets.filter(q => q.owner === o)[0].sys;
    c.s = [
      { i: h(1), t: 20, o: 1, st: 'ok', pr: 9 },
      { i: h(0), t: 20, o: 0, st: 'ok', pr: 9 },
      { i: h(2), t: 20, o: 2, st: 'cor', pr: 4 },
    ];
    c.hq = h(1);
    c.sh = { 2: 12 };
    g.f[0].cr = 5000;
  });
  await p.keyboard.press('k');
  if (await a('cotab', '[data-k="co"][aria-pressed="false"]').count()) await a('cotab', '[data-k="co"]').click();
  await p.locator('.corow').first().click();
  assert(await p.locator('.cocard').isVisible());
  let g = await G();
  const cr = g.f[0].cr;
  await a('cobuy').first().click();
  g = await G();
  assert.equal(g.corp.l[0].sh[0], 5);
  assert(g.f[0].cr < cr);
  assert.equal(await a('cocut').count(), 0);
  await limpio('#cmdb');
  await foto('ficha');
  await a('cobuy').last().click();
  g = await G();
  assert.equal(g.corp.l[0].sh[0], 51);
  assert.equal(await a('cocut').count(), 2);
  await a('cocut', '[data-n="1"]').click();
  g = await G();
  assert.deepEqual(g.corp.l[0].cut, [1]);
  assert(g.dip[1].op < 30);
  assert(await a('cocut', '[data-n="2"]').isDisabled());
  await a('cofav').click();
  g = await G();
  assert(g.corp.l[0].fav);
  await a('codoor').click();
  g = await G();
  assert(g.f[0].cdoor);
  await limpio('#cmdb');
  assert.equal(await dentro(), 0);
  await foto('control');
  await p.locator('#cmdb [data-a="cosell"]').last().click();
  g = await G();
  assert(!g.corp.l[0].sh[0]);
  // mapa: el sistema propio muestra la filial, y pulsarla abre su ficha
  await p.keyboard.press('Escape');
  await p.waitForTimeout(300);
  await foto('mapa');
  for (let i = 0; i < 4; i++) {
    await p.evaluate(() => document.querySelector('#endb').click());
    await p.waitForTimeout(400);
    for (let j = 0; j < 9 && (await p.locator('#evc').isVisible()); j++) await p.locator('#evo button:not(:disabled)').last().click();
  }
  assert.deepEqual(er, []);
  console.log(`  ✓ ${lang} ${W}×${H}`);
  await cx.close();
}
(async () => {
  const b = await abre();
  try {
    const L = [
      ['es', 1440, 900],
      ['de', 1280, 720],
      ['en', 1280, 720],
      ['fr', 1366, 768],
    ];
    for (let i = 0; i < 4; i += 2)
      await Promise.all(
        L.slice(i, i + 2).map(a =>
          one(b, ...a).catch(e => {
            e.message = a.join(' ') + ': ' + e.message.slice(0, 900);
            throw e;
          }),
        ),
      );
    console.log('Pantallas de compañías correctas.');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
