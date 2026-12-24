let plSort = { k: 'pop', dir: -1 };
const PLCOLS = [
  ['pop', 'Pob.'],
  ['hab', 'Hab.'],
  ['inc', 'Cr'],
  ['sci', 'Ciencia'],
  ['mine', 'Min.'],
  ['name', 'Nombre'],
];
function sortPlanets(list) {
  const k = plSort.k,
    d = plSort.dir;
  const val = p =>
    k === 'pop'
      ? p.pop
      : k === 'hab'
        ? hab(p, 0)
        : k === 'inc'
          ? income(p)
          : k === 'sci'
            ? research(p)
            : k === 'mine'
              ? mineRate(p)
              : p.name;
  return list.slice().sort((a, b) => {
    const va = val(a),
      vb = val(b);
    return typeof va === 'string' ? va.localeCompare(vb, 'es') * d : (va - vb) * d;
  });
}
function empHTML() {
  const f = G.f[0],
    mine = myP(),
    tot = k => mine.reduce((a, p) => a + p[k], 0),
    r = RC(0),
    sorted = sortPlanets(mine);
  const gRes = f.govRes ?? 300,
    gCnt = mine.filter(p => p.gov).length;
  return `<div class="cmd2w"><div>
  <div class="hd">${portrait(f.race, 68)}<div><h2>${r.emp}</h2><p class="sub">${r.n} · clima ideal ${r.temp}° (±${tolr(0)}°) · ${gCnt}/${mine.length} colonias con gobernador</p><p class="note" style="margin:4px 0 0">${traits(r)}</p>${uniqHTML(r)}</div></div>
  ${(l => (l.length > 1 ? `<h3>Especies del imperio</h3>${mixBar(l.map(x => ({ r: x.r, s: x.n / l.reduce((a, y) => a + y.n, 0) })))}<div class="mixl row">${l.map(x => `<div class="mixr">${spFace(x, 38)}<div><b style="color:${x.r.col}">${x.r.n}</b><small>${fmt(x.n)}k</small></div></div>`).join('')}</div>` : ''))(empSpecies(0))}
 </div><div>
  <div class="kv" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div><small>Población</small><b>${fmt(tot('pop'))}k</b></div><div><small>Ingresos</small><b>+${fmt(mine.reduce((a, p) => a + income(p), 0))} cr</b></div><div><small>Ciencia</small><b>+${fmt(rpOf(0))}/t</b></div><div><small>Armada</small><b>${myS().length}/${navCap(0)}</b></div></div>
  <p class="note" style="margin:6px 0 0">Galaxia ${(SIZES[G.opt.size] || SIZES.m).n.toLowerCase()} · ${(SHAPES[G.opt.shape] || 'Disco').toLowerCase()} · ${G.planets.length} planetas · dificultad ${DF().n.toLowerCase()}${G.opt.seed ? ` · semilla <b>${G.opt.seed}</b>` : ''}</p>
 </div></div>
 <div class="govbar">
  <div class="ggrp"><small>Reserva protegida:</small>${GOV_RES.map(v => `<button data-a="govres" data-val="${v}" aria-pressed="${gRes === v}" title="Ni los gobernadores ni las compras mensuales bajarán tus créditos de esta cifra">${fmt(v)} cr</button>`).join('')}</div>
  <div class="ggrp"><button data-a="govnew" aria-pressed="${!!f.govNew}" title="Asigna gobernador y enfoque automático al fundar o conquistar una colonia">Nuevas colonias: ${f.govNew ? 'Auto' : 'Manual'}</button><button data-a="govall" data-val="1" class="${gCnt < mine.length ? 'pri' : ''}">Gobernar todas</button>${gCnt ? `<button data-a="govall" data-val="0">Pausar todos</button>` : ''}</div>
 </div>
 <div class="cmd2w"><div>
  <div class="th" style="margin-bottom:6px"><h3 style="margin:0;border:0;padding:0">Planetas y sectores (${mine.length})</h3>
   <div class="sortb" style="margin:0">${PLCOLS.map(([k, n]) => `<button data-sort="${k}" aria-pressed="${plSort.k === k}">${n}${plSort.k === k ? (plSort.dir < 0 ? ' ↓' : ' ↑') : ''}</button>`).join('')}</div></div>
  <div class="govlist">${sorted
    .map(p => {
      const hb = Math.round(hab(p, 0) * 100),
        st_ = stab(p);
      return `<div class="govc${p.gov ? ' gon' : ''}">
    <button class="gpl" data-sp="${p.id}">${planetSvg(p, 38)}<div><b>${p.name}</b><small>${PTYPES[p.ptype].n} · <span class="${hb >= 60 ? 'good' : hb < 25 ? 'bad' : 'warn'}">${hb} % hab.</span> · est. <span class="${st_ >= 75 ? 'good' : st_ < 40 ? 'bad' : ''}">${st_} %</span>${p.yard ? ' · ast.' : ''}${p.terra ? ' · terr.' : ''}</small></div></button>
    <div class="gmet"><span><b>${fmt(p.pop)}</b>/${maxPop(p)}k</span>${rc('cr', '+' + income(p).toFixed(0))}${rc('sci', '+' + research(p).toFixed(0))}${rc('ore', '+' + mineRate(p).toFixed(0))}<span title="Minas / Fábricas / Laboratorios / Defensas">M${p.mines}·F${p.fac}·L${p.labs}·D${Math.ceil(p.def)}</span>${p.gov && p.govLast ? `<small style="color:var(--ac);flex-basis:100%">⚙ ${escH(p.govLast)}</small>` : ''}</div>
    <div class="gctl"><select data-gspec="${p.id}" aria-label="Enfoque"><option value=""${!p.spec ? ' selected' : ''}>Equilibrado</option>${Object.entries(
      SPECS,
    )
      .map(([k, v]) => `<option value="${k}"${p.spec === k ? ' selected' : ''}>${v.n}</option>`)
      .join(
        '',
      )}</select><button class="${p.gov ? 'pri' : ''}" data-a="gov" data-id="${p.id}" aria-pressed="${!!p.gov}">${p.gov ? '⚙ Activo' : 'Manual'}</button></div>
   </div>`;
    })
    .join('')}</div>
 </div><div>
  <h3 style="margin-top:0">Censo galáctico · planetas por imperio</h3>
  <div class="tech">${G.f
    .map(fc => {
      const n = G.planets.filter(p => p.owner === fc.id).length,
        known = fc.id === 0 || (G.dip[fc.id] && G.dip[fc.id].met);
      return `<div class="bar"><span>${dot(known ? fc.id : -1)}${known ? emp(fc.id) : 'Imperio desconocido'}</span><span class="track"><i style="width:${(n / G.planets.length) * 100}%;background:${known ? col(fc.id) : '#56607a'}"></i></span><b>${n}</b></div>`;
    })
    .join('')}</div>
  <h3>Guía de gobernadores</h3>
  <div class="tech"><p class="note" style="margin:0">Un <b>Gobernador planetario</b> construye minas, fábricas, laboratorios, defensas y edificios únicos siguiendo la <b>especialización</b> de la colonia, despeja obstáculos, estudia biosferas provechosas e inicia excavaciones o terraformaciones cuando el tesoro supera tu <b>reserva protegida (${fmt(gRes)} cr)</b>.</p></div>
 </div></div>`;
}
// objetivos en curso, con su progreso y su recompensa
const misHTML = () =>
  G.missions
    .map(m => {
      const M = MIS[m.k],
        v = Math.max(0, Math.min(m.n, M.m() - m.base));
      return `<div class="mis"><span>${M.t(m.n)}</span><small>${v}/${m.n} · ${rTxt(m.r)}</small><div class="meter"><i style="width:${(v / m.n) * 100}%"></i></div></div>`;
    })
    .join('');
function vicHTML() {
  const V = G.opt.vic,
    r = ranking(),
    max = Math.max(1, ...r.map(x => x.s)),
    me = score(0),
    riv = rivals().filter(i => G.f[i].alive);
  const meter = (v, g) => `<div class="meter"><i style="width:${Math.min(100, (v / g) * 100)}%"></i></div>`;
  const bestBy = fn => riv.map(i => ({ i, v: fn(i) })).sort((a, b) => b.v - a.v)[0];
  let left = `<div class="th" style="align-items:baseline"><div><h2>Victoria</h2><p class="sub">${V.score ? `Turno ${G.turn} de ${G.opt.limit} · quedan ${Math.max(0, G.opt.limit - G.turn + 1)}` : `Turno ${G.turn} · sin límite de turnos`}</p></div><button data-a="stats">Gráficas de la partida</button></div>
 <h3>Puntuación de la galaxia</h3><div class="tech">${r.map(x => `<div class="bar scb"><span>${dot(x.o === 0 || G.dip[x.o].met ? x.o : -1)}${x.o === 0 ? '<b>Tú</b>' : G.dip[x.o].met ? RC(x.o).emp : 'Imperio desconocido'}</span><span class="track"><i style="width:${(x.s / max) * 100}%;background:${x.o === 0 || G.dip[x.o].met ? col(x.o) : '#56607a'}"></i></span><b>${fmt(x.s)}</b></div>`).join('')}</div>
 <div class="kv" style="margin-top:10px;grid-template-columns:repeat(auto-fill,minmax(92px,1fr))">${[
   ['Planetas', me.pl],
   ['Población', me.pop],
   ['Ciencia', me.sci],
   ['Flota', me.fl],
   ['Economía', me.eco],
   ['Reliquias', me.rel],
   ['Megaproyectos', me.meg],
   ['Amenazas', me.thr],
   ['Socios', me.soc],
   ['Vasallos', me.vas || 0],
   ['Objetivos', me.mis],
 ]
   .map(([n, v]) => `<div><small>${n}</small><b>${fmt(v)}</b></div>`)
   .join('')}</div>
 <p class="note">10 por planeta, 1 por cada 10k habitantes, 18 por nivel de ciencia, la fuerza de tu flota, la mitad de tus ingresos por turno, 40 por reliquia, 10 por nave de la Crisis o leviatán abatido, el 10 % de la puntuación de tus socios, el 25 % de la de tus vasallos y 5 por objetivo cumplido.</p>`;
  const cards = [];
  const card = (k, body) =>
    `<div class="tech"><div class="th"><b>${VIC[k].n}</b></div><p class="note" style="margin:2px 0 8px">${VIC[k].d}</p>${body}</div>`;
  if (V.conq) {
    const n = G.f.length - 1,
      el = n - riv.filter(i => !isVas(i)).length;
    cards.push(
      card('conq', `<div class="ml"><span>${tr('Rivales eliminados o sometidos')}</span><span>${el} de ${n}</span></div>${meter(el, n)}`),
    );
  }
  if (V.score) {
    const i = r.findIndex(x => x.o === 0);
    cards.push(
      card(
        'score',
        `<div class="ml"><span>Tu puesto</span><span>${i + 1}.º de ${r.length}</span></div>${meter(G.turn, G.opt.limit)}<p class="note">${i === 0 ? 'Vas en cabeza.' : `Te faltan ${fmt(r[0].s - r[i].s)} puntos para alcanzar a ${nameOf(r[0].o)}.`}</p>`,
      ),
    );
  }
  return `<div class="cmd2w"><div>${left}</div><div><h3 style="margin-top:0">Objetivos</h3><p class="note">${tr('{0} cumplidos').replace('{0}', G.stats.mis || 0)} · ${tr('Cada uno da una recompensa y 5 puntos.')}</p><div class="tech">${misHTML()}</div><h3>Formas de ganar</h3><div style="display:grid;gap:8px">${cards.join('')}</div></div></div>`;
}
// doctrina táctica, tecnologías raras y diseños: segunda pestaña de Ciencia (el árbol está en ui-ciencia.js)
function sciFleetHTML() {
  const f = G.f[0];
  let h = '';
  const lo = loadoutOf(0),
    rts = f.rtech || [];
  h +=
    `<div class="cmd2"><div><h3 style="margin-top:0">Doctrina táctica de flotas</h3><div class="tech"><p class="note" style="margin:0 0 8px">Adapta el armamento y la defensa de tus flotas estándar para contrarrestar a tus rivales o a la Crisis.</p>
 <div class="ml"><span>Armamento principal</span><span style="color:var(--ac)">${LOAD_W[lo.w].n}</span></div>
 <div class="seg tac" style="margin:4px 0 6px">${Object.entries(LOAD_W)
   .map(([k, v]) => `<button data-a="low" data-k="${k}" aria-pressed="${lo.w === k}">${v.n}</button>`)
   .join('')}</div>
 <p class="note" style="margin:0 0 10px">${LOAD_W[lo.w].d}</p>
 <div class="ml"><span>Defensa principal</span><span style="color:var(--ac)">${LOAD_D[lo.d].n}</span></div>
 <div class="seg tac" style="margin:4px 0 6px">${Object.entries(LOAD_D)
   .map(([k, v]) => `<button data-a="lod" data-k="${k}" aria-pressed="${lo.d === k}">${v.n}</button>`)
   .join('')}</div>
 <p class="note" style="margin:0">${LOAD_D[lo.d].d}</p></div></div>
 <div><h3 style="margin-top:0">Tecnologías raras · ${rts.length}/${Object.keys(RTECH).length}</h3>` +
    (rts.length
      ? rts
          .map(k =>
            RTECH[k]
              ? `<div class="tech on" style="border-color:${RTECH[k].col}"><div class="th"><b style="color:${RTECH[k].col}">✦ ${RTECH[k].n}</b><span class="good">Descubierta</span></div><p class="note" style="margin:4px 0 0">${RTECH[k].d}</p></div>`
              : '',
          )
          .join('')
      : '<p class="note">Solo se descubren en anomalías espaciales y excavaciones de ruinas antiguas.</p>') +
    `<h3>Diseños de nave</h3><div class="list">${BUILDABLE.map(k => {
      const t = T[k],
        s = st(k, 0),
        u = unl(0, k);
      return `<div class="lr" style="border-bottom:1px solid var(--line)"><span style="display:flex;align-items:center;gap:8px">${shipSvg(k, u ? col(0) : '#56607a', 22)}<b>${t.n}</b></span><small>${u ? `vel. ${s.spd} · casco ${s.hp}${t.atk ? ' · ataque ' + s.atk : ''}` : 'Requiere ' + reqTxt(k)}</small></div>`;
    }).join('')}</div></div></div>`;
  return h;
}
const TC = { fis: '#4fb8ff', ing: '#ff9340', bio: '#7be08f' };
let plTab = 'res',
  confirmWar = 0,
  PZ = {},
  dipTab = 'emp',
  logTab = 'sit',
  logFilt = 'all',
  logQ = '',
  docTab = 'doc';
