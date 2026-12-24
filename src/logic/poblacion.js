// ---------- habitantes por especie ----------
// p.mix (y s.cargo.mix en los colonos embarcados) guarda la parte de cada especie {clave:0..1}, o null si todos son de la especie del dueño.
// La clave es el índice en RACES (como texto) o 'x' para la especie propia del jugador. p.pop sigue siendo el total.
const MIX_FLOOR = 0.04,
  MIX_UNREST = 12;
const spKey = o => (o === 0 && G.custom ? 'x' : String(G.f[o].race)),
  SPR = k => (k === 'x' ? G.custom || RACES[0] : RACES[k] || RACES[0]);
const mixP = p => p.mix || (p.owner >= 0 ? { [spKey(p.owner)]: 1 } : {});
function normMix(m, o) {
  const e = Object.entries(m || {}).filter(([, v]) => v > 0.004),
    t = e.reduce((a, [, v]) => a + v, 0);
  if (!e.length || (e.length === 1 && o >= 0 && e[0][0] === spKey(o))) return null;
  return Object.fromEntries(e.map(([k, v]) => [k, v / t]));
}
// mezcla de a (con na habitantes) más b (con nb)
function blendMix(a, na, b, nb) {
  const t = na + nb,
    m = {};
  if (t <= 0) return {};
  for (const [k, v] of Object.entries(a)) m[k] = (m[k] || 0) + (v * na) / t;
  for (const [k, v] of Object.entries(b)) m[k] = (m[k] || 0) + (v * nb) / t;
  return m;
}
// habitantes de un planeta ordenados: {k: clave, r: especie, s: parte, n: miles}
const popsOf = p =>
  Object.entries(mixP(p))
    .map(([k, s]) => ({ k, r: SPR(k), s, n: p.pop * s }))
    .sort((a, b) => b.s - a.s);
const alienShare = p => (p.mix && p.owner >= 0 ? 1 - (p.mix[spKey(p.owner)] || 0) : 0);
// derechos de cada especie que no es la del imperio (f.rights[clave]); unr multiplica la pérdida de estabilidad por convivencia y el resto, su producción
const RIGHTS = {
  ciu: {
    n: 'Ciudadanía',
    unr: 0.25,
    b: { grow: 1.1, tax: 0.85 },
    no: ['ais'],
    d: 'Viven como los tuyos: casi sin tensiones y con más hijos, pero pagan menos impuestos.',
  },
  res: { n: 'Residencia', unr: 1, b: {}, no: [], d: 'Trabajan y pagan como todos, sin voz en el gobierno.' },
  ser: {
    n: 'Servidumbre',
    unr: 2,
    b: { mine: 1.25, fac: 1.2, sci: 0.6, grow: 0.8 },
    no: ['xen', 'igu'],
    d: 'Trabajo forzado en minas y fábricas. No pueden migrar, pueden provocar disturbios y ofende a los demás imperios.',
  },
};
const RIGHT_COH = 25,
  RIGHT_CD = 10,
  MIG_EVERY = 3;
const canRight = (o, r) => !!RIGHTS[r] && !RIGHTS[r].no.some(e => (G.f[o].gov?.ethics || {})[e]);
const rightOf = (o, k) => {
  if (k === spKey(o)) return null;
  const r = G.f[o].rights && G.f[o].rights[k];
  return r && canRight(o, r) ? r : 'res';
};
// cuánto pesa la convivencia según las convicciones: un Xenófilo la lleva mejor y un Xenófobo, peor
const xenoMult = o => {
  const e = G.f[o].gov?.ethics || {};
  return Math.max(0.3, 1 - 0.3 * (e.xen || 0) + 0.25 * (e.ais || 0));
};
const mixUnrest = p => {
  if (!p.mix || p.owner < 0) return 0;
  const o = p.owner;
  let v = 0;
  for (const k in p.mix) {
    const r = rightOf(o, k);
    if (r) v += p.mix[k] * (p.subj ? 1 : RIGHTS[r].unr);
  }
  return v * MIX_UNREST * xenoMult(o);
};
const rightCd = (o, k) => Math.max(0, ((G.f[o].rightsT || {})[k] || 0) - G.turn);
function setRight(o, k, r, free) {
  const f = G.f[o];
  if (!SPR(k) || k === spKey(o) || !canRight(o, r) || rightOf(o, k) === r) return false;
  if (!free && (rightCd(o, k) > 0 || (f.coh || 0) < RIGHT_COH)) return false;
  if (!free) f.coh -= RIGHT_COH;
  const was = rightOf(o, k);
  (f.rights = f.rights || {})[k] = r;
  (f.rightsT = f.rightsT || {})[k] = G.turn + RIGHT_CD;
  if (o === 0 && G.dip)
    for (const i of rivals()) {
      if (!G.f[i].alive || !G.dip[i]?.met) continue;
      const own = spKey(i) === k;
      if (r === 'ser')
        addMem(i, own ? 'Sometes a su especie a servidumbre' : 'Impones la servidumbre', own ? -25 : G.f[i].gov?.ethics?.xen ? -12 : -5);
      else if (r === 'ciu' && own) addMem(i, 'Das la ciudadanía a su especie', 8);
      else if (was === 'ser' && own) addMem(i, 'Liberas a su especie de la servidumbre', 8);
    }
  return true;
}
// añade n habitantes con la mezcla m a un planeta con dueño
function addPop(p, m, n) {
  if (n <= 0) return;
  const k = Object.keys(m);
  if (p.mix || k.length !== 1 || k[0] !== spKey(p.owner)) p.mix = normMix(blendMix(p.pop > 0 ? mixP(p) : {}, p.pop, m, n), p.owner);
  p.pop += n;
}
function movePop(p, q, k, n) {
  const m = mixP(p),
    a = {};
  n = Math.min(n, (m[k] || 0) * p.pop, p.pop - 5);
  if (n <= 0) return 0;
  if (p.mix) {
    for (const j in m) a[j] = Math.max(0, (m[j] * p.pop - (j === k ? n : 0)) / (p.pop - n));
    p.mix = normMix(a, p.owner);
  }
  p.pop -= n;
  addPop(q, { [k]: 1 }, n);
  return n;
}
// migración: la gente deja los mundos llenos o de mal clima por otros del imperio con sitio y donde vive bien
function stepMigration(f) {
  const o = f.id;
  if ((G.turn + o) % MIG_EVERY || (typeof isTuto === 'function' && isTuto())) return;
  const ps = G.planets.filter(p => p.owner === o && !isGas(p));
  for (const p of ps) p.mg = 0;
  if (f.mig === false || ps.length < 2) return;
  const safe = ps.filter(p => !p.gb && !besieged(p)),
    full = new Map(safe.map(p => [p, p.pop / maxPop(p)]));
  for (const p of safe)
    for (const k of Object.keys(mixP(p))) {
      const r = SPR(k),
        n = (mixP(p)[k] || 0) * p.pop;
      if (n < 8 || p.pop < 30 || rightOf(o, k) === 'ser') continue;
      if (full.get(p) < 0.75 && habR(p, o, r) >= 0.3) continue;
      let best = null,
        bs = 0;
      for (const q of safe) {
        if (q === p || habR(q, o, r) < 0.45) continue;
        const mx = maxPopR(q, o, r);
        if (q.pop > mx * 0.6) continue;
        const v = (mx - q.pop) * (p.sys === q.sys ? 1.3 : 1) * (q.riot > G.turn ? 0.3 : 1);
        if (v > bs) {
          bs = v;
          best = q;
        }
      }
      if (best) {
        const d = movePop(p, best, k, Math.min(3, n * 0.03));
        p.mg -= d;
        best.mg += d;
      }
    }
}
// refugiados de un planeta conquistado: buscan asilo en lo que queda de su imperio o en otro que no sea el invasor
function sendRefugees(p, w, old, was, pop) {
  const n = Math.min(30, Math.round(pop * 0.12));
  if (n < 4 || (typeof isTuto === 'function' && isTuto())) return;
  const has = i => G.f[i]?.alive && G.planets.some(q => q.owner === i && q !== p && !isGas(q)),
    top = Object.entries(was).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (top == null) return;
  const home = has(old) && Math.random() < 0.5,
    L = G.f
      .map(f => f.id)
      .filter(i => i !== w && i !== old && has(i) && !hostile(i, old) && (!G.f[i].gov?.ethics?.ais || spKey(i) === top));
  const to = home ? old : L.length ? L[(Math.random() * L.length) | 0] : has(old) ? old : -1;
  if (to < 0) return;
  const q = G.planets
    .filter(x => x.owner === to && x !== p && !isGas(x) && !besieged(x))
    .sort((a, b) => maxPopR(b, to, SPR(top)) - b.pop - (maxPopR(a, to, SPR(top)) - a.pop))[0];
  if (!q) return;
  if (to === 0 && old !== 0) {
    if ((G.stats.refT || 0) > G.turn || !G.dip?.[old]?.met) return;
    G.stats.refT = G.turn + 8;
    G.events.push({ k: 'refug', p: q.id, mx: was, sp: top, n, src: old, from: p.name });
    return;
  }
  addPop(q, was, n);
  if (to === 0) log(`${n}k evacuados de ${p.name} llegan a ${q.name}.`, 'g', q.id);
}
// disturbios de los siervos en planetas descontentos
function stepRights(f) {
  if (!f.rights || (f.gov?.gestalt && !Object.values(f.rights).includes('ser'))) return;
  for (const p of G.planets) {
    if (p.owner !== f.id || !p.mix || p.subj || p.riot > G.turn) continue;
    let s = 0;
    for (const k in p.mix) if (rightOf(f.id, k) === 'ser') s += p.mix[k];
    if (s > 0.25 && stab(p) < 40 && Math.random() < 0.06 * s + 0.02) {
      p.riot = G.turn + 5;
      if (f.id === 0) log(`Los siervos de ${p.name} se amotinan: su producción cae a la mitad durante 5 turnos.`, 'r', p.id);
    }
  }
}
function rightsAI(o) {
  const f = G.f[o],
    e = f.gov?.ethics || {};
  if (G.turn % 10 !== o % 10 || (f.coh || 0) < RIGHT_COH * 2) return;
  const want = e.ais && (e.mil || e.aut) ? 'ser' : e.xen || e.igu ? 'ciu' : 'res';
  for (const x of empSpecies(o)) if (x.k !== spKey(o) && x.n >= 10 && canRight(o, want) && setRight(o, x.k, want)) return;
}
const domR = p => (p.mix ? popsOf(p)[0].r : RC(p.owner));
// media de un rasgo entre los habitantes (stab se suma; el resto multiplica)
const spB = (p, k) => {
  const d = ADDB.includes(k) ? 0 : 1;
  if (!p.mix) return RC(p.owner).b[k] || d;
  let v = 0;
  const add = d === 0;
  for (const q in p.mix) {
    const r = add || p.subj ? null : rightOf(p.owner, q);
    v += p.mix[q] * (SPR(q).b[k] || d) * ((r && RIGHTS[r].b[k]) || 1);
  }
  return v;
};
// como B, pero con los rasgos de quienes viven en el planeta en vez de los de la especie del imperio
const BP = (p, k) => (p.owner < 0 ? 1 : p.mix ? (B(p.owner, k) / (RC(p.owner).b[k] || 1)) * spB(p, k) : B(p.owner, k));
// cada especie gana o pierde peso según lo bien que vive allí; una comunidad asentada nunca baja sola del 4 %
function stepMix(p) {
  if (!p.mix) return;
  const e = Object.entries(p.mix).map(([k, s]) => [k, s, maxPopR(p, p.owner, SPR(k)) * (SPR(k).b.grow || 1)]),
    avg = e.reduce((a, x) => a + x[1] * x[2], 0) || 1,
    m = {};
  let lo = 0,
    hi = 0;
  for (const [k, s, w] of e) {
    const v = s * (1 + 0.03 * Math.max(-1, Math.min(1, w / avg - 1)));
    if (v <= MIX_FLOOR) lo += m[k] = Math.min(s, MIX_FLOOR);
    else hi += m[k] = v;
  }
  if (hi > 0) for (const k in m) if (m[k] > MIX_FLOOR) m[k] *= (1 - lo) / hi;
  p.mix = normMix(m, p.owner);
}
const empTol = o => TL(o, 'bio') * 6 + scienceBonus(o, 'tol') + (hasAsc(o, 'sintetica') ? 25 : 0) + (hasRelic(o, 'corazon') ? 15 : 0),
  tolr = o => tolOf(RC(o)) + empTol(o);
// habitabilidad de un planeta para una especie concreta (r) dentro del imperio o; hab y maxPop hacen la media de sus habitantes
const habR = (p, o, r) =>
  isGas(p)
    ? 0
    : Math.max(
        p.wc ? WCLS[p.wc].hab : 0,
        r.u === 'lito' && LITHO.includes(p.ptype) ? 0.45 : 0,
        1 - Math.abs(p.temp - r.temp) / (tolOf(r) + empTol(o)),
      );
const habM = (p, o, m) => {
  let v = 0;
  for (const k in m) v += m[k] * habR(p, o, SPR(k));
  return v;
};
const hab = (p, o) => (p.mix && p.owner === o ? habM(p, o, p.mix) : habR(p, o, RC(o)));
const maxPopR = (p, o, r) =>
  isGas(p)
    ? 0
    : Math.max(
        10,
        Math.round(
          (20 + 380 * habR(p, o, r)) *
            pm(p, 'pop') *
            ((B(o, 'pop') / (RC(o).b.pop || 1)) * (r.b.pop || 1)) *
            obsM(p, OBS_POP) *
            (hasAsc(o, 'biologica') ? 1.2 : 1) *
            (r.u === 'flo' && (p.ptype === 'oceanico' || p.ptype === 'continental') ? 1.1 : 1),
        ),
      );
const maxPopM = (p, o, m) => {
  let v = 0;
  for (const k in m) v += m[k] * maxPopR(p, o, SPR(k));
  return Math.round(v);
};
const maxPop = (p, o = p.owner) => (p.mix && p.owner === o ? maxPopM(p, o, p.mix) : maxPopR(p, o, RC(o)));
// especies que viven en el imperio, de más a menos habitantes: {k,r,n}
function empSpecies(o) {
  const m = {};
  for (const p of G.planets) if (p.owner === o) for (const x of popsOf(p)) m[x.k] = (m[x.k] || 0) + x.n;
  return Object.entries(m)
    .map(([k, n]) => ({ k, r: SPR(k), n }))
    .sort((a, b) => b.n - a.n);
}
// a quién embarca un planeta: la especie elegida (p.emb); si no, la propia del imperio si hay bastante, o todas a partes
function boardMix(p, n, any) {
  if (!p.mix) return { n, m: mixP(p) };
  const own = spKey(p.owner),
    of = k => Math.floor((p.mix[k] || 0) * p.pop);
  if (!any && p.emb && of(p.emb) >= 1) return { n: Math.min(n, of(p.emb)), m: { [p.emb]: 1 } };
  return of(own) >= n ? { n, m: { [own]: 1 } } : { n, m: { ...p.mix } };
}
const cargoMix = s => s.cargo.mix || { [spKey(s.owner)]: 1 };
const cap = p => Math.floor((10 + p.pop * 0.4) * obsM(p, OBS_CAP));
const capDef = p => Math.floor((4 + p.pop * 0.1) * pm(p, 'defCap') * (hasDoc(p.owner, 'sup3') ? 1.25 : 1));
const income = p => {
  const o = p.owner,
    lm =
      (1 + fedB(o, 'cr')) *
      (hasLaw('librecom') ? 1.1 : 1) *
      (hasLaw('carrera') ? 0.9 : 1) *
      (hasDoc(o, 'pro2') ? 1.15 : 1) *
      (hasEdict(o, 'fomento') ? 0.85 : 1) *
      (o === 0 && G && G.crisis && G.crisis.after === 'paz' ? 1.15 : 1) *
      stabMult(p);
  const facM = (hasAsc(o, 'sintetica') ? 1.2 : 1) * (hasEdict(o, 'sobrecarga') ? 1.25 : 1);
  return (
    (p.pop * p.tax * 0.008 * BP(p, 'tax') * pm(p, 'tax') +
      p.fac * 0.5 * (1 + 0.08 * TL(o, 'ing')) * pm(p, 'fac') * (1 + governorBonus(p, 'fac')) * facM) *
      lm +
    (p.megaDone === 'recolector' && p.mv !== 'b' ? 100 : 0)
  );
};
const research = p => {
  const o = p.owner,
    m =
      (hasDoc(o, 'dis2') ? 1.15 : 1) *
      (hasDoc(o, 'dis3') ? 1.12 : 1) *
      (hasAsc(o, 'energetica') ? 1.2 : 1) *
      (hasLaw('ciencia') && isPeaceMajority(o) ? 1.15 : 1) *
      (hasEdict(o, 'fomento') ? 1.2 : 1) *
      (hasEdict(o, 'armada') ? 0.85 : 1) *
      (hasRelic(o, 'orbe') ? 1.15 : 1) *
      (hasRelic(o, 'nucleo') ? 1.15 : 1) *
      (hasRTech(o, 'cuant') ? 1.15 : 1) *
      stabMult(p);
  return (
    (p.pop * 0.04 + p.labs + (p.ub || []).reduce((a, u) => a + (UBLD[u]?.rp || 0), 0) + (p.prim && p.prim.st === 'pro' ? 5 : 0)) *
      BP(p, 'sci') *
      pm(p, 'sci') *
      m +
    (p.megaDone === 'recolector' && p.mv === 'b' ? 55 : 0)
  );
};
const mineRate = p =>
  p.mines *
  BP(p, 'mine') *
  (1 + 0.12 * TL(p.owner, 'ing')) *
  pm(p, 'mine') *
  (hasDoc(p.owner, 'pro1') ? 1.2 : 1) *
  (hasAsc(p.owner, 'sintetica') ? 1.2 : 1) *
  (hasEdict(p.owner, 'sobrecarga') ? 1.25 : 1) *
  (hasRTech(p.owner, 'hipermin') ? 1.2 : 1) *
  stabMult(p);
const growth = p => {
  const o = p.owner,
    g = 0.06 - p.tax * 0.004;
  return g > 0
    ? g *
        BP(p, 'grow') *
        (1 + 0.08 * TL(o, 'bio')) *
        pm(p, 'grow') *
        (hasDoc(o, 'exp1') ? 1.15 : 1) *
        (hasAsc(o, 'biologica') ? 1.25 : 1) *
        (hasLaw('ecologia') ? 1.1 : 1) *
        (hasEdict(o, 'marcial') ? 0.9 : 1) *
        (hasRelic(o, 'corazon') ? 1.15 : 1)
    : g;
};
const unl = (o, key) => {
  const k = kType(key);
  return (
    !!T[k] &&
    !T[k].npc &&
    !T[k].fixed &&
    !T[k].special &&
    Object.entries(T[k].req || {}).every(([b, l]) => TL(o, b) >= l) &&
    dsgReqOk(o, kTpl(o, key))
  );
};
const reqTxt = k =>
  Object.entries(T[k].req || {})
    .map(([b, l]) => TECH[b].n + ' ' + l)
    .join(' y ');
function st(type, o, lv, ds) {
  const t = T[type],
    dm = dsgMods(ds) || { atk: 1, hp: 1, spd: 1, scan: 1 },
    fi = lv ? (lv.fis ?? lv.arm ?? 0) : TL(o, 'fis'),
    ig = lv ? (lv.ing ?? lv.def ?? 0) : TL(o, 'ing');
  const spdM =
    (!t.atk && hasDoc(o, 'exp2') ? 1.25 : 1) *
    (t.atk && hasDoc(o, 'exp3') ? 1.15 : 1) *
    (hasAsc(o, 'energetica') ? 1.2 : 1) *
    (hasRelic(o, 'baliza') ? 1.15 : 1) *
    (hasRTech(o, 'antimat') ? 1.2 : 1);
  const atkM =
    (hasDoc(o, 'sup1') ? 1.15 : 1) *
    (hasAsc(o, 'energetica') ? 1.2 : 1) *
    (hasLaw('carrera') ? 1.1 : 1) *
    (hasEdict(o, 'armada') ? 1.15 : 1) *
    (hasRelic(o, 'nucleo') ? 1.15 : 1) *
    (hasRTech(o, 'plasma') ? 1.15 : 1) *
    (o === 0 && G && G.crisis && G.crisis.after === 'guerra' ? 1.12 : 1);
  const hpM = hasRTech(o, 'escudo0') ? 1.15 : 1;
  const scanM = (hasDoc(o, 'dis1') ? 1.25 : 1) * (hasAsc(o, 'energetica') ? 1.3 : 1) * (hasRelic(o, 'baliza') ? 1.35 : 1);
  return {
    spd: Math.round(t.spd * B(o, 'spd') * (1 + 0.09 * fi) * spdM * dm.spd),
    atk: Math.round(t.atk * B(o, 'atk') * (1 + 0.12 * fi) * atkM * dm.atk),
    hp: Math.round(t.hp * (1 + 0.12 * ig) * B(o, 'hp') * hpM * dm.hp),
    scan: Math.round(t.scan * B(o, 'scan') * scanM * dm.scan),
  };
}
const shSt = s => (T[s.type].fixed ? staSt(s) : st(s.type, s.owner, s.lv, s.ds));
