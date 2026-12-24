/* ---------- gestor de flotas (solo del jugador) ----------
 G.flts[] {id,n,want:{clave:n},auto}: want es la composición deseada, con las claves de construcción ('cru', 'cru@3').
 Cada nave lleva s.fl (id de su flota) y s.jn mientras va de camino a reunirse con ella.
 Los encargos de los astilleros llevan la flota al final de la clave: 'cru@3#5'. */
const FLT_MAX = 20,
  FLT_WANT = 30;
const shKey = s => (s.ds && s.ds.tid != null && tplOf(s.owner, s.ds.tid) ? s.type + '@' + s.ds.tid : s.type);
const fltCan = s => s.owner === 0 && !s.fed && !isSta(s) && (T[s.type].atk > 0 || s.type === 'tro');
const fltKeyOk = k => BUILDABLE.includes(kType(k)) && (T[kType(k)].atk > 0 || kType(k) === 'tro');
const fltOf = id => (id == null ? null : (G.flts || []).find(f => f.id === id) || null);
const fltShips = f => G.ships.filter(s => s.fl === f.id && s.owner === 0);
const fltCount = ss =>
  ss.reduce((m, s) => {
    const k = shKey(s);
    m[k] = (m[k] || 0) + 1;
    return m;
  }, {});
const fltSum = m => Object.values(m).reduce((a, n) => a + n, 0);
const fltYards = () => G.planets.filter(p => p.owner === 0 && p.yard);
// grueso de la flota: el grupo de naves con más casco que está en el mismo sitio
function fltCore(f) {
  const g = new Map();
  for (const s of fltShips(f)) {
    if (s.jn) continue;
    const k = s.at != null ? 'p' + s.at : Math.round(s.x) + ',' + Math.round(s.y) + '|' + s.dest;
    if (!g.has(k)) g.set(k, []);
    g.get(k).push(s);
  }
  return [...g.values()].sort((a, b) => b.reduce((x, s) => x + s.mhp, 0) - a.reduce((x, s) => x + s.mhp, 0))[0] || [];
}
function fltQueued(f) {
  const m = {};
  for (const p of G.planets) if (p.owner === 0) for (const k of p.queue || []) if (kFlt(k) === f.id) m[kBase(k)] = (m[kBase(k)] || 0) + 1;
  return m;
}
// lo que falta para la composición deseada, sin contar lo que ya está encargado
function fltMiss(f) {
  const h = fltCount(fltShips(f)),
    q = fltQueued(f),
    m = {};
  for (const k in f.want) {
    const n = f.want[k] - (h[k] || 0) - (q[k] || 0);
    if (n > 0) m[k] = n;
  }
  return m;
}
// reparto de los encargos: el astillero más cercano a la flota, contando la cola que ya tiene
function fltPlan(f) {
  const m = fltMiss(f),
    L = fltCore(f)[0],
    ref = L || G.planets.filter(p => p.owner === 0).sort((a, b) => b.pop - a.pop)[0],
    ys = fltYards().filter(p => !besieged(p)),
    ld = {},
    r = [];
  if (!ref) return r;
  for (const k of Object.keys(m)
    .filter(k => unl(0, k))
    .sort((a, b) => T[kType(b)].hp - T[kType(a)].hp))
    for (let i = 0; i < m[k]; i++) {
      const y = ys
        .filter(p => (p.queue || []).length + (ld[p.id] || 0) < 8)
        .map(p => [p, Math.hypot(p.x - ref.x, p.y - ref.y) / 80 + (p.queue || []).length + (ld[p.id] || 0)])
        .sort((a, b) => a[1] - b[1])[0];
      if (!y) return r;
      ld[y[0].id] = (ld[y[0].id] || 0) + 1;
      r.push([y[0], k]);
    }
  return r;
}
function fltCost(pl) {
  const c = { cr: 0, ore: 0, cry: 0, gas: 0, mo: 0 };
  for (const [y, k] of pl) {
    const x = shipCost(y, k);
    for (const q in c) c[q] += x[q] || 0;
  }
  return c;
}
const fltDebt = () => G.planets.reduce((a, p) => a + (p.owner === 0 ? (p.queue || []).reduce((b, k) => b + shipCost(p, k).cr, 0) : 0), 0);
// encarga lo que falta; con «thrifty» (refuerzo automático) solo lo que se puede pagar sin tocar lo ya encargado
function fltReinf(f, thrifty) {
  let now = 0,
    q = 0,
    left = thrifty ? G.f[0].cr - fltDebt() : 0;
  for (const [y, k] of fltPlan(f)) {
    const t = k + '#' + f.id,
      c = shipCost(y, k);
    if (thrifty) {
      if (c.cr > left || !canAfford(y, c)) continue;
      left -= c.cr;
    }
    if (canBuildHere(y) && !(y.queue && y.queue.length) && canAfford(y, c)) {
      if (buildShip(y, t)) now++;
    } else if (queueShip(y, t)) q++;
  }
  if (now) fltJoin();
  return { now, q };
}
function fltCancel(f) {
  for (const p of G.planets) if (p.owner === 0 && p.queue) p.queue = p.queue.filter(k => kFlt(k) !== f.id);
}
/* reunión: los refuerzos van solos hasta la flota, pero nunca entran en un sistema enemigo */
function fltSafe(p) {
  const so = sysOwnS(p.sys);
  if (so > 0 && hostile(0, so)) return false;
  return !G.ships.some(
    s => s.owner !== 0 && T[s.type].atk > 0 && shSys(s) === p.sys && hostile(0, s.owner) && (typeof visS === 'undefined' || visS.has(s.id)),
  );
}
function fltEnter(s, L) {
  delete s.jn;
  s.grp = L.grp;
  s.hold = !!L.hold;
  s.auto = false;
  if (T[s.type].atk > 0) {
    if (L.post) s.post = L.post;
    else delete s.post;
  }
}
function fltJoin() {
  for (const f of G.flts || []) {
    let core = fltCore(f);
    const ss = fltShips(f).filter(s => s.jn);
    if (!ss.length) continue;
    if (!core.length) {
      delete ss[0].jn;
      ss[0].grp = G.gid = (G.gid || 0) + 1;
      core = [ss[0]];
    }
    const L = core[0],
      tg = L.dest ?? L.at;
    for (const s of ss) {
      if (!s.jn) continue;
      if (s.at != null && s.at === L.at) {
        if (L.dest != null) {
          if (!canReach(s, L.dest)) continue;
          s.dest = s.goal = L.dest;
          core.push(s);
          const cap = Math.min(...core.map(x => shSt(x).spd));
          for (const x of core) x.cap = cap;
        } else {
          s.dest = s.goal = s.cap = null;
        }
        fltEnter(s, L);
        continue;
      }
      if (tg == null) continue;
      const ok = fltSafe(P(tg)) && canReach(s, tg);
      if (ok) {
        if (s.dest !== tg) {
          s.dest = s.goal = tg;
          s.cap = null;
          s.hold = false;
        }
      } else if (s.at != null) {
        s.dest = s.goal = null;
      } else if (s.dest == null || !fltSafe(P(s.dest))) {
        const y = G.planets
          .filter(p => p.owner === 0 && canReach(s, p.id))
          .sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0];
        if (y) {
          s.dest = s.goal = y.id;
          s.cap = null;
        }
      }
    }
  }
}
/* órdenes del gestor */
const fltName = () => {
  let n = 1;
  while ((G.flts || []).some(f => f.n === n + '.ª Flota')) n++;
  return n + '.ª Flota';
};
function fltLeave(s) {
  const f = fltOf(s.fl);
  if (f) {
    const k = shKey(s);
    if (f.want[k] > 0 && !--f.want[k]) delete f.want[k];
  }
  delete s.fl;
  delete s.jn;
}
function fltNew(ss) {
  if (!G.flts) G.flts = [];
  if (G.flts.length >= FLT_MAX) return null;
  ss = (ss || []).filter(fltCan);
  const f = { id: (G.fltN = (G.fltN || 0) + 1), n: fltName(), want: {}, auto: false };
  for (const s of ss) {
    fltLeave(s);
    s.fl = f.id;
  }
  G.flts.push(f);
  const h = fltCount(ss);
  for (const k in h) if (fltKeyOk(k)) f.want[k] = h[k];
  const c = fltCore(f),
    g = (G.gid = (G.gid || 0) + 1);
  for (const s of ss)
    if (c.includes(s)) s.grp = g;
    else s.jn = true;
  fltPrune();
  fltJoin();
  return f;
}
function fltAdd(f, ss) {
  for (const s of ss.filter(s => fltCan(s) && s.fl !== f.id)) {
    fltLeave(s);
    s.fl = f.id;
    s.jn = true;
  }
  const h = fltCount(fltShips(f));
  for (const k in h) if (fltKeyOk(k)) f.want[k] = Math.max(f.want[k] || 0, h[k]);
  fltPrune();
  fltJoin();
}
function fltMerge(f, b) {
  if (!f || !b || f === b) return;
  for (const k in b.want) f.want[k] = Math.min(FLT_WANT, (f.want[k] || 0) + b.want[k]);
  for (const p of G.planets) if (p.owner === 0 && p.queue) p.queue = p.queue.map(k => (kFlt(k) === b.id ? kBase(k) + '#' + f.id : k));
  const ss = fltShips(b);
  if (!fltCore(f).length) {
    for (const s of ss) s.fl = f.id;
  } else
    for (const s of ss) {
      s.fl = f.id;
      s.jn = true;
    }
  G.flts = G.flts.filter(x => x !== b);
  fltJoin();
}
// saca n naves de cada clase del grueso (primero las menos dañadas) y crea con ellas otra flota
function fltSplit(f, n) {
  const c = fltCore(f),
    out = [];
  for (const k in n)
    out.push(
      ...c
        .filter(s => shKey(s) === k)
        .sort((a, b) => b.hp / b.mhp - a.hp / a.mhp)
        .slice(0, n[k]),
    );
  return out.length && out.length < fltShips(f).length ? fltNew(out) : null;
}
function fltWant(f, k, d) {
  if (!fltKeyOk(k) || (d > 0 && !unl(0, k))) return;
  const n = Math.max(0, Math.min(FLT_WANT, (f.want[k] || 0) + d));
  if (n) f.want[k] = n;
  else delete f.want[k];
  let ex = (fltQueued(f)[k] || 0) + (fltCount(fltShips(f))[k] || 0) - n;
  for (const p of G.planets)
    if (p.owner === 0 && p.queue)
      for (let i = p.queue.length - 1; i >= 0 && ex > 0; i--)
        if (p.queue[i] === k + '#' + f.id) {
          p.queue.splice(i, 1);
          ex--;
        }
}
function fltDrop(f) {
  fltCancel(f);
  for (const s of fltShips(f)) {
    delete s.fl;
    delete s.jn;
  }
  G.flts = G.flts.filter(x => x !== f);
}
// una flota sin naves ni composición no sirve de nada (salvo la que se acaba de crear vacía, f.nw)
function fltPrune() {
  G.flts = (G.flts || []).filter(f => f.nw || fltSum(f.want) || fltShips(f).length);
}
const fltStray = f => {
  const c = fltCore(f);
  return fltShips(f).filter(s => !s.jn && !c.includes(s));
};
function fltRally(f) {
  for (const s of fltStray(f)) s.jn = true;
  fltJoin();
}
const fltHull = ss => (ss.length ? ss.reduce((a, s) => a + s.hp, 0) / ss.reduce((a, s) => a + s.mhp, 0) : 1);
// planeta propio más cercano donde reparar: mejor con astillero
function fltDock(f) {
  const L = fltCore(f)[0];
  if (!L) return null;
  const d = p => Math.hypot(p.x - L.x, p.y - L.y) * (p.yard ? 1 : 2.5);
  return (
    G.planets.filter(p => p.owner === 0 && !besieged(p) && (p.id === L.at || canReach(L, p.id))).sort((a, b) => d(a) - d(b))[0] || null
  );
}
/* turno: antes de mover se reúnen; después se cuentan las bajas y se encargan los refuerzos automáticos */
let FLB = null;
function fltPre() {
  if (!G.flts || !G.flts.length) {
    FLB = null;
    return;
  }
  for (const f of G.flts) delete f.nw;
  fltPrune();
  fltJoin();
  FLB = new Map(G.flts.map(f => [f.id, fltShips(f).map(s => s.id)]));
}
function fltPost() {
  if (!G.flts || !G.flts.length) return;
  const al = new Set(G.ships.filter(s => s.owner === 0).map(s => s.id));
  for (const f of G.flts) {
    const lost = ((FLB && FLB.get(f.id)) || []).filter(i => !al.has(i)).length,
      n = fltShips(f).length;
    if (lost && !n) {
      f.auto = false;
      log(`${tr(f.n)}: flota destruida.`, 'r');
      pushNotif('war', 'ship', tr(f.n), 'Flota destruida', { v: 'flt', flt: f.id });
    } else if (lost) {
      log(`${tr(f.n)}: ${lost} nave${lost > 1 ? 's' : ''} perdida${lost > 1 ? 's' : ''}.`, 'r');
      pushNotif('war', 'ship', tr(f.n), lost > 1 ? `${lost} naves perdidas` : '1 nave perdida', { v: 'flt', flt: f.id });
    }
    if (f.auto) fltReinf(f, true);
  }
  FLB = null;
  fltPrune();
  fltJoin();
}
