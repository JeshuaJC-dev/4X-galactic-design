// Edificios únicos por planeta con ranuras limitadas según la población (1–3)
const UBLD = {
  monumento: {
    n: 'Foro cívico',
    col: '#f4c14e',
    cr: 220,
    ore: 80,
    b: {},
    st: 10,
    coh: 2.5,
    d: '+10 % estabilidad y +2,5 cohesión por turno.',
  },
  centro: {
    n: 'Centro de investigación',
    col: '#a68bff',
    cr: 240,
    ore: 110,
    req: { fis: 1 },
    b: { sci: 1.25 },
    rp: 4,
    d: '+25 % ciencia y +4 ciencia base en este planeta.',
  },
  bolsa: {
    n: 'Bolsa de comercio',
    col: '#4fd8ef',
    cr: 260,
    ore: 90,
    req: { bio: 1 },
    b: { tax: 1.15 },
    tr: 1.35,
    d: '+15 % impuestos y +35 % valor comercial del planeta.',
  },
  escudo: {
    n: 'Escudo planetario',
    col: '#7be08f',
    cr: 280,
    ore: 140,
    cry: 10,
    req: { ing: 2 },
    b: { def: 1.35, defCap: 1.25 },
    gar: 1.3,
    d: '+35 % defensas, +25 % límite, +30 % guarnición y mitad de desgaste por asedio.',
  },
  ascensor: {
    n: 'Ascensor orbital',
    col: '#f4a24e',
    cr: 320,
    ore: 160,
    cry: 12,
    req: { ing: 2 },
    b: { mine: 1.2, fac: 1.2, ship: 0.9 },
    d: '+20 % minería y fábricas, y −10 % coste de naves en este planeta.',
  },
  logistica: {
    n: 'Centro logístico',
    col: '#f4c14e',
    cr: 220,
    ore: 90,
    req: { ing: 1 },
    b: {},
    tr: 1.15,
    log: 80,
    d: '+80 capacidad logística por turno y +15 % valor comercial.',
  },
  arcologia: {
    n: 'Arcología biosférica',
    col: '#6fe3c4',
    cr: 260,
    ore: 120,
    gas: 10,
    req: { bio: 2 },
    b: { pop: 1.25, grow: 1.2 },
    st: 8,
    d: '+25 % población máx., +20 % crecimiento y +8 % estabilidad.',
  },
  observa: {
    n: 'Observatorio profundo',
    col: '#8fb8ff',
    cr: 230,
    ore: 90,
    tec: 'fis_5',
    b: { sci: 1.15, scan: 1.4 },
    rp: 3,
    d: '+15 % ciencia, +3 ciencia base y +40 % sensores en este planeta.',
  },
  refineria: {
    n: 'Refinería térmica',
    col: '#e8c37a',
    cr: 260,
    ore: 80,
    tec: 'ing_5',
    b: { mine: 1.3 },
    d: '+30 % minería en este planeta.',
  },
  complejo: {
    n: 'Complejo fabril',
    col: '#ff9f43',
    cr: 270,
    ore: 140,
    tec: 'ing_6',
    b: { fac: 1.35 },
    d: '+35 % fábricas en este planeta.',
  },
  bastion: {
    n: 'Bastión subterráneo',
    col: '#9fb4c8',
    cr: 240,
    ore: 160,
    tec: 'ing_9',
    b: { def: 1.2, defCap: 1.2 },
    gar: 1.5,
    st: 5,
    d: '+50 % guarnición, +20 % defensas y límite, y +5 % estabilidad.',
  },
  mercado: {
    n: 'Gran mercado',
    col: '#ffd76a',
    cr: 280,
    ore: 90,
    tec: 'bio_7',
    b: { tax: 1.1 },
    tr: 1.6,
    d: '+60 % valor comercial y +10 % impuestos del planeta.',
  },
  academia: {
    n: 'Academia planetaria',
    col: '#c7a8ff',
    cr: 250,
    ore: 100,
    tec: 'bio_8',
    b: { sci: 1.18 },
    st: 4,
    d: '+18 % ciencia y +4 % estabilidad en este planeta.',
  },
  clinica: {
    n: 'Clínica genómica',
    col: '#7ff0b0',
    cr: 240,
    ore: 90,
    gas: 6,
    tec: 'bio_10',
    b: { grow: 1.35, pop: 1.1 },
    st: 4,
    d: '+35 % crecimiento, +10 % población máx. y +4 % estabilidad.',
  },
};
const hasUb = (p, k) => Array.isArray(p.ub) && p.ub.includes(k);
const ubMul = (p, k) => {
  let m = 1;
  for (const u of p.ub || []) m *= UBLD[u]?.[k] || 1;
  return m;
};
const ubMax = p => (p.pop >= 180 ? 3 : p.pop >= 80 ? 2 : 1);
const ubReqOk = (o, k) => (!UBLD[k].tec || hasSci(o, UBLD[k].tec)) && Object.entries(UBLD[k].req || {}).every(([b, l]) => TL(o, b) >= l);
const ubReqTxt = k =>
  UBLD[k].tec
    ? SCI_CARDS[UBLD[k].tec].n
    : Object.entries(UBLD[k].req || {})
        .map(([b, l]) => TECH[b].n + ' ' + l)
        .join(' y ');
const ubCost = (o, k) => {
  const u = UBLD[k],
    m = (hasDoc(o, 'pro3') ? 0.8 : 1) * (hasRelic(o, 'forja') ? 0.85 : 1);
  return {
    cr: Math.round(u.cr * m),
    ore: Math.round(u.ore * m),
    cry: u.cry ? Math.round(u.cry * m) : 0,
    gas: u.gas ? Math.round(u.gas * m) : 0,
    mo: u.mo ? Math.round(u.mo * m) : 0,
  };
};
const canUb = (p, k) => {
  const u = UBLD[k];
  if (!u || p.owner < 0 || isGas(p) || hasUb(p, k)) return false;
  if ((p.ub || []).length >= ubMax(p)) return false;
  return ubReqOk(p.owner, k) && canAfford(p, ubCost(p.owner, k));
};
function buildUb(p, k) {
  if (!canUb(p, k)) return false;
  const c = ubCost(p.owner, k),
    f = G.f[p.owner];
  f.cr -= c.cr;
  spendOre(p, c.ore);
  if (c.cry) f.cry -= c.cry;
  if (c.gas) f.gas = (f.gas || 0) - c.gas;
  if (c.mo) f.mo = (f.mo || 0) - c.mo;
  if (!p.ub) p.ub = [];
  p.ub.push(k);
  clearCaches();
  return true;
}
function demolishUb(p, k) {
  if (!hasUb(p, k)) return false;
  p.ub = p.ub.filter(x => x !== k);
  clearCaches();
  return true;
}
// Biosferas: vida nativa con ventajas y desventajas; se pueden estudiar, aprovechar o erradicar
const BIOS = {
  cristal: {
    n: 'Bosques de cristal',
    col: '#9fe6ff',
    t: ['helado', 'tundra', 'arido'],
    b: { mine: 1.2, grow: 0.9 },
    d: 'Árboles minerales que concentran metales en sus vetas.',
  },
  colosos: {
    n: 'Colosos abisales',
    col: '#5fb4ff',
    t: ['oceanico'],
    b: { tax: 1.2, def: 0.85 },
    d: 'Criaturas del tamaño de islas que atraen a viajeros de toda la galaxia, pero hunden alguna plataforma.',
  },
  esporas: {
    n: 'Esporas oníricas',
    col: '#c99bff',
    t: ['continental', 'tundra', 'oceanico'],
    b: { sci: 1.2 },
    st: -8,
    d: 'Nubes de esporas que inspiran ideas brillantes… y pesadillas.',
  },
  arrecife: {
    n: 'Arrecife vivo',
    col: '#6fe3c4',
    t: ['oceanico', 'continental'],
    b: { pop: 1.15, grow: 1.1 },
    d: 'Un arrecife que filtra el agua y alimenta a todo lo que lo rodea.',
  },
  oxido: {
    n: 'Microbios del óxido',
    col: '#e0915a',
    t: ['arido', 'volcanico', 'yermo', 'tundra'],
    b: { mine: 0.8 },
    study: 2.5,
    d: 'Bacterias que devoran metal. Una plaga para las minas, un tesoro para los biólogos.',
  },
  enjambre: {
    n: 'Enjambre migratorio',
    col: '#e8d56f',
    t: ['continental', 'arido', 'tundra'],
    b: { grow: 1.15, fac: 0.9 },
    d: 'Nubes de insectos que fertilizan los campos y atascan las fábricas.',
  },
  magma: {
    n: 'Vida de magma',
    col: '#ff7a4f',
    t: ['volcanico'],
    b: { fac: 1.2, grow: 0.9 },
    d: 'Organismos que viven en la lava y calientan las forjas sin coste.',
  },
  bosque: {
    n: 'Bosque pensante',
    col: '#7be08f',
    t: ['continental', 'oceanico', 'tundra'],
    rare: true,
    b: { sci: 1.15, pop: 1.1 },
    st: 5,
    d: 'Una red de raíces que parece razonar. Sus habitantes viven en calma.',
  },
  medusas: {
    n: 'Medusas de las nubes',
    col: '#ff9bd2',
    t: ['gaseoso'],
    b: { tax: 1.15 },
    d: 'Flotan en la atmósfera; su gas luminoso se vende muy caro.',
  },
};
const BIO_ST = { nat: 'Salvaje', est: 'En estudio', con: 'Estudiada', apr: 'Aprovechada' };
const BIO_COST = { est: { cr: 80, ore: 0, t: 5 }, apr: { cr: 200, ore: 60 }, err: { cr: 120, ore: 20 } };
// Obstáculos: restan población máxima y espacio de construcción hasta despejarlos
const OBST = {
  glaciar: {
    n: 'Glaciar perpetuo',
    t: ['helado', 'tundra'],
    req: ['ing', 1],
    cr: 120,
    ore: 50,
    tn: 5,
    rw: { cr: 150 },
    d: 'Bajo el hielo hay gas congelado que se vende bien.',
  },
  selva: {
    n: 'Selva impenetrable',
    t: ['continental', 'oceanico'],
    req: ['bio', 1],
    cr: 100,
    ore: 30,
    tn: 4,
    rw: { rp: 60 },
    d: 'Al abrirla se catalogan especies nuevas.',
  },
  volcan: {
    n: 'Volcán desbocado',
    t: ['volcanico', 'arido'],
    req: ['ing', 2],
    cr: 170,
    ore: 80,
    tn: 6,
    rw: { ore: 220 },
    d: 'Al sellarlo deja al aire vetas ricas.',
  },
  dunas: {
    n: 'Dunas movedizas',
    t: ['arido', 'yermo'],
    req: ['ing', 1],
    cr: 110,
    ore: 40,
    tn: 4,
    rw: { cr: 90 },
    d: 'Bajo la arena hay restos que se venden bien.',
  },
  cienaga: {
    n: 'Ciénaga ácida',
    t: ['tundra', 'oceanico', 'continental'],
    req: ['bio', 2],
    cr: 140,
    ore: 40,
    tn: 5,
    rw: { rp: 80 },
    d: 'Su química ácida es un misterio para la ciencia.',
  },
  grietas: {
    n: 'Grietas sísmicas',
    t: ['helado', 'tundra', 'continental', 'oceanico', 'arido', 'volcanico', 'yermo'],
    req: ['ing', 4],
    cr: 200,
    ore: 90,
    tn: 6,
    rw: { ore: 160 },
    d: 'Estabilizarlas expone minerales profundos.',
  },
  madriguera: {
    n: 'Madrigueras de depredadores',
    t: ['continental', 'tundra', 'arido'],
    req: ['fis', 1],
    cr: 90,
    ore: 30,
    tn: 3,
    rw: { cr: 60 },
    d: 'Pieles y trofeos para el mercado.',
  },
};
const OBS_POP = 0.1,
  OBS_CAP = 0.15;
const obsM = (p, k) => 1 - k * (p.obs || []).length;
const surfKnown = p => p.owner === 0 || !!(G && G.visited && G.visited[p.id]);
function bioMult(p, k) {
  const bi = p.bio && BIOS[p.bio];
  if (!bi || p.bioSt === 'err') return 1;
  let v = k === 'st' ? bi.st || 0 : bi.b[k];
  if (v == null) return k === 'st' ? 0 : 1;
  if (p.bioSt === 'apr' && (k === 'st' ? v > 0 : v > 1)) v = k === 'st' ? v * 2 : 1 + (v - 1) * 2;
  return v;
}
function genSurface(p, R) {
  p.bio = null;
  p.bioSt = 'nat';
  p.bioT = 0;
  p.obs = [];
  p.clr = null;
  p.errT = 0;
  const ok = Object.keys(BIOS).filter(k => BIOS[k].t.includes(p.ptype));
  if (ok.length && R() < (isGas(p) ? 0.25 : 0.32)) {
    const w = ok.map(k => (BIOS[k].rare ? 0.35 : 1)),
      tot = w.reduce((a, b) => a + b, 0);
    let r = R() * tot;
    p.bio = ok.find((k, i) => (r -= w[i]) < 0) || ok[0];
  }
  if (isGas(p)) return;
  const oo = Object.keys(OBST).filter(k => OBST[k].t.includes(p.ptype));
  if (oo.length && R() < 0.4) {
    p.obs.push(oo[(R() * oo.length) | 0]);
    if (R() < 0.25) {
      const k = oo[(R() * oo.length) | 0];
      if (!p.obs.includes(k)) p.obs.push(k);
    }
  }
}
const canClear = (p, k) => {
  const o = OBST[k],
    f = p.owner >= 0 && G.f[p.owner];
  return !!f && !p.clr && p.obs.includes(k) && TL(p.owner, o.req[0]) >= o.req[1] && f.cr >= o.cr && p.ore >= o.ore;
};
function startClear(p, k) {
  if (!canClear(p, k)) return false;
  const o = OBST[k];
  G.f[p.owner].cr -= o.cr;
  p.ore -= o.ore;
  p.clr = { k, left: o.tn };
  return true;
}
const canBio = (p, a) => {
  const f = p.owner >= 0 && G.f[p.owner],
    c = BIO_COST[a];
  if (!f || !p.bio || p.bioSt === 'err' || f.cr < c.cr || p.ore < c.ore) return false;
  return a === 'est'
    ? p.bioSt === 'nat'
    : a === 'apr'
      ? p.bioSt === 'con'
      : a === 'err'
        ? p.bioSt !== 'est' && TL(p.owner, 'bio') >= 1
        : false;
};
function bioAct(p, a) {
  if (!canBio(p, a)) return false;
  const c = BIO_COST[a],
    f = G.f[p.owner];
  f.cr -= c.cr;
  p.ore -= c.ore;
  if (a === 'est') {
    p.bioSt = 'est';
    p.bioT = c.t;
  } else if (a === 'apr') p.bioSt = 'apr';
  else {
    const n = BIOS[p.bio].n;
    p.bio = null;
    p.bioSt = 'nat';
    p.errT = G.turn + 10;
    if (p.owner === 0) log(`Erradicas ${n.toLowerCase()} de ${p.name}. La población lo vive como una pérdida.`, '', p.id);
  }
  return true;
}
function stepSurface(p) {
  const f = G.f[p.owner];
  if (p.clr && --p.clr.left <= 0) {
    const k = p.clr.k,
      o = OBST[k],
      rw = o.rw;
    p.clr = null;
    p.obs = p.obs.filter(x => x !== k);
    if (rw.cr) f.cr += rw.cr;
    if (rw.rp) f.rp += rw.rp;
    if (rw.ore) p.ore += rw.ore;
    if (rw.fuel) p.fuel += rw.fuel;
    if (p.owner === 0) {
      log(
        `${o.n} despejado en ${p.name}: ${Object.entries(rw)
          .map(([r, v]) => `+${v} ${{ cr: 'cr', rp: 'ciencia', ore: 'mineral', fuel: 'combustible' }[r]}`)
          .join(', ')}.`,
        'g',
        p.id,
      );
      pushNotif('col', 'ore', o.n + ' despejado', p.name, { p: p.id });
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, '#e8c37a');
    }
  }
  if (p.bioSt === 'est' && --p.bioT <= 0) {
    const bi = BIOS[p.bio],
      rp = Math.round((60 + 12 * techSum(p.owner)) * (bi.study || 1));
    p.bioSt = 'con';
    f.rp += rp;
    if (p.owner === 0) {
      log(`Estudio de ${bi.n.toLowerCase()} en ${p.name} completado: +${rp} ciencia. Ya puedes aprovecharla.`, 'g', p.id);
      pushNotif('sci', 'bio', bi.n + ' estudiada', p.name + ' · +' + rp + ' ciencia', { p: p.id });
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, bi.col);
    }
  }
  if (p.prim && p.prim.st === 'int' && p.prim.t > 0 && --p.prim.t <= 0) {
    p.prim.st = 'done';
    p.pop += 35;
    if (p.owner === 0) {
      log(`Los ${p.prim.n} se han integrado en ${p.name}: +35k población y +10 % crecimiento.`, 'g', p.id);
      pushNotif('col', 'pop', p.prim.n + ' integrados', p.name + ' · +35k pob.', { p: p.id });
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, '#7be08f');
    }
  }
}
const PRIM_N = ['Korvani', 'Tarellianos', 'Velox', 'Mireni', 'Solkari', 'Othari', 'Nyxios', 'Drelianos', 'Kaldari', 'Zephiri'];
const PRIM_ERA = ['Edad del Bronce', 'Edad del Hierro', 'Era Industrial', 'Era Atómica'];
const PRIM_ST = { nat: 'Sin contacto', pro: 'Protegidos', int: 'Integrando', done: 'Integrados', exp: 'Explotados' };
function genPrims() {
  if (!G) return;
  const R = seeded(((G.opt && G.opt.seed) || 'P') + '|prim');
  let ni = 0;
  for (const p of G.planets) {
    if (p.prim !== undefined) continue;
    p.prim = null;
    if (p.owner >= 0 || isGas(p) || p.ptype === 'yermo' || R() >= 0.14) continue;
    p.prim = { n: PRIM_N[ni++ % PRIM_N.length], era: PRIM_ERA[(R() * PRIM_ERA.length) | 0], st: 'nat', t: 0 };
  }
}
function primAct(p, a) {
  const pr = p.prim;
  if (!pr || p.owner < 0 || pr.st === 'done') return false;
  const f = G.f[p.owner];
  if (a === 'pro' && pr.st !== 'pro' && f.cr >= 60) {
    f.cr -= 60;
    pr.st = 'pro';
    pr.t = 0;
    return true;
  }
  if (a === 'int' && pr.st !== 'int' && f.cr >= 140) {
    f.cr -= 140;
    pr.st = 'int';
    pr.t = 4;
    return true;
  }
  if (a === 'exp' && pr.st !== 'exp' && f.cr >= 40) {
    f.cr -= 40;
    pr.st = 'exp';
    pr.t = 0;
    if (p.owner === 0 && G.dip)
      for (const i of rivals())
        if (G.f[i].alive && G.dip[i] && G.dip[i].met && (RC(i).pers === 'diplomatico' || RC(i).pers === 'cientifico'))
          G.dip[i].op = Math.max(-100, G.dip[i].op - 10);
    return true;
  }
  return false;
}
// un gigante gaseoso con hábitat orbital cuenta como mundo habitable
const gasBody = p => !!(PTYPES[p.ptype] && PTYPES[p.ptype].gas),
  isGas = p => gasBody(p) && p.wc !== 'habitat';
const tempType = (t, id = 0) =>
  t < 20 ? 'helado' : t < 40 ? 'tundra' : t <= 60 ? (id % 11 < 5 ? 'oceanico' : 'continental') : t <= 80 ? 'arido' : 'volcanico';
function syncType(p) {
  if (p.ptype === 'gaseoso' || p.ptype === 'yermo') return;
  if (p.temp >= 40 && p.temp <= 60 && (p.ptype === 'oceanico' || p.ptype === 'continental')) return;
  p.ptype = tempType(p.temp, p.id);
}
const featKnown = (p, k) => !PFEATS[k].hid || p.owner === 0 || !!(G && G.visited && G.visited[p.id]);
const knownFeats = p => (p.feats || []).filter(k => PFEATS[k] && featKnown(p, k));
const hiddenFeats = p => (p.feats || []).filter(k => PFEATS[k] && !featKnown(p, k));
const RPM = { def: 1, fac: 1, ship: 1 };
function pm(p, k) {
  let m = bioMult(p, k);
  {
    const S = G && G.sys && p.sys != null ? G.sys[p.sys] : null,
      sv = S && S.sv && SVAR[S.sv];
    if (sv && sv.b[k]) m *= sv.b[k];
  }
  if (RPM[k] && p.owner >= 0 && G && G.f[p.owner]) m *= k === 'ship' ? B(p.owner, k) : BP(p, k);
  if (k === 'def' && hasRTech(p.owner, 'escudo0')) m *= 1.15;
  if (p.prim) {
    if (p.prim.st === 'done' && k === 'grow') m *= 1.1;
    if (p.prim.st === 'exp' && (k === 'mine' || k === 'fac')) m *= 1.25;
  }
  const pt = PTYPES[p.ptype];
  if (pt && pt.b[k]) m *= pt.b[k];
  if (p.wc && WCLS[p.wc].b[k]) m *= WCLS[p.wc].b[k];
  for (const f of p.feats || []) if (PFEATS[f] && PFEATS[f].b[k]) m *= PFEATS[f].b[k];
  const sp = p.spec && SPECS[p.spec];
  if (sp && sp.b[k]) m *= sp.b[k];
  for (const u of p.ub || []) if (UBLD[u] && UBLD[u].b && UBLD[u].b[k]) m *= UBLD[u].b[k];
  return m;
}
