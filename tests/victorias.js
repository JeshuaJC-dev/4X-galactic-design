// Comprueba cada forma de ganar o perder modificando la partida guardada.
// Uso: node tests/victorias.js [escenario] [prefijo de capturas]
// Sin escenario, ejecuta todos. Escenarios: eco, dom, dip2, sci, aigate, conq, fall.
const { chromium } = require('playwright-core');
const path = require('path');
const SC = {
  eco: G => { G.f[0].cr = 20000; },
  dom: G => { const n = Math.ceil(G.planets.length * .6); let k = 0; for (const p of G.planets) if (p.owner < 0 && k < n) { p.owner = 0; p.pop = 50; k++; } },
  sci: G => { G.f[0].tech = { prop: 6, arm: 6, def: 6, ind: 6, bio: 6 }; G.f[0].res = null; G.f[0].cr = 5000; const h = G.planets.find(p => p.owner === 0); h.ore = 2000; },
  aigate: G => { G.f[1].tech = { prop: 6, arm: 6, def: 6, ind: 6, bio: 6 }; G.f[1].res = null; G.f[1].cr = 5000; const h = G.planets.find(p => p.owner === 1 && p.yard); h.ore = 3000; },
  dip2: G => { G.f[0].cr = 7000; for (let i = 1; i < G.f.length; i++) Object.assign(G.dip[i], { met: true, state: 'paz', trade: true, op: 80 }); },
  conq: G => { for (const p of G.planets) if (p.owner > 0) { p.owner = -1; p.pop = 0; } G.ships = G.ships.filter(s => s.owner === 0); },
  fall: G => { for (const p of G.planets) if (p.owner === 0) { p.owner = 1; } G.ships = G.ships.filter(s => s.owner !== 0); },
};
(async () => {
  const file = path.join(__dirname, '..', 'index.html');
  const [only, shot, mobile] = process.argv.slice(2);
  const EXPECT = { eco: ['win', 'eco'], dom: ['win', 'dom'], dip2: ['win', 'dip'], sci: ['win', 'sci'], aigate: ['lose', 'sci'], conq: ['win', 'conq'], fall: ['lose', 'fall'] };
  let fails = 0;
  for (const scen of only ? [only] : Object.keys(EXPECT)) {
  const browser = await chromium.launch({ channel: process.env.CANAL || 'msedge' });
  const page = await (await browser.newContext(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  const url = 'file:///' + path.resolve(file).replace(/\\/g, '/');
  await page.goto(url);
  await page.click('#tnew'); await page.fill('#seedi', 'ESCENA'); await page.click('#bfound');
  if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
  const resolve = async () => { for (let k = 0; k < 30 && await page.locator('#evc').isVisible(); k++) await page.locator('#evo button:not(:disabled)').first().click(); };
  for (let i = 0; i < 12; i++) { await resolve(); await page.click('#endb'); }
  await resolve();
  await page.evaluate(src => { const G = JSON.parse(localStorage.getItem('imperios-vacio-v2')); (0, eval)('(' + src + ')')(G); localStorage.setItem('imperios-vacio-v2', JSON.stringify(G)); }, SC[scen].toString());
  await page.goto(url); await page.click('#tcont'); await resolve();
  if (scen === 'sci') { const id = await page.evaluate(() => JSON.parse(localStorage.getItem('imperios-vacio-v2')).planets.find(p => p.owner === 0).id); await page.click(`[data-sp="${id}"]`); await page.click('[data-ptab="mas"]'); await page.click('[data-a="gate"]'); }
  let t = 0, sawGate = false; const trace = [];
  for (; t < 30; t++) {
    await resolve();
    if (await page.locator('#endc').isVisible()) break;
    if (t === 2 && shot) { await page.keyboard.press('v'); await page.waitForTimeout(100); await page.screenshot({ path: shot + '-panel.png' }); await page.keyboard.press('v'); }
    if (await page.locator('.al[data-al="gate"]').count()) sawGate = true;
    trace.push(await page.evaluate(() => { const G = JSON.parse(localStorage.getItem('imperios-vacio-v2')); return G.vic.dip + ':' + G.dip.slice(1).map(d => Math.round(d.op) + d.state[0] + (d.trade ? 't' : '')).join(','); }));
    if (scen === 'dip2') { const ops = await page.evaluate(() => JSON.parse(localStorage.getItem('imperios-vacio-v2')).dip.map(d => d && d.op)); await page.keyboard.press('p'); for (let i = 1; i < ops.length; i++) if (ops[i] < 62) await page.click(`[data-a="dgift"][data-id="${i}"]`); await page.keyboard.press('p'); }
    await page.click('#endb');
  }
  await page.waitForTimeout(200);
  if (shot) await page.screenshot({ path: shot + '-fin.png' });
  if (shot && await page.locator('#endc').isVisible()) {
    await page.evaluate(() => { const c = document.querySelector('#endc .card'); c.style.maxHeight = 'none'; document.querySelector('#endc').style.overflow = 'auto'; document.querySelector('#endc').style.placeItems = 'start center'; });
    await page.click('[data-st="pl"]');
    const b = await page.locator('#endc .stch svg').boundingBox(); await page.mouse.move(b.x + b.width * .6, b.y + 60);
    await page.locator('#endc .card').screenshot({ path: shot + '-carta.png' });
  }
  const st = await page.evaluate(() => { const G = JSON.parse(localStorage.getItem('imperios-vacio-v2')); return { turn: G.turn, over: G.over, end: G.end, vic: G.vic, gates: G.f.map(f => f.gate) }; });
  const txt = await page.locator('#endc').isVisible() ? (await page.locator('#endt').textContent()) + ' | ' + (await page.locator('#endp').textContent()) : null;
  const ok = EXPECT[scen] && st.over === EXPECT[scen][0] && st.end && st.end.k === EXPECT[scen][1] && !errors.length;
  if (!ok) fails++;
  console.log(ok ? 'OK   ' : 'FALLA', scen, JSON.stringify({ turnsAfter: t, over: st.over, end: st.end, txt, errors }));
  await browser.close();
  }
  if (fails) process.exitCode = 1;
})().catch(e => { console.error('FALLO', e); process.exit(1); });
