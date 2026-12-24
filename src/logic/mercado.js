// importar mineral a un planeta propio, a precio fijo
const ORE_P = 3,
  ORE_LOT = 100,
  DEEP_MINE = 0.3;
const CRY_P = 10,
  CRY_COL = 5,
  CRY_MINE = 0.05,
  GAS_P = 16,
  GAS_COL = 4,
  GAS_MINE = 0.04,
  MO_P = 28,
  MO_MINE = 0.025,
  MKT_MAX = { ore: 500, cry: 100, gas: 80, mo: 50 };
const oreProd = p => {
  const m = mineRate(p) * (besieged(p) ? 0.5 : 1),
    raw = m * 0.6,
    fv = Math.min(p.dOre, raw);
  return fv + (raw - fv) * DEEP_MINE;
};
function mktEnsure() {
  if (!G.market) G.market = { offer: null, next: 18, oreP: ORE_P, cryP: CRY_P, gasP: GAS_P, moP: MO_P };
  if (G.market.oreP == null) G.market.oreP = ORE_P;
  if (G.market.cryP == null) G.market.cryP = CRY_P;
  if (G.market.gasP == null) G.market.gasP = GAS_P;
  if (G.market.moP == null) G.market.moP = MO_P;
  return G.market;
}
function mktPrice(k, sell, o = 0) {
  const m = mktEnsure(),
    base = k === 'cry' ? m.cryP : k === 'gas' ? m.gasP : k === 'mo' ? m.moP : m.oreP,
    gr = (RU(o) === 'grem' ? (sell ? 1.15 : 0.85) : 1) * (!sell && (G.f[o]?.natT || 0) > G.turn ? NAT_MK : 1);
  return Math.max(0.5, Math.round(base * (sell ? 0.75 : 1) * gr * 10) / 10);
}
function mktBuy(k, n, pid, o = 0) {
  if (n <= 0 || o < 0 || !G.f[o]) return false;
  const m = mktEnsure(),
    pr = mktPrice(k, false, o),
    cost = Math.round(n * pr),
    f = G.f[o],
    imp = isBot(o) ? 0.6 : 1;
  if (f.cr < cost) return false;
  if (k === 'ore') {
    const p = pid != null ? P(pid) : G.planets.filter(x => x.owner === o).sort((a, b) => b.pop - a.pop)[0];
    if (!p || p.owner !== o) return false;
    f.cr -= cost;
    p.ore += n;
    m.oreP = Math.min(6.5, +(m.oreP + n * 0.004 * imp).toFixed(3));
    return true;
  }
  if (k === 'cry') {
    f.cr -= cost;
    f.cry = (f.cry || 0) + n;
    m.cryP = Math.min(22, +(m.cryP + n * 0.05 * imp).toFixed(3));
    return true;
  }
  if (k === 'gas') {
    f.cr -= cost;
    f.gas = (f.gas || 0) + n;
    m.gasP = Math.min(34, +(m.gasP + n * 0.08 * imp).toFixed(3));
    return true;
  }
  if (k === 'mo') {
    f.cr -= cost;
    f.mo = (f.mo || 0) + n;
    m.moP = Math.min(60, +(m.moP + n * 0.14 * imp).toFixed(3));
    return true;
  }
  return false;
}
function mktSell(k, n, pid, o = 0) {
  if (n <= 0 || o < 0 || !G.f[o]) return false;
  const m = mktEnsure(),
    pr = mktPrice(k, true, o),
    f = G.f[o],
    imp = isBot(o) ? 0.6 : 1;
  if (k === 'ore') {
    const p = pid != null ? P(pid) : G.planets.filter(x => x.owner === o).sort((a, b) => b.ore - a.ore)[0];
    if (!p || p.owner !== o || p.ore < n) return false;
    const gain = Math.round(n * pr);
    p.ore -= n;
    f.cr += gain;
    m.oreP = Math.max(1.8, +(m.oreP - n * 0.004 * imp).toFixed(3));
    return gain;
  }
  if (k === 'cry') {
    if ((f.cry || 0) < n) return false;
    const gain = Math.round(n * pr);
    f.cry -= n;
    f.cr += gain;
    m.cryP = Math.max(5, +(m.cryP - n * 0.05 * imp).toFixed(3));
    return gain;
  }
  if (k === 'gas') {
    if ((f.gas || 0) < n) return false;
    const gain = Math.round(n * pr);
    f.gas -= n;
    f.cr += gain;
    m.gasP = Math.max(8, +(m.gasP - n * 0.08 * imp).toFixed(3));
    return gain;
  }
  if (k === 'mo') {
    if ((f.mo || 0) < n) return false;
    const gain = Math.round(n * pr);
    f.mo -= n;
    f.cr += gain;
    m.moP = Math.max(14, +(m.moP - n * 0.14 * imp).toFixed(3));
    return gain;
  }
  return false;
}
function buyCry(o, n) {
  return mktBuy('cry', n, null, o);
}
function buyGas(o, n) {
  return mktBuy('gas', n, null, o);
}
function buyMo(o, n) {
  return mktBuy('mo', n, null, o);
}
const cryRate = o =>
  G.planets.filter(p => p.owner === o && p.dCry > 0).reduce((a, p) => a + Math.min(p.dCry, mineRate(p) * CRY_MINE), 0) *
    (RU(o) === 'cri' ? 2 : 1) +
  G.ships
    .filter(s => s.owner === o && isSta(s) && (s.mods || []).includes('col'))
    .reduce((a, s) => {
      const p = P(s.at);
      return a + (p && p.dCry > 0 ? Math.min(p.dCry, CRY_COL) : 0);
    }, 0);
const gasRate = o =>
  G.planets.filter(p => p.owner === o && p.dGas > 0).reduce((a, p) => a + Math.min(p.dGas, mineRate(p) * GAS_MINE), 0) +
  G.ships
    .filter(s => s.owner === o && isSta(s) && (s.mods || []).includes('col'))
    .reduce((a, s) => {
      const p = P(s.at);
      return a + (p && p.dGas > 0 ? Math.min(p.dGas, GAS_COL) : 0);
    }, 0);
const moRate = o => G.planets.filter(p => p.owner === o && p.dMo > 0).reduce((a, p) => a + Math.min(p.dMo, mineRate(p) * MO_MINE), 0);
function buyOre(p, n) {
  return p && p.owner >= 0 ? mktBuy('ore', n, p.id, p.owner) : false;
}
const GOV_RES = [100, 300, 600, 1200];
const MKT_RES = {
  ore: { n: 'Mineral', b: ORE_P, qs: [25, 50, 100, 200], ls: [1.8, 2.2, 2.8, 3.6, 4.5], ss: [150, 400, 900, 1800] },
  cry: { n: 'Cristal', b: CRY_P, qs: [3, 5, 12, 25], ls: [6.5, 8, 10, 13, 17], ss: [20, 50, 100, 180] },
  gas: { n: 'Gas exótico', b: GAS_P, qs: [3, 5, 10, 20], ls: [10, 13, 16, 20, 26], ss: [15, 40, 80, 150] },
  mo: { n: 'Materia oscura', b: MO_P, qs: [1, 3, 6, 12], ls: [18, 22, 28, 35, 45], ss: [10, 25, 50, 90] },
};
function ensureMktAuto(f) {
  if (!f) return {};
  if (!f.mktAuto) f.mktAuto = {};
  const defs = {
    ore: { dir: '', qty: 50, lim: 2.2, stk: 400 },
    cry: { dir: '', qty: 5, lim: 13, stk: 80 },
    gas: { dir: '', qty: 5, lim: 20, stk: 60 },
    mo: { dir: '', qty: 3, lim: 35, stk: 35 },
  };
  for (const [k, d] of Object.entries(defs)) {
    if (!f.mktAuto[k]) f.mktAuto[k] = Object.assign({ st: '', last: 0, cr: 0 }, d);
    else {
      const a = f.mktAuto[k];
      if (a.dir == null) a.dir = '';
      if (!(a.qty > 0)) a.qty = d.qty;
      if (a.lim == null) a.lim = d.lim;
      if (a.stk == null) a.stk = d.stk;
    }
  }
  return f.mktAuto;
}
function empStock(o, k) {
  if (k !== 'ore') return G.f[o][k] || 0;
  const ps = G.planets.filter(p => p.owner === o),
    net = ps.filter(p => inLogNet(p));
  return (net.length ? net : ps).reduce((a, p) => a + p.ore, 0);
}
function estMktAuto(o = 0) {
  const f = G && G.f[o];
  if (!f) return 0;
  const ma = ensureMktAuto(f),
    res = f.govRes ?? 300;
  let cr = f.cr,
    net = 0;
  for (const k of Object.keys(MKT_RES)) {
    const a = ma[k];
    if (!a || a.dir !== 'sell') continue;
    const pr = mktPrice(k, true);
    if (a.lim > 0 && pr < a.lim) continue;
    const av = Math.floor(empStock(o, k) - (a.stk || 0));
    if (av <= 0) continue;
    const n = Math.min(a.qty, av, MKT_MAX[k]);
    const g = Math.round(n * pr);
    cr += g;
    net += g;
  }
  for (const k of Object.keys(MKT_RES)) {
    const a = ma[k];
    if (!a || a.dir !== 'buy') continue;
    const pr = mktPrice(k, false);
    if (a.lim > 0 && pr > a.lim) continue;
    const cur = empStock(o, k);
    if (a.stk > 0 && cur >= a.stk) continue;
    const aff = Math.floor(Math.max(0, cr - res) / pr);
    if (aff <= 0) continue;
    const need = a.stk > 0 ? Math.max(0, Math.ceil(a.stk - cur)) : a.qty,
      n = Math.min(a.qty, need, aff, MKT_MAX[k]);
    const c = Math.round(n * pr);
    cr -= c;
    net -= c;
  }
  return net;
}
function stepAutoMarket(o = 0) {
  const f = G && G.f[o];
  if (!f || !f.alive) return 0;
  const ma = ensureMktAuto(f),
    res = f.govRes ?? 300;
  let net = 0;
  for (const k of Object.keys(MKT_RES)) {
    const a = ma[k];
    if (!a || !a.dir) {
      if (a) {
        a.st = '';
        a.last = 0;
        a.cr = 0;
      }
      continue;
    }
    if (a.dir !== 'sell') continue;
    const pr = mktPrice(k, true);
    if (a.lim > 0 && pr < a.lim) {
      a.st = 'precio';
      a.last = 0;
      a.cr = 0;
      continue;
    }
    const av = Math.floor(empStock(o, k) - (a.stk || 0));
    if (av <= 0) {
      a.st = 'tope';
      a.last = 0;
      a.cr = 0;
      continue;
    }
    let src = null,
      mx = MKT_MAX[k];
    if (k === 'ore') {
      const ps = G.planets.filter(p => p.owner === o),
        netP = ps.filter(p => inLogNet(p));
      src = (netP.length ? netP : ps).slice().sort((x, y) => y.ore - x.ore)[0];
      if (!src || src.ore < 25) {
        a.st = 'tope';
        a.last = 0;
        a.cr = 0;
        continue;
      }
      mx = Math.min(mx, Math.floor(src.ore - 15));
    }
    const n = Math.min(a.qty, av, mx);
    if (n <= 0) {
      a.st = 'tope';
      a.last = 0;
      a.cr = 0;
      continue;
    }
    const g = mktSell(k, n, src ? src.id : null, o);
    if (g) {
      a.st = 'ok';
      a.last = n;
      a.cr = g;
      net += g;
    }
  }
  for (const k of Object.keys(MKT_RES)) {
    const a = ma[k];
    if (!a || a.dir !== 'buy') continue;
    const pr = mktPrice(k, false);
    if (a.lim > 0 && pr > a.lim) {
      a.st = 'precio';
      a.last = 0;
      a.cr = 0;
      continue;
    }
    const cur = empStock(o, k);
    if (a.stk > 0 && cur >= a.stk) {
      a.st = 'tope';
      a.last = 0;
      a.cr = 0;
      continue;
    }
    const aff = Math.floor(Math.max(0, f.cr - res) / pr);
    if (aff <= 0) {
      a.st = 'reserva';
      a.last = 0;
      a.cr = 0;
      continue;
    }
    const need = a.stk > 0 ? Math.max(0, Math.ceil(a.stk - cur)) : a.qty,
      n = Math.min(a.qty, need, aff, MKT_MAX[k]);
    const hub = k === 'ore' ? G.planets.filter(p => p.owner === o).sort((x, y) => y.pop - x.pop)[0] : null;
    const c0 = f.cr;
    if (n > 0 && mktBuy(k, n, hub ? hub.id : null, o)) {
      const sp = c0 - f.cr;
      a.st = 'ok';
      a.last = n;
      a.cr = -sp;
      net -= sp;
    }
  }
  f.mktAutoCr = net;
  return net;
}
