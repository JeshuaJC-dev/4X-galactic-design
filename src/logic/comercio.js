/* ---------- red comercial: cada planeta envía su comercio a la capital o a la Lonja más cercana ---------- */
const TRADE_R = 340,
  TRADE_K = 0.05;
let laneCache = { lanes: null, prev: {} };
// árbol de caminos más cortos por rutas estelares desde un planeta (las rutas no cambian durante la partida)
function lanePrev(src) {
  if (laneCache.lanes !== G.lanes) laneCache = { lanes: G.lanes, prev: {} };
  if (laneCache.prev[src]) return laneCache.prev[src];
  const n = G.sys.length,
    dist = new Float64Array(n).fill(1e18),
    prev = new Int16Array(n).fill(-1),
    vis = new Uint8Array(n);
  dist[src] = 0;
  for (let it = 0; it < n; it++) {
    let u = -1,
      bd = 1e18;
    for (let i = 0; i < n; i++)
      if (!vis[i] && dist[i] < bd) {
        bd = dist[i];
        u = i;
      }
    if (u < 0) break;
    vis[u] = 1;
    for (const v of sysNeighbors(u)) {
      const w = wormOf(u) === v ? 30 : dst(SY(u), SY(v));
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        prev[v] = u;
      }
    }
  }
  return (laneCache.prev[src] = prev);
}
const capitalOf = o => G.planets.filter(p => p.owner === o).sort((a, b) => b.pop - a.pop)[0];
const tradeVal = p => p.pop * TRADE_K * pm(p, 'tax') * BP(p, 'trade') * (1 + 0.08 * TL(p.owner, 'bio')) * ubMul(p, 'tr');
function tradePartners(o) {
  if (o === 0) return G.dip.filter(d => d && d.trade && d.state === 'paz').length;
  return (
    (G.dip[o] && G.dip[o].trade && G.dip[o].state === 'paz' ? 1 : 0) +
    G.f.filter(x => x.id && x.id !== o && x.alive && getAid && getAid(o, x.id) && getAid(o, x.id).state === 'ali').length
  );
}
function segD(s, a, b) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    l = dx * dx + dy * dy || 1,
    t = Math.max(0, Math.min(1, ((s.x - a.x) * dx + (s.y - a.y) * dy) / l));
  return Math.hypot(a.x + t * dx - s.x, a.y + t * dy - s.y);
}
let tradeMemo = {};
function clearCaches() {
  tradeMemo = {};
  laneCache = { lanes: null, prev: {} };
}
function tradeNet(o) {
  const f = G.f[o];
  if (!f || !f.alive) return { routes: [], hubs: [], tot: 0, mult: 1, cut: 0 };
  // clave de caché en un solo recorrido (se consulta cientos de veces por turno a través de oreAvail)
  let nm = 0,
    ns = 0,
    nd = 0,
    sp = 0;
  for (const p of G.planets)
    if (p.owner === o) {
      nm++;
      sp += (p.spec ? p.spec.charCodeAt(0) : 0) + (p.ub ? p.ub.length * 13 : 0);
    }
  for (const s of G.ships) {
    if (s.dest != null) nd++;
    if (s.owner === o && T[s.type].fixed && s.mods && s.mods.includes('lon')) ns++;
  }
  const k = G.opt.seed + '|' + G.turn + '|' + o + '|' + G.ships.length + '|' + nm + '|' + ns + '|' + tradePartners(o) + '|' + sp + '|' + nd;
  if (!tradeMemo[o] || tradeMemo[o].k !== k) {
    const mine = G.planets.filter(p => p.owner === o),
      sts = G.ships.filter(s => s.owner === o && isSta(s) && s.mods.includes('lon'));
    const cap = capitalOf(o),
      hubs = [];
    if (cap) hubs.push({ p: cap, lon: sts.some(s => s.at === cap.id), v: 0 });
    for (const s of sts) if (!cap || s.at !== cap.id) hubs.push({ p: P(s.at), lon: true, v: 0 });
    const foes = G.ships.filter(s => T[s.type].atk > 0 && s.owner !== o && hostile(o, s.owner)),
      lanes = isLanes(),
      mult = 1 + 0.1 * tradePartners(o) * (RU(o) === 'dipl' ? 2 : 1) + (RU(o) === 'grem' ? 0.2 : 0),
      routes = [];
    const occ = new Set(foes.filter(s => s.at != null).map(s => s.at)),
      fly = foes.filter(s => s.at == null),
      blocked = q => occ.has(q.id);
    for (const p of mine) {
      const hb = hubs.filter(h => dst(h.p, p) <= TRADE_R).sort((a, b) => dst(a.p, p) - dst(b.p, p))[0];
      if (!hb) {
        routes.push({ src: p, hub: null, ids: null, v: tradeVal(p), cut: false, far: true });
        continue;
      }
      let ids = [p.id],
        mid = [];
      if (lanes && p.sys !== hb.p.sys) {
        const pv = lanePrev(hb.p.sys);
        if (pv[p.sys] < 0) {
          routes.push({ src: p, hub: null, ids: null, v: tradeVal(p), cut: false, far: true });
          continue;
        }
        for (let c = p.sys; c !== hb.p.sys;) {
          c = pv[c];
          if (c === hb.p.sys) ids.push(hb.p.id);
          else {
            mid.push(c);
            ids.push(SY(c).pl[0]);
          }
        }
      } else if (p !== hb.p) ids.push(hb.p.id);
      let cut = besieged(p) || blocked(p) || blocked(hb.p) || mid.some(c => SY(c).pl.some(i => occ.has(i)));
      if (!cut && !lanes && ids.length > 1) cut = foes.some(s => segD(s, p, hb.p) < 35);
      if (!cut && lanes) for (let i = 1; i < ids.length && !cut; i++) cut = fly.some(s => segD(s, P(ids[i - 1]), P(ids[i])) < 20);
      const v = tradeVal(p) * mult * (hb.lon ? 1.25 : 1);
      routes.push({ src: p, hub: hb, ids, v, cut });
      if (!cut) hb.v += v;
    }
    const ok = routes.filter(r => r.hub && !r.cut);
    tradeMemo[o] = { k, v: { routes, hubs, mult, tot: ok.reduce((a, r) => a + r.v, 0), cut: routes.filter(r => r.cut).length } };
  }
  return tradeMemo[o].v;
}
// el conjunto de planetas conectados se guarda junto al resultado de tradeNet: evita recorrer las rutas en cada consulta
const logNet = o => {
  const v = tradeNet(o);
  return v.net || (v.net = new Set(v.routes.filter(r => r.hub && !r.cut).map(r => r.src.id)));
};
const inLogNet = p => !!p && p.owner >= 0 && logNet(p.owner).has(p.id);
const logCap = o =>
  120 +
  TL(o, 'ing') * 45 +
  G.planets.filter(p => p.owner === o && hasUb(p, 'logistica')).length * 80 +
  G.ships.filter(s => s.owner === o && s.type === 'car' && (s.auto || s.route)).length * 140;
const logRem = o => Math.max(0, logCap(o) - ((G.f[o] && G.f[o].logUsed) || 0));
const logPool = p => {
  if (!inLogNet(p)) return 0;
  const net = logNet(p.owner);
  let t = 0;
  for (const q of G.planets) if (q !== p && q.ore > 0 && q.owner === p.owner && net.has(q.id)) t += Math.floor(q.ore);
  return t;
};
const oreAvail = p => {
  if (!inLogNet(p)) return p.ore;
  const pool = logPool(p);
  return p.ore + (pool > 0 ? Math.min(logRem(p.owner), pool) : 0);
};
function spendOre(p, amt) {
  if (amt <= 0) return true;
  const loc = Math.min(p.ore, amt);
  p.ore -= loc;
  let rem = amt - loc;
  if (rem > 0 && inLogNet(p)) {
    const f = G.f[p.owner],
      qs = G.planets.filter(q => q.owner === p.owner && q !== p && q.ore > 0 && inLogNet(q)).sort((a, b) => b.ore - a.ore);
    for (const q of qs) {
      if (rem <= 0) break;
      const d = Math.min(q.ore, rem, logRem(p.owner));
      if (d <= 0) continue;
      q.ore -= d;
      rem -= d;
      f.logUsed = (f.logUsed || 0) + d;
    }
  }
  return rem <= 0;
}
