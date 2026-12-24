// Juega una partida automática pulsando Fin del turno y eligiendo la primera opción de cada suceso.
// Uso: node tests/jugar.js [turnos] [opciones JSON] [prefijo de capturas] [movil]
// Ejemplo: node tests/jugar.js 200 '{"size":"l","rivals":5,"limit":200}'
// Usa Edge instalado; con CANAL=chrome usa Chrome.
const { abre } = require('./comun');
const path = require('path');
(async () => {
  const file = path.join(__dirname, '..', 'index.html');
  const [turns = '100', optsJson = '{}', shot = '', mobile = ''] = process.argv.slice(2);
  const opts = JSON.parse(optsJson);
  const browser = await abre();
  const ctx = await browser.newContext(
    mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } },
  );
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => {
    if (m.type() === 'error' && !/fonts\.g|ERR_FAILED/.test(m.text())) errors.push('console: ' + m.text());
  });
  await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await page.goto('file:///' + path.resolve(file).replace(/\\/g, '/'));
  await page.waitForTimeout(300);
  if (shot) await page.screenshot({ path: shot + '-titulo.png' });
  await page.click('#tnew');
  for (const [k, v] of Object.entries(opts)) {
    await page.click(`[data-nstep="${k === 'race' ? 1 : 2}"]`);
    if (k === 'race') await page.click(`.rc[data-r="${v}"]`);
    else if (k === 'seed') await page.fill('#seedi', v);
    else if (k === 'vic' || k === 'limit') continue;
    else await page.click(`[data-o="${k}"][data-v="${v}"]`);
  }
  await page.click('[data-nstep="2"]');
  if (opts.vic)
    for (const [k, on] of Object.entries(opts.vic)) {
      const b = page.locator(`[data-vic="${k}"]`);
      if ((await b.getAttribute('aria-pressed')) !== String(on)) await b.click();
    }
  if (opts.limit) await page.click(`[data-o="limit"][data-v="${opts.limit}"]`);
  if (shot) await page.screenshot({ path: shot + '-opciones.png', fullPage: true });
  await page.click('#bfound');
  await page.waitForTimeout(100);
  // cerrar ayuda inicial
  for (const sel of ['#help [data-close]']) if (await page.locator(sel).isVisible()) await page.click(sel);
  if (shot) await page.screenshot({ path: shot + '-mapa.png' });
  // Tiempo síncrono del botón de turno, incluida la actualización de interfaz.
  const timings = [];
  const N = +turns;
  let t = 0;
  for (; t < N; t++) {
    // resolver sucesos
    for (let k = 0; k < 20 && (await page.locator('#evc').isVisible()); k++) {
      const b = page.locator('#evo button:not(:disabled)').first();
      await b.click();
    }
    if (await page.locator('#endc').isVisible()) break;
    // un suceso puede abrir un panel (la bolsa abre el Mercado) y en el móvil tapa el botón de turno
    if (mobile && (await page.locator('#cmdx').isVisible())) await page.click('#cmdx');
    if (process.env.PERF)
      timings.push(
        await page.evaluate(() => {
          const t = performance.now();
          document.querySelector('#endb').click();
          return performance.now() - t;
        }),
      );
    else await page.click('#endb');
  }
  const st = await page.evaluate(() => {
    const G = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
    return {
      turn: G.turn,
      over: G.over,
      planets: G.planets.length,
      W: G.W,
      H: G.H,
      opt: G.opt,
      owners: G.f.map(f => G.planets.filter(p => p.owner === f.id).length),
      alive: G.f.map(f => f.alive),
      tech: G.f.map(f => Object.values(f.tech).join('')),
      size: JSON.stringify(G).length,
      gates: G.f.map(f => f.gate),
      sciMax: G.hist.d.map(d => {
        const i = d.sci.indexOf(24);
        return i < 0 ? null : G.hist.t[i];
      }),
      cr: G.f.map(f => Math.round(f.cr)),
      end: G.end,
    };
  });
  if (shot) {
    await page.screenshot({ path: shot + '-final.png' });
    if (await page.locator('#endc').isVisible()) await page.locator('#endc .card').screenshot({ path: shot + '-fin.png' });
  }
  const perf = process.env.PERF
    ? {
        samples: timings.length,
        averageMs: timings.length ? +(timings.reduce((a, b) => a + b, 0) / timings.length).toFixed(2) : null,
        maxMs: timings.length ? +Math.max(...timings).toFixed(2) : null,
      }
    : undefined;
  console.log(JSON.stringify({ played: t, ...st, perf, errors }, null, 0));
  if (errors.length) process.exitCode = 1;
  await browser.close();
})().catch(e => {
  console.error('FALLO', e);
  process.exit(1);
});
