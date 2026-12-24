// Batallas en 3D: el guion del visor cuadra con el informe (batallas reales y antiguas) y la pantalla funciona de principio a fin.
// FOTOS=carpeta guarda capturas; SOLO=reglas omite el navegador. En un equipo sin tarjeta gráfica la parte del navegador es más lenta.
const { src, abre, continua } = require('./comun');
const fs = require('fs'),
  path = require('path'),
  vm = require('vm'),
  assert = require('node:assert/strict'),
  { pathToFileURL } = require('url');
const root = path.join(__dirname, '..'),
  D = process.env.FOTOS,
  ok = m => console.log('  ✓', m);
const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
function reports() {
  const code =
    src('logic') +
    '\n' +
    src('meta') +
    `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}
save=()=>{};showEnd=()=>{};const out=[];
for(const seed of ['B1','B2','B3']){newGame(0,{seed,rivals:4,size:'m'});initMeta();G.f[0].bot=true;for(let k=0;k<140&&!G.over;k++){G.events=[];const n=(G.battles||[])[0];if(G.f[0].alive)ai(0);endTurn();for(const b of G.battles||[]){if(n&&b.id<=n.id)break;out.push(JSON.parse(JSON.stringify(b)))}}}
{newGame(0,{seed:'SINCASA',rivals:2,size:'s'});initMeta();G.turn=140;for(const p of G.planets)if(p.owner===0)p.owner=-1;for(let i=0;i<200&&!G.crisis.active;i++)stepCrisis();if(!G.crisis.active)throw Error('la crisis no empieza sin planetas propios')}
out`;
  const store = {},
    ctx = vm.createContext({
      console,
      localStorage: {
        getItem: k => store[k] ?? null,
        setItem: (k, v) => {
          store[k] = String(v);
        },
        removeItem: k => delete store[k],
      },
      setTimeout: () => 0,
      clearTimeout() {},
      performance,
    });
  return vm.runInContext(code, ctx);
}
// mismo formato que battleData() para probar el guion sin navegador
const data = r => ({
  seed: r.id * 31 + r.t,
  planet: { type: r.view.pt, owner: r.view.po },
  sides: r.sides.filter(s => r.view.team[s.o] >= 0).map(s => ({ o: s.o, team: r.view.team[s.o], ships: s.start.ships, def: s.start.def })),
  rounds: r.rounds,
});
// cada especie tiene su flota: modelos, dibujos del mapa y clave de estilo
function fleets() {
  const m = src('logic').match(/const SHIPK\s*=\s*(\[[^\]]+\])/),
    K = eval(m[1]),
    n = (src('logic').match(/\{\s*n:\s*'[^']+',\s*u:\s*'/g) || []).length;
  assert.equal(K.length, n, 'un estilo por especie');
  const z = require('zlib');
  for (const k of K) {
    for (const t of ['fragata', 'crucero', 'destructor', 'acorazado'])
      assert(fs.statSync(path.join(root, `assets/flota-${k}-${t}.webp`)).size > 400, `falta el dibujo de ${k} ${t}`);
    const b = z.gunzipSync(
      k.length > 1
        ? Buffer.from(fs.readFileSync(path.join(root, `naves3d/${k}.js`), 'utf8').match(/="([^"]+)"/)[1], 'base64')
        : fs.readFileSync(path.join(root, 'src/batalla3d/naves.bin')),
    );
    const H = JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0)));
    for (const c of ['fr', 'cr', 'de', 'bb', 'ft']) assert(H.m[`${k}_${c}`], `falta el modelo ${k}_${c}`);
    for (const c of ['fr', 'cr', 'de', 'bb'])
      for (const e of ['e', 'g'])
        assert(
          H.k.some(x => x[0].startsWith(`${e}_${k}_${c}_`)),
          `${k}_${c} necesita motores y cañones`,
        );
  }
  ok(`${K.length} especies con su propia flota`);
}
async function rules() {
  const { guion } = await import(pathToFileURL(path.join(root, 'src/batalla3d/guion.js'))),
    L = reports();
  assert(L.length > 30, 'pocas batallas: ' + L.length);
  let big = 0,
    by = 0;
  for (const r of L) {
    assert.deepEqual([...new Set(Object.values(r.view.team))].filter(t => t >= 0).sort(), [0, 1], 'debe haber dos bandos');
    for (const s of r.sides)
      if (r.view.team[s.o] < 0) {
        by++;
        assert.equal(s.lost.tot, 0, 'quien no combate no pierde naves');
      }
    for (const s of r.sides)
      for (const k of new Set([...Object.keys(s.start.ships), ...Object.keys(s.lost.ships)]))
        assert.equal(
          r.rounds.reduce((a, x) => a + ((x.kt[s.o] || {})[k] || 0), 0),
          s.lost.ships[k] || 0,
          `bajas de ${k} en la batalla ${r.id}`,
        );
    for (const cap of [22, 11]) {
      const g = guion(data(r), { cap }),
        e = g.at(g.end);
      for (const s of r.sides) {
        if (r.view.team[s.o] < 0) continue;
        assert.equal(e.alive[s.o], s.left.tot, 'naves finales');
        assert.equal(g.at(0).alive[s.o], s.start.tot, 'naves iniciales');
        for (const k in s.start.ships) {
          const u = g.units.filter(x => x.o === s.o && x.type === k),
            up = u.filter(x => x.die == null).length;
          assert(u.length >= 1 && u.length <= s.start.ships[k]);
          assert.equal(up > 0, !!s.left.ships[k], `supervivientes de ${k}`);
        }
        assert(e.hf[s.o] >= 0 && e.hf[s.o] <= 1);
      }
      for (const t of [0, 1]) assert(g.units.filter(x => x.team === t).length <= cap + 6, 'demasiadas naves dibujadas');
      if (g.units.length < g.total) big++;
      assert(
        g.units.every(x => x.die == null || (x.die > g.T0 && x.die < g.end)),
        'momentos de caída',
      );
      assert(g.end < 40, 'duración');
      let last = 1e9;
      for (let i = 0; i <= 40; i++) {
        const n = sum(g.at((g.end * i) / 40).alive);
        assert(n <= last);
        last = n;
      }
    }
  }
  ok(`${L.length} batallas reales: las bajas del visor coinciden con el informe (${big} con naves agrupadas, ${by} imperios de paso)`);
  return L;
}
// unidades legendarias (guerreros, Estrella Kyber y Centinela): sus remates no cambian quién cae, en ningún bando ni sin sus modelos
async function legends() {
  const b = await abre({ args: ['--ignore-gpu-blocklist'] });
  const L = { vil: 1, kyb: 1, halo: 1, fra: 2 },
    N = { aco: 2, des: 2, cru: 3, fra: 3 },
    side = (o, team, ships) => ({
      o,
      team,
      ships,
      color: team ? '#ff9340' : '#4fd8ef',
      wm: { laser: 0.6, misil: 0.4 },
      dm: { escudo: 0.5, blindaje: 0.5 },
    });
  const mk = (x, y, kt, own, def) => ({
    seed: 8,
    planet: { type: 'continental', owner: own, pop: 1 },
    sides: [side(0, 0, x), { ...side(1, 1, y), def }],
    rounds: kt.map((k, i) => ({ kt: k, def: { 1: def ? 4 : 0 }, hf: { 0: 1 - i * 0.15, 1: 1 - i * 0.2 } })),
  });
  const kill = [{ 1: { fra: 1, cru: 1 } }, { 1: { aco: 1, des: 1 }, 0: { fra: 1 } }, { 1: { aco: 1, cru: 2, fra: 2, des: 1 } }],
    lose = [{ 0: { vil: 1 } }, { 0: { kyb: 1 }, 1: { cru: 1 } }, { 0: { halo: 1, fra: 2 } }];
  const flip = k => k.map(r => ({ 0: r[1] || {}, 1: r[0] || {} })),
    C = {
      gana: mk(L, N, kill, 1),
      pierde: mk(L, N, lose, 1),
      rival: mk(N, L, flip(kill), 1),
      planeta: mk({ vil: 1, kyb: 1 }, {}, [{}, {}], 1, 12),
      espejo: mk(L, L, [{ 0: { vil: 1 }, 1: { kyb: 1 } }, { 1: { vil: 1, halo: 1, fra: 2 } }], -1),
    };
  try {
    await Promise.all(
      [false, true].map(async low => {
        const p = await b.newPage({ viewport: { width: 960, height: 540 } }),
          er = [];
        p.on('pageerror', e => er.push(e.message));
        p.on('console', m => {
          if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) er.push(m.text());
        });
        await p.setContent('<canvas id=c style="position:fixed;inset:0;width:100%;height:100%"></canvas>');
        if (!low) for (const f of ['batalla3d.js', 'naves3d/leg.js']) await p.addScriptTag({ path: path.join(root, f) });
        else await p.addScriptTag({ path: path.join(root, 'batalla3d.js') });
        for (const n in C) {
          const r = await p.evaluate(
            async ([d, low]) => {
              const c = document.querySelector('#c').cloneNode();
              document.querySelector('#c').replaceWith(c);
              const V = await BAT3D.open(c, { ...d, low }, {});
              V.speed(0);
              const f = () => {
                const i = V.info();
                V.run(Math.ceil((i.end - i.clock) * 30) + 30, 1 / 30);
                const j = V.info();
                return {
                  k: j.units.map(u => u.k.split('_')[0]),
                  mal: j.ships.filter(s => (s.st === 'gone') !== (s.u.die != null)).map(s => s.type + ':' + s.st + ':' + s.u.die),
                  nan: j.ships.some(s => !isFinite(s.p.x + s.q.x)),
                };
              };
              const a = f();
              V.replay();
              const b = f();
              V.close();
              return [a, b];
            },
            [C[n], low],
          );
          for (const x of r) {
            assert.deepEqual(x.mal, [], `${n}: naves que no acaban como dice el informe`);
            assert(!x.nan, `${n}: posición no válida`);
            assert.equal(x.k.includes('leg'), !low, 'modelos legendarios');
          }
        }
        assert.deepEqual(er, []);
        await p.close();
      }),
    );
  } finally {
    await b.close();
  }
  ok('unidades legendarias: ganan, pierden, atacan un planeta y se enfrentan entre sí; sin sus modelos usan los comunes');
}
// espectador: elegir por lista, clic, flechas y tecla C; la cámara no se despega y pasa a otra nave cuando cae la suya
async function spectator(p, foto) {
  const f = () =>
      p.evaluate(() => {
        const i = BAT3D.v.info(),
          f = i.fol;
        return (
          f && {
            o: f.s.o,
            type: f.s.type,
            i: f.i,
            st: f.s.st,
            lejos: f.p.distanceTo(f.w ? f.w.p : f.s.p),
            d: f.p.distanceTo(i.cam.position),
            r: f.s.r,
          }
        );
      }),
    run = n => p.evaluate(n => BAT3D.v.run(n, 1 / 30), n);
  await p.evaluate('BAT3D.v.replay()');
  await p.click('[data-b3=cams]');
  const n = await p.locator('.b3pick button').count();
  assert.equal(n, await p.evaluate(() => BAT3D.v.groups().length), 'un botón por tipo de nave');
  await foto('elegir');
  for (let i = 0; i < n; i++) {
    const b = p.locator('.b3pick button').nth(i),
      [, o, t] = (await b.getAttribute('data-b3')).split(':');
    if (await b.isDisabled()) continue;
    await p.evaluate('BAT3D.v.replay()');
    /* desde el principio: con muchos tipos de nave, la batalla avanzaba y caía la elegida */ await b.click();
    await run(45);
    const x = await f();
    assert(x && x.o == o && x.type === t, 'sigue el tipo elegido: ' + t);
    assert(
      ['gone', 'wait', 'jump'].includes(x.st) || (x.lejos < 0.01 && x.d < x.r * 9 + 12),
      `la cámara va con ${t}: ${JSON.stringify(x)}`,
    );
    assert(await p.locator('.b3fol').isVisible());
  }
  await p.keyboard.press('Escape');
  assert((await p.locator('.b3pick').isHidden()) && (await p.locator('#b3d').isVisible()), 'Esc cierra solo la lista');
  await p.keyboard.press('c');
  assert.equal(await f(), null, 'la tecla C vuelve a la cámara automática');
  assert(await p.locator('.b3fol').isHidden());
  await p.evaluate('BAT3D.v.replay()');
  const m = await p.evaluate(() => {
    const l = BAT3D.v.info().ships,
      g = BAT3D.v.groups().filter(g => g.n > 1)[0];
    if (!g) return null;
    BAT3D.v.byType(g.o, g.type);
    return g.n;
  });
  if (m) {
    const a = await f();
    await p.keyboard.press('ArrowRight');
    const b = await f();
    assert(a.i !== b.i && a.type === b.type, 'la flecha pasa a otra igual');
    await p.keyboard.press('ArrowLeft');
    assert.equal((await f()).i, a.i);
  }
  // clic en una nave que se ve; arrastrar no elige
  await p.keyboard.press('c');
  await run(120);
  const q = await p.evaluate(() => {
    const { ships, cam } = BAT3D.v.info();
    return ships
      .filter(s => s.st === 'ok')
      .map(s => {
        const v = s.p.clone().project(cam);
        return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight];
      })
      .find(
        ([x, y]) =>
          x > 60 && x < innerWidth - 60 && y > 170 && y < innerHeight - 170 && document.elementFromPoint(x, y).tagName === 'CANVAS',
      );
  });
  if (q) {
    await p.mouse.move(...q);
    await p.mouse.down();
    await p.mouse.move(q[0] + 60, q[1] + 10, { steps: 4 });
    await p.mouse.up();
    assert.equal(await f(), null, 'arrastrar no elige nave');
    await p.evaluate('BAT3D.v.replay()');
    await run(120);
    const z = await p.evaluate(() => {
      const { ships, cam } = BAT3D.v.info();
      return ships
        .filter(s => s.st === 'ok')
        .map(s => {
          const v = s.p.clone().project(cam);
          return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight];
        })
        .find(([x, y]) => x > 60 && x < innerWidth - 60 && y > 170 && y < innerHeight - 170);
    });
    if (z) {
      await p.mouse.click(...z);
      assert(await f(), 'un clic elige la nave');
    }
  }
  // cuando cae, muestra la explosión y sigue con otra igual o suelta la cámara
  const k = await p.evaluate(() => {
    const V = BAT3D.v;
    V.replay();
    const s = V.info().ships,
      i = s.findIndex(x => x.u.die != null);
    V.follow(i);
    return { i, t: s[i].u.die };
  });
  await run(Math.ceil((k.t + 1) * 30));
  let x = await f();
  assert(x.i === k.i && x.st === 'gone', 'se queda a ver la explosión');
  await foto('cae');
  await run(75);
  x = await f();
  assert(!x || x.i !== k.i, 'y luego la suelta');
  await p.evaluate(() => {
    const V = BAT3D.v;
    V.byType(V.groups()[0].o, V.groups()[0].type);
    V.replay();
  });
  assert(await f(), 'repetir mantiene la nave elegida');
  await p.keyboard.press('c');
}
async function screen(L) {
  const few = r => Math.min(...[0, 1].map(t => r.sides.reduce((x, s) => x + (r.view.team[s.o] === t ? s.start.tot : 0), 0))),
    pick = L.filter(r => r.view.team[0] >= 0).sort((a, b) => few(b) - few(a))[0];
  const old = JSON.parse(JSON.stringify(pick));
  old.id = 900002;
  delete old.view;
  for (const r of old.rounds) {
    delete r.kt;
    delete r.hf;
  }
  pick.id = 900001;
  const b = await abre({ args: ['--ignore-gpu-blocklist'] });
  const one = async (lang, w, h) => {
    const cx = await b.newContext({ viewport: { width: w, height: h } }),
      p = await cx.newPage(),
      er = [],
      tag = `${lang}-${w}`;
    p.on('pageerror', e => er.push(e.message));
    p.on('console', m => {
      if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) er.push(m.text());
    });
    await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    await p.addInitScript(l => {
      localStorage.setItem('imperios-vacio-tutorial', '1');
      localStorage.setItem('imperios-vacio-opciones', JSON.stringify({ lang: l }));
    }, lang);
    await p.goto('file:///' + path.join(root, 'index.html').replace(/\\/g, '/'));
    await p.evaluate(
      l => {
        newGame(0, { seed: 'B1', rivals: 4, size: 'm' });
        save();
        const k = 'imperios-vacio-v2',
          g = JSON.parse(localStorage.getItem(k));
        g.battles = l;
        g.events = [];
        localStorage.setItem(k, JSON.stringify(g));
      },
      [pick, old],
    );
    await continua(p);
    let n = 0;
    const foto = async s => {
        if (D) await p.screenshot({ path: path.join(D, `b3-${tag}-${s}.png`) });
      },
      wait = f => p.waitForFunction(f, null, { timeout: 60000 });
    for (const r of lang === 'es' && w > 760 ? [pick, old] : [pick]) {
      await p.evaluate(id => openBattle(id), r.id);
      if (!n) {
        await p.waitForTimeout(500);
        await foto('informe');
      }
      await p.click('[data-bat3d]');
      await wait("document.querySelector('#b3d').classList.contains('on')");
      const sty = await p.evaluate(() => [...new Set(BAT3D.v.info().units.map(u => u.o + ':' + u.k.split('_')[0]))]),
        want = await p.evaluate(
          l => l.map(o => o + ':' + shipSty(o)),
          r.sides.filter(s => s.o >= 0 && Object.keys(s.start.ships).some(k => ['fra', 'cru', 'des', 'aco'].includes(k))).map(s => s.o),
        );
      for (const w of want) assert(sty.includes(w), `cada imperio con sus naves: ${w} en ${sty}`);
      await p.click('[data-b3=pause]');
      if (!n && w > 760) {
        await spectator(p, foto);
        await p.evaluate('BAT3D.v.replay()');
      }
      const c0 = await p.evaluate('BAT3D.v.info().clock');
      await p.waitForTimeout(400);
      assert.equal(await p.evaluate('BAT3D.v.info().clock'), c0, 'la pausa detiene la batalla');
      await p.evaluate('BAT3D.v.run(200)');
      await p.waitForTimeout(300);
      await foto('batalla' + (n || ''));
      const lim = await p.evaluate(() => {
        const r = q => {
          const z = document.querySelector(q).getBoundingClientRect();
          return [z.left, z.top, z.right, z.bottom];
        };
        return { bar: r('.b3bar'), top: r('.b3top'), W: innerWidth, H: innerHeight };
      });
      assert(lim.bar[0] >= 0 && lim.bar[2] <= lim.W && lim.bar[3] <= lim.H && lim.top[3] < lim.H / 2, 'los controles caben en pantalla');
      await p.evaluate('BAT3D.v.run(Math.ceil((BAT3D.v.info().end-BAT3D.v.info().clock)*30)+4)');
      await wait("!document.querySelector('.b3end').hidden");
      await p.waitForTimeout(500);
      await foto('final' + (n || ''));
      const fin = await p.evaluate(() => {
        const z = document.querySelector('.b3end').getBoundingClientRect();
        return [z.left, z.right, z.bottom, innerWidth, innerHeight];
      });
      assert(
        fin[0] >= 0 && fin[1] <= fin[3] && fin[2] <= fin[4] && Math.abs(fin[0] + fin[1] - fin[3]) < 4,
        'la tarjeta final queda centrada',
      );
      for (const s of r.sides)
        assert.equal(+(await p.textContent(`[data-b3s="${s.o}"] [data-n]`)), s.left.tot, 'el marcador final es el del informe');
      if (!n++) {
        await p.click('.b3end [data-b3=replay]');
        await wait('BAT3D.v.info().clock<BAT3D.v.info().end/2');
        assert(await p.locator('.b3end').isHidden());
      }
      await p.keyboard.press('Escape');
      assert((await p.locator('#b3d').isHidden()) && (await p.locator('#batc').isVisible()), 'Esc vuelve al informe');
    }
    // cerrar mientras carga y visor ausente: el juego sigue funcionando
    await p.evaluate(id => {
      openBattle(id);
      document.querySelector('[data-bat3d]').click();
      document.querySelector('[data-b3=close]').click();
    }, pick.id);
    await p.waitForTimeout(500);
    assert(await p.locator('#b3d').isHidden());
    if (lang === 'es' && w > 760) {
      await p.route(/naves3d/, r => r.abort());
      await continua(p);
      await p.evaluate(id => openBattle(id), pick.id);
      await p.click('[data-bat3d]');
      await wait("document.querySelector('#b3d').classList.contains('on')");
      assert(await p.evaluate(() => BAT3D.v.info().units.length > 0));
      await p.keyboard.press('Escape');
      ok('sin los modelos de una especie usa los comunes');
      await p.route(/batalla3d\.js/, r => r.abort());
      await continua(p);
      await p.evaluate(id => openBattle(id), pick.id);
      await p.click('[data-bat3d]');
      await p.waitForSelector('.b3err');
      assert(await p.locator('#b3d').isHidden());
      ok('sin el archivo del visor avisa y deja el informe');
    }
    assert.deepEqual(er, []);
    await cx.close();
    ok(`${lang} ${w}×${h}: pausa, marcador, repetir y volver`);
  };
  try {
    for (const a of [
      [
        ['es', 1440, 900],
        ['en', 390, 844],
      ],
      [['de', 1280, 720]],
    ])
      await Promise.all(a.map(x => one(...x)));
  } finally {
    await b.close();
  }
}
(async () => {
  fleets();
  const L = await rules();
  if (process.env.SOLO !== 'reglas') {
    await legends();
    if (process.env.SOLO !== 'legendarias') await screen(L);
  }
  console.log('Batallas en 3D correctas.');
})().catch(e => {
  console.error(e);
  process.exit(1);
});
