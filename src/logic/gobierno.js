/* ---------- identidad política y consejo civil ---------- */
const ETHICS = {
  mil: { n: 'Belicista', opp: 'pac', effect: 'atk' },
  pac: { n: 'Pacifista', opp: 'mil', effect: 'stab' },
  xen: { n: 'Xenófilo', opp: 'ais', effect: 'trade' },
  ais: { n: 'Xenófobo', opp: 'xen', effect: 'def' },
  mat: { n: 'Laico', opp: 'esp', effect: 'sci' },
  esp: { n: 'Religioso', opp: 'mat', effect: 'coh' },
  igu: { n: 'Igualitario', opp: 'aut', effect: 'grow' },
  aut: { n: 'Autoritario', opp: 'igu', effect: 'mine' },
};
const AUTHORITIES = {
  dem: { n: 'Asamblea', effect: 'coh', no: 'aut', elec: true },
  oli: { n: 'Tecnocracia', effect: 'sci' },
  imp: { n: 'Dinastía', effect: 'def', no: 'igu' },
  corp: { n: 'Consorcio', effect: 'trade' },
  ges: { n: 'Mente unida', effect: 'grow' },
  rep: { n: 'República', effect: 'tax', elec: true },
  dic: { n: 'Dictadura', effect: 'fac', fx: { mine: 0.12, fac: 0.12, grow: -0.03 } },
  sup: { n: 'Supremacía', effect: 'atk', no: 'xen' },
  jun: { n: 'Junta militar', effect: 'def', coup: true, fx: { atk: 0.08, tax: -0.05 } },
};
const CIVICS = {
  academias: { n: 'Academias abiertas', effect: 'sci', eth: 'mat', auth: null },
  arsenales: { n: 'Arsenales ciudadanos', effect: 'atk', eth: 'mil', auth: null },
  mediacion: { n: 'Cuerpos de mediación', effect: 'stab', eth: 'pac', auth: null },
  intercambio: { n: 'Casas de intercambio', effect: 'trade', eth: 'xen', auth: null },
  custodios: { n: 'Custodios de frontera', effect: 'def', eth: 'ais', auth: null },
  santuarios: { n: 'Santuarios de memoria', effect: 'coh', eth: 'esp', auth: null },
  cooperativas: { n: 'Cooperativas orbitales', effect: 'fac', eth: 'igu', auth: null },
  cuotas: { n: 'Cuotas extractivas', effect: 'mine', eth: 'aut', auth: null },
  cartografia: { n: 'Servicio cartográfico', effect: 'scan', eth: null, auth: null },
  navegantes: { n: 'Escuelas de navegantes', effect: 'spd', eth: null, auth: null },
  colonos: { n: 'Pactos de colonos', effect: 'grow', eth: null, auth: null },
  astilleros: { n: 'Contratos de astillero', effect: 'ship', eth: null, auth: null },
  archivo: { n: 'Archivo administrativo', effect: 'admin', eth: null, auth: null },
  dividendos: { n: 'Dividendos sociales', effect: 'tax', eth: null, auth: 'corp' },
  simbiosis: { n: 'Simbiosis coral', effect: 'grow', eth: null, auth: 'ges' },
  redundancia: { n: 'Redundancia neural', effect: 'sci', eth: null, auth: 'ges' },
};
const GOV_PROFILES = [
  { mil: 0, xen: 1, igu: 2 },
  { mil: 2, aut: 1 },
  { gestalt: 'hive' },
  { xen: 1, aut: 1, mat: 1 },
  { mat: 2, pac: 1 },
  { mil: 1, xen: 1, igu: 1 },
  { esp: 2, pac: 1 },
  { xen: 2, igu: 1 },
  { mil: 1, aut: 2 },
  { gestalt: 'hive' },
  { mil: 2, mat: 1 },
  { gestalt: 'hive' },
];
function civicSlots(o) {
  return techSum(o) >= 15 ? 3 : 2;
}
function civicCompatible(id, g) {
  const c = CIVICS[id];
  return !!c && (!c.eth || (g.ethics[c.eth] || 0) > 0) && (!c.auth || g.authority === c.auth);
}
function validIdentity(g, slots = 2) {
  if (
    !g ||
    !AUTHORITIES[g.authority] ||
    !g.ethics ||
    !Array.isArray(g.civics) ||
    new Set(g.civics).size !== g.civics.length ||
    g.civics.length !== slots
  )
    return false;
  if (g.gestalt) {
    if (!['hive', 'machine'].includes(g.gestalt) || g.authority !== 'ges' || Object.values(g.ethics).some(v => v !== 0)) return false;
  } else {
    if (
      g.authority === 'ges' ||
      Object.keys(g.ethics).some(k => !ETHICS[k]) ||
      Object.values(g.ethics).some(v => !Number.isInteger(v) || v < 0 || v > 2) ||
      Object.values(g.ethics).reduce((a, b) => a + b, 0) !== 3
    )
      return false;
    if (Object.keys(ETHICS).some(k => g.ethics[k] > 0 && g.ethics[ETHICS[k].opp] > 0)) return false;
    const no = AUTHORITIES[g.authority].no;
    if (no && g.ethics[no]) return false;
  }
  return g.civics.every(id => civicCompatible(id, g));
}
function defaultIdentity(race) {
  const profile = GOV_PROFILES[race % GOV_PROFILES.length],
    gestalt = profile.gestalt || null,
    ethics = gestalt ? {} : Object.fromEntries(Object.entries(profile).filter(([, v]) => v > 0));
  const g = {
    v: 1,
    ethics,
    gestalt,
    authority: gestalt
      ? 'ges'
      : race === 3
        ? 'corp'
        : ethics.igu === 2
          ? 'dem'
          : ethics.igu
            ? 'rep'
            : ethics.aut === 2
              ? 'dic'
              : ethics.mil === 2
                ? ethics.aut
                  ? 'imp'
                  : 'sup'
                : 'oli',
    civics: [],
    leaders: [],
    branches: [],
    reform: -100,
    serial: 0,
  };
  g.civics = Object.keys(CIVICS)
    .filter(id => civicCompatible(id, g))
    .slice(0, 2);
  return g;
}
function initGovernment(f) {
  if (!f.gov || !validIdentity(f.gov, f.gov.civics?.length) || f.gov.civics.length < 2 || f.gov.civics.length > 3) {
    const custom = f.id === 0 && G.opt.identity;
    f.gov =
      custom && validIdentity(custom)
        ? Object.assign(defaultIdentity(f.race), JSON.parse(JSON.stringify(custom)))
        : defaultIdentity(f.race);
  }
  const g = f.gov;
  if (!Array.isArray(g.leaders)) g.leaders = [];
  if (!Array.isArray(g.branches)) g.branches = [];
  if (!Number.isFinite(g.serial)) g.serial = 0;
  if (!Number.isFinite(g.reform)) g.reform = -100;
  g.leaders = g.leaders
    .filter(
      l =>
        l &&
        ['sci', 'gov'].includes(l.role) &&
        Number.isInteger(l.id) &&
        Number.isFinite(l.xp) &&
        ['analitico', 'organizador', 'mediador'].includes(l.trait),
    )
    .slice(0, 12);
  g.branches = [...new Set(g.branches.filter(o => Number.isInteger(o) && o >= 0 && o < G.f.length && o !== f.id))];
}
function governmentBonus(o, key) {
  const g = G?.f[o]?.gov;
  if (!g) return 0;
  let sum = 0;
  for (const [k, v] of Object.entries(g.ethics)) if (ETHICS[k]?.effect === key) sum += v * (key === 'stab' ? 3 : 0.04);
  if (AUTHORITIES[g.authority].effect === key) sum += 0.03;
  if (g.gestalt === 'machine' && key === 'hp') sum += 0.06;
  if (g.gestalt === 'machine' && key === 'grow') sum -= 0.03;
  if (g.gestalt === 'hive' && key === 'grow') sum += 0.03;
  for (const id of g.civics) if (CIVICS[id].effect === key) sum += key === 'stab' ? 5 : key === 'admin' ? 15 : 0.06;
  const A = AUTHORITIES[g.authority];
  if (A.fx && A.fx[key]) sum += A.fx[key];
  if (A.elec && g.ruler && ETHICS[g.ruler.k]?.effect === key) sum += key === 'stab' ? 5 : RULER_B;
  if (g.authority === 'sup' && key === 'coh' && typeof hostile === 'function' && G.f.some(x => x.alive && x.id !== o && hostile(o, x.id)))
    sum += 0.05;
  return sum;
}
function leaderLevel(l) {
  return Math.min(5, 1 + Math.floor(Math.sqrt(Math.max(0, l.xp) / 20)));
}
function civilLeader(o, role, target) {
  return G.f[o]?.gov?.leaders.find(l => l.role === role && String(l.target) === String(target));
}
function governorBonus(p, key) {
  const l = civilLeader(p.owner, 'gov', p.id);
  if (!l) return 0;
  return key === 'stab'
    ? l.trait === 'mediador'
      ? leaderLevel(l) * 2
      : leaderLevel(l)
    : l.trait === 'organizador' && key === 'fac'
      ? leaderLevel(l) * 0.02
      : 0;
}
function scientistMult(o, k) {
  const l = civilLeader(o, 'sci', k);
  return l ? 1 + leaderLevel(l) * 0.02 + (l.trait === 'analitico' ? 0.03 : 0) : 1;
}
function recruitCivil(o, role, target) {
  const f = G.f[o];
  if (!f?.alive || f.cr < 80 || !['sci', 'gov'].includes(role) || f.gov.leaders.length >= 12 || civilLeader(o, role, target)) return false;
  if (role === 'sci' ? !TECH[target] : !P(+target) || P(+target).owner !== o) return false;
  const id = ++f.gov.serial,
    R = seeded(G.opt.seed + '|leader|' + o + '|' + id),
    names = ['Aren', 'Neris', 'Tovan', 'Selka', 'Orin', 'Velis', 'Daren', 'Iria'],
    traits = ['analitico', 'organizador', 'mediador'];
  f.cr -= 80;
  f.gov.leaders.push({
    id,
    n: names[Math.floor(R() * names.length)] + ' ' + (id + 10),
    role,
    target: role === 'gov' ? +target : target,
    xp: 0,
    trait: traits[Math.floor(R() * traits.length)],
  });
  return true;
}
function dismissCivil(o, id) {
  const g = G.f[o].gov,
    l = g.leaders.find(l => l.id === +id);
  if (!l) return false;
  g.leaders = g.leaders.filter(x => x.id !== l.id);
  return true;
}
function assignCivil(o, id, target) {
  const f = G.f[o],
    l = f.gov.leaders.find(l => l.id === +id);
  if (!l || !f.alive) return false;
  if (target === '') {
    l.target = null;
    return true;
  }
  if (l.role === 'sci' ? !TECH[target] : !P(+target) || P(+target).owner !== o) return false;
  const other = civilLeader(o, l.role, target);
  if (other && other !== l) return false;
  l.target = l.role === 'gov' ? +target : target;
  return true;
}
function reformCivics(o, ids) {
  const f = G.f[o],
    g = f.gov;
  if (!f.alive || f.coh < 100 || G.turn - g.reform < 20 || !validIdentity({ ...g, civics: ids }, civicSlots(o))) return false;
  if (ids.length === g.civics.length && ids.every(id => g.civics.includes(id))) return false;
  f.coh -= 100;
  g.civics = [...ids];
  g.reform = G.turn;
  clearCaches();
  return true;
}
function factionReport(o) {
  const f = G.f[o],
    g = f.gov;
  if (!g || g.gestalt || g.authority === 'dic') return [];
  const ps = G.planets.filter(p => p.owner === o),
    pop = ps.reduce((a, p) => a + p.pop, 0),
    wars = G.f.some(x => x.alive && x.id !== o && hostile(o, x.id)),
    trade = tradePartners(o) > 0;
  const conditions = {
    mil: wars,
    pac: !wars,
    xen: trade,
    ais: o === 0 ? !G.dip?.some(d => d && (d.open || d.ally)) : !G.f.some(x => x.id !== o && getAid(o, x.id)?.state === 'ali'),
    mat: ps.some(p => p.labs >= 8),
    esp: (f.doc || []).length >= 3,
    igu: ps.every(p => p.tax <= 10),
    aut: ps.reduce((a, p) => a + p.ore, 0) >= 200,
  };
  const demands = {
    mil: 'En guerra',
    pac: 'En paz',
    xen: 'Comercio exterior',
    ais: 'Fronteras cerradas',
    mat: 'Laboratorios activos',
    esp: 'Doctrinas adoptadas',
    igu: 'Impuestos moderados',
    aut: 'Reservas de mineral',
  };
  const weights = Object.keys(ETHICS).map(k => {
      let w = 0;
      for (const p of ps)
        w +=
          p.pop *
          (1 +
            (g.ethics[k] || 0) * 2 +
            (k === 'mat'
              ? Math.min(1, p.labs / 30)
              : k === 'aut'
                ? Math.min(1, p.mines / 40)
                : k === 'igu'
                  ? Math.max(0, 10 - p.tax) * 0.1
                  : 0));
      return { k, w: pop ? w : 0 };
    }),
    total = weights.reduce((a, x) => a + x.w, 0);
  return weights.map(({ k, w }) => ({
    k,
    support: total ? w / total : 0,
    approval: conditions[k] ? 80 : 25,
    met: conditions[k],
    demand: demands[k],
  }));
}
function factionCohesion(o) {
  return factionReport(o).reduce((sum, f) => sum + f.support * (f.approval - 50) * 0.08, 0);
}
function factionStability(o) {
  return factionReport(o).reduce((sum, f) => sum + f.support * (f.approval - 50) * 0.12, 0);
}
function hasTradeBetween(a, b) {
  if (a === b) return false;
  if (a === 0 || b === 0) return !!G.dip?.[a || b]?.trade;
  const d = getAid(a, b);
  return !!d && (d.state === 'ali' || d.trade === true);
}
function canOpenBranch(o, target) {
  return (
    G.f[o]?.gov?.authority === 'corp' &&
    G.f[o].alive &&
    G.f[target]?.alive &&
    o !== target &&
    !hostile(o, target) &&
    hasTradeBetween(o, target) &&
    !G.f[o].gov.branches.includes(target) &&
    G.f[o].cr >= 180
  );
}
function openBranch(o, target) {
  if (!canOpenBranch(o, target)) return false;
  G.f[o].cr -= 180;
  G.f[o].gov.branches.push(target);
  return true;
}
function branchIncome(o) {
  let value = 0;
  for (const f of G.f)
    for (const target of f.gov?.branches || [])
      if (f.alive && G.f[target]?.alive && !hostile(f.id, target) && hasTradeBetween(f.id, target)) {
        const base = G.planets.filter(p => p.owner === target).reduce((a, p) => a + income(p), 0);
        if (f.id === o) value += base * 0.05;
        if (target === o) value += base * 0.02;
      }
  return value;
}
function civilUpkeep(o) {
  return (G.f[o].gov?.leaders.length || 0) * 2;
}
// mecánicas únicas que actúan cada turno (Lumini, Myrr y Syllar)
function stepRaces() {
  for (const f of G.f) {
    if (!f.alive) continue;
    stepMigration(f);
    stepRights(f);
    const u = RU(f.id);
    if (u === 'cri' && (f.cry || 0) > 40) {
      const c = Math.min(4, f.cry - 40);
      f.cry -= c;
      f.rp = (f.rp || 0) + c * 4;
    }
    if (u === 'tel' && f.id === 0 && G.dip)
      for (let i = 1; i < G.f.length; i++) {
        const d = G.dip[i];
        if (d && !d.met && G.f[i].alive) {
          d.met = true;
          d.since = G.turn;
          if (RU(i) === 'dipl') d.op = Math.min(100, d.op + 20);
          log(`Vuestras mentes rozan las de ${empA(i)}: primer contacto telepático.`, 'g');
        }
      }
    if (u === 'mic' && G.turn % 4 === f.id % 4)
      for (const p of G.planets.filter(q => q.owner === f.id && q.pop >= 50)) {
        if (sysOwner(p) !== f.id) continue;
        const q = SY(p.sys)
          .pl.map(P)
          .find(
            x =>
              x &&
              x.owner < 0 &&
              !isGas(x) &&
              hab(x, f.id) >= 0.3 &&
              !(staAt(x) && staAt(x).owner !== f.id) &&
              !G.ships.some(s => s.at === x.id && s.owner !== f.id && T[s.type].atk > 0),
          );
        if (!q || Math.random() > 0.6) continue;
        q.owner = f.id;
        OWNV++;
        q.pop = 8;
        q.mix = null;
        q.tax = 10;
        q.built = false;
        q.spec = null;
        q.gov = false;
        q.terra = false;
        p.pop -= 8;
        expelFrom(q, f.id);
        if (f.id === 0) log(`El micelio se extiende de ${p.name} a ${q.name}: nueva colonia.`, 'g', q.id);
        break;
      }
  }
}
function stepGovernment() {
  const before = G.f[0].cr;
  for (const f of G.f) {
    if (!f.alive) continue;
    const g = f.gov;
    for (const l of g.leaders) {
      if (l.role === 'gov' && P(l.target)?.owner !== f.id) l.target = null;
      if (l.target !== null) l.xp += (l.trait === 'organizador' ? 1.2 : 1) * (RC(f.id).b.lead || 1);
    }
    f.cr = Math.max(0, f.cr + branchIncome(f.id) - civilUpkeep(f.id));
    stepRegime(f);
  }
  return G.f[0].cr - before;
}
/* ---------- regímenes: elecciones, dictadura, supremacía y golpes de Estado ---------- */
const ELEC_EVERY = 20,
  RULER_B = 0.08,
  OPP_MAX = 100,
  COUP_T = 8,
  JUN_MIN = 30;
const RULER_NAMES = ['Aren', 'Neris', 'Tovan', 'Selka', 'Orin', 'Velis', 'Daren', 'Iria', 'Kael', 'Mirra', 'Sabek', 'Luthe'],
  RULER_LAST = ['Vessk', 'Ilan', 'Moradi', 'Tesh', 'Calder', 'Renn', 'Aldra', 'Okoro', 'Sarn', 'Delvi'];
const govOf = o => G.f[o]?.gov,
  hasElections = o => !!AUTHORITIES[govOf(o)?.authority]?.elec && !govOf(o).gestalt;
/* candidatos: las tres facciones con más apoyo; el gobernante saliente arrastra su gestión */
function electionCands(o) {
  const g = govOf(o),
    R = seeded(G.opt.seed + '|elec|' + o + '|' + G.turn);
  const c = factionReport(o)
    .filter(x => x.support > 0)
    .sort((a, b) => b.support - a.support)
    .slice(0, 3)
    .map(x => {
      let v = x.support * 100 * (x.met ? 1.15 : 0.85);
      if (g.ruler && g.ruler.k === x.k) v *= g.ruler.ok >= g.ruler.d / 2 ? 1.25 : 0.75;
      return {
        k: x.k,
        n:
          g.ruler && g.ruler.k === x.k
            ? g.ruler.n
            : RULER_NAMES[Math.floor(R() * RULER_NAMES.length)] + ' ' + RULER_LAST[Math.floor(R() * RULER_LAST.length)],
        v,
      };
    });
  const tot = c.reduce((a, x) => a + x.v, 0) || 1;
  c.forEach(x => (x.v = Math.max(1, Math.round((x.v / tot) * 100))));
  return c;
}
function electRuler(o, c, boost) {
  const g = govOf(o);
  if (!c || !c.length || !hasElections(o)) return null;
  const pool = c.map((x, i) => ({ ...x, v: x.v + (i === boost ? 20 : 0) })),
    tot = pool.reduce((a, x) => a + x.v, 0);
  let r = Math.random() * tot,
    w = pool[pool.length - 1];
  for (const x of pool) {
    r -= x.v;
    if (r <= 0) {
      w = x;
      break;
    }
  }
  const re = !!(g.ruler && g.ruler.n === w.n);
  g.ruler = { n: w.n, k: w.k, t: G.turn, ok: 0, d: 0 };
  clearCaches();
  return { n: w.n, k: w.k, p: Math.round((w.v / tot) * 100), re };
}
/* cambia la autoridad conservando una identidad válida (los pilares incompatibles se sustituyen) */
function setAuthority(o, k) {
  const f = G.f[o],
    g = f.gov,
    n = g.civics.length;
  if (!AUTHORITIES[k] || g.gestalt || (AUTHORITIES[k].no && g.ethics[AUTHORITIES[k].no])) return false;
  g.authority = k;
  g.civics = g.civics.filter(id => civicCompatible(id, g));
  for (const id of Object.keys(CIVICS)) {
    if (g.civics.length >= n) break;
    if (!g.civics.includes(id) && civicCompatible(id, g)) g.civics.push(id);
  }
  g.ruler = null;
  g.next = AUTHORITIES[k].elec ? G.turn + 1 : null;
  g.since = G.turn;
  g.unrest = 0;
  if (k === 'dic') g.opp = Math.max(g.opp || 0, 30);
  else {
    g.opp = 0;
    g.pol = false;
  }
  if (k !== 'sup') for (const p of G.planets) if (p.owner === o) p.subj = null;
  clearCaches();
  return true;
}
const canDemo = o => {
  const f = G.f[o],
    g = f.gov;
  return g.authority === 'dic' && (g.opp || 0) <= 30 && f.coh >= 150;
};
const canJunElec = o => {
  const f = G.f[o],
    g = f.gov;
  return g.authority === 'jun' && G.turn - (g.since || 0) >= JUN_MIN && f.coh >= 100;
};
function regimeAction(o, a, arg) {
  const f = G.f[o],
    g = f?.gov;
  if (!g || !f.alive) return false;
  if (a === 'pol' && g.authority === 'dic') {
    g.pol = !g.pol;
    return true;
  }
  if (a === 'prop' && g.authority === 'dic' && f.coh >= 60 && (g.opp || 0) > 0) {
    f.coh -= 60;
    g.opp = Math.max(0, g.opp - 15);
    return true;
  }
  if (a === 'purge' && g.authority === 'dic' && !(g.purge > G.turn)) {
    g.purge = G.turn + 10;
    g.opp = Math.min(OPP_MAX, (g.opp || 0) + 20);
    for (const p of G.planets) if (p.owner === o) p.pop = Math.max(1, p.pop * 0.95);
    return true;
  }
  if (a === 'demo' && canDemo(o)) {
    f.coh -= 150;
    return setAuthority(o, 'rep');
  }
  if (a === 'junelec' && canJunElec(o)) {
    f.coh -= 100;
    return setAuthority(o, 'rep');
  }
  if (a === 'subj') {
    const p = P(+arg);
    if (!p || p.owner !== o || !p.subj) return false;
    p.subj = { m: p.subj.m === 'som' ? 'asi' : 'som', t: G.turn };
    return true;
  }
  return false;
}
/* un planeta sublevado expulsa al gobierno: queda libre y su población se dispersa */
function revolt(p) {
  const o = p.owner;
  OWNV++;
  Object.assign(p, {
    owner: -1,
    pop: 0,
    mines: Math.floor(p.mines * 0.5),
    fac: Math.floor(p.fac * 0.5),
    labs: Math.floor(p.labs * 0.5),
    def: 0,
    tax: 10,
    spec: null,
    terra: false,
    exc: null,
    mega: null,
    queue: [],
    lastShip: null,
    gb: null,
    subj: null,
    riot: 0,
    mix: null,
    emb: null,
  });
  if (o === 0) {
    moment(`${p.name} se subleva y expulsa a tu gobierno.`, 'r');
    log(`¡Rebelión en ${p.name}! El planeta se independiza y su población se dispersa.`, 'r', p.id);
  } else if (G.dip?.[o]?.met) log(`Rebelión en ${p.name}: el planeta se independiza de ${emp(o)}.`, '', p.id);
}
function stepRegime(f) {
  const o = f.id,
    g = f.gov,
    A = AUTHORITIES[g.authority];
  if (!A || g.gestalt || (typeof isTuto === 'function' && isTuto())) return;
  const ps = G.planets.filter(p => p.owner === o);
  if (!ps.length) return;
  if (A.elec) {
    if (g.next == null) g.next = G.turn + ELEC_EVERY;
    if (g.ruler) {
      g.ruler.d++;
      const m = factionReport(o).find(x => x.k === g.ruler.k);
      if (m && m.met) g.ruler.ok++;
    }
    if (G.turn >= g.next) {
      g.next = G.turn + ELEC_EVERY;
      const c = electionCands(o);
      if (c.length) {
        if (!isBot(o)) G.events.push({ k: 'eleccion', o: 0, c });
        else electRuler(o, c, -1);
      }
    }
  }
  if (g.authority === 'dic') {
    g.opp = Math.min(OPP_MAX, (g.opp || 0) + 0.3 + (g.pol ? 0.3 : 0));
    if (g.pol) f.cr = Math.max(0, f.cr - ps.length);
  }
  if (o === 0 && g.authority === 'sup' && G.turn % 10 === 0 && G.dip) for (const d of G.dip) if (d && d.met) d.op = Math.max(-60, d.op - 2);
  if (!['dic', 'jun', 'sup'].includes(g.authority)) {
    const avg = ps.reduce((a, p) => a + stab(p), 0) / ps.length;
    g.unrest = avg < 35 ? (g.unrest || 0) + 1 : Math.max(0, (g.unrest || 0) - 1);
    if (g.unrest >= COUP_T && Math.random() < 0.12) {
      g.unrest = 0;
      if (!isBot(o)) G.events.push({ k: 'golpe', o: 0 });
      else if (f.coh >= 100 && Math.random() < 0.5) {
        f.coh -= 100;
        g.resist = G.turn + 10;
      } else {
        setAuthority(o, 'jun');
        if (G.dip?.[o]?.met) log(`Golpe de Estado en ${emp(o)}: ahora gobierna una Junta militar.`, '');
      }
    }
  }
  const cap = capitalOf(o),
    opp = g.authority === 'dic' ? g.opp || 0 : 0;
  for (const p of ps) {
    if (p.subj && g.authority !== 'sup') p.subj = null;
    if (p.subj && p.subj.m === 'asi' && G.turn - p.subj.t >= 25) {
      p.subj = null;
      if (o === 0) log(`${p.name} se ha asimilado: ya forma parte de tu pueblo.`, 'g', p.id);
      continue;
    }
    const som = p.subj && p.subj.m === 'som';
    if (!som && opp < 40) continue;
    const s = stab(p);
    if (
      p !== cap &&
      !(o === 0 && typeof sitOn === 'function' && sitOn()) &&
      ((opp > 70 && s < 20) || (som && s < 15)) &&
      Math.random() < 0.03
    ) {
      revolt(p);
      continue;
    }
    if (!(p.riot > G.turn) && s < 35 && Math.random() < (opp >= 40 ? 0.04 + (opp - 40) / 500 : 0) + (som ? 0.06 : 0)) {
      p.riot = G.turn + 5;
      if (o === 0) log(`Disturbios en ${p.name}: su producción cae a la mitad durante 5 turnos.`, 'r', p.id);
    }
  }
}
function governmentAI(o) {
  const f = G.f[o],
    g = f.gov;
  rightsAI(o);
  if (G.turn % 20 === 0 && f.cr > 500) {
    const missing = Object.keys(TECH).find(k => !civilLeader(f.id, 'sci', k));
    if (missing) recruitCivil(f.id, 'sci', missing);
    else {
      const p = G.planets.find(p => p.owner === f.id && !civilLeader(f.id, 'gov', p.id));
      if (p) recruitCivil(f.id, 'gov', p.id);
    }
  }
  if (g.authority === 'corp' && f.cr > 500)
    for (const t of G.f)
      if (canOpenBranch(f.id, t.id)) {
        openBranch(f.id, t.id);
        break;
      }
  if (g.authority === 'dic') {
    if ((g.opp || 0) > 60) regimeAction(o, 'prop');
    if (!g.pol && f.cr > 400) g.pol = true;
    else if (g.pol && f.cr < 100) g.pol = false;
  }
  if (g.authority === 'sup')
    for (const p of G.planets) if (p.owner === o && p.subj && p.subj.m === 'som' && p.riot > G.turn) regimeAction(o, 'subj', p.id);
  if (canJunElec(o) && f.coh > 250) regimeAction(o, 'junelec');
  if (g.civics.length < civicSlots(f.id) && f.coh > 160) {
    const id = Object.keys(CIVICS).find(id => !g.civics.includes(id) && civicCompatible(id, g));
    if (id) reformCivics(f.id, [...g.civics, id]);
  }
}
