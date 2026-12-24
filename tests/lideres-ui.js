// Audiencia con los líderes: retrato vivo que cambia de gesto, habla y reacciona; sin animación, sin WebGL y en otros idiomas (FOTOS=carpeta).
const { abre } = require('./comun');
const assert = require('node:assert/strict'),
  path = require('path');
const K = 'imperios-vacio-v2',
  D = process.env.FOTOS,
  recargar = require('./recargar');
(async () => {
  const b = await abre();
  for (const [lang, w, h, fx, gl] of [
    ['es', 1440, 900, 'alta', 1],
    ['de', 1280, 720, 'alta', 1],
    ['fr', 1366, 768, 'baja', 1],
    ['es', 1440, 900, 'alta', 0],
  ]) {
    const cx = await b.newContext({ viewport: { width: w, height: h } }),
      p = await cx.newPage(),
      errors = [];
    p.setDefaultTimeout(20000);
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => {
      if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errors.push(m.text());
    });
    await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await p.addInitScript(
      ([l, fx, gl]) => {
        localStorage.setItem('imperios-vacio-tutorial', '1');
        localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l, fx }));
        if (!gl) {
          const g = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function (k, ...a) {
            return /webgl/.test(k) ? null : g.call(this, k, ...a);
          };
        }
      },
      [lang, fx, gl],
    );
    await p.goto('file:///' + path.join(__dirname, '..', 'index.html').replace(/\\/g, '/') + '?menu=fija');
    await p.evaluate(k => {
      newGame(0, { seed: 'LIDERES', rivals: 4 });
      save();
      const g = JSON.parse(localStorage.getItem(k));
      g.events = [];
      g.turn = 31;
      g.f[0].cr = 5000;
      g.f[0].coh = 300;
      [45, 0, -60].forEach((op, j) =>
        Object.assign(g.dip[j + 1], { met: true, state: j === 2 ? 'war' : 'paz', op, truce: 0, since: 5, ask: 0 }),
      );
      g.dip[1].rem = { ayuda: { n: 1, t: 30 } };
      g.dip[3].rem = { mundo: { n: 1, t: 30, p: 'Kolmar' } };
      localStorage.setItem(k, JSON.stringify(g));
    }, K);
    await recargar(p);
    if (await p.locator('#help').isVisible()) await p.click('#help [data-close]');
    await p.keyboard.press('p');
    const px = () =>
        p.evaluate(() => {
          const c = document.querySelector('#cmdb .lface'),
            d = c.getContext('2d').getImageData(0, 0, 512, 512).data;
          const o = [];
          for (let i = 0; i < d.length; i += 64) o.push(d[i] + d[i + 1] + d[i + 2]);
          return o;
        }),
      moved = (a, b) => a.filter((x, i) => Math.abs(x - b[i]) > 9).length > 40; // cambios que se ven, no redondeos
    const say = () => p.locator('#cmdb .lsay').evaluate(e => e.textContent),
      foto = async n => {
        if (D) await p.screenshot({ path: `${D}/lid-${lang}-${gl ? fx : 'sin3d'}-${n}.png` });
      };
    // quien está en guerra contigo pide la palabra primero
    assert.equal(await p.locator('.lrow button').count(), 3);
    assert.equal(await p.locator('.lrow button[aria-pressed="true"]').getAttribute('data-id'), '3');
    assert.equal(await p.locator('.lunk').count(), 1);
    await p.waitForTimeout(700);
    const war = await px();
    assert(war.filter(x => x > 60).length > 2000, 'retrato pintado');
    await foto('guerra');
    assert((await p.locator('.lmem').textContent()).includes('Kolmar'));
    await p.click('[data-a="lead"][data-id="1"]');
    await p.waitForTimeout(700);
    const calm = await px(),
      s0 = await say();
    assert(moved(calm, war));
    const live = fx !== 'baja';
    const a = await px();
    await p.waitForTimeout(500);
    const c = await px();
    assert.equal(moved(a, c), live && !!gl, 'se mueve solo con animación');
    if (!live) assert.equal(await p.locator('#cmdb .lsay i').evaluate(e => e.textContent), '', 'sin animación, la frase entera');
    // reacciona a lo que haces, y se queda a la vista
    await p.click('[data-a="lead"][data-id="2"]');
    const m0 = await p.locator('#cmdb .lmood').textContent();
    await p.click('[data-a="demb"][data-id="2"]');
    await p.waitForTimeout(400);
    const s1 = await say();
    assert.notEqual(await p.locator('#cmdb .lmood').textContent(), m0);
    assert.notEqual(s1, s0);
    await foto('embargo');
    if (h >= 760)
      assert(
        await p.locator('#cmdb .lstage').evaluate(e => {
          const r = e.getBoundingClientRect(),
            q = document.querySelector('#cmdb').getBoundingClientRect();
          return r.bottom > q.top + 100;
        }),
        'el líder sigue a la vista',
      );
    await p.click('[data-a="dgift"][data-id="2"]');
    await p.waitForTimeout(200);
    assert.notEqual(await say(), s1);
    assert.equal(await p.evaluate(k => JSON.parse(localStorage.getItem(k)).dip[2].rem.presion.n, K), 1);
    if (lang !== 'es') {
      const t = await p.locator('#cmdb').innerText();
      assert(!/Lo que recuerda|se le pasa|Acuerdos|Presión|En calma|cólera|por conocer|vosotros/.test(t), t);
    }
    // comunicación entrante con gesto, que cambia al responder
    await p.evaluate(k => {
      const g = JSON.parse(localStorage.getItem(k));
      g.events = [{ k: 'demand', o: 1, n: 100 }];
      localStorage.setItem(k, JSON.stringify(g));
    }, K);
    await recargar(p);
    await p.waitForSelector('#evc .lface');
    await p.waitForTimeout(600);
    await foto('exigencia');
    const e0 = await p.locator('#evc .lmood').textContent();
    await p.click('#evo [data-ev="1"]');
    assert.notEqual(await p.locator('#evc .lmood').textContent(), e0);
    await p.click('#evo [data-ev="next"]').catch(() => {});
    assert(
      await p.evaluate(() => {
        const c = document.querySelector('#cmdb');
        return !c || c.scrollWidth <= c.clientWidth + 1;
      }),
    );
    assert.deepEqual(errors, [], lang + ' ' + errors.join(' | '));
    await cx.close();
    console.log(`  ✓ ${lang} ${w}×${h}${gl ? '' : ' sin WebGL'}${live ? '' : ' sin animación'}`);
  }
  await b.close();
  console.log('OK líderes UI: gestos, voz, reacciones y sucesos');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
