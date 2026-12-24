// Préstamos y nacionalizaciones en el navegador: prestar, pedir, saldar, dejar de pagar, nacionalizar, comprar a un rival, sucesos e idiomas. FOTOS=carpeta guarda capturas.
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
        await p.screenshot({ path: path.join(D, `de-${lang}-${n}.png`) });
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
      l = t
        .split('\n')
        .filter(x =>
          /[ñ¿¡]|\b(las|una|con|tus|turnos|créditos|acciones|filiales en|compañías|hasta|para|deuda|préstamo|debe|cuesta)\b/i.test(x),
        );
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
  const abre = async k => {
    if (!(await a('cotab').count())) await p.keyboard.press('k');
    const t = a('cotab', `[data-k="${k}"]`);
    if ((await t.getAttribute('aria-pressed')) !== 'true') await t.click();
  };
  await p.evaluate(() => {
    newGame(0, { seed: 'VER', rivals: 3, size: 'm' });
    save();
  });
  await pon(g => {
    const h = o => g.planets.filter(q => q.owner === o)[0].sys,
      co = (id, k, n, sh, s) => ({
        id,
        k,
        n,
        ceo: 'Ada',
        col: '#7fd4a8',
        hq: s[0],
        s: s.map(i => ({ i, t: 20, o: g.planets.find(q => q.sys === i).owner, st: 'ok', pr: 9 })),
        sh,
        cash: 50,
        px: 9,
        h: [8, 9],
        prof: 20,
        cut: [],
        cT: 0,
        fav: false,
        off: 0,
      });
    g.turn = 20;
    g.corp = { at: 8, l: [co(0, 'min', 'Talud', { 1: 30 }, [h(1), h(0)]), co(1, 'com', 'Umbral', {}, [h(2), h(0)])] };
    g.f[0].cr = 5000;
    g.f[0].coh = 200;
    g.f[1].cr = 20;
    g.f[2].cr = 3000;
    g.f[3].cr = 3000;
    for (const i of [1, 2, 3]) {
      delete g.dip[i].ct;
      Object.assign(g.dip[i], { met: true, state: 'paz', op: 40, since: 20 });
    }
    g.events = [];
    g.askT = 999;
  });
  // prestar, pedir y saldar
  await abre('pr');
  assert.equal(await a('prlend').count(), 3);
  await limpio('#cmdb');
  assert(await a('prtake', '[data-id="1"]').isDisabled());
  let g = await G();
  const cr = g.f[0].cr;
  await a('prlend', '[data-id="1"]').click();
  g = await G();
  assert.equal(g.loans.length, 1);
  assert(g.f[0].cr < cr);
  await a('prsize', '[data-n="4"]').click();
  await a('prtake', '[data-id="2"]').click();
  await a('prtake', '[data-id="3"]')
    .click()
    .catch(() => {});
  g = await G();
  assert(g.loans.length >= 2);
  const n = g.loans.length;
  await a('prask').first().click();
  assert(await a('prstop').isVisible());
  await limpio('#cmdb');
  assert.equal(await dentro(), 0, 'nada se sale');
  await foto('prestamos');
  await a('prask', '[data-id=""]').click();
  assert.equal(await a('prstop').count(), 0);
  await a('prpay').first().click();
  g = await G();
  assert.equal(g.loans.length, n - 1);
  // comprar a un rival y nacionalizar, con confirmación
  await abre('co');
  await p.locator('.corow').first().click();
  await a('coask').click();
  g = await G();
  assert.equal(g.corp.l[0].sh[0], 30);
  assert(!g.corp.l[0].sh[1]);
  await a('conatq').click();
  assert(await p.locator('.conat').isVisible());
  await limpio('#cmdb');
  assert.equal(await dentro(), 0);
  await p.locator('.conat').scrollIntoViewIfNeeded();
  await foto('nacionalizar');
  const coh = g.f[0].coh;
  await a('conat').click();
  g = await G();
  assert.equal(g.f[0].nat.length, 1);
  assert.equal(g.f[0].coh, coh - 30);
  assert.equal(g.corp.l[0].s.length, 1);
  assert(g.f[0].natT > g.turn);
  await limpio('#cmdb');
  // sucesos
  await pon(g => {
    const c = g.corp.l[1];
    c.sh = { 0: 30, 1: 30 };
    g.loans = [];
    g.f[1].cr = 900;
    g.events = [
      { k: 'pide', o: 2, v: 200 },
      { k: 'opa', o: 1, c: 1, n: 21, v: 400 },
      { k: 'impago', o: 1, v: 500 },
    ];
  });
  for (let i = 0; i < 3; i++) {
    const e = p.locator('#evc');
    if (!(await e.isVisible()))
      await p
        .locator('#evw,[data-a="events"],#alerts button')
        .first()
        .click({ timeout: 2000 })
        .catch(() => {});
    await e.waitFor();
    await limpio('#evc');
    await foto('suceso' + i);
    await p.locator('#evo button:not(:disabled)').first().click();
    await limpio('#evc');
    for (let j = 0; j < 3 && !(await p.locator('#evo .opt').count()) && (await e.isVisible()); j++)
      await p.locator('#evo button:not(:disabled)').last().click();
  }
  // la tarjeta de diplomacia lleva a los préstamos, y el turno pasa sin errores
  await p.keyboard.press('Escape');
  for (let i = 0; i < 3; i++) {
    await p.evaluate(() => document.querySelector('#endb').click());
    await p.waitForTimeout(350);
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
    console.log('Pantallas de préstamos correctas.');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
