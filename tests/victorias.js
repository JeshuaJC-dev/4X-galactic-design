// Comprueba cada forma de ganar o perder modificando la partida guardada.
// Uso: node tests/victorias.js [escenario] [prefijo de capturas]
// Sin escenario, ejecuta todos. Escenarios: score, scorelose, conq, vasconq, fall, legado.
// Solo hay dos formas de ganar: conquista (eliminar o vasallizar a todos) y puntos al llegar al límite de turnos.
const { abre } = require('./comun');
const path = require('path');
const SC = {
  score: G => {
    G.opt.limit = G.turn;
    let k = 0;
    for (const p of G.planets)
      if (p.owner < 0 && k < 12) {
        p.owner = 0;
        p.pop = 80;
        k++;
      }
  },
  scorelose: G => {
    G.opt.limit = G.turn;
    let k = 0;
    for (const p of G.planets)
      if (p.owner < 0 && k < 14) {
        p.owner = 1;
        p.pop = 90;
        k++;
      }
  },
  conq: G => {
    for (const p of G.planets)
      if (p.owner > 0) {
        p.owner = -1;
        p.pop = 0;
      }
    G.ships = G.ships.filter(s => s.owner === 0);
  },
  vasconq: G => {
    for (let i = 1; i < G.f.length; i++) Object.assign(G.dip[i], { met: true, state: 'paz', vas: true, op: 80 });
  },
  fall: G => {
    for (const p of G.planets)
      if (p.owner === 0) {
        p.owner = 1;
      }
    G.ships = G.ships.filter(s => s.owner !== 0);
  },
  // guardado de una versión anterior: con las seis victorias y una Puerta Estelar a medio construir
  legado: G => {
    G.opt.vic = { conq: true, dom: true, sci: true, dip: true, eco: true, score: true };
    G.f[0].cr = 100;
    G.f[0].gate = { p: G.planets.find(p => p.owner === 0).id, left: 9 };
  },
};
(async () => {
  const file = path.join(__dirname, '..', 'index.html');
  const [only, shot, mobile] = process.argv.slice(2);
  const EXPECT = {
    score: ['win', 'score'],
    scorelose: ['lose', 'score'],
    conq: ['win', 'conq'],
    vasconq: ['win', 'conq'],
    fall: ['lose', 'fall'],
    legado: [null, null],
  };
  let fails = 0;
  for (const scen of only ? [only] : Object.keys(EXPECT)) {
    const browser = await abre();
    const page = await (
      await browser.newContext(
        mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } },
      )
    ).newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    const url = 'file:///' + path.resolve(file).replace(/\\/g, '/');
    await page.goto(url);
    await page.click('#tnew');
    await page.click('[data-nstep="2"]');
    await page.fill('#seedi', 'ESCENA');
    await page.click('#bfound');
    if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
    const resolve = async () => {
      for (let k = 0; k < 30 && (await page.locator('#evc').isVisible()); k++)
        await page.locator('#evo button:not(:disabled)').first().click();
    };
    for (let i = 0; i < 12; i++) {
      await resolve();
      await page.click('#endb');
    }
    await resolve();
    await page.evaluate(src => {
      const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
      (0, eval)('(' + src + ')')(G);
      localStorage.setItem('imperios-vacio-v2', JSON.stringify(G));
    }, SC[scen].toString());
    await page.goto(url);
    await page.click('#tcont');
    await resolve();
    let t = 0;
    for (; t < (scen === 'legado' ? 3 : 30); t++) {
      await resolve();
      if (await page.locator('#endc').isVisible()) break;
      if (t === 2 && shot) {
        await page.keyboard.press('v');
        await page.waitForTimeout(100);
        await page.screenshot({ path: shot + '-panel.png' });
        await page.keyboard.press('v');
      }
      await page.click('#endb');
    }
    await page.waitForTimeout(200);
    if (shot) await page.screenshot({ path: shot + '-fin.png' });
    if (shot && (await page.locator('#endc').isVisible())) {
      await page.evaluate(() => {
        const c = document.querySelector('#endc .card');
        c.style.maxHeight = 'none';
        document.querySelector('#endc').style.overflow = 'auto';
        document.querySelector('#endc').style.placeItems = 'start center';
      });
      await page.click('[data-st="pl"]');
      const b = await page.locator('#endc .stch svg').boundingBox();
      await page.mouse.move(b.x + b.width * 0.6, b.y + 60);
      await page.locator('#endc .card').screenshot({ path: shot + '-carta.png' });
    }
    const st = await page.evaluate(() => {
      const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
      return { turn: G.turn, over: G.over || null, end: G.end, vic: G.opt.vic, cr: G.f[0].cr, gates: G.f.map(f => f.gate || null) };
    });
    const txt = (await page.locator('#endc').isVisible())
      ? (await page.locator('#endt').textContent()) + ' | ' + (await page.locator('#endp').textContent())
      : null;
    const ok =
      !errors.length &&
      (scen === 'legado'
        ? !st.over && st.gates.every(g => !g) && Object.keys(st.vic).sort().join() === 'conq,score' && st.cr >= 3000
        : st.over === EXPECT[scen][0] && st.end && st.end.k === EXPECT[scen][1]);
    if (!ok) fails++;
    if (process.env.DBG) console.log(await page.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('imperios-vacio-v2')).dip)));
    console.log(ok ? 'OK   ' : 'FALLA', scen, JSON.stringify({ turnsAfter: t, over: st.over, end: st.end, vic: st.vic, txt, errors }));
    await browser.close();
  }
  if (fails) process.exitCode = 1;
})().catch(e => {
  console.error('FALLO', e);
  process.exit(1);
});
