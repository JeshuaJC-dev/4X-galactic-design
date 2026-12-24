// Juega un desembarco entero en el navegador, con clics de ratón, y comprueba que el resultado llega a la partida.
// Uso: node tests/desembarco-ui.js   (FOTOS=carpeta guarda capturas, TIPO=helado cambia el planeta, TRO=8 los transportes, TARDE=1 sale a medias, IDIOMA=de,
//      LEG=tit,vil baja con unidades legendarias y DLEG=tit se las pone al defensor)
const { abre } = require('./comun');
const recargar = require('./recargar.js'),
  path = require('path'),
  fs = require('fs'),
  assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '../src/desembarco.js'), 'utf8').split('/* ---------- unión con la partida')[0];
const R = new Function(src + 'return{dAI,dZone,dBombWhy,ddist,dLive,dSum}')();
(async () => {
  const browser = await abre({ args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--enable-unsafe-swiftshader'] });
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 810 }, locale: 'es-ES' })).newPage(),
    errors = [],
    T0 = Date.now();
  page.setDefaultTimeout(120000); // en servidores sin tarjeta gráfica el arranque puede pasar de 30 s
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && !/ERR_FAILED|WebGLProgram/.test(m.text()) && errors.push(m.text()));
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  if (process.env.IDIOMA)
    await page.addInitScript(l => {
      if (!localStorage.getItem('imperios-vacio-opciones')) localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l }));
    }, process.env.IDIOMA);
  await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/') + '?menu=fija');
  await page.click('#tnew');
  await page.click('[data-nstep="2"]');
  await page.fill('#seedi', 'INVASION');
  await page.click('#bfound');
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  const resolve = async () => {
    for (let k = 0; k < 30 && (await page.locator('#evc').isVisible()); k++)
      await page.locator('#evo button:not(:disabled)').first().click();
  };
  await resolve();
  const tid = await page.evaluate(
    ([nTro, tipo, leg, dleg]) => {
      const G = JSON.parse(localStorage.getItem('imperios-vacio-v2')),
        p = G.planets.filter(q => q.owner === 1).sort((a, b) => b.pop - a.pop)[0];
      G.ships = G.ships.filter(s => !(s.owner === 1 && s.at === p.id));
      p.def = 0;
      p.queue = [];
      if (tipo) p.ptype = tipo;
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
      for (let k = 0; k < 6; k++) G.ships.push(mk(k, 'cru', 400, 'ase'));
      for (let k = 0; k < nTro; k++) G.ships.push(mk(50 + k, 'tro', 35, 'agr'));
      leg.forEach((t, k) =>
        G.ships.push(
          Object.assign(mk(90 + k, t, t === 'tit' ? 420 : 320, 'agr'), { name: t === 'tit' ? 'Flota de Titanes' : 'Escuadra Viltrumita' }),
        ),
      );
      if (dleg) p.leg = dleg;
      G.known[p.id] = { o: 1, pop: Math.round(p.pop), def: 0, t: G.turn };
      localStorage.setItem('imperios-vacio-v2', JSON.stringify(G));
      return p.id;
    },
    [+(process.env.TRO || 5), process.env.TIPO, (process.env.LEG || '').split(',').filter(Boolean), process.env.DLEG],
  );
  await recargar(page);
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  await resolve();
  const foto = async n => {
    if (process.env.FOTOS) await page.screenshot({ path: path.join(process.env.FOTOS, n + '.png') });
  };
  await page.evaluate(id => {
    const b = document.createElement('button');
    b.dataset.sp = id;
    document.body.appendChild(b);
    b.click();
    b.remove();
  }, tid);
  await page.waitForSelector('[data-a="land"]:not(:disabled)');
  // sin tarjeta gráfica (los equipos de GitHub) no se ofrece dirigirlo: se comprueba el automático
  const gpu = await page.evaluate(() => {
    const g = document.createElement('canvas').getContext('webgl2'),
      e = g && g.getExtension('WEBGL_debug_renderer_info');
    return g ? (e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?') : 'SwiftShader';
  });
  if (/SwiftShader|llvmpipe|Basic Render/i.test(gpu)) {
    assert.strictEqual(await page.locator('[data-a="landgo"]').count(), 0);
    await page.click('[data-a="land"]');
    await page.click('#endb');
    await resolve();
    const p = await page.evaluate(id => JSON.parse(localStorage.getItem('imperios-vacio-v2')).planets[id], tid);
    assert(p.gb || p.owner === 0, 'el desembarco automático no ha llegado al planeta');
    assert.deepStrictEqual(errors, []);
    console.log('Sin tarjeta gráfica: desembarco automático correcto.');
    return browser.close();
  }
  await page.waitForSelector('[data-a="landgo"]:not(:disabled)');
  await foto('des-panel');
  await page.click('[data-a="landgo"]');
  await page.waitForSelector('#d3d.on', { timeout: 60000 });
  await page.waitForTimeout(1500);
  const D = () => page.evaluate(() => JSON.parse(JSON.stringify(DES3D.ctl.D))),
    libre = () =>
      page.waitForFunction(() => !document.querySelector('#d3d.busy') || document.querySelector('#d3d.fin'), null, { timeout: 60000 });
  const punto = h =>
    page.evaluate(h => {
      const r = document.querySelector('#d3d canvas').getBoundingClientRect(),
        q = DES3D.ctl.casa(h, 0);
      return { x: r.left + q.x, y: r.top + q.y };
    }, h);
  const clic = async h => {
    const q = await punto(h);
    await page.mouse.move(q.x, q.y);
    await page.mouse.click(q.x, q.y);
  };
  // colocar una unidad en un flanco y volver a la playa
  let d = await D();
  const u0 = d.u.find(u => !u.o),
    fl = d.c.findIndex((t, h) => R.dZone(h) === 2 && t !== 3 && !d.u.some(u => u.h === h));
  await clic(u0.h);
  await clic(fl);
  assert.strictEqual((await D()).u.find(u => u.id === u0.id).h, fl, 'la unidad no se ha colocado en el flanco');
  await foto('des-zona');
  await clic(fl);
  await clic(u0.h);
  assert.strictEqual((await D()).u.find(u => u.id === u0.id).h, u0.h);
  // salir ahora no gasta nada
  if (process.env.TARDE) {
    await page.click('[data-des="close"]');
    assert(await page.locator('#d3d').isHidden());
    assert(await page.locator('[data-a="landgo"]:not(:disabled)').count());
    await page.click('[data-a="landgo"]');
    await page.waitForSelector('#d3d.on', { timeout: 60000 });
  }
  await page.click('[data-des="go"]');
  await page.waitForTimeout(1900);
  await foto('des-bajada');
  await libre();
  assert.strictEqual((await D()).fase, 'juego');
  await foto('des-abajo');
  if (!process.env.LENTO) {
    await page.click('[data-des="speed"]');
    await page.click('[data-des="speed"]');
  }
  for (let t = 0; t < 10; t++) {
    d = await D();
    if (d.fase === 'fin') break;
    if (process.env.TARDE && t === 2) break;
    if (d.orb && t && d.fase === 'juego') {
      const n = h => (R.dBombWhy(d, h) ? -9 : d.u.filter(u => u.hp > 0 && R.ddist(u.h, h) <= 1).reduce((a, u) => a + (u.o ? 1 : -2), 0)),
        b = d.c.map((_, h) => h).sort((a, b) => n(b) - n(a))[0];
      if (n(b) > 0) {
        await page.click('[data-des="bomb"]');
        await clic(b);
        const n0 = d.orb;
        assert.strictEqual((await D()).orb, n0 - 1, 'no ha bombardeado');
        await page.waitForTimeout(700);
        await foto('des-bombardeo');
        await libre();
      }
    }
    // la IA de las reglas decide las órdenes y aquí se dan con el ratón, una a una
    for (let k = 0; k < 14; k++) {
      d = await D();
      if (d.fase !== 'juego') break;
      const c = JSON.parse(JSON.stringify(d));
      const ev = R.dAI(c, 0).filter(e => e.k === 'mv' || (e.k === 'at' && c.u.find(u => u.id === e.a)?.o === 0));
      const e = ev[0];
      if (!e) break;
      const id = e.k === 'mv' ? e.u : e.a,
        u = d.u.find(x => x.id === id),
        to = e.k === 'mv' ? e.p[e.p.length - 1] : d.u.find(x => x.id === e.b).h;
      if (
        !(await page.locator('.dcard:not([hidden])').count()) ||
        !(await page.evaluate(id => document.querySelector('.dun.on') && true, id))
      )
        await clic(u.h);
      else {
        await page.keyboard.press('Escape');
        await clic(u.h);
      }
      if (t === 1 && !k) await foto('des-orden');
      await clic(to);
      const n = (await D()).u.find(x => x.id === id);
      assert(e.k === 'mv' ? n.h === to || n.at || n.hp <= 0 : n.at, 'orden sin efecto ' + JSON.stringify(e));
      if (t === 1 && e.k === 'at') {
        await page.waitForTimeout(260);
        await foto('des-ataque');
      }
      await libre();
      if (await page.locator('.dcard:not([hidden])').count()) await page.keyboard.press('Escape');
    }
    d = await D();
    if (d.fase !== 'juego') break;
    await foto('des-turno' + d.t);
    await page.click('[data-des="turn"]');
    if (t === 1) {
      await page.waitForTimeout(900);
      await foto('des-canones');
    }
    await libre();
  }
  d = await D();
  const A = Math.round(R.dSum(d, 0));
  if (d.fase === 'fin') {
    await page.waitForSelector('#d3d .b3end:not([hidden])');
    await foto('des-fin');
    await page.click('#d3d .b3end [data-des="close"]');
  } else {
    await page.click('[data-des="close"]');
    await page.click('[data-des="close"]');
  }
  assert(await page.locator('#d3d').isHidden(), 'la pantalla sigue abierta');
  await foto('des-despues');
  await page.click('#endb');
  await resolve();
  const p = await page.evaluate(id => JSON.parse(localStorage.getItem('imperios-vacio-v2')).planets[id], tid);
  if (d.fase === 'fin' && d.win === true) assert.strictEqual(p.owner, 0, 'has ganado pero el planeta no es tuyo');
  else if (d.win === false) assert(p.owner === 1 && !p.gb, 'has perdido y sigue habiendo tropas');
  else assert(p.gb || p.owner === 0 || p.gar > 0);
  if (errors.length) {
    console.error('Errores:', errors);
    process.exit(1);
  }
  console.log(
    `Desembarco jugado: ${d.fase === 'fin' ? (d.win === true ? 'victoria' : d.win === false ? 'derrota' : 'sin decidir') : 'a medias'} en el turno ${d.t}, fuerza ${A} de ${Math.round(d.A0)} contra ${Math.round(R.dSum(d, 1))} de ${Math.round(d.D0)} (${Math.round((Date.now() - T0) / 1000)} s).`,
  );
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
