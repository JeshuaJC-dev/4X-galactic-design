// Situaciones en el navegador: suceso, aviso, tarjetas con barra y sus botones, marcas en el mapa, ayuda e idiomas. FOTOS=carpeta guarda capturas.
const { abre } = require('./comun');
const recargar = require('./recargar.js');
const path = require('path'),
  assert = require('node:assert/strict'),
  D = process.env.FOTOS,
  K = 'imperios-vacio-v2';
async function one(b, lang, W, H, mk) {
  const cx = await b.newContext({ viewport: { width: W, height: H } }),
    p = await cx.newPage(),
    er = [];
  p.setDefaultTimeout(12000);
  p.on('pageerror', e => er.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.addInitScript(l => {
    localStorage.setItem('imperios-vacio-tutorial', '1');
    localStorage.setItem('imperios-vacio-logros', localStorage.getItem('imperios-vacio-logros') || '{}');
    localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l }));
  }, lang);
  await p.goto('file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/') + '?menu=fija');
  const foto = async n => {
      if (D) {
        await p.waitForTimeout(500);
        await p.screenshot({ path: path.join(D, `${mk}-${lang}-${n}.png`) });
      }
    },
    G = async () => {
      await p.evaluate(() => save());
      return p.evaluate(k => JSON.parse(localStorage.getItem(k)), K);
    };
  const pon = async (fn, a) => {
    await p.evaluate(
      ({ K, fn, a }) => {
        const g = JSON.parse(localStorage.getItem(K));
        (0, eval)('(' + fn + ')')(g, a);
        localStorage.setItem(K, JSON.stringify(g));
      },
      { K, fn: fn.toString(), a },
    );
    await recargar(p);
  };
  const limpio = async sel => {
    if (lang === 'es' || lang === 'pt') return;
    const t = await p.locator(sel).innerText(),
      l = t
        .split('\n')
        .filter(x =>
          /[ñ¿¡]|\b(las|una|con|naves?|turnos|créditos|planetas|guerra|hasta|para|tus|imperio)\b/i.test(
            x.replace(/imperios del vacío/i, ''),
          ),
        );
    assert.deepEqual(l, [], 'sin traducir');
  };
  // otros sucesos pueden llegar antes: se resuelven hasta ver el de la amenaza
  const hasta = async () => {
    await p.locator('#evart').waitFor();
    for (let i = 0; i < 9 && !(await p.locator('#evart .pre img').isVisible()); i++)
      await p.locator('#evo button:not(:disabled)').last().click();
    await p.locator('#evart .pre img').waitFor();
  };
  // la ayuda no menciona nada retirado y está entera en el idioma
  await p
    .locator('#thelp,#tayuda,[data-a="help"]')
    .or(p.locator('.ov:visible button', { hasText: /^(Cómo jugar|How to play|Comment jouer|Spielanleitung)$/ }))
    .first()
    .click();
  assert.equal(await p.locator('#helpg section').count(), 15);
  assert((await p.locator('#helpk kbd').count()) > 15);
  await limpio('#help .card');
  await foto('ayuda');
  await p.keyboard.press('Escape');
  if (await p.locator('#help').isVisible()) await p.locator('#help button').last().click();
  await p.evaluate(() => {
    newGame(0, { seed: 'VER', rivals: 3, size: 'm' });
    midOf();
    precOf();
    save();
  });
  // la partida llega a su turno y la amenaza empieza de verdad
  await pon((g, mk) => {
    g.turn = 52;
    g.prec.out = 'sel';
    Object.assign(g.f[0], { cr: 2500, coh: 200 });
    g.mid.k = mk;
    g.mid.at = 53;
    for (const i of [1, 2]) Object.assign(g.dip[i], { met: true, state: 'paz', op: 30, since: 52 });
    g.events = [];
    const h = g.planets.find(q => q.owner === 0);
    h.ore = 900;
  }, mk);
  await p.evaluate(() => document.querySelector('#endb').click());
  await hasta();
  assert(await p.locator('#evart .pre img').evaluate(i => i.naturalWidth > 400), 'ilustración');
  assert.equal(await p.locator('#evo .opt').count(), 3);
  await limpio('#evc');
  await foto('suceso');
  await p.locator('#evo .opt').nth(2).click();
  for (let i = 0; i < 9 && (await p.locator('#evc').isVisible()); i++) await p.locator('#evo button:not(:disabled)').last().click();
  // aviso pequeño, que abre el Diario
  const al = await p.locator('#al .alsit').boundingBox();
  assert(al.height < 46 && al.width < 230, 'aviso pequeño ' + JSON.stringify(al));
  await p.locator('#al .alsit').click();
  await p.locator('.sitc.big .sbar').first().waitFor();
  // todas las situaciones a la vez
  await pon(g => {
    const h = g.planets.find(q => q.owner === 0),
      c = g.planets.filter(q => q.owner < 0 && q.sys !== h.sys && q.id !== g.mid.p)[0];
    Object.assign(c, { owner: 0, pop: 60, tax: 25, rb: 57 });
    g.known[c.id] = { t: g.turn, o: 0, pop: 60, def: 0 };
    g.f[0].dbt = 30;
    g.f[0].wx = 55;
    Object.assign(g.dip[3], { met: false, ct: 40 });
    g.mid.u = 40;
    g.mid.uT = 0;
    g.mid.paid = false;
    if (g.mid.k === 'cau') g.pirates.truce = 0;
    g.events = [];
  });
  for (let i = 0; i < 9 && (await p.locator('#evc').isVisible()); i++) await p.locator('#evo button:not(:disabled)').last().click();
  assert.match(await p.locator('#al .alsit').innerText(), /\+\d/);
  await p.locator('#al .alsit').click();
  assert.equal(await p.locator('.sitc').count(), 5);
  await limpio('#cmdb');
  await foto('diario');
  const dentro = () =>
    p.evaluate(() => {
      const R = document.querySelector('#cmd').getBoundingClientRect().right + 1;
      return [...document.querySelectorAll('#cmdb *')].filter(e => {
        const r = e.getBoundingClientRect();
        return r.width && !e.closest('svg') && r.right > R;
      }).length;
    });
  assert.equal(await dentro(), 0, 'nada se sale');
  const btn = (a, k) => p.locator(`.sitc [data-a="${a}"]${k ? `[data-k="${k}"]` : ''}`).first();
  let g = await G();
  const cr = g.f[0].cr;
  await btn('sitaim').click();
  assert((await p.locator('.sitaim button').count()) === 2);
  await foto('rival');
  await btn('sitmid', 'aim').click();
  g = await G();
  assert(g.f[0].cr < cr && g.mid.aim);
  assert(await btn('sitaim').isDisabled());
  await btn('sitmid', 'coal').click();
  g = await G();
  assert(g.mid.coal.m.length >= 1);
  await btn('sitmid', 'pay').click();
  g = await G();
  assert(g.mid.pay > 120);
  await btn('sitmid', 'under').click();
  g = await G();
  assert.equal(g.mid.u, 60);
  const pl = g.planets.find(q => q.owner === 0 && q.rb > 0);
  await btn('sitreb', 'conc').click();
  g = await G();
  assert.equal(g.planets[pl.id].rb, pl.rb - 25);
  await btn('sitreb', 'tax').click();
  g = await G();
  assert.equal(g.planets[pl.id].tax, 5);
  await btn('sitcon', 'go').click();
  await btn('sitcon', 'mode').click();
  g = await G();
  assert.equal(g.dip[3].ct, 65);
  assert.equal(g.dip[3].cm, 'obs');
  await btn('sitloan').click();
  g = await G();
  assert(g.f[0].loan);
  await limpio('#cmdb');
  await foto('despues');
  assert.equal(await dentro(), 0);
  // mapa: nave principal en el sistema y marca en la galaxia
  await p.locator('.sitc.big .sth button').click();
  await p.waitForTimeout(900);
  await limpio('#side');
  await foto('sistema');
  await p.keyboard.press('m');
  await p.waitForTimeout(700);
  await foto('galaxia');
  await p.keyboard.press('m');
  for (let i = 0; i < 4; i++) {
    await p.evaluate(() => document.querySelector('#endb').click());
    await p.waitForTimeout(500);
    for (let j = 0; j < 9 && (await p.locator('#evc').isVisible()); j++) await p.locator('#evo button:not(:disabled)').last().click();
  }
  // con la amenaza acabada desaparece todo
  await pon(g => {
    g.mid.on = false;
    g.mid.out = 'win';
    g.f[0].dbt = 0;
    g.f[0].wx = 0;
    g.f[0].cr = 4000;
    delete g.dip[3].ct;
    for (const q of g.planets) q.rb = 0;
    g.events = [{ k: 'mid_' + g.mid.k + '_fin', p: g.mid.p }];
  });
  await hasta();
  await limpio('#evc');
  await foto('final');
  await p.locator('#evo .opt').first().click();
  for (let j = 0; j < 9 && (await p.locator('#evc').isVisible()); j++) await p.locator('#evo button:not(:disabled)').last().click();
  assert.equal(await p.locator('#al .alsit').count(), 0);
  assert.deepEqual(er, []);
  console.log(`  ✓ ${mk} ${lang} ${W}×${H}`);
  await cx.close();
}
(async () => {
  const b = await abre();
  try {
    const L = [
      ['es', 1440, 900, 'cau'],
      ['de', 1280, 720, 'maq'],
      ['en', 1280, 720, 'cau'],
      ['fr', 1366, 768, 'maq'],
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
    console.log('Situaciones correctas.');
  } finally {
    await b.close();
  }
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
