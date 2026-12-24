// Árbol de ciencia en pantalla: elegir, cruces, meta, arrastrar, acercar, teclado, guardado e idiomas.
// Uso: node tests/ciencia-ui.js   (FOTOS=carpeta guarda capturas; SOLO=es para un idioma, SOLO=0 para un solo caso)
const { abre } = require('./comun');
const recargar = require('./recargar.js');
const assert = require('node:assert/strict');
const path = require('node:path');
const F = process.env.FOTOS;
(async () => {
  const browser = await abre();
  const caso = async (lang, mobile, w = 1440, h = 900) => {
    const context = await browser.newContext({
      viewport: mobile ? { width: 390, height: 844 } : { width: w, height: h },
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    const errors = [],
      foto = n => F && page.screenshot({ path: path.join(F, `${n}-${lang}${mobile ? '-movil' : ''}-${w}.png`) });
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await page.goto('file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/') + '?menu=fija', {
      timeout: 60000,
      waitUntil: 'domcontentloaded',
    });
    await page.evaluate(lang => localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang })), lang);
    await page.reload({ timeout: 60000, waitUntil: 'domcontentloaded' });
    await page.click('#tnew');
    await page.click('[data-nstep="2"]');
    await page.fill('#seedi', 'CIENCIAUI');
    await page.click('#bfound');
    if (await page.locator('#help').isVisible()) await page.click('#help [data-close]');
    const sci = () => page.evaluate(() => JSON.parse(localStorage.getItem('imperios-vacio-v2')).f[0].science);
    await page.locator('#res [data-v="sci"]').click();
    assert.equal(await page.locator('.scst').count(), 3);
    assert.equal(await page.locator('.scn').count(), 75);
    assert.equal(await page.locator('.scx').count(), 6);
    await foto('arbol');
    const caja = async s => page.locator(s).first().boundingBox(),
      v = await caja('.sctv'),
      cam = () => page.evaluate(() => document.querySelector('.sctw').style.transform);
    if (!mobile) {
      // el árbol ocupa todo el ancho sin cortar columnas y el panel no tiene barra de desplazamiento propia
      const m = await page.evaluate(() => {
        const b = document.querySelector('#cmdb'),
          v = document.querySelector('.sctv').getBoundingClientRect(),
          n = document.querySelector('[data-k="fis_20"].scn').getBoundingClientRect();
        return { over: b.scrollHeight - b.clientHeight, right: n.right - v.right };
      });
      assert(m.over <= 2, 'el panel no debe desplazarse: ' + JSON.stringify(m));
      assert(m.right <= 0, 'la quinta era debe verse: ' + JSON.stringify(m));
      // arrastrar mueve el árbol y no pulsa la tecnología de debajo; la rueda acerca
      const a = await cam();
      await page.mouse.move(v.x + v.width / 2, v.y + v.height - 60);
      await page.mouse.down();
      await page.mouse.move(v.x + v.width / 2, v.y + 60, { steps: 6 });
      await page.mouse.up();
      assert.notEqual(await cam(), a);
      assert.equal(await page.locator('.sccard').count(), 0, 'arrastrar no elige');
      const z = await cam();
      await page.mouse.wheel(0, -300);
      assert.notEqual(await cam(), z);
      await page.mouse.wheel(0, 300);
    }
    // elegir en las ramas vacías desde la ficha
    for (let i = 0; i < 3 && (await page.locator('.scst.idle').count()); i++) {
      const k = await page.locator('.scst.idle').first().getAttribute('data-k');
      await page.locator('.scst.idle').first().click();
      await page.waitForTimeout(60);
      await page.locator(`.scn.open[data-k^="${k}_"]`).first().click();
      await page.locator('.sccard [data-a="res"]').click();
    }
    assert.equal(await page.locator('.scst.idle').count(), 0);
    assert.equal(await page.locator('.scn.act').count(), 3);
    // un cruce avisa de lo que se cierra; la meta marca el camino
    await page.locator('.scst[data-k="fis"]').click();
    await page.waitForTimeout(60);
    await page.evaluate(() => document.querySelector('.scn[data-k="fis_11"]').click());
    assert.equal(await page.locator('.sccard .scr.f .scgo').count(), 2, 'cierra la pareja y lo que cuelga de ella');
    await foto('cruce');
    await page.locator('.sccard [data-a="scigoal"]').click();
    assert.equal((await sci())?.goal ?? 'fis_11', 'fis_11');
    assert((await page.locator('.scn.goal').count()) >= 3);
    await page.locator('.sccard [data-pan]').first().click();
    assert((await page.locator('.scn.sel').count()) === 1);
    // con el teclado se llega a una tecnología que está fuera de la vista
    if (!mobile) {
      await page.locator('.scn[data-k="fis_24"]').focus();
      await page.keyboard.press('Tab');
      await page.waitForTimeout(80);
      const f = await page.evaluate(() => {
        const n = document.activeElement.getBoundingClientRect(),
          v = document.querySelector('.sctv').getBoundingClientRect();
        return n.top >= v.top - 1 && n.bottom <= v.bottom + 1 && document.activeElement.className.includes('scn');
      });
      assert(f, 'el foco queda a la vista');
    }
    await page.locator('.sccard .scxx').click();
    if (lang !== 'es') {
      const t = await page.locator('#cmdb').innerText();
      for (const x of ['Elige', 'Nivel', 'Dispersión', 'turnos', 'Peligrosa', 'Edificio', 'Era I ', 'ciencia'])
        if (!(lang === 'pt' && /Nivel|Era|ciencia|Edificio|turnos/.test(x)))
          assert(!t.includes(x) || (lang === 'fr' && x === 'Era I '), lang + ' deja en español: ' + x);
    }
    await page.click('#endb');
    await page.waitForTimeout(200);
    const snap = await sci();
    assert.equal(snap.v, 3);
    assert.equal(snap.goal, 'fis_11');
    await recargar(page);
    assert.deepEqual(await sci(), snap);
    if (lang === 'es' && !mobile) {
      const turno = async () => {
        await page.evaluate(() => {
          const g = JSON.parse(localStorage.getItem('imperios-vacio-v2'));
          for (const k of ['fis', 'ing', 'bio']) g.f[0].science.bank[k] = 1e5;
          localStorage.setItem('imperios-vacio-v2', JSON.stringify(g));
        });
        await recargar(page);
        for (let i = 0; i < 4; i++) {
          const c = page.locator('#evc:not([hidden]) [data-ev]:not([disabled])').first();
          if (!(await c.count())) break;
          await c.click();
          const d = page.locator('#evc:not([hidden]) [data-close]');
          if (await d.count()) await d.first().click();
        }
        await page.click('#endb');
        await page.waitForTimeout(150);
      };
      const n0 = snap.done.length;
      await turno();
      const s1 = await sci();
      assert.equal(s1.done.length, n0 + 3);
      // partida avanzada para las capturas
      await page.evaluate(() => {
        const g = JSON.parse(localStorage.getItem('imperios-vacio-v2')),
          s = g.f[0].science;
        s.done = [
          'fis_0',
          'fis_1',
          'fis_2',
          'fis_3',
          'fis_4',
          'fis_5',
          'fis_6',
          'fis_8',
          'fis_9',
          'fis_11',
          'fis_10',
          'ing_0',
          'ing_1',
          'ing_2',
          'ing_3',
          'ing_6',
          'ing_7',
          'bio_0',
          'bio_1',
          'bio_2',
          'bio_3',
          'bio_4',
          'bio_7',
          'bio_5',
        ];
        s.active = { fis: 'fis_16', ing: 'ing_11', bio: null };
        s.bank = { fis: 180, ing: 60, bio: 35 };
        s.goal = 'fis_21';
        g.f[0].tech = { fis: 3, ing: 2, bio: 2 };
        localStorage.setItem('imperios-vacio-v2', JSON.stringify(g));
      });
      await recargar(page);
      await page.locator('#res [data-v="sci"]').click();
      assert((await page.locator('.scn.shut').count()) >= 4);
      await foto('avanzado');
      await page.evaluate(() => document.querySelector('.scn[data-k="fis_15"]').click());
      const vis = page.waitForFunction(() => {
        const n = document.querySelector('.scn.sel').getBoundingClientRect(),
          v = document.querySelector('.sctv').getBoundingClientRect();
        const c = document.querySelector('.sccard').getBoundingClientRect();
        return n.top >= v.top - 1 && n.bottom <= v.bottom + 1 && n.right <= c.left + 1;
      });
      await vis.catch(() => assert(false, 'la elegida queda a la vista'));
      await foto('peligrosa');
      await page.locator('[data-a="scitab"][data-k="flota"]').click();
      assert((await page.locator('[data-a="low"]').count()) === 3);
      await foto('naval');
    }
    assert.deepEqual(errors, []);
    console.log('OK ciencia UI', lang, mobile ? 'móvil' : w + '×' + h);
    await context.close();
  };
  const L = [
    ['es', false],
    ['es', false, 1920, 1080],
    ['es', true],
    ['en', false],
    ['pt', false],
    ['fr', false],
    ['de', false],
  ].filter((x, i) => !process.env.SOLO || x[0] === process.env.SOLO || String(i) === process.env.SOLO);
  try {
    for (let i = 0; i < L.length; i += 3) {
      const r = await Promise.allSettled(L.slice(i, i + 3).map(x => caso(...x)));
      for (const x of r) if (x.status === 'rejected') throw x.reason;
    }
  } finally {
    await browser.close();
  }
})().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
