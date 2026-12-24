// Portada en 3D: carga, radio en cada idioma, pausa, vuelo de entrada, cierre al jugar y la foto como reserva.
// node portada.js   (FOTOS=carpeta guarda capturas; sin gráfica 3D solo se comprueba la reserva)
const { abre } = require('./comun');
const http = require('http'),
  fs = require('fs'),
  path = require('path'),
  assert = require('assert');
const root = path.resolve(__dirname, '..'),
  FO = process.env.FOTOS,
  mime = { '.js': 'text/javascript', '.html': 'text/html' };
let pedidos = [],
  sin = false;
const server = http.createServer((q, r) => {
  const n = new URL(q.url, 'http://x').pathname.slice(1) || 'index.html',
    f = path.join(root, n);
  pedidos.push(n);
  if (!/^(index\.html|menu3d\.js)$/.test(n) || (sin && n === 'menu3d.js')) {
    r.writeHead(404);
    return r.end();
  }
  r.setHeader('Content-Type', mime[path.extname(n)]);
  fs.createReadStream(f).pipe(r);
});
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = 'http://127.0.0.1:' + server.address().port + '/',
    err = [];
  const abrir = async (args, opt = {}, q = '') => {
    const b = await abre({ args }),
      p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    p.on('pageerror', e => err.push(e.message));
    p.on('console', m => m.type() === 'error' && !/404|ERR_FAILED/.test(m.text()) && err.push(m.text()));
    await p.route(/fonts\./, r => r.abort());
    await p.addInitScript(
      o => {
        if (!localStorage.getItem('imperios-vacio-opciones')) localStorage.setItem('imperios-vacio-opciones', JSON.stringify(o));
      },
      { lang: 'es', ...opt },
    );
    pedidos = [];
    await p.goto(url + q);
    return { b, p };
  };
  const foto = (p, n) => FO && p.screenshot({ path: path.join(FO, n + '.png') });
  // reservas: sin 3D, efectos bajos y archivo que no llega
  for (const [n, args, opt, falta] of [
    ['sin 3D', ['--disable-gpu', '--disable-software-rasterizer'], {}, false],
    ['efectos bajos', [], { fx: 'baja' }, false],
    ['sin archivo', [], {}, true],
  ]) {
    sin = falta;
    const { b, p } = await abrir(args, opt);
    await p.waitForFunction(() => document.querySelector('#tart').classList.contains('foto'));
    assert.equal(await p.locator('#tart canvas').count(), 0, n + ': sin lienzo');
    assert(
      await p.evaluate(() => {
        const i = document.querySelector('#tart img');
        return i.complete && i.naturalWidth > 1000;
      }),
      n + ': se ve la foto',
    );
    if (n === 'efectos bajos') assert(!pedidos.includes('menu3d.js'), 'con efectos bajos no se descarga');
    await p.click('#tnew');
    assert(await p.locator('#racec').isVisible(), n + ': el menú funciona');
    await b.close();
    console.log('Reserva correcta:', n);
  }
  sin = false;
  const GPU = ['--use-angle=d3d11', '--force_high_performance_gpu', '--ignore-gpu-blocklist'],
    { b, p } = await abrir(GPU),
    listo = () =>
      p
        .waitForFunction(() => window.M3?.ok || document.querySelector('#tart').classList.contains('foto'), null, { timeout: 60000 })
        .then(() => p.evaluate(() => !!window.M3?.ok));
  if (!(await listo())) {
    await b.close();
    console.log('Este equipo no tiene gráfica 3D: solo se comprobó la foto.');
  } else {
    const corre = async () => {
      const f = () => p.evaluate(() => M3.SU.T.value),
        a = await f();
      await p.waitForTimeout(400);
      return (await f()) - a > 0.1;
    };
    console.log(
      'Nivel',
      await p.evaluate(() => (M3.fija() ? 'fija' : M3.tier ? 'ligera' : 'alta') + ', carga ' + Math.round(M3.tf) + ' ms'),
    );
    assert(await corre(), 'se mueve');
    await p.mouse.move(1000, 420);
    await p.waitForTimeout(700);
    assert(await p.evaluate(() => document.elementFromPoint(1000, 420).tagName === 'CANVAS'), 'el ratón llega a la escena');
    await p.mouse.click(1000, 420);
    await p.waitForFunction(
      () => document.querySelector('#tradio').classList.contains('on') && document.querySelector('#tradioq').textContent.length > 30,
      null,
      { timeout: 15000 },
    );
    await foto(p, 'portada-es');
    // al recorrer los botones, con sus huecos y márgenes, el ratón nunca toca la escena: el foco no da saltos
    const huecos = await p.evaluate(() => {
      const r = document.querySelector('.tbtns').getBoundingClientRect(),
        mal = [];
      for (let y = r.top - 40; y < Math.min(innerHeight, r.bottom + 40); y += 2)
        for (let x = 2; x < r.right + 30; x += 6) if (document.elementFromPoint(x, y).tagName === 'CANVAS') mal.push([x, y]);
      return mal.length;
    });
    assert.equal(huecos, 0, 'huecos del menú por los que se cuela la escena');
    await p.click('#topt');
    await p.waitForTimeout(200);
    assert(!(await corre()), 'en pausa bajo una ventana');
    await p.click('#optc [data-close]');
    await p.waitForTimeout(200);
    assert(await corre(), 'sigue al cerrarla');
    let t = Date.now();
    await p.click('#tnew');
    assert(!(await p.locator('#racec').isVisible()), 'antes vuela');
    if (FO) {
      await p.waitForTimeout(1900);
      await foto(p, 'portada-vuelo');
    }
    await p.waitForSelector('#racec:not([hidden])');
    t = Date.now() - t;
    assert(t < 5600, 'vuelo de ' + t + ' ms');
    console.log('Vuelo:', t, 'ms');
    await p.waitForTimeout(200);
    assert(!(await corre()), 'en pausa al elegir especie');
    await foto(p, 'portada-especie');
    await p.click('#rcancel');
    await p.waitForTimeout(200);
    assert(await corre(), 'vuelve al menú');
    await foto(p, 'portada-vuelta');
    await p.keyboard.press('Tab');
    await p.click('#tnew');
    await p.waitForTimeout(300);
    await p.keyboard.press('a');
    await p.waitForTimeout(60);
    assert(await p.locator('#racec').isVisible(), 'una tecla lo salta');
    await p.click('#bfound');
    await p.waitForTimeout(400);
    assert.deepEqual(
      await p.evaluate(() => [document.querySelectorAll('#tart canvas').length, !!window.M3]),
      [0, false],
      'jugando no queda escena',
    );
    for (let i = 0; i < 3; i++) {
      await p.evaluate(() => {
        document.querySelectorAll('.ov').forEach(o => (o.hidden = true));
        showTitle();
      });
      assert(await listo(), 'se monta otra vez');
      await p.click('#tcont');
      await p.waitForTimeout(150);
    }
    // salir en cualquier momento de la carga no deja restos ni errores
    for (const ms of [60, 400, 800, 1200, 1600, 2000, 2400, 2800]) {
      await p.evaluate(() => showTitle());
      await p.waitForTimeout(ms);
      await p.evaluate(() => document.querySelector('#tcont').click());
      await p.waitForTimeout(700);
    }
    await p.waitForTimeout(1500);
    assert.equal(
      await p.evaluate(() => document.querySelectorAll('#tart canvas').length + !!window.M3),
      0,
      'salir mientras carga la cancela',
    );
    await b.close();
    await Promise.all(
      ['en', 'pt', 'fr', 'de'].map(async L => {
        const { b, p } = await abrir(GPU, { lang: L }, '?menu=baja');
        await p.waitForFunction(() => document.querySelector('#tradioq').textContent.length > 25, null, { timeout: 60000 });
        const x = await p.evaluate(() => [document.querySelector('#tradioq').textContent, document.querySelector('#tradio b').textContent]);
        assert(!/Apunta el|exploradora «Candil/.test(x.join()), L + ' sin traducir: ' + x);
        await foto(p, 'portada-' + L);
        await b.close();
        console.log(L, x[0]);
      }),
    );
  }
  assert.deepEqual(err, []);
  console.log('Portada correcta.');
  server.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
