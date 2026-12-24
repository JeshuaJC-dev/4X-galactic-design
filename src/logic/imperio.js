function toggleEdict(o, k) {
  const f = G && G.f[o];
  if (!f || !EDICTS[k]) return false;
  if (!f.edicts) f.edicts = [];
  const i = f.edicts.indexOf(k);
  if (i >= 0) {
    f.edicts.splice(i, 1);
    return true;
  }
  if ((f.coh || 0) < EDICT_ACT || !edictOk(o, k)) return false;
  f.coh -= EDICT_ACT;
  f.edicts.push(k);
  return true;
}
const canExc = p =>
  p.owner >= 0 &&
  !p.exc &&
  !p.excDone &&
  ((p.feats || []).includes('ruinas') || (p.feats || []).includes('hogar')) &&
  canAfford(p, EXC_COST);
function startExc(p) {
  if (!canExc(p)) return false;
  G.f[p.owner].cr -= EXC_COST.cr;
  p.exc = { left: EXC_TURNS };
  return true;
}
function grantRelic(o, forced) {
  const f = G && G.f[o];
  if (!f) return null;
  if (!f.relics) f.relics = [];
  const pool = forced ? [forced] : ['orbe', 'forja', 'corazon', 'baliza', 'corona'].filter(k => !f.relics.includes(k));
  const k = pool[0] ? pool[(Math.random() * pool.length) | 0] : null;
  if (k && !f.relics.includes(k)) {
    f.relics.push(k);
    return k;
  }
  return null;
}
let canMega = function (p, k) {
  const m = MEGAS[k];
  if (!m || p.owner < 0 || !p.yard || p.mega || p.megaDone) return false;
  if (techSum(p.owner) < MEGA_REQ || hasMega(p.owner, k) || G.planets.some(q => q.owner === p.owner && q.mega && q.mega.k === k))
    return false;
  return canAfford(p, { cr: m.cr, ore: m.ore, gas: m.gas || 0, mo: m.mo || 0 });
};
let startMega = function (p, k) {
  if (!canMega(p, k)) return false;
  const m = MEGAS[k],
    f = G.f[p.owner];
  f.cr -= m.cr;
  spendOre(p, m.ore);
  if (m.gas) f.gas = (f.gas || 0) - m.gas;
  if (m.mo) f.mo = (f.mo || 0) - m.mo;
  p.mega = { k, left: m.t };
  return true;
};
function stab(p) {
  if (p.owner < 0 || !G) return 50;
  const o = p.owner;
  let s =
    75 +
    relB(o, 'stab') -
    (p.mega && p.mega.dob ? 10 : 0) +
    fedB(o, 'stab') +
    governmentBonus(o, 'stab') +
    factionStability(o) +
    governorBonus(p, 'stab') +
    (10 - p.tax) * 1.5 +
    Math.min(15, p.def * 1.2);
  const gv = G.f[o].gov;
  if (gv) {
    if (gv.authority === 'dic') s += (gv.pol ? 10 : 0) - Math.max(0, (gv.opp || 0) - 30) * 0.3;
    if (gv.purge > G.turn) s += 12;
    if (gv.resist > G.turn) s -= 10;
  }
  if (p.subj) s -= p.subj.m === 'som' ? 20 : 5;
  if (p.mis > G.turn) s += 15;
  if (RU(o) === 'enj' && p.pop > maxPop(p) * 0.9) s -= 10;
  if (p.mix) s -= mixUnrest(p);
  s -= (G.f[o].wx || 0) * 0.08;
  if (p.occ) s -= 5;
  if (p.tm) for (const m of p.tm) s += m.s || 0;
  if (G.f[o].tm) for (const m of G.f[o].tm) s += m.s || 0;
  if (p.spec === 'fortaleza') s += 12;
  if (p.wc) s += WCLS[p.wc].st - (p.hun ? 15 : 0);
  s += scienceBonus(o, 'stab') + edictB(o, 'stab') - (sciOf(o)?.dg || 0) * 2;
  s += bioMult(p, 'st') + spB(p, 'stab');
  for (const u of p.ub || []) if (UBLD[u] && UBLD[u].st) s += UBLD[u].st;
  if (p.prim) {
    if (p.prim.st === 'pro') s += 5;
    else if (p.prim.st === 'done') s += 6;
    else if (p.prim.st === 'exp') s -= 10;
  }
  if (p.errT > G.turn) s -= 15;
  if (hab(p, o) < 0.35) s -= 10;
  const wars = G.f.filter(f => f.alive && f.id !== o && hostile(o, f.id)).length;
  s -= Math.min(18, wars * 6);
  if (hasEdict(o, 'marcial')) s += 18;
  if (hasEdict(o, 'sobrecarga')) s -= 10;
  return Math.max(0, Math.min(100, Math.round(s)));
}
const stabMult = p => {
  const s = stab(p);
  return (
    (s >= 75 ? 1.1 : s < 40 ? 0.8 : 1) *
    (p.riot > G.turn ? 0.5 : 1) *
    (p.subj ? (p.subj.m === 'som' ? 1.25 : 0.75) : 1) *
    (p.occ ? 0.85 : 1) *
    (p.clk > 0 ? 0.6 : 1) *
    (p.tm ? p.tm.reduce((a, m) => a * (1 + (m.m || 0)), 1) : 1)
  );
};
const docCost = n => Math.round(60 * (n + 1) ** 1.45);
function cohRate(o) {
  if (o < 0 || !G || !G.f[o] || !G.f[o].alive) return 0;
  const ps = G.planets.filter(p => p.owner === o);
  const pop = ps.reduce((a, p) => a + p.pop, 0),
    pz = o === 0 ? rivals().filter(i => G.f[i].alive && G.dip && G.dip[i] && G.dip[i].met && G.dip[i].state === 'paz').length : 0;
  const up = (G.f[o].edicts || []).reduce((a, k) => a + (EDICTS[k] ? EDICTS[k].up : 0), 0),
    ubC = ps.reduce((a, p) => a + (p.ub || []).reduce((b, u) => b + ((UBLD[u] && UBLD[u].coh) || 0), 0), 0);
  return (
    factionCohesion(o) +
    (2 + ps.length * 1.2 + pop / 120 + pz * 0.8 + ubC + (hasRelic(o, 'corona') ? 3 : 0) + relB(o, 'coh')) *
      (1 + 0.08 * TL(o, 'bio')) *
      (1 + governmentBonus(o, 'coh')) *
      (1 + fedB(o, 'coh')) *
      (1 + scienceBonus(o, 'coh')) -
    up
  );
}
function canUnlockDoc(o) {
  const f = G && G.f[o];
  if (!f || !f.alive) return false;
  const n = (f.doc || []).length;
  return n < 12 && (f.coh || 0) >= docCost(n);
}
function canPickPerk(o, tree, idx) {
  const f = G.f[o];
  if (!f) return false;
  const ds = f.doc || [],
    pk = DOCTRINES[tree].perks[idx];
  if (ds.includes(pk.k)) return false;
  if (idx > 0 && !ds.includes(DOCTRINES[tree].perks[idx - 1].k)) return false;
  return (f.coh || 0) >= docCost(ds.length);
}
function unlockPerk(o, tree, idx) {
  if (!canPickPerk(o, tree, idx)) return false;
  const f = G.f[o];
  if (!f.doc) f.doc = [];
  f.coh -= docCost(f.doc.length);
  f.doc.push(DOCTRINES[tree].perks[idx].k);
  return true;
}
const canAscend = o => o >= 0 && G && G.f[o] && G.f[o].alive && !G.f[o].asc && (G.f[o].doc || []).length >= ASC_NEED;
function pickAsc(o, k) {
  if (!canAscend(o) || !ASCENSIONS[k]) return false;
  G.f[o].asc = k;
  return true;
}
function isPeaceMajority(o) {
  if (o < 0 || !G || !G.f[o]) return false;
  const others = G.f.filter(f => f.alive && f.id !== o);
  if (!others.length) return true;
  return others.filter(f => !hostile(o, f.id)).length >= others.length / 2;
}
const terraCost = o => {
  let m = 1;
  if (hasAsc(o, 'biologica')) m *= 0.5;
  if (hasLaw('ecologia')) m *= 0.7;
  if (hasSci(o, 'bio_16')) m *= 0.7;
  return { cr: Math.round(COST.terra.cr * m), ore: Math.round(COST.terra.ore * m) };
};
const strCost = (o, k) => {
  const c = COST[k],
    m = (hasDoc(o, 'pro3') ? 0.8 : 1) * (hasRelic(o, 'forja') ? 0.85 : 1);
  return { cr: Math.max(1, Math.round(c.cr * m)), ore: Math.round(c.ore * m) };
};
const shipCost = (p, key) => shipCostD(p, kType(key), kTpl(p.owner, key));
const shipCostD = (p, type, ds) => {
  const t = T[type],
    o = p.owner,
    dc = dsgCost(ds);
  let k = pm(p, 'ship') * (G.f[o]?.cship || 1);
  if (type === 'col' && hasDoc(o, 'exp2')) k *= 0.8;
  if (type === 'col' && RU(o) === 'flota') k *= 0.5;
  if (t.atk && hasDoc(o, 'sup2')) k *= 0.85;
  if (t.atk && hasLaw('carrera')) k *= 0.85;
  if (t.atk && hasEdict(o, 'armada')) k *= 0.85;
  if (hasRelic(o, 'forja')) k *= 0.85;
  if (p.megaDone === 'megaast') k *= 0.85;
  if (o === 0 && G && G.crisis && G.crisis.after === 'guerra') k *= 0.9;
  if ((type === 'cru' || type === 'des' || type === 'aco') && hasLaw('desarme')) k *= 1.3;
  return {
    cr: Math.round((t.cr + dc.cr) * k),
    ore: Math.round((t.ore + dc.ore) * k),
    cry: Math.round(((t.cry || 0) + dc.cry) * k),
    gas: Math.round((t.gas || 0) * k),
    mo: Math.round((t.mo || 0) * k),
  };
};
const needsTerra = (p, o = p.owner) =>
  !isGas(p) && !p.wc && (p.temp !== (p.owner === o ? domR(p) : RC(o)).temp || (p.feats || []).includes('toxica'));
const canTerra = p => p.owner >= 0 && !p.terra && needsTerra(p) && TL(p.owner, 'bio') >= TERRA_REQ && canAfford(p, terraCost(p.owner));
let G = null,
  sel = null,
  view = null,
  lens = 'pol',
  cam = { x: W / 2, y: H / 2, z: 0.7 },
  visS = new Set(),
  inR = new Set(),
  pickRace = 0;
const P = id => G.planets[id];
const CB_COLS = ['#56b4e9', '#e69f00', '#009e73', '#cc79a7', '#f0e442', '#d55e00', '#0072b2', '#b8c4d8'];
const RC = o => (o === 0 && G && G.custom ? G.custom : RACES[G.f[o].race]),
  col = o => (o < -1 ? NEUT[o].col : typeof UOPT !== 'undefined' && UOPT.cb ? CB_COLS[o % CB_COLS.length] : RC(o).col),
  emp = o => (o < -1 ? NEUT[o].emp : RC(o).emp);
const B = (o, k) =>
    o < 0
      ? 1
      : (RC(o).b[k] || 1) *
        (k === 'ship' ? 1 - governmentBonus(o, k) : 1 + governmentBonus(o, k)) *
        (k === 'ship' ? Math.max(0.5, 1 - scienceBonus(o, k) - edictB(o, k)) : 1 + scienceBonus(o, k) + edictB(o, k)) *
        (k === 'ship' ? (1 - fedB(o, k)) * (1 - relB(o, k)) : (1 + fedB(o, k)) * (1 + relB(o, k))),
  TL = (o, k) => (o < 0 ? 0 : G.f[o].tech[k]);
