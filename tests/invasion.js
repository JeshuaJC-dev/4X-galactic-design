// Comprueba la invasión planetaria: desembarco con transportes, combate terrestre de varios turnos y conquista.
// Uso: node tests/invasion.js
const { abre } = require('./comun');
const recargar = require('./recargar.js');
const path = require('path');
(async () => {
  const browser = await abre();
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/'));
  await page.click('#tnew');
  await page.click('[data-nstep="2"]');
  await page.fill('#seedi', 'INVASION');
  await page.click('#bfound');
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  const resolve = async () => {
    for (let k = 0; k < 30 && (await page.locator('#evc').isVisible()); k++)
      await page.locator('#evo button:not(:disabled)').first().click();
  };
  for (let i = 0; i < 6; i++) {
    await resolve();
    await page.click('#endb');
  }
  await resolve();
  // guerra con el rival 1: flota y transportes del jugador en órbita de su mundo natal
  const tid = await page.evaluate(nTro => {
    const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
    const p = G.planets.filter(q => q.owner === 1).sort((a, b) => b.pop - a.pop)[0];
    G.ships = G.ships.filter(s => !(s.owner === 1 && s.at === p.id));
    Object.assign(G.dip[1], { met: true, state: 'war', since: G.turn, truce: 0 });
    const h = G.ships.find(s => s.owner === 0);
    const mk = (k, type, hp, post) =>
      Object.assign(JSON.parse(JSON.stringify(h)), {
        id: 80000 + k,
        type,
        hp,
        mhp: hp,
        at: p.id,
        sys: p.sys,
        x: p.x,
        y: p.y,
        dest: null,
        goal: null,
        hop: null,
        hf: null,
        grp: 0,
        auto: false,
        post,
        cargo: { pop: 0, ore: 0 },
      });
    for (let k = 0; k < 12; k++) G.ships.push(mk(k, 'cru', 400, 'ase'));
    for (let k = 0; k < nTro; k++) G.ships.push(mk(50 + k, 'tro', 35, 'agr'));
    G.known[p.id] = { o: 1, pop: Math.round(p.pop), def: p.def, t: G.turn };
    localStorage.setItem('imperios-vacio-v2', JSON.stringify(G));
    return p.id;
  }, +process.env.TRO || 8);
  await recargar(page);
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  const st = () =>
    page.evaluate(id => {
      const G = JSON.parse(localStorage.getItem('imperios-vacio-v2')),
        p = G.planets[id];
      return {
        owner: p.owner,
        def: Math.round(p.def),
        gar: p.gar == null ? null : Math.round(p.gar),
        gb: p.gb && { str: Math.round(p.gb.str), r: p.gb.r },
        pop: Math.round(p.pop),
        tro: G.ships.filter(s => s.owner === 0 && s.type === 'tro' && s.at === id).length,
      };
    }, tid);
  const open = () =>
    page.evaluate(id => {
      const b = document.createElement('button');
      b.dataset.sp = id;
      document.body.appendChild(b);
      b.click();
      b.remove();
    }, tid);
  const trace = [];
  // bombardear hasta que caigan las defensas orbitales
  for (let i = 0; i < 12; i++) {
    const s = await st();
    trace.push(s);
    if (s.def < 1) break;
    await resolve();
    await page.click('#endb');
  }
  await resolve();
  await open();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(__dirname, 'invasion-1.png') });
  const can = await page.locator('[data-a="land"]:not(:disabled)').count();
  if (can) await page.click('[data-a="land"]:not(:disabled)');
  trace.push(await st());
  for (let i = 0; i < 8; i++) {
    await resolve();
    await page.click('#endb');
    const s = await st();
    trace.push(s);
    if (s.owner === 0 || !s.gb) break;
    if (i === 0) {
      await resolve();
      await open();
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(__dirname, 'invasion-2.png') });
    }
  }
  const fin = trace[trace.length - 1];
  const ok = can > 0 && (process.env.TRO ? true : fin.owner === 0) && !errors.length;
  console.log(ok ? 'OK' : 'FALLO', JSON.stringify({ can, trace, errors }));
  await browser.close();
  process.exit(ok ? 0 : 1);
})();
