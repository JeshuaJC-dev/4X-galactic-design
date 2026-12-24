// Equilibrio: juega muchas partidas IA contra IA sin navegador y mide qué especie y qué posición inicial ganan más.
// Uso: node tests/equilibrio.js [partidas] [opciones JSON]   (HILOS=8 reparte las partidas entre 8 procesos; AZAR=1 sortea los cruces de la ciencia)
// Ejemplo: node tests/equilibrio.js 300 '{"size":"m","rivals":5,"limit":200}'
// Todos los imperios los controla la IA, con las mismas reglas: dificultad normal, mismos créditos iniciales,
// sin objetivos ni anomalías del jugador y todos en guerra contra todos (como las IAs entre sí).
const { src, cambia } = require('./comun');

// AZAR=1 sortea el lado de cada cruce: así se compara cada lado sin que influya qué especie lo prefiere
const reglas = process.env.AZAR
  ? cambia(
      src('logic'),
      'const c=scienceOpen(o,k).filter(c=>',
      "const c=scienceOpen(o,k).filter(c=>!c.x||(seeded(G.opt.seed+'|lado|'+o+'|'+[c.id,c.x].sort()[0])()<.5)===(c.id<c.x)).filter(c=>",
    )
  : src('logic');
const code =
  reglas +
  '\n' +
  cambia(src('meta'), /const hostile\s*=[^;]*;/, 'const hostile=(a,b)=>a!==b&&a>=0&&b>=0;') +
  (process.env.SINCO ? '' : '\n' + src('companias.js') + '\n' + src('deudas.js')) +
  (process.env.SINMEGA ? '' : '\n' + src('megaproyectos.js')) +
  `
function closeCtx(){}function pruneSel(){}function render(){}function toasts(){}function showEvent(){}
save=()=>{};showEnd=()=>{};updVis=()=>{};diplo=()=>{};stepCouncil=()=>{};stepThreats=()=>{};stepChains=()=>{};stepCrisis=()=>{};empireEvent=()=>{};checkMissions=()=>false;arrive=()=>{};log=()=>{};moment=()=>{};
const simEnd=(k,o)=>{G.over='sim';G.end={k,o,t:G.turn}};
checkVictory=function(){const alive=G.f.filter(f=>f.alive);
 if(alive.length===1)return simEnd('conq',alive[0].id);
 if(G.turn>G.opt.limit)return simEnd('score',ranking()[0].o)};
function startInfo(){const R=2*Math.sqrt(W*H/G.planets.length);
 return G.f.map(f=>{const h=G.planets.find(p=>p.owner===f.id),near=G.planets.filter(p=>p.owner<0&&dst(p,h)<=R);
  const others=G.planets.filter(p=>p.owner>=0&&p.owner!==f.id);
  return{race:f.race,good:near.filter(p=>hab(p,f.id)>=.6).length,ok:near.filter(p=>hab(p,f.id)>=.3).length,cap:Math.round(near.reduce((a,p)=>a+maxPop(p,f.id)*(hab(p,f.id)>0),0)),rival:Math.round(Math.min(...others.map(p=>dst(p,h))))}})}
function simGame(race,opt){newGame(race,opt);for(const f of G.f){f.bot=true;f.cr=450;f.res=null}const start=startInfo();const elim=G.f.map(()=>null),lead=[],gap=[],sci={},dn=G.f.map(()=>[]);
 while(!G.over){if(G.f[0].alive)ai(0);endTurn();G.f.forEach((f,i)=>{if(!f.alive&&elim[i]==null)elim[i]=G.turn;if(f.alive)dn[i]=f.science.done.slice()});
  if(G.turn%25===0){const l=G.f.filter(f=>f.alive);sci[G.turn]=[l.length,l.reduce((a,f)=>a+f.science.done.length,0),l.reduce((a,f)=>a+techSum(f.id),0)]}
  // líder de la puntuación al final de cada turno y su ventaja sobre el segundo (en %)
  if(!G.over){const r=ranking();lead.push(r[0].o);gap.push(r[1]?Math.round(100*(r[0].s-r[1].s)/Math.max(1,r[1].s)):100)}}
 const r=ranking(),place=G.f.map(f=>{const i=r.findIndex(x=>x.o===f.id);return i<0?null:i+1});
 return{mega:G.planets.filter(p=>p.megaDone&&p.owner>=0).map(p=>[MEGAS[p.megaDone].n+' · '+(p.mv||'a'),p.owner,p.mT||0]),start,end:G.end,elim,lead,gap,place,sci,dn,score:G.f.map(f=>f.alive?score(f.id).tot:0),planets:G.f.map(f=>G.planets.filter(p=>p.owner===f.id).length)}}
return{simGame,RACES,SHAPES,SCI_CARDS};`;
const api = new Function('document', 'localStorage', code)({ querySelector: () => null }, { getItem: () => null, setItem() {} });

const N = +(process.argv[2] || 200);
const base = Object.assign(
  { size: 'm', rivals: 5, diff: 'normal', limit: 200, vic: { conq: true, score: true } },
  JSON.parse(process.argv[3] || '{}'),
);
const shapes = base.shape ? [base.shape] : Object.keys(api.SHAPES);
const R = api.RACES.map(r => ({ n: r.n, games: 0, wins: 0, place: 0, alive: 0, planets: 0, good: 0, ok: 0, cap: 0 }));
const slot = Array.from({ length: base.rivals + 1 }, () => ({ games: 0, wins: 0, place: 0, alive: 0, good: 0, rival: 0 }));
const kinds = {},
  byGood = {},
  elimT = [];
// ciencia: descubrimientos y niveles medios por turno, y resultado de quienes eligieron cada lado de un cruce o una peligrosa
const sciT = {},
  sciE = {},
  megE = {},
  sigue = Object.values(api.SCI_CARDS).filter(c => c.x || c.rarity === 'danger');
// cuándo se decide la partida: el líder del turno T, ¿acaba ganando?
const CK = [10, 25, 50, 75, 100, 125, 150, 175],
  ck = CK.map(() => ({ n: 0, same: 0, gap: 0 })),
  lockT = [],
  changes = [];
const t0 = Date.now(),
  H = Math.min(+process.env.HILOS || 1, N),
  PARTE = process.env.PARTE != null,
  G0 = +process.env.PARTE || 0;
const juega = () => {
  for (let g = G0; g < G0 + N; g++) {
    const opt = Object.assign({}, base, {
      shape: shapes[g % shapes.length],
      seed: 'EQ' + g + '-' + Math.random().toString(36).slice(2, 7),
    });
    const res = api.simGame(g % api.RACES.length, opt);
    res.elim.forEach(t => t != null && elimT.push(t));
    kinds[res.end.k] = (kinds[res.end.k] || 0) + 1;
    CK.forEach((T, j) => {
      if (res.lead.length >= T) {
        ck[j].n++;
        ck[j].same += res.lead[T - 1] === res.end.o;
        ck[j].gap += res.gap[T - 1];
      }
    });
    let lk = res.lead.length;
    while (lk > 0 && res.lead[lk - 1] === res.end.o) lk--;
    lockT.push(lk + 1);
    changes.push(res.lead.reduce((a, x, i) => a + (i > 0 && x !== res.lead[i - 1]), 0));
    if (process.env.DEBUG) console.log(JSON.stringify(res.end), res.planets.join(','), res.score.join(','));
    for (const t in res.sci) {
      const y = (sciT[t] = sciT[t] || { n: 0, d: 0, l: 0 });
      y.n += res.sci[t][0];
      y.d += res.sci[t][1];
      y.l += res.sci[t][2];
    }
    // puesto: los eliminados quedan detrás de los vivos, ordenados por turno de eliminación
    const order = res.start
      .map((_, i) => i)
      .sort((a, b) => (res.place[a] ?? 99) - (res.place[b] ?? 99) || (res.elim[b] ?? 0) - (res.elim[a] ?? 0));
    res.start.forEach((s, i) => {
      const x = R[s.race],
        pl = order.indexOf(i) + 1,
        win = res.end.o === i;
      x.games++;
      x.wins += win;
      x.place += pl;
      x.alive += res.elim[i] == null;
      x.planets += res.planets[i];
      x.good += s.good;
      x.ok += s.ok;
      x.cap += s.cap;
      const y = slot[i];
      y.games++;
      y.wins += win;
      y.place += pl;
      y.alive += res.elim[i] == null;
      y.good += s.good;
      y.rival += s.rival;
      for (const c of sigue)
        if (res.dn[i].includes(c.id)) {
          const z = (sciE[c.id] = sciE[c.id] || { n: 0, wins: 0, place: 0 });
          z.n++;
          z.wins += win;
          z.place += pl;
        }
      for (const [k, o, t] of res.mega)
        if (o === i) {
          const z = (megE[k] = megE[k] || { n: 0, wins: 0, place: 0, t: 0 });
          z.n++;
          z.wins += win;
          z.place += pl;
          z.t += t;
        }
      const b = Math.min(s.good, 6);
      byGood[b] = byGood[b] || { n: 0, wins: 0, place: 0 };
      byGood[b].n++;
      byGood[b].wins += win;
      byGood[b].place += pl;
    });
  }
};
// cada proceso devuelve sus recuentos y el principal los suma
const sum = (a, b) => {
  for (const k in b)
    if (typeof b[k] === 'number') a[k] = (a[k] || 0) + b[k];
    else if (typeof b[k] === 'object') sum((a[k] = a[k] || {}), b[k]);
};
const hilo = (n, g0) =>
  new Promise((ok, ko) => {
    const p = require('child_process').spawn(process.execPath, [__filename, n, JSON.stringify(base)], {
      env: { ...process.env, HILOS: '1', PARTE: String(g0) },
    });
    let o = '',
      e = '';
    p.stdout.on('data', d => (o += d));
    p.stderr.on('data', d => (e += d));
    p.on('close', c => (c ? ko(new Error(e)) : ok(JSON.parse(o))));
  });
(async () => {
  if (H > 1) {
    const k = i => Math.floor((i * N) / H);
    for (const x of await Promise.all(Array.from({ length: H }, (_, i) => hilo(k(i + 1) - k(i), k(i))))) {
      sum(R, x.R);
      sum(slot, x.slot);
      sum(kinds, x.kinds);
      sum(byGood, x.byGood);
      sum(ck, x.ck);
      sum(sciT, x.sciT);
      sum(sciE, x.sciE);
      sum(megE, x.megE);
      lockT.push(...x.lockT);
      changes.push(...x.changes);
      elimT.push(...x.elimT);
    }
  } else juega();
  if (PARTE) return console.log(JSON.stringify({ R, slot, kinds, byGood, ck, sciT, sciE, megE, lockT, changes, elimT }));
  const pct = (a, b) => (b ? ((100 * a) / b).toFixed(1) : '-') + ' %',
    avg = (a, b) => (b ? (a / b).toFixed(2) : '-');
  console.log(
    `${N} partidas · galaxia ${base.size} · ${base.rivals + 1} imperios · formas: ${shapes.join(', ')} · ${((Date.now() - t0) / 1000).toFixed(1)} s`,
  );
  console.log(
    'Finales:',
    Object.entries(kinds)
      .map(([k, v]) => `${k} ${pct(v, N)}`)
      .join(' · '),
    '· imperios eliminados por partida ' + (elimT.length / N).toFixed(2),
  );
  console.log('\nPor especie (esperado ' + pct(1, base.rivals + 1) + ' de victorias si todo está equilibrado)');
  console.table(
    Object.fromEntries(
      R.filter(x => x.games).map(x => [
        x.n,
        {
          partidas: x.games,
          victorias: pct(x.wins, x.games),
          'puesto medio': avg(x.place, x.games),
          sobrevive: pct(x.alive, x.games),
          'planetas al final': avg(x.planets, x.games),
          'buenos cerca': avg(x.good, x.games),
          'habitables cerca': avg(x.ok, x.games),
        },
      ]),
    ),
  );
  console.log('Megaproyectos en pie al final (por partida, turno medio y qué tal acaba su dueño)');
  console.table(
    Object.fromEntries(
      Object.entries(megE)
        .sort()
        .map(([k, z]) => [
          k,
          { 'por partida': avg(z.n, N), turno: avg(z.t, z.n), victorias: pct(z.wins, z.n), 'puesto medio': avg(z.place, z.n) },
        ]),
    ),
  );
  console.log('Por hueco inicial (0 = jugador, se coloca primero)');
  console.table(
    Object.fromEntries(
      slot.map((y, i) => [
        i,
        {
          victorias: pct(y.wins, y.games),
          'puesto medio': avg(y.place, y.games),
          sobrevive: pct(y.alive, y.games),
          'buenos cerca': avg(y.good, y.games),
          'rival más cercano': avg(y.rival, y.games),
        },
      ]),
    ),
  );
  console.log('Según planetas buenos cerca del mundo natal (6 = 6 o más)');
  console.table(
    Object.fromEntries(
      Object.entries(byGood).map(([k, v]) => [k, { casos: v.n, victorias: pct(v.wins, v.n), 'puesto medio': avg(v.place, v.n) }]),
    ),
  );

  console.log('Ciencia: descubrimientos y suma de niveles por imperio vivo');
  console.table(Object.fromEntries(Object.entries(sciT).map(([t, y]) => [t, { descubrimientos: avg(y.d, y.n), niveles: avg(y.l, y.n) }])));
  console.log(
    'Cruces y tecnologías peligrosas (los dos lados de un cruce deberían ganar parecido; las peligrosas las tiene quien llega lejos)',
  );
  console.table(
    Object.fromEntries(
      sigue
        .filter(c => sciE[c.id])
        .map(c => [
          c.id + ' ' + c.n,
          {
            cruce: c.x || 'peligrosa',
            imperios: sciE[c.id].n,
            victorias: pct(sciE[c.id].wins, sciE[c.id].n),
            'puesto medio': avg(sciE[c.id].place, sciE[c.id].n),
          },
        ]),
    ),
  );

  console.log('\nCuándo se decide la partida (líder de la puntuación en el turno T que acaba ganando)');
  console.table(
    Object.fromEntries(
      CK.map((T, j) => [
        T,
        { partidas: ck[j].n, 'el líder gana': pct(ck[j].same, ck[j].n), 'ventaja media sobre el 2.º': avg(ck[j].gap, ck[j].n) + ' %' },
      ]),
    ),
  );
  const ls = lockT.slice().sort((a, b) => a - b),
    q = p => ls[Math.min(ls.length - 1, Math.floor(p * ls.length))];
  console.log(
    'Turno desde el que el ganador ya no pierde el primer puesto: mediana ' +
      q(0.5) +
      ' · 25 % ' +
      q(0.25) +
      ' · 75 % ' +
      q(0.75) +
      ' · cambios de líder por partida ' +
      avg(
        changes.reduce((a, b) => a + b, 0),
        changes.length,
      ),
  );
})();
