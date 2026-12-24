/* ---------- plantillas de naves de guerra: casco con ranuras de armas, defensas y auxiliares ---------- */
// cada imperio guarda sus diseños en f.tpls [{id,n,h,w:[],d:[],a:[]}]; cada nave guarda una copia en s.ds
const HULLS = {
  fra: { w: 2, d: 1, a: 1, k: 0.6 },
  cru: { w: 3, d: 2, a: 1, k: 1 },
  des: { w: 4, d: 3, a: 2, k: 1.4 },
  aco: { w: 6, d: 4, a: 2, k: 2.2 },
};
const COMP = {
  laser: { s: 'w', n: 'Láser', m: 1, d: 'Fuerte contra Blindaje (+25 %), débil contra Escudos (−15 %).' },
  cinetica: { s: 'w', n: 'Cañón cinético', m: 1, d: 'Fuerte contra Escudos (+25 %), débil contra Blindaje (−15 %).' },
  misil: { s: 'w', n: 'Misiles', m: 1, d: '+20 % contra Escudos, Blindaje y Placas; −30 % contra Punto de defensa.' },
  lanza: {
    s: 'w',
    n: 'Lanza de partículas',
    m: 1.4,
    c: { cr: 30, ore: 10, cry: 6 },
    req: { fis: 4 },
    d: '+40 % de daño en su ranura, sin afinidades. Cuesta cristal.',
  },
  escudo: { s: 'd', n: 'Escudos', m: 1, d: 'Resiste el Láser (−15 %), débil a lo Cinético (+25 %).' },
  blindaje: { s: 'd', n: 'Blindaje', m: 1, d: 'Resiste lo Cinético (−15 %), débil al Láser (+25 %).' },
  punto: { s: 'd', n: 'Punto de defensa', m: 1, d: 'Intercepta Misiles (−30 %); neutro ante lo demás.' },
  placas: {
    s: 'd',
    n: 'Placas pesadas',
    m: 1.35,
    c: { cr: 15, ore: 25 },
    req: { ing: 3 },
    spd: -0.04,
    d: '+35 % de casco en su ranura y −4 % de velocidad. Sin afinidades.',
  },
  motor: { s: 'a', n: 'Motor de fusión', c: { cr: 20, ore: 10 }, d: '+15 % de velocidad.' },
  sensor: { s: 'a', n: 'Sensores de largo alcance', c: { cr: 15, ore: 5 }, d: '+50 % de alcance de sensores.' },
  tiro: { s: 'a', n: 'Ordenador de tiro', c: { cr: 25, ore: 10 }, req: { fis: 2 }, d: '+10 % de daño.' },
  nano: {
    s: 'a',
    n: 'Nanorreparadores',
    c: { cr: 25, ore: 10 },
    req: { ing: 2 },
    d: 'Repara un 10 % del casco por turno en cualquier lugar.',
  },
  // piezas del árbol de ciencia (tec); x multiplica los datos de la nave si va en un hueco auxiliar
  foton: {
    s: 'w',
    n: 'Lanza de fotones',
    m: 1.25,
    c: { cr: 25, ore: 10, cry: 5 },
    tec: 'fis_16',
    d: '+25 % de daño en su ranura y otro +25 % contra Blindaje. Sin puntos débiles.',
  },
  singular: {
    s: 'w',
    n: 'Cañón de singularidad',
    m: 1.7,
    c: { cr: 50, ore: 20, cry: 10 },
    tec: 'fis_21',
    spd: -0.03,
    d: '+70 % de daño en su ranura, sin afinidades. −3 % de velocidad.',
  },
  fase: {
    s: 'd',
    n: 'Escudo de fase',
    m: 1.2,
    c: { cr: 25, ore: 10, cry: 5 },
    tec: 'fis_17',
    d: '+20 % de casco en su ranura. Resiste el Láser (−15 %) y no teme lo Cinético.',
  },
  regen: {
    s: 'd',
    n: 'Blindaje regenerativo',
    m: 1.2,
    c: { cr: 25, ore: 20 },
    tec: 'ing_17',
    d: '+20 % de casco en su ranura. Resiste lo Cinético (−15 %) y la nave repara un 6 % por turno en cualquier lugar.',
  },
  reactor: {
    s: 'a',
    n: 'Reactor de helio',
    c: { cr: 20, ore: 10 },
    tec: 'fis_7',
    x: { atk: 1.06, spd: 1.08 },
    d: '+6 % de daño y +8 % de velocidad.',
  },
  curva: { s: 'a', n: 'Motor de curvatura', c: { cr: 30, ore: 10, cry: 3 }, tec: 'fis_13', x: { spd: 1.35 }, d: '+35 % de velocidad.' },
  celdas: { s: 'a', n: 'Casco celular', c: { cr: 25, ore: 25 }, tec: 'ing_12', x: { hp: 1.15 }, d: '+15 % de casco.' },
};
const DSG_MAX = 12;
const compOk = (o, k) =>
  !!COMP[k] && (!COMP[k].tec || hasSci(o, COMP[k].tec)) && Object.entries(COMP[k].req || {}).every(([b, l]) => TL(o, b) >= l);
const isWarHull = t => !!HULLS[t];
// diseño estándar: todas las armas y defensas siguen la doctrina táctica del imperio
function stdDesign(o, h) {
  const lo = loadoutOf(o),
    H = HULLS[h];
  return { n: T[h].n + ' estándar', h, w: Array(H.w).fill(lo.w), d: Array(H.d).fill(lo.d), a: Array(H.a).fill(null) };
}
const tplOf = (o, id) => (id == null || o < 0 || !G.f[o] ? null : (G.f[o].tpls || []).find(t => t.id === +id) || null);
// modificadores de un diseño sobre el casco base
function dsgMods(ds) {
  if (!ds || !HULLS[ds.h]) return null;
  const r = { atk: 1, hp: 1, spd: 1, scan: 1, nano: false };
  const w = ds.w || [],
    d = ds.d || [],
    a = (ds.a || []).filter(Boolean);
  if (w.length) r.atk = w.reduce((s, k) => s + ((COMP[k] || {}).m || 1), 0) / w.length;
  if (d.length) r.hp = d.reduce((s, k) => s + ((COMP[k] || {}).m || 1), 0) / d.length;
  r.spd = Math.max(0.5, 1 + [...d, ...w].reduce((s, k) => s + ((COMP[k] || {}).spd || 0), 0));
  for (const k of a) {
    if (k === 'motor') r.spd *= 1.15;
    if (k === 'sensor') r.scan *= 1.5;
    if (k === 'tiro') r.atk *= 1.1;
    if (k === 'nano') r.nano = true;
    const x = COMP[k]?.x;
    if (x) for (const q in x) r[q] *= x[q];
  }
  return r;
}
function dsgCost(ds) {
  const c = { cr: 0, ore: 0, cry: 0 };
  if (!ds || !HULLS[ds.h]) return c;
  const k = HULLS[ds.h].k;
  for (const x of [...(ds.w || []), ...(ds.d || []), ...(ds.a || [])]) {
    const cc = x && COMP[x] && COMP[x].c;
    if (cc) {
      c.cr += (cc.cr || 0) * k;
      c.ore += (cc.ore || 0) * k;
      c.cry += (cc.cry || 0) * k;
    }
  }
  return c;
}
const dsgReqOk = (o, ds) => !ds || [...(ds.w || []), ...(ds.d || []), ...(ds.a || [])].every(k => !k || compOk(o, k));
// clave de construcción: 'cru' (estándar) o 'cru@3' (plantilla 3)
// en la cola puede llevar al final la flota que la encargó: 'cru@3#5' (ver flotas.js)
const kBase = k => String(k).split('#')[0],
  kFlt = k => {
    const i = String(k).split('#')[1];
    return i == null ? null : +i;
  };
const kType = k => String(k).split(/[@#]/)[0];
const kTid = k => kBase(k).split('@')[1];
const kTpl = (o, k) => {
  const i = kTid(k);
  return i == null ? null : tplOf(o, i);
};
const kName = (o, k) => {
  const t = kTpl(o, k);
  return t ? t.n : T[kType(k)].n;
};
function saveTpl(o, t) {
  const f = G.f[o];
  if (!f.tpls) f.tpls = [];
  const H = HULLS[t.h];
  if (!H) return null;
  const fit = (arr, n, s, def) =>
    Array.from({ length: n }, (_, i) => {
      const k = arr && arr[i];
      return k && COMP[k] && COMP[k].s === s ? k : def;
    });
  const lo = loadoutOf(o),
    c = {
      n:
        String(t.n || T[t.h].n)
          .trim()
          .slice(0, 28) || T[t.h].n,
      h: t.h,
      w: fit(t.w, H.w, 'w', lo.w),
      d: fit(t.d, H.d, 'd', lo.d),
      a: fit(t.a, H.a, 'a', null),
    };
  if (t.id != null) {
    const ex = f.tpls.find(x => x.id === t.id);
    if (ex) {
      Object.assign(ex, c);
      return ex;
    }
  }
  if (f.tpls.length >= DSG_MAX) return null;
  f.tplN = (f.tplN || 0) + 1;
  const nt = Object.assign({ id: f.tplN }, c);
  f.tpls.push(nt);
  return nt;
}
// plantillas de la IA: aprovechan las piezas que ha descubierto (una por casco, con el nombre de la clase)
function botTpls(o) {
  const f = G.f[o];
  if (!isBot(o) || (!f.tpls && !Object.values(COMP).some(c => c.tec && hasSci(o, c.tec)))) return;
  const lo = loadoutOf(o),
    ok = l => l.find(k => compOk(o, k));
  for (const h of Object.keys(HULLS)) {
    const H = HULLS[h],
      w = ok(['singular', 'foton']),
      d = ok(['regen', 'fase']),
      a = ['celdas', 'reactor', 'tiro', 'nano'].filter(k => compOk(o, k));
    if (!w && !d && !a.some(k => COMP[k].tec)) continue;
    const ex = (f.tpls || []).find(t => t.h === h);
    saveTpl(o, {
      id: ex ? ex.id : null,
      n: T[h].n,
      h,
      w: Array.from({ length: H.w }, (_, i) => (w && i % 2 === 0 ? w : lo.w)),
      d: Array.from({ length: H.d }, (_, i) => (d && i % 2 === 0 ? d : lo.d)),
      a: a.slice(0, H.a),
    });
  }
}
function delTpl(o, id) {
  const f = G.f[o];
  if (!f.tpls) return;
  f.tpls = f.tpls.filter(t => t.id !== id);
  for (const p of G.planets) if (p.owner === o && p.queue) p.queue = p.queue.filter(k => kTid(k) != String(id));
  for (const p of G.planets)
    if (p.owner === o && p.lastShip && String(p.lastShip).split('@')[1] == String(id)) p.lastShip = kType(p.lastShip);
  if (o === 0)
    for (const x of G.flts || [])
      for (const k of Object.keys(x.want))
        if (kTid(k) == String(id)) {
          const b = kType(k);
          x.want[b] = (x.want[b] || 0) + x.want[k];
          delete x.want[k];
        }
}
const dsSame = (a, b) => JSON.stringify([a.h, a.w, a.d, a.a]) === JSON.stringify([b.h, b.w, b.d, b.a]);
// la nave usa un diseño antiguo de una plantilla que has cambiado
function dsOld(s) {
  if (!s.ds || s.ds.tid == null) return false;
  const t = tplOf(s.owner, s.ds.tid);
  return !!t && !dsSame(t, s.ds);
}
const snapDs = t => (t ? { tid: t.id, n: t.n, h: t.h, w: t.w.slice(), d: t.d.slice(), a: t.a.slice() } : null);
// reparto de tipos de arma y de defensa de un bando (ponderado por ataque y casco)
function mixOf(ships, o, kind, extra) {
  const m = {};
  let tot = 0;
  const lo = loadoutOf(o);
  for (const s of ships) {
    const wgt = kind === 'w' ? shSt(s).atk : Math.max(1, s.hp);
    if (!wgt) continue;
    const arr = s.ds && s.ds[kind] && s.ds[kind].length ? s.ds[kind] : [lo[kind]];
    const sm = arr.reduce((a, k) => a + (kind === 'w' ? (COMP[k] || {}).m || 1 : 1), 0);
    for (const k of arr) {
      const v = (wgt * (kind === 'w' ? (COMP[k] || {}).m || 1 : 1)) / sm;
      m[k] = (m[k] || 0) + v;
      tot += v;
    }
  }
  if (extra) {
    m[lo[kind]] = (m[lo[kind]] || 0) + extra;
    tot += extra;
  }
  if (!tot) return { [lo[kind]]: 1 };
  for (const k in m) m[k] /= tot;
  return m;
}
function wdMult(w, d) {
  if (w === 'foton') return d === 'blindaje' ? 1.25 : d === 'fase' ? 0.9 : 1;
  if (d === 'fase') return w === 'laser' ? 0.85 : w === 'misil' ? 1.2 : 1;
  if (d === 'regen') return w === 'cinetica' ? 0.85 : w === 'laser' ? 1.1 : w === 'misil' ? 1.2 : 1;
  if (w === 'laser') return d === 'blindaje' ? 1.25 : d === 'escudo' ? 0.85 : 1;
  if (w === 'cinetica') return d === 'escudo' ? 1.25 : d === 'blindaje' ? 0.85 : 1;
  if (w === 'misil') return d === 'punto' ? 0.7 : 1.2;
  return 1;
}
function mixMult(wm, dm) {
  let r = 0;
  for (const w in wm) for (const d in dm) r += wm[w] * dm[d] * wdMult(w, d);
  return r || 1;
}
