/* ---------- compañías: empresas con vida propia que abren filiales en los sistemas de cualquiera ----------
 G.corp {at:turno de fundación, l:[compañía]}. Compañía: {id, k:sector (SECT), n, ceo, col, hq:sistema de la sede, s:[filial], sh:{imperio:acciones}, cash, px:precio por acción, h:[últimos precios],
  prof:beneficio por turno, cut:[imperios sin suministro], cT:turno en que se puede volver a cambiar, fav:abrir primero donde manda quien la controla, off:turno en que cerró}
 Filial: {i:sistema, t:turno, o:anfitrión, st:'ok'|'cor' (ruta cortada)|'blo' (bloqueada)|'emb' (embargo), pr:beneficio}. Lo que se deduce del mapa lo rellena corpCalc().
 f.nat [{i,k}]: filiales nacionalizadas, que rinden lo básico y no dependen de nadie. f.natT: turno hasta el que las compañías desconfían (no abren y comprar en el mercado cuesta más). c.ce {imperio:turnos de embargo seguidos}.
 Hay CORP_N acciones por compañía; quien tiene CORP_CTL o más la controla, y nadie puede comprar el control de más de CORP_MON. f.cdoor cierra tus sistemas a filiales nuevas y f.cship es el efecto de los astilleros en el coste de las naves (lo lee shipCostD). */
const CORP_N = 100,
  CORP_CTL = 51,
  CORP_K = 0.012,
  CORP_FEE = 0.92,
  CORP_DIV = 0.5,
  CORP_MON = 2,
  CORP_AT = 8,
  CORP_WAIT = 12,
  CORP_MAX = 8,
  CORP_CUT = 0.12,
  CORP_CUTM = 0.36,
  CORP_Y = 0.03,
  CORP_G = 0.006,
  NAT_COH = 30,
  NAT_T = 25,
  NAT_MK = 1.2;
const corpSum = (sid, f) => SY(sid).pl.reduce((a, i) => a + Math.max(0, f(P(i)) || 0), 0);
// y: lo que da cada filial al anfitrión por turno, más la parte CORP_Y de lo que ya produce él · w: lo bueno que es un sistema para ese negocio (0–1,6) · m: precio del que dependen sus beneficios
const SECT = {
  min: {
    n: 'Minería',
    col: '#f4c14e',
    y: { ore: 5 },
    w: i => corpSum(i, p => p.dOre) / 2200,
    m: () => mktEnsure().oreP / ORE_P,
    cut: 'mineral',
  },
  cri: {
    n: 'Cristal',
    col: '#9fd8ff',
    y: { cry: 0.8 },
    w: i => corpSum(i, p => p.dCry) / 600,
    m: () => mktEnsure().cryP / CRY_P,
    cut: 'cristal',
  },
  gas: {
    n: 'Gas exótico',
    col: '#5fd6b0',
    y: { gas: 0.7 },
    w: i => corpSum(i, p => p.dGas) / 600,
    m: () => mktEnsure().gasP / GAS_P,
    cut: 'gas',
  },
  lab: {
    n: 'Investigación',
    col: '#c7a6ff',
    y: { sci: 3 },
    w: i => corpSum(i, p => (p.owner >= 0 ? p.labs : 0)) / 18,
    m: () => 1,
    cut: 'ciencia',
  },
  com: {
    n: 'Banca y comercio',
    col: '#7be08f',
    y: { cr: 4 },
    w: i => corpSum(i, p => (p.owner >= 0 ? p.pop : 0)) / 420,
    m: () => 1,
    cut: 'comercio',
  },
  ast: {
    n: 'Astilleros',
    col: '#ff9d6b',
    y: { shp: 0.02 },
    w: i => corpSum(i, p => (p.owner >= 0 ? (p.yard ? 1 : 0.35) : 0)) / 1.2,
    m: () => 1,
    cut: 'naves',
  },
};
const CORPS = [
  ['min', 'Talud', 'Bren Ostak'],
  ['com', 'Umbral', 'Sira Malven'],
  ['cri', 'Oru', 'Ilo Taresh'],
  ['ast', 'Quilla', 'Dova Renn'],
  ['lab', 'Vantel', 'Emeric Souza'],
  ['gas', 'Nimbo', 'Paz Orlova'],
  ['com', 'Sirga', 'Tomo Aldair'],
  ['min', 'Cardán', 'Yara Kesh'],
];
const corpH = s => {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const corpOn = () => !!G && !isTuto();
function corpOf() {
  if (!corpOn()) return null;
  if (!G.corp) G.corp = { at: Math.max(CORP_AT, G.turn + 2), l: [] };
  return G.corp;
}
const corpAll = () => {
    const c = corpOf();
    return c ? c.l.filter(x => !x.off) : [];
  },
  corpId = id => corpAll().find(c => c.id === +id) || null;
const corpHas = (c, o) => c.sh[o] || 0,
  corpFree = c => CORP_N - Object.values(c.sh).reduce((a, n) => a + n, 0);
const corpCtl = c => {
  for (const o in c.sh) if (c.sh[o] >= CORP_CTL) return +o;
  return null;
};
// lo que un imperio produce por turno de lo que toca cada sector. Se guarda hasta el siguiente cálculo o la siguiente orden: se consulta por cada filial
let corpM = { k: '', v: {} };
const corpBase0 = (o, k) =>
  k === 'min'
    ? G.planets.reduce((a, p) => a + (p.owner === o ? oreProd(p) : 0), 0)
    : k === 'cri'
      ? cryRate(o)
      : k === 'gas'
        ? gasRate(o)
        : k === 'lab'
          ? rpOf(o)
          : k === 'com'
            ? G.planets.reduce((a, p) => a + (p.owner === o ? income(p) : 0), 0) + tradeNet(o).tot
            : 0;
function corpBase(o, k) {
  const q = G.opt.seed + '|' + G.turn + '|' + OWNV;
  if (corpM.k !== q) corpM = { k: q, v: {} };
  return corpM.v[o + k] ?? (corpM.v[o + k] = corpBase0(o, k));
}
/* ---------- bolsa: cada acción comprada sube el precio y cada una vendida lo baja ---------- */
const corpVal = c => (260 + 26 * (c.prof || 0) + 45 * c.s.length + 0.4 * c.cash) / CORP_N;
const corpCost = (c, n) => Math.ceil((c.px * (Math.pow(1 + CORP_K, n) - 1)) / CORP_K);
const corpGain = (c, n) => Math.floor(((c.px * (1 - Math.pow(1 + CORP_K, -n))) / CORP_K) * CORP_FEE);
const corpDiv = (c, o) => (Math.max(0, c.prof || 0) * CORP_DIV * corpHas(c, o)) / CORP_N;
// cuántas acciones puede comprar como mucho: las que queden y, si ya controla CORP_MON compañías, sin pasar de la mitad de otra
const corpCapN = (c, o) =>
  corpCtl(c) !== o && corpAll().filter(x => corpCtl(x) === o).length >= CORP_MON ? Math.max(0, CORP_CTL - 1 - corpHas(c, o)) : CORP_N;
const corpRoom = (c, o) => Math.min(corpFree(c), corpCapN(c, o));
function corpMax(c, cr, o = 0) {
  let n = corpRoom(c, o);
  while (n > 0 && corpCost(c, n) > cr) n--;
  return n;
}
function corpBuyWhy(c, n, o = 0) {
  if (!c || n < 1) return 'No disponible';
  if (corpFree(c) < n) return 'No quedan tantas a la venta';
  if (corpRoom(c, o) < n) return `Ya controlas ${CORP_MON} compañías`;
  if (G.f[o].cr < corpCost(c, n)) return 'Faltan créditos';
  return '';
}
function corpBuy(id, n, o = 0) {
  const c = corpId(id);
  if (corpBuyWhy(c, n, o)) return false;
  const k = corpCtl(c);
  G.f[o].cr -= corpCost(c, n);
  c.px *= Math.pow(1 + CORP_K, n);
  c.sh[o] = corpHas(c, o) + n;
  corpTurned(c, k);
  return true;
}
function corpSell(id, n, o = 0) {
  const c = corpId(id);
  if (!c || n < 1 || corpHas(c, o) < n) return false;
  const k = corpCtl(c);
  G.f[o].cr += corpGain(c, n);
  c.px *= Math.pow(1 + CORP_K, -n);
  c.sh[o] -= n;
  if (!c.sh[o]) delete c.sh[o];
  corpTurned(c, k);
  return true;
}
/* comprar las acciones de otro imperio: solo vende si se fía de ti, con prima, y le cuesta más soltar el control */
const corpAskN = (c, i) => {
  const m = corpHas(c, 0),
    h = corpHas(c, i);
  return Math.min(h, corpCapN(c, 0), m < CORP_CTL && CORP_CTL - m < h ? CORP_CTL - m : h);
};
const corpAskV = (c, i, n) => Math.ceil(c.px * n * (1 + (CORP_K * n) / 2) * (corpCtl(c) === i ? 2 : 1.4));
function corpAskWhy(c, i) {
  const d = G.dip[i],
    n = c ? corpAskN(c, i) : 0;
  if (!c || !d?.met || !G.f[i].alive || !corpHas(c, i)) return 'No disponible';
  if (n < 1) return `Ya controlas ${CORP_MON} compañías`;
  if (d.state !== 'paz') return 'Estáis en guerra';
  if (d.op < -10) return 'No se fía de ti';
  if (corpCtl(c) === i && d.op < 25) return 'No quiere perder el control';
  if (G.f[0].cr < corpAskV(c, i, n)) return 'Faltan créditos';
  return '';
}
// traspaso directo entre dos imperios, sin pasar por la bolsa
function corpMove(c, from, to, n, v) {
  const k = corpCtl(c);
  G.f[to].cr -= v;
  G.f[from].cr += v;
  c.sh[from] -= n;
  if (!c.sh[from]) delete c.sh[from];
  c.sh[to] = corpHas(c, to) + n;
  corpTurned(c, k);
  return true;
}
function corpAsk(id, i) {
  const c = corpId(id);
  if (corpAskWhy(c, i)) return false;
  const n = corpAskN(c, i),
    v = corpAskV(c, i, n);
  corpMove(c, i, 0, n, v);
  log(`Compras a ${empA(i)} ${n} acciones de ${c.n} por ${v} créditos.`, 'g');
  return true;
}
// oferta de una IA por acciones del jugador, si con ellas se acerca al control
function corpOffer(i) {
  const d = G.dip[i];
  if (!d.met || d.state !== 'paz') return null;
  for (const c of corpAll()) {
    const h = corpHas(c, i),
      m = corpHas(c, 0);
    if (h < 20 || h >= CORP_CTL || m < 8) continue;
    const n = Math.min(m, CORP_CTL - h, corpCapN(c, i)),
      v = Math.ceil(Math.min(c.px, corpVal(c) * 1.3) * n * 1.5);
    if (n >= 5 && G.f[i].cr >= v) return { c: c.id, n, v };
  }
  return null;
}
// al cambiar de manos se borran las órdenes de quien mandaba
function corpTurned(c, k) {
  const n = corpCtl(c);
  if (n === k) return;
  c.cut = [];
  c.fav = false;
  c.cT = 0;
  corpCalc();
  if (n === 0) {
    log(`Controlas ${c.n}: ya puedes darle órdenes.`, 'g');
    moment(`Te haces con el control de ${c.n}.`, 'g');
  } else if (k === 0) log(`Pierdes el control de ${c.n}.`, 'r');
  else if (n != null && corpIn(c, 0) && G.dip[n]?.met)
    log(`${EmpA(n)} ${vb(n, 'controla', 'controlan')} ahora ${c.n}, que tiene filiales en tus sistemas.`, 'r');
}
const corpIn = (c, o) => c.s.filter(x => x.o === o).length;
/* ---------- estado de cada filial ---------- */
const corpPath = (c, x) => {
  const out = [x.i];
  if (x.i === c.hq) return out;
  if (!isLanes()) return [x.i, c.hq];
  const pv = lanePrev(c.hq);
  let i = x.i,
    g = 0;
  while (i !== c.hq && g++ < 200) {
    i = pv[i];
    if (i == null || i < 0) return null;
    out.push(i);
  }
  return out;
};
function corpCalc() {
  const L = corpAll();
  if (!L.length) return;
  corpM.k = '';
  const at = new Map(),
    bad = new Set(),
    inc = G.f.map(f => (f.alive ? corpBase(f.id, 'com') : 0));
  for (const s of G.ships) {
    if (s.at == null || !(T[s.type].atk > 0)) continue;
    const i = P(s.at).sys;
    if (s.owner === PIR || s.owner === MAQ || s.owner === CRI) bad.add(i);
    if (!at.has(i)) at.set(i, new Set());
    at.get(i).add(s.owner);
  }
  for (const c of L) {
    c.prof = 0;
    for (const x of c.s) {
      x.o = sysOwnS(x.i);
      const w = (x.w = Math.max(0.35, Math.min(1.6, SECT[c.k].w(x.i)))),
        A = at.get(x.i),
        pt = corpPath(c, x);
      const blo = x.o >= 0 && A && !A.has(x.o) && [...A].some(o => hostile(o, x.o));
      x.st = (c.cut || []).includes(x.o) ? 'emb' : blo ? 'blo' : !pt || pt.some(i => bad.has(i)) ? 'cor' : 'ok';
      x.pr =
        x.st === 'emb' || x.st === 'blo'
          ? 0
          : w * (5 + CORP_G * (inc[x.o] || 0)) * Math.max(0.5, Math.min(1.8, SECT[c.k].m())) * (x.st === 'cor' ? 0.5 : 1);
      c.prof += x.pr;
    }
  }
  for (const f of G.f) f.cship = 1 - Math.min(0.12, corpTot(f.id).shp) + corpPen(f.id, 'ast');
}
// lo que un imperio deja de producir por los embargos que sufre en un sector
const corpPen = (o, k) => {
  let n = 0;
  for (const c of corpAll()) if (c.k === k && c.cut?.includes(o)) n += corpIn(c, o);
  return Math.min(CORP_CUTM, n * CORP_CUT);
};
// lo que da una filial a su anfitrión: la mitad con la ruta cortada, nada bloqueada o con embargo y un 50 % más si la compañía es suya
const corpYield = (c, x) => {
  const S = SECT[c.k],
    r = Object.keys(S.y)[0],
    m = x.st === 'cor' ? 0.5 : x.st === 'ok' ? 1 : 0;
  return { r, v: (S.y[r] + (r === 'shp' ? 0 : CORP_Y * corpBase(x.o, c.k))) * m * (corpCtl(c) === x.o ? 1.5 : 1) };
};
const natYield = (o, x) => {
  const r = Object.keys(SECT[x.k].y)[0];
  return { r, v: SECT[x.k].y[r] + (r === 'shp' ? 0 : CORP_Y * corpBase(o, x.k)) };
};
// todo lo que las compañías dan y quitan a un imperio por turno
function corpTot(o) {
  const t = { cr: 0, ore: 0, cry: 0, gas: 0, sci: 0, shp: 0, div: 0 };
  if (!G.f[o]?.alive) return t;
  for (const c of corpAll()) {
    t.div += corpDiv(c, o);
    for (const x of c.s)
      if (x.o === o) {
        const y = corpYield(c, x);
        t[y.r] += y.v;
      }
  }
  for (const x of G.f[o].nat || []) {
    const y = natYield(o, x);
    t[y.r] += y.v;
  }
  for (const k in SECT) {
    const q = k === 'ast' ? 0 : corpPen(o, k);
    if (q) t[Object.keys(SECT[k].y)[0]] -= q * corpBase(o, k);
  }
  return t;
}
const corpCr = o => {
  if (!corpOn() || !G.corp) return 0;
  const t = corpTot(o);
  return t.cr + t.div;
};
/* ---------- expansión ---------- */
const corpSite = c => 110 + 55 * c.s.length;
function corpWhere(c) {
  const k = corpCtl(c),
    hq = SY(c.hq),
    D = Math.hypot(W, H);
  let b = null,
    bv = 0.3;
  const used = new Map();
  for (const q of corpAll()) for (const x of q.s) used.set(x.i, (used.get(x.i) || 0) + 1);
  for (const S of G.sys) {
    const o = sysOwnS(S.id);
    if (o < 0 || !G.f[o].alive || c.s.some(x => x.i === S.id) || (used.get(S.id) || 0) >= 3) continue;
    if ((o === 0 && G.f[0].cdoor && k !== 0) || ((G.f[o].natT || 0) > G.turn && k !== o)) continue;
    if (c.cut?.includes(o) || (k != null && k !== o && hostile(k, o))) continue;
    const w = SECT[c.k].w(S.id);
    if (w < 0.25) continue;
    const v =
      Math.min(1.6, w) +
      (c.fav && k === o ? 2 : 0) -
      corpIn(c, o) * 0.2 -
      (dst(S, hq) / D) * 0.9 +
      corpH(G.opt.seed + '|fil|' + c.id + '|' + S.id) * 0.3;
    if (v > bv) {
      bv = v;
      b = S.id;
    }
  }
  return b;
}
function corpOpen(c, i) {
  c.s.push({ i, t: G.turn, o: sysOwnS(i) });
  if (sysOwnS(i) === 0) {
    const S = SY(i);
    log(`${c.n} abre una filial en ${S.name}.`, 'g', S.pl[0]);
  }
}
// si ya no tiene la sede la muda, y sin ninguna filial quiebra
function corpSeat(c) {
  if (!c.s.length) {
    c.off = G.turn;
    if (corpHas(c, 0)) log(`${c.n} quiebra: tus ${corpHas(c, 0)} acciones ya no valen nada.`, 'r');
    return;
  }
  if (!c.s.some(x => x.i === c.hq)) {
    c.hq = c.s.slice().sort((a, b) => (b.w || 0) - (a.w || 0))[0].i;
    c.px *= 0.8;
  }
}
function corpFound(id) {
  const [k, n, ceo] = CORPS[id],
    al = G.f.filter(f => f.alive),
    used = corpAll().map(c => c.hq);
  if (!al.length) return null;
  const hs = al
    .map(f => capitalOf(f.id))
    .filter(Boolean)
    .sort(
      (a, b) =>
        used.filter(i => i === a.sys).length - used.filter(i => i === b.sys).length ||
        corpH(G.opt.seed + '|sede|' + id + '|' + a.id) - corpH(G.opt.seed + '|sede|' + id + '|' + b.id),
    );
  if (!hs[0]) return null;
  const c = {
    id,
    k,
    n,
    ceo,
    col: SECT[k].col,
    hq: hs[0].sys,
    s: [],
    sh: {},
    cash: 40 + Math.round(corpH(G.opt.seed + '|caja|' + id) * 60),
    px: 0,
    h: [],
    prof: 0,
    cut: [],
    cT: 0,
    fav: false,
    off: 0,
  };
  c.s.push({ i: c.hq, t: G.turn, o: hs[0].owner });
  return c;
}
/* ---------- órdenes de quien la controla ---------- */
function corpWhy(c, a, i) {
  if (!c || corpCtl(c) !== 0) return `Necesitas ${CORP_CTL} acciones`;
  if (a === 'fav') return '';
  if (c.cut.includes(i)) return '';
  if (c.cT > G.turn) return `Espera ${c.cT - G.turn} t`;
  if (!G.f[i]?.alive || !G.dip[i]?.met) return 'No disponible';
  if (!corpIn(c, i)) return 'No tiene filiales suyas';
  return '';
}
function corpOrder(id, a, i) {
  const c = corpId(id);
  if (corpWhy(c, a, i)) return false;
  if (a === 'fav') {
    c.fav = !c.fav;
    return true;
  }
  if (c.cut.includes(i)) {
    c.cut = c.cut.filter(x => x !== i);
    log(`${c.n} vuelve a servir a ${empA(i)}.`);
    corpCalc();
    return true;
  }
  c.cut.push(i);
  c.cT = G.turn + CORP_WAIT;
  c.px *= 0.92;
  if (G.dip[i].state !== 'war') addMem(i, 'Le cortaste los suministros', -20, -8);
  log(`${c.n} corta el suministro a ${empA(i)}.`, 'g');
  corpCalc();
  return true;
}
const corpDoor = () => {
  G.f[0].cdoor = !G.f[0].cdoor;
  return true;
};
/* ---------- nacionalizar: te quedas la filial para siempre, pero las demás compañías se asustan ---------- */
const natCost = o => NAT_COH + 15 * (G.f[o].nat || []).length;
// filiales que se irían: la mitad de las de otras compañías, empezando por las que menos ganan (las sedes se quedan)
const natLeave = (c, sid, o) => {
  const L = [];
  for (const q of corpAll()) if (q !== c && corpCtl(q) !== o) for (const x of q.s) if (x.o === o && x.i !== q.hq) L.push([q, x]);
  return L.sort((a, b) => a[1].pr - b[1].pr).slice(0, Math.floor(L.length / 2));
};
function natWhy(c, sid, o = 0) {
  const x = c && c.s.find(q => q.i === sid);
  if (!x || sysOwnS(sid) !== o) return 'No disponible';
  if (corpCtl(c) === o) return 'Ya la controlas';
  if ((G.f[o].coh || 0) < natCost(o)) return `Cuesta ${natCost(o)} de cohesión`;
  return '';
}
function corpNat(id, sid, o = 0) {
  const c = corpId(id);
  if (natWhy(c, sid, o)) return false;
  const f = G.f[o],
    gone = natLeave(c, sid, o),
    k = corpCtl(c);
  f.coh -= natCost(o);
  (f.nat = f.nat || []).push({ i: sid, k: c.k });
  f.natT = G.turn + NAT_T;
  c.s = c.s.filter(x => x.i !== sid);
  c.px *= 0.8;
  for (const [q, x] of gone) {
    q.s = q.s.filter(y => y !== x);
    q.px *= 0.95;
  }
  for (const h in c.sh) {
    const i = o === 0 ? +h : +h === 0 ? o : 0;
    if (i > 0 && c.sh[h] >= 10 && G.dip[i]?.met)
      addMem(i, o === 0 ? 'Nacionalizaste su negocio' : 'Nacionalizaron tu negocio', +h === k ? -20 : -10, -4);
  }
  if (o === 0) {
    log(
      `Nacionalizas la filial de ${c.n} en ${SY(sid).name}. ${gone.length ? `Otras ${gone.length} filiales se marchan.` : 'Las demás compañías toman nota.'}`,
      gone.length ? 'r' : 'g',
      SY(sid).pl[0],
    );
    moment(`Nacionalizas la filial de ${c.n} en ${SY(sid).name}.`);
  } else if (corpHas(c, 0) >= 10 && G.dip[o]?.met)
    log(`${EmpA(o)} ${vb(o, 'nacionaliza', 'nacionalizan')} una filial de ${c.n}, de la que tienes acciones.`, 'r');
  corpSeat(c);
  corpCalc();
  return true;
}
/* ---------- IA: invierte lo que le sobra, vende si se arruina y corta el suministro a sus enemigos ---------- */
function corpAI(o) {
  const f = G.f[o],
    L = corpAll();
  if ((G.turn + o) % 4) return;
  if (f.cr < 60) {
    const c = L.filter(c => corpHas(c, o)).sort((a, b) => corpHas(b, o) - corpHas(a, o))[0];
    if (c) corpSell(c.id, Math.min(10, corpHas(c, o)), o);
    return;
  }
  const mer = RU(o) === 'grem' || f.gov?.authority === 'corp',
    cap = mer ? 62 : 52,
    sp = (f.cr - 170) * (mer ? 0.5 : 0.3);
  if (sp < 20) return;
  const hasC = L.some(c => corpCtl(c) === o);
  let b = null,
    bv = 0;
  for (const c of L) {
    const h = corpHas(c, o),
      lim = hasC && corpCtl(c) !== o && !mer ? 30 : cap;
    if (h >= lim || corpRoom(c, o) < 1) continue;
    const v = (corpVal(c) / c.px) * (1 + 0.25 * corpIn(c, o) + h / 40) + corpH(G.opt.seed + '|inv|' + o + '|' + c.id) * 0.5;
    if (v > bv) {
      bv = v;
      b = c;
    }
  }
  if (!b || corpVal(b) / b.px < 0.6) return;
  const n = Math.min(12, cap - corpHas(b, o), corpMax(b, sp, o));
  if (n > 0) corpBuy(b.id, n, o);
}
function corpBotCut(c, k) {
  const L = [];
  for (const f of G.f) if (f.id !== k && f.alive && hostile(k, f.id) && corpIn(c, f.id)) L.push(f.id);
  const was = c.cut || [];
  if (L.includes(0) && !was.includes(0))
    log(`${EmpA(k)} ${vb(k, 'ordena', 'ordenan')} a ${c.n} que te corte el suministro de ${SECT[c.k].cut}.`, 'r');
  else if (was.includes(0) && !L.includes(0)) log(`${c.n} vuelve a servir a tus sistemas.`, 'g');
  c.cut = L;
}
/* ---------- turno ---------- */
function corpStep() {
  const C = corpOf();
  if (!C) return 0;
  if (!C.l.length) {
    if (G.turn < C.at) return 0;
    const n = G.opt.size === 's' ? 4 : G.opt.size === 'l' ? 8 : 6;
    for (let i = 0; i < n; i++) {
      const c = corpFound(i);
      if (c) C.l.push(c);
    }
    corpCalc();
    for (const c of C.l) {
      c.px = corpVal(c);
      c.h = [c.px];
    }
    if (C.l.length && !isBot(0)) G.events.push({ k: 'corp_ini' });
    return 0;
  }
  C.l.forEach((c, i) => {
    if (c.off && G.turn >= c.off + 15) {
      const q = corpFound(c.id);
      if (q) {
        q.px = 2.6;
        q.h = [2.6];
        C.l[i] = q;
      }
    }
  });
  for (const c of corpAll()) {
    // las acciones de un imperio caído pasan a quien lo venció
    for (const o in c.sh)
      if (!G.f[o].alive) {
        const n = c.sh[o],
          h = G.f[o].hit,
          k = corpCtl(c);
        delete c.sh[o];
        if (h && G.f[h.o]?.alive && G.turn - h.t < 40) {
          c.sh[h.o] = corpHas(c, h.o) + n;
          if (h.o === 0) log(`Heredas ${n} acciones de ${c.n}.`, 'g');
        }
        corpTurned(c, k);
      }
    // sin dueño en el sistema, la filial cierra; si cae la sede, se muda a la mejor que quede
    const lost = c.s.filter(x => sysOwnS(x.i) < 0);
    if (lost.length) {
      c.s = c.s.filter(x => !lost.includes(x));
      c.px *= Math.pow(0.93, lost.length);
    }
    corpSeat(c);
    if (c.off) continue;
    const k = corpCtl(c);
    if (k != null && isBot(k)) corpBotCut(c, k);
    else if (k == null && c.cut.length) c.cut = [];
    // una IA con el suministro cortado mucho tiempo acaba nacionalizando esa filial
    const ce = {};
    for (const o of c.cut) {
      ce[o] = (c.ce?.[o] || 0) + 1;
      if (ce[o] >= 9 && isBot(o)) {
        ce[o] = 5;
        const x = c.s.find(q => sysOwnS(q.i) === o);
        if (x) corpNat(c.id, x.i, o);
      }
    }
    c.ce = ce;
  }
  for (const f of G.f) if (f.nat) f.nat = f.nat.filter(x => sysOwnS(x.i) === f.id);
  corpCalc();
  let inc = 0;
  for (const f of G.f) {
    if (!f.alive) continue;
    const t = corpTot(f.id),
      m = f.id ? DF() : { inc: 1, sci: 1 },
      g = t.cr * (f.id ? m.inc : 1) + t.div;
    f.cr = Math.max(0, f.cr + g);
    if (!f.id) inc = g;
    if (t.sci) f.rp = Math.max(0, f.rp + t.sci * (t.sci > 0 ? m.sci : 1));
    if (t.cry) f.cry = Math.max(0, (f.cry || 0) + t.cry);
    if (t.gas) f.gas = Math.max(0, (f.gas || 0) + t.gas);
    if (t.ore) {
      const h = capitalOf(f.id);
      if (h) h.ore = Math.max(0, h.ore + t.ore);
    }
  }
  for (const c of corpAll()) {
    c.cash = Math.min(3 * corpSite(c), c.cash + c.prof * (1 - CORP_DIV) + 3);
    if (c.s.length < CORP_MAX && c.cash >= corpSite(c) && (G.turn + c.id) % 3 === 0) {
      const i = corpWhere(c);
      if (i != null) {
        c.cash -= corpSite(c);
        corpOpen(c, i);
      }
    }
    c.px = Math.max(0.8, c.px + (corpVal(c) - c.px) * 0.12) * (1 + (corpH(G.opt.seed + '|bolsa|' + c.id + '|' + G.turn) - 0.5) * 0.05);
    c.h.push(+c.px.toFixed(2));
    if (c.h.length > 40) c.h.shift();
  }
  for (const f of G.f) if (f.alive && isBot(f.id)) corpAI(f.id);
  corpCalc();
  return inc;
}
Object.assign(EV, {
  corp_ini: {
    corp: 1,
    t: 'Abre la bolsa galáctica',
    d: () =>
      `Nacen ${corpAll().length} compañías que no obedecen a ningún imperio. Abrirán filiales donde vean negocio, también en tus sistemas, y sus acciones están a la venta. Quien reúna ${CORP_CTL} de las ${CORP_N} acciones de una mandará en ella.`,
    o: [
      {
        l: 'Ver las compañías',
        h: 'Mercado › Compañías',
        f: () => {
          if (typeof corpShow === 'function') corpShow();
          return 'Los primeros inversores ya están comprando.';
        },
      },
      { l: 'Ahora no', h: 'Puedes verlas en Mercado cuando quieras', f: () => 'La bolsa seguirá abierta.' },
    ],
  },
});
