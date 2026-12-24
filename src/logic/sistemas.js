/* ---------- sistemas estelares: cada estrella tiene de 1 a 4 cuerpos en órbita ---------- */
// heat: temperatura de la órbita interior; con el reparto de clases las temperaturas salen casi uniformes de 0 a 100
const STARS = {
  amarilla: { n: 'Enana amarilla', c: '#ffe39a', heat: 62, r: 1, w: 0.22 },
  naranja: { n: 'Enana naranja', c: '#ffb877', heat: 44, r: 0.9, w: 0.2 },
  roja: { n: 'Enana roja', c: '#ff8466', heat: 24, r: 0.78, w: 0.22 },
  blanca: { n: 'Estrella blanca', c: '#eef3ff', heat: 80, r: 1.1, w: 0.2 },
  azul: { n: 'Gigante azul', c: '#9cc2ff', heat: 96, r: 1.35, w: 0.16 },
};
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
// radios en unidades del mapa: primera órbita, separación entre órbitas y anillo de los puntos de salto
// SLK: velocidad dentro de un sistema respecto a la de hiperespacio
const ORB0 = 9,
  ORBD = 5.7,
  RJ = 30,
  SLK = 0.5;
const SY = id => G.sys[id];
const shSys = s => (s.at != null && P(s.at) ? P(s.at).sys : s.sys);
const sysKnown = sid => SY(sid).pl.some(id => G.known[id] || P(id).owner === 0);
const wormOf = sid => {
  if (!G || !G.worms || sid == null) return null;
  for (const [a, b] of G.worms) {
    if (a === sid) return b;
    if (b === sid) return a;
  }
  return null;
};
const wormPair = pid => {
  const p = P(pid),
    w = p ? wormOf(p.sys) : null;
  return w == null ? null : SY(w).pl[0];
};
const isLanes = () => !!(G && G.opt && G.opt.lanes === 'rutas' && G.lanes && G.lanes.length);
function jumpPt(a, b) {
  const A = SY(a),
    B = SY(b),
    dx = B.x - A.x,
    dy = B.y - A.y,
    l = Math.hypot(dx, dy);
  return l ? { x: A.x + (dx / l) * RJ, y: A.y + (dy / l) * RJ } : { x: A.x + RJ, y: A.y };
}
function wormPt(a) {
  const A = SY(a),
    an = A.wa || 0;
  return { x: A.x + Math.cos(an) * RJ * 0.62, y: A.y + Math.sin(an) * RJ * 0.62 };
}
// dueño de cada sistema: el del planeta más poblado; si no hay colonias, el de su estación
let sownC = { k: null, v: null },
  OWNV = 0;
function sysOwnS(sid) {
  if (sid == null || !G.sys) return -1;
  const k = G.turn + '|' + OWNV + '|' + G.ships.length + '|' + G.sys.length;
  if (sownC.k !== k) {
    const n = G.sys.length,
      v = new Array(n).fill(-1),
      bp = new Array(n).fill(-1),
      st = new Array(n).fill(-1);
    for (const p of G.planets)
      if (p.owner >= 0 && p.pop > bp[p.sys]) {
        bp[p.sys] = p.pop;
        v[p.sys] = p.owner;
      }
    for (const s of G.ships)
      if (T[s.type].fixed && s.owner >= 0 && s.at != null) {
        const q = P(s.at).sys;
        if (st[q] < 0) st[q] = s.owner;
      }
    for (let i = 0; i < n; i++) if (v[i] < 0) v[i] = st[i];
    sownC = { k, v };
  }
  return sownC.v[sid];
}
const sysHas = (sid, o) => SY(sid).pl.some(id => P(id).owner === o);
function genLanes(planets) {
  const n = planets.length,
    inT = new Uint8Array(n),
    edges = [],
    deg = new Uint8Array(n),
    has = new Set();
  const add = (a, b) => {
    const k = a < b ? a + '-' + b : b + '-' + a;
    if (a === b || has.has(k)) return;
    has.add(k);
    edges.push([Math.min(a, b), Math.max(a, b)]);
    deg[a]++;
    deg[b]++;
  };
  inT[0] = 1;
  for (let step = 1; step < n; step++) {
    let ba = -1,
      bb = -1,
      bd = 1e18;
    for (let i = 0; i < n; i++)
      if (inT[i])
        for (let j = 0; j < n; j++)
          if (!inT[j]) {
            const d = dst(planets[i], planets[j]);
            if (d < bd) {
              bd = d;
              ba = i;
              bb = j;
            }
          }
    if (bb < 0) break;
    inT[bb] = 1;
    add(ba, bb);
  }
  const avg = Math.sqrt((W * H) / n),
    lim = avg * 1.45;
  const cand = [];
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const d = dst(planets[i], planets[j]);
      if (d < lim && !has.has(i + '-' + j)) cand.push([d, i, j]);
    }
  cand.sort((a, b) => a[0] - b[0]);
  for (const [, a, b] of cand) if (deg[a] < 4 && deg[b] < 4 && edges.length < Math.round(n * 1.55)) add(a, b);
  return edges;
}
function sysOwner(p) {
  return p ? sysOwnS(p.sys) : -1;
}
function allied(a, b) {
  if (a < 0 || b < 0 || a === b) return false;
  if (a === 0) return !!(G.dip && G.dip[b] && (G.dip[b].ally || G.dip[b].vas));
  if (b === 0) return !!(G.dip && G.dip[a] && (G.dip[a].ally || G.dip[a].vas));
  return !!(typeof getAid === 'function' && getAid(a, b) && getAid(a, b).state === 'ali');
}
function openBorder(a, b) {
  if (allied(a, b)) return true;
  if (a === 0 && b > 0) return !!(G.dip && G.dip[b] && (G.dip[b].open || G.dip[b].def));
  if (b === 0 && a > 0) return !!(G.dip && G.dip[a] && (G.dip[a].open || G.dip[a].def));
  return false;
}
// las fronteras son por sistema: entrar exige que sea libre, propio, de un aliado/con fronteras abiertas o de un enemigo en guerra
function canEnterS(o, sid) {
  if (o == null || sid == null) return true;
  if (o === 0 && !sysKnown(sid)) return true;
  const so = sysOwnS(sid);
  if (so < 0 || so === o || sysHas(sid, o)) return true;
  return hostile(o, so) || openBorder(o, so);
}
function canTransitS(o, sid) {
  if (o == null || sid == null) return true;
  if (o === 0 && !sysKnown(sid)) return true;
  const so = sysOwnS(sid);
  if (so < 0 || so === o || sysHas(sid, o)) return true;
  return openBorder(o, so);
}
function canEnter(o, p) {
  return !p || canEnterS(o, p.sys);
}
function sysNeighbors(sid) {
  const out = [];
  for (const [a, b] of G.lanes || []) {
    if (a === sid) out.push(b);
    else if (b === sid) out.push(a);
  }
  const w = wormOf(sid);
  if (w != null && !out.includes(w)) out.push(w);
  return out;
}
// planetas del propio sistema y de los sistemas vecinos
function laneNeighbors(pid) {
  const p = P(pid),
    out = SY(p.sys).pl.filter(id => id !== pid);
  for (const n of sysNeighbors(p.sys)) out.push(...SY(n).pl);
  return out;
}
// ruta entre sistemas: sistemas que cruzar (sin el de salida), [] si es el mismo, null si no hay paso
function sysRoute(a, b, o) {
  if (a == null || b == null) return null;
  if (a === b) return [];
  if (o != null && !canEnterS(o, b)) return null;
  if (!isLanes()) return [b];
  const n = G.sys.length,
    dist = new Float64Array(n).fill(1e18),
    prev = new Int16Array(n).fill(-1),
    vis = new Uint8Array(n);
  dist[a] = 0;
  for (let it = 0; it < n; it++) {
    let u = -1,
      bd = 1e18;
    for (let i = 0; i < n; i++)
      if (!vis[i] && dist[i] < bd) {
        bd = dist[i];
        u = i;
      }
    if (u < 0 || u === b) break;
    vis[u] = 1;
    for (const v of sysNeighbors(u)) {
      if (o != null && v !== b && !canTransitS(o, v)) continue;
      const w = wormOf(u) === v ? 30 : dst(SY(u), SY(v));
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        prev[v] = u;
      }
    }
  }
  if (prev[b] < 0) return null;
  const path = [];
  for (let c = b; c !== a; c = prev[c]) path.push(c);
  return path.reverse();
}
// [destino] si se puede llegar, [] si ya está allí, null si no hay paso
function findPath(fromId, toId, o) {
  if (fromId === toId) return [];
  const tp = P(toId);
  if (o != null && !canEnter(o, tp)) return null;
  return sysRoute(P(fromId).sys, tp.sys, o) ? [toId] : null;
}
const startSys = s => {
  const q = shSys(s);
  return q != null ? q : s.hop;
};
function canReach(s, pid) {
  const tp = P(pid);
  if (!tp || !canEnter(s.owner, tp)) return false;
  const a = startSys(s);
  return a != null && !!sysRoute(a, tp.sys, s.owner);
}
function sendShipPath(s, tgId) {
  if (tgId == null || s.at === tgId) return false;
  if (!canReach(s, tgId)) return false;
  s.dest = tgId;
  s.goal = tgId;
  return true;
}
// coloca una nave en la órbita de un planeta (traslados instantáneos)
function placeAt(s, p) {
  s.x = p.x;
  s.y = p.y;
  s.at = p.id;
  s.sys = p.sys;
  s.hop = null;
  s.dest = null;
  s.goal = null;
  s.cap = null;
}
function expelBorder(a, b) {
  if (openBorder(a, b)) return;
  for (const s of G.ships) {
    if (isSta(s)) continue;
    const other = s.owner === a ? b : s.owner === b ? a : null;
    if (other == null) continue;
    if (s.dest != null && sysOwner(P(s.dest)) === other) {
      if (s.at != null) {
        s.dest = null;
        s.goal = null;
        s.cap = null;
      } else {
        const near = nearest(
          s,
          G.planets.filter(p => canEnter(s.owner, p)),
        );
        s.dest = near ? near.id : null;
        s.goal = s.dest;
        s.cap = null;
      }
    }
    if (s.goal != null && sysOwner(P(s.goal)) === other) s.goal = null;
    if (s.at != null && sysOwner(P(s.at)) === other) {
      const home = nearest(
        s,
        G.planets.filter(p => p.owner === s.owner),
      );
      if (home) placeAt(s, home);
    }
  }
}
function expelFrom(p, owner) {
  for (const s of G.ships) {
    if (isSta(s) || s.owner < 0 || s.owner === owner || s.at !== p.id) continue;
    if (hostile(s.owner, owner) || openBorder(s.owner, owner)) continue;
    const home = nearest(
      s,
      G.planets.filter(q => q.owner === s.owner),
    );
    if (home) placeAt(s, home);
  }
}
