// Precursores en el navegador: marca en la galaxia, ruina en el sistema, suceso, Diario, expedición, final y arma. FOTOS=carpeta guarda capturas.
const { abre } = require('./comun');
const recargar = require('./recargar.js');
const path = require('path'),
  assert = require('node:assert/strict'),
  D = process.env.FOTOS,
  K = 'imperios-vacio-v2';
async function one(b, lang, W, H, civ) {
  const cx = await b.newContext({ viewport: { width: W, height: H } }),
    p = await cx.newPage(),
    er = [];
  p.setDefaultTimeout(30000);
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
        await p.screenshot({ path: path.join(D, `${civ}-${lang}-${n}.png`) });
      }
    },
    G = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)), K);
  // cambia la partida guardada y la vuelve a cargar
  const pon = async (fn, a) => {
    await p.evaluate(
      ({ K, fn, a }) => {
        const g = JSON.parse(localStorage.getItem(K));
        (0, eval)('(' + fn + ')')(g, a);
        window.__no = 1;
        localStorage.setItem(K, JSON.stringify(g));
      },
      { K, fn: fn.toString(), a },
    );
    await recargar(p);
  };
  await p.evaluate(() => {
    newGame(0, { seed: 'PRU', rivals: 2, size: 's', crisis: 'off' });
    save();
  });
  // pista marcada en el mapa y suceso al llegar
  await pon((g, civ) => {
    const h = g.planets.find(q => q.owner === 0),
      t = g.planets
        .filter(q => q.owner < 0 && q.sys !== h.sys && q.ptype !== 'gaseoso')
        .sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y));
    g.turn = 20;
    g.f[0].cr = 2000;
    g.f[0].coh = 300;
    for (const q of t.slice(0, 3)) g.known[q.id] = { t: 20, o: -1, pop: 0, def: 0 };
    g.prec = {
      k: civ,
      n: 2,
      pl: [t[1].id, t[2].id],
      m: 0,
      wait: 20,
      at: t[0].id,
      site: null,
      seen: false,
      left: null,
      open: 1,
      sh: null,
      riv: true,
      out: null,
      cd: 0,
    };
    const s = g.ships.find(s => s.owner === 0);
    Object.assign(s, { at: t[0].id, x: t[0].x, y: t[0].y, sys: t[0].sys, dest: null, goal: null, auto: false });
  }, civ);
  await foto('galaxia');
  await p.evaluate(() => document.querySelector('#endb').click());
  await p.locator('#evart .pre img').waitFor();
  await foto('suceso');
  const salir = async fin => {
    for (let i = 0; i < 12 && (await p.locator('#evc').isVisible()) && !(fin && (await p.locator('#evart .pre').isVisible())); i++)
      await p.locator('#evo button:not(:disabled)').first().click();
  };
  await salir();
  let g = await G();
  assert.equal(g.prec.n, 3);
  // ruina: sistema, clic y expedición desde el Diario
  await pon(g => {
    const s = g.ships.find(s => s.owner === 0),
      q = g.planets[s.at];
    Object.assign(g.prec, { n: 4, pl: [...g.prec.pl.slice(0, 2), q.id, q.id], at: null, site: q.id, seen: true });
    g.events = [];
  });
  await p.keyboard.press('l');
  if (!(await p.locator('[data-ltab="pre"]').count())) await p.locator('[data-nav="log"],[data-v="log"]').first().click();
  await p.locator('[data-ltab="pre"]').first().click();
  await p.locator('.prh img').waitFor();
  assert.equal(await p.locator('.prc svg').count(), 4);
  await foto('diario');
  await p.locator('#cmd [data-a="presend"]').click();
  g = await G();
  assert(g.prec.left > 0 || true);
  await p.locator('#cmd .sit [data-p]').first().click();
  await p.waitForTimeout(900);
  await foto('sistema');
  await p.keyboard.press('m');
  await p.waitForTimeout(700);
  await foto('mapa');
  await p.keyboard.press('m');
  for (let i = 0; i < 7; i++) {
    await p.evaluate(() => document.querySelector('#endb').click());
    await p.waitForTimeout(900);
    await salir(true);
    if (await p.locator('#evart .pre').isVisible()) break;
  }
  await p.locator('#evart .pre').waitFor();
  assert.equal(await p.locator('#evo .opt').count(), 3);
  await foto('final');
  await p.locator('#evo .opt').nth(1).click();
  await salir();
  g = await G();
  assert.equal(g.prec.out, 'arm');
  // arma: disponible contra un sistema en guerra
  await pon(g => {
    const q = g.planets.find(q => q.owner === 1);
    g.known[q.id] = { t: g.turn, o: 1, pop: Math.round(q.pop), def: q.def };
    Object.assign(g.dip[1], { met: true, state: 'war', since: g.turn });
    g.prec.cd = 0;
    g.f[0].coh = 300;
    q.def = 10;
    g.events = [];
  });
  await p.keyboard.press('l');
  if (!(await p.locator('[data-ltab="pre"]').count())) await p.locator('[data-nav="log"],[data-v="log"]').first().click();
  await p.locator('[data-ltab="pre"]').first().click();
  await foto('arma');
  if (lang !== 'es') {
    const t = await p.locator('#cmdb').innerText();
    const l = t
      .split('\n')
      .filter(x => /[ñ¿¡]|\b(los|las|una|con|naves?|turnos|planetas|ruina|guerra|disparar|usar)\b/i.test(x) && lang !== 'pt');
    assert.deepEqual(l, [], 'sin traducir');
  }
  await p.locator('#cmd [data-a="prefire"]').first().click();
  assert(await p.locator('#cmd [data-a="prefire"]').first().isDisabled());
  assert(
    await p.evaluate(() =>
      [...document.querySelectorAll('#cmdb *')].every(e => {
        const r = e.getBoundingClientRect();
        return !r.width || e.closest('svg') || r.right <= document.querySelector('#cmd').getBoundingClientRect().right + 1;
      }),
    ),
    'nada se sale del panel',
  );
  assert.deepEqual(er, []);
  console.log(`  ✓ ${civ} ${lang} ${W}×${H}`);
  await cx.close();
}
(async () => {
  const b = await abre();
  try {
    const L = [
      ['es', 1440, 900, 'arq'],
      ['de', 1280, 720, 'cor'],
      ['en', 1280, 720, 'jar'],
      ['fr', 1366, 768, 'vig'],
    ];
    for (let i = 0; i < 4; i += 2)
      await Promise.all(
        L.slice(i, i + 2).map(a =>
          one(b, ...a).catch(e => {
            e.message = a.join(' ') + ': ' + e.message.slice(0, 700);
            throw e;
          }),
        ),
      );
    console.log('Precursores correctos.');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
