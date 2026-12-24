// Recorre el menú, todos los paneles y un planeta, nave y objeto de cada tipo en una partida avanzada, y lista lo que sigue en español.
// Uso: node tests/idiomas-paneles.js [en|pt|fr|de] [turnos=90]   (falla si hay errores de página; la lista puede traer palabras iguales en ambos idiomas)
const { abre, cambia, continua } = require('./comun');
const path = require('path');
const L = process.argv[2] || 'en',
  T = +process.argv[3] || 90;
(async () => {
  const b = await abre();
  const p = await b.newPage({ viewport: { width: 1500, height: 950 } });
  const er = [];
  p.on('pageerror', e => er.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.route('**/index.html', r =>
    r.fulfill({
      contentType: 'text/html; charset=utf-8',
      body: cambia(
        require('fs').readFileSync(path.resolve(__dirname, '../index.html'), 'utf8'),
        'function tutoTick(){',
        'window.__x=s=>eval(s);function tutoTick(){',
      ),
    }),
  );
  const X = (f, a) => p.evaluate(([f, a]) => __x('(' + f + ')')(a), [f.toString(), a]);
  await p.goto('file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/'));
  await p.evaluate(L => localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: L, fx: 'baja' })), L);
  await p.reload();
  const seen = new Map();
  const scan = async w => {
    await p.waitForTimeout(60);
    const l = await p.evaluate(LL => {
      const out = [],
        rx =
          LL === 'en'
            ? /[áéíóúñ¿¡]|\b(de|del|los|las|una|con|para|sin|por|tus?|naves?|planetas?|el|la|en|al|turnos?|nivel|más|coste)\b/i
            : LL === 'fr'
              ? /[ñ¿¡áíóú]|\b(del|los|las|una|con|para|sin|por|naves?|planetas?|el|turnos?|nivel|más|coste|y|en órbita)\b/i
              : /[ñ¿¡]|\b(los|las|una|con|sin|el|del|nivel|más|coste|y|turnos? sin|y)\b|ción\b/i;
      const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) {
        const e = n.parentElement;
        if (!e || e.closest('[hidden],script,style,[data-notr],svg')) continue;
        const t = n.nodeValue.trim();
        if (t.length > 2 && rx.test(t)) out.push(t);
      }
      for (const e of document.querySelectorAll('[title],[aria-label],[placeholder]')) {
        if (e.closest('[data-notr]')) continue;
        for (const a of ['title', 'aria-label', 'placeholder']) {
          const t = e.getAttribute(a);
          if (t && rx.test(t)) out.push('@' + t);
        }
      }
      return out;
    }, L);
    for (const t of l) {
      const k = t.replace(/\d+([.,]\d+)?/g, '#');
      if (!seen.has(k)) seen.set(k, w + '  ' + t);
    }
  };
  await scan('menu');
  for (const s of ['#tnew']) await p.click(s);
  for (const i of [0, 1, 2, 3]) {
    const q = p.locator(`[data-nstep="${i}"]`);
    if (await q.count()) {
      await q
        .first()
        .click()
        .catch(() => {});
      await scan('nueva' + i);
    }
  }
  await X(T => {
    newGame(0, { seed: 'PAN' + (T % 7), rivals: 4, size: 'm', legend: 'on' });
    const t0 = Date.now();
    while (G.turn < T && !G.over && Date.now() - t0 < 25000) {
      G.f[0].bot = true;
      ai(0);
      G.f[0].bot = false;
      G.f[0].cr += 60;
      endTurn();
      G.events = [];
    }
    G.f[0].cr = 5000;
    G.f[0].coh = 900;
    G.f[0].cry = 300;
    for (let i = 1; i < G.f.length; i++) {
      G.dip[i].met = true;
    }
    save();
  }, T);
  await continua(p);
  await p.evaluate(() => {
    for (const q of document.querySelectorAll('.ov')) q.hidden = true;
  });
  await scan('juego');
  const tabs = async w => {
    const n = await p.locator('#cmdb .tabs button, #cmdb [data-ptab]').count();
    for (let i = 0; i < n; i++) {
      const q = p.locator('#cmdb .tabs button, #cmdb [data-ptab]').nth(i);
      if (await q.isVisible().catch(() => 0)) {
        await q.click({ timeout: 800 }).catch(() => {});
        await scan(w + '.' + i);
        const m = await p.locator('#cmdb .cf0').count();
        for (let j = m - 1; j >= 0; j--)
          await p
            .locator('#cmdb .cf0')
            .nth(j)
            .click({ timeout: 400 })
            .catch(() => {});
        if (m) await scan(w + '.' + i + '+');
      }
    }
  };
  for (const v of ['emp', 'doc', 'dip', 'mkt', 'flt', 'log', 'vic', 'sci', 'dsg']) {
    await p.click(`#rail [data-nav="${v}"]`, { timeout: 1500 }).catch(() => {});
    await scan(v);
    await tabs(v);
  }
  const ids = await X(() => {
    const o = [];
    const t = {};
    for (const s of G.ships)
      if (s.owner === 0 && !t[s.type]) {
        t[s.type] = 1;
        o.push({ k: 's', id: s.id });
      }
    const q = {};
    for (const x of G.planets) {
      const c = (x.owner === 0 ? 'm' : x.owner < 0 ? 'l' : 'r') + x.ptype + (x.wc || '') + (x.bio ? 'b' : '');
      if (!q[c] && (G.known === undefined || true)) {
        q[c] = 1;
        o.push({ k: 'p', id: x.id });
      }
    }
    G.sys.forEach((s, i) => {
      (s.ob || []).forEach((_, j) => {
        if (!q['o' + _.k]) {
          q['o' + _.k] = 1;
          o.push({ k: 'o', id: obKey(i, j) });
        }
      });
    });
    return o.slice(0, 60);
  });
  for (const s of ids) {
    await X(s => {
      if (s.k === 'p') visS.add(P(s.id).sys);
      sel = s;
      view = 'sel';
      render();
    }, s);
    await scan('sel.' + s.k);
    if (s.k === 'p' && (await X(s => P(s.id).owner === 0, s))) await tabs('pl');
  }
  await p.keyboard.press('h');
  await scan('ayuda');
  await X(() => {
    for (const q of document.querySelectorAll('.ov')) q.hidden = true;
    openOpts();
  });
  await scan('opc');
  console.log('errores', er.length, er.slice(0, 3));
  console.log('quedan', seen.size);
  for (const v of seen.values()) console.log(v.slice(0, 260));
  await b.close();
  if (er.length) process.exitCode = 1;
})().catch(e => {
  console.error(e);
  process.exit(1);
});
