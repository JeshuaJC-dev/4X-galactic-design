// Interfaz de las federaciones: fundar, votar una ley, admitir, aviso de guerra, votación como suceso y abandonar; escritorio, móvil y otros idiomas.
const { abre, continua } = require('./comun');
const assert = require('node:assert/strict'),
  path = require('path');
const K = 'imperios-vacio-v2',
  D = process.env.FOTOS;
(async () => {
  // se sirve por http: con file://, Edge pierde a veces el almacenamiento al recargar
  const html = require('fs').readFileSync(path.join(__dirname, '..', 'index.html')),
    srv = require('http').createServer((q, r) => {
      r.writeHead(q.url === '/' ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' });
      r.end(q.url === '/' ? html : '');
    });
  await new Promise(r => srv.listen(0, 'localhost', r));
  const URL0 = `http://localhost:${srv.address().port}/`;
  const b = await abre();
  const one = async ([lang, w, h]) => {
    const cx = await b.newContext({ viewport: { width: w, height: h } }),
      p = await cx.newPage(),
      errors = [];
    p.setDefaultTimeout(20000);
    await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => {
      if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errors.push(m.text());
    });
    await p.addInitScript(l => {
      localStorage.setItem('imperios-vacio-tutorial', '1');
      const o = JSON.parse(localStorage.getItem('imperios-vacio-opciones') || '{}');
      o.lang = l;
      localStorage.setItem('imperios-vacio-opciones', JSON.stringify(o));
    }, lang);
    await p.goto(URL0);
    await p.evaluate(() => newGame(0, { seed: 'FED-UI', rivals: 5 }));
    const saved = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)), K);
    const mod = (f, a) =>
      p.evaluate(
        ([k, f, a]) => {
          save();
          const g = JSON.parse(localStorage.getItem(k));
          new Function('g', 'a', f)(g, a);
          localStorage.setItem(k, JSON.stringify(g));
        },
        [K, f, a],
      );
    const open = async () => {
      await continua(p);
      await p.waitForTimeout(400);
      if (await p.locator('#help').isVisible()) await p.click('#help [data-close]');
    };
    const tab = async () => {
      await p.keyboard.press('p');
      await p.waitForTimeout(250);
      await p.click('[data-dtab="fed"]');
    };
    const shot = async n => {
      if (D) await p.screenshot({ path: `${D}/fed${n}-${lang}-${w}.png` });
    };
    const spanish = async s => {
      if (lang === 'es') return;
      const t = await p.locator(s).first().innerText();
      const m = t.match(
        /[^\n]*(Miembros|Leyes|Declarar|Presidencia|Unanimidad\b|Mayoría|Rotación|cohesión|ciencia\b|Flota común|Abandonar|Fundar|Opinión|rechazar|aprobar|Vigente|Unidad\b|mantenimiento|guerra)[^\n]*/g,
      );
      if (m) {
        const ok = lang === 'pt' ? m.filter(x => !/guerra|ciencia/.test(x)) : m;
        assert(!ok.length, lang + ': ' + ok.join(' | '));
      }
    };
    // cinco imperios conocidos; Mercader y compañía te aprecian; otra federación rival enfrente
    await mod(`g.events=[];g.turn=40;g.f[0].coh=300;for(let i=1;i<6;i++)Object.assign(g.dip[i],{met:true,state:'paz',op:i<4?70:5,truce:0,ask:0});for(const k in g.aidip)g.aidip[k].op=50;for(const k of ['1-5','2-5','3-5'])g.aidip[k].op=-60;
      g.feds=[{id:1,t:'mar',s:'Osmar',m:[4,5],lead:4,since:10,xp:90,lv:2,uni:60,bank:0,next:60,end:null,vote:null,last:null,laws:{guerra:'may',lider:'fue',entrada:'may',cuota:'baja'}}];g.fedN=1`);
    await open();
    await tab();
    assert.equal(await p.locator('.fdt button').count(), 4);
    assert.equal(await p.locator('.fdc').count(), 1);
    await p.click('[data-a="fedtype"][data-k="sci"]');
    await shot(1);
    await spanish('#cmdb');
    await p.click('[data-a="fedfound"][data-id="1"]');
    let g = await saved();
    assert.equal(g.feds.length, 2);
    assert.equal(g.dip[1].ally, true);
    assert(g.f[0].coh < 300);
    await p.click('[data-a="fedadd"][data-k="2"]');
    g = await saved();
    assert.deepEqual(g.feds[1].m, [0, 1, 2]);
    await mod(`Object.assign(g.feds[1],{lv:3,xp:300,bank:500,in:42,uni:74});g.events=[]`);
    await open();
    await tab();
    await shot(2);
    await spanish('#cmdb');
    await p.locator('.fdo').last().scrollIntoViewIfNeeded();
    await shot(3);
    const law = p.locator('[data-a="fedlaw"]').last();
    await law.click();
    g = await saved();
    assert(g.feds[1].last && g.feds[1].last.k === 'law');
    assert.equal(await p.locator('.fdlast').count(), 1);
    // declarar la guerra: previsión del voto y aviso del bloque rival
    await p.click('[data-dtab="emp"]');
    await p.click('[data-a="lead"][data-id="1"]');
    assert.equal(await p.locator('[data-a="dwar"][data-id="1"]').count(), 0, 'sin guerra entre miembros');
    await p.click('[data-a="lead"][data-id="5"]');
    await p.click('[data-a="dwar"][data-id="5"]');
    assert.equal(await p.locator('.fdw').count(), 2);
    await p.locator('.fdw').first().scrollIntoViewIfNeeded();
    await shot(4);
    await spanish('.cbs');
    await mod(`g.feds[1].laws.guerra='may'`);
    await open();
    await p.keyboard.press('p');
    await p.waitForTimeout(250);
    await p.click('[data-a="lead"][data-id="5"]');
    await p.click('[data-a="dwar"][data-id="5"]');
    await p.click('[data-a="dwarcb"][data-id="5"][data-k="sin"]');
    g = await saved();
    assert.equal(g.dip[5].state, 'war');
    assert.equal(g.dip[4].state, 'war', 'entra el bloque rival');
    assert.equal(g.aidip['1-4'].state, 'war');
    assert.equal(g.aidip['2-5'].state, 'war');
    // votación propuesta por otro miembro
    await mod(
      `const f=g.feds[1];f.lead=1;f.vote={k:'law',arg:'cuota:alta',by:1,t:40,left:4,votes:{1:'yes',2:'no'}};g.events=[{k:'fedvote',o:1,fed:f.id}]`,
    );
    await open();
    await p.waitForTimeout(300);
    await p.waitForTimeout(200);
    await shot(5);
    await spanish('#evc');
    await p.click('#evo [data-ev="0"]');
    await spanish('#evc');
    g = await saved();
    assert.equal(g.feds[1].laws.cuota, 'alta');
    await open();
    await tab();
    await p.click('[data-a="fedleave"]');
    await p.click('[data-a="fedleave"]');
    g = await saved();
    assert.equal(g.feds.filter(f => f.m.includes(0)).length, 0);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(errors, []);
    await cx.close();
    console.log('  ', lang, w, 'bien');
  };
  const all = [
    ['es', 1440, 900],
    ['es', 390, 844],
    ['en', 1440, 900],
    ['pt', 1440, 900],
    ['fr', 1440, 900],
    ['de', 1440, 900],
  ].filter(x => !process.env.SOLO || x[0] === process.env.SOLO);
  for (let i = 0; i < all.length; i += 2) await Promise.all(all.slice(i, i + 2).map(one));
  await b.close();
  srv.close();
  console.log('OK federaciones UI');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
