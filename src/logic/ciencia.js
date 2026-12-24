const TECH = {
  fis: { n: 'Física', d: '+12 % ataque y +9 % velocidad por nivel. Desbloquea cruceros (1), destructores (3) y acorazados (5).' },
  ing: {
    n: 'Ingeniería',
    d: '+12 % minería, +8 % fábricas y +12 % casco y defensas por nivel. Desbloquea estaciones nv. 2 (2), nv. 3 (4) y acorazados (4).',
  },
  bio: {
    n: 'Sociedad',
    d: '+6° de tolerancia térmica, +8 % crecimiento y +8 % comercio y cohesión por nivel. Nivel 3: desbloquea la terraformación.',
  },
};

/* ---------- árbol de ciencia ----------
   75 tecnologías en tres ramas de cinco líneas (fila = i%5) y cinco eras (columna). Los identificadores dependen de la posición en SCI_NAMES: no reordenar.
   SCI_TREE[rama][i] = {q:[todas estas],a:[al menos una],x:pareja que se cierra al elegirla,b:{bonos},u:{ub|cp|mod|ed|ru: lo que desbloquea}}
   f.science {v:3,done[],active,bank,plus,goal,auto}: plus son descubrimientos regalados sin carta y goal, la tecnología hacia la que se investiga sola. */
const SCI_LEVELS = [0, 3, 6, 9, 12, 15, 18, 20, 22],
  SCI_GATE = 3;
const SCI_RARITY = {
  std: { n: 'Estándar', col: '#4fb4d8' },
  key: { n: 'Clave', col: '#f4c14e' },
  fork: { n: 'Cruce', col: '#b388ff' },
  danger: { n: 'Peligrosa', col: '#ff6577' },
};
const SCI_NAMES = {
  fis: [
    'Óptica orbital',
    'Láser coherente',
    'Fusión confinada',
    'Navegación relativista',
    'Interferometría espacial',
    'Red de observatorios',
    'Lentes de plasma',
    'Reactores de helio',
    'Cartografía de saltos',
    'Matrices de escucha',
    'Cómputo fotónico',
    'Haces de partículas',
    'Confinamiento de antimateria',
    'Motores de curvatura',
    'Tomografía estelar',
    'Laboratorios de vacío',
    'Lanzas de fotones',
    'Núcleos de punto cero',
    'Geometría hiperespacial',
    'Sensores de neutrinos',
    'Red de cálculo cuántico',
    'Artillería de singularidad',
    'Horizontes cautivos',
    'Tránsito métrico',
    'Observación del continuo',
  ],
  ing: [
    'Prospección profunda',
    'Robótica industrial',
    'Aleaciones orbitales',
    'Astilleros modulares',
    'Bastiones magnéticos',
    'Taladros térmicos',
    'Cadenas automatizadas',
    'Cerámicas de impacto',
    'Diques de ensamblaje',
    'Escudos estratificados',
    'Extracción resonante',
    'Fabricación molecular',
    'Estructuras celulares',
    'Construcción en enjambre',
    'Fortificaciones adaptativas',
    'Minería del manto',
    'Forjas autónomas',
    'Blindaje regenerativo',
    'Diques gravitatorios',
    'Bastiones de fase',
    'Fractura planetaria',
    'Forjas de materia',
    'Cascos metamórficos',
    'Astilleros de continuo',
    'Defensa de horizonte',
  ],
  bio: [
    'Cultivos orbitales',
    'Hábitats sellados',
    'Protocolos comerciales',
    'Educación científica',
    'Administración colonial',
    'Medicina adaptativa',
    'Ciudades biosféricas',
    'Mercados interestelares',
    'Academias planetarias',
    'Censos interplanetarios',
    'Terapias genómicas',
    'Ecosistemas diseñados',
    'Contratos de tránsito',
    'Memoria colectiva',
    'Institutos de coordinación',
    'Simbiosis dirigida',
    'Ecologías sintéticas',
    'Redes de intercambio',
    'Inteligencia distribuida',
    'Gobierno policéntrico',
    'Evolución acelerada',
    'Biosferas perpetuas',
    'Economía de abundancia',
    'Conciencia expandida',
    'Administración del continuo',
  ],
};
const SCI_TREE = {
  fis: [
    { b: { sci: 0.03 } },
    { b: { atk: 0.03 } },
    { b: { fac: 0.02 } },
    { b: { spd: 0.03 } },
    { b: { scan: 0.06 } },
    { q: [0], x: 7, b: { sci: 0.05 }, u: { ub: 'observa' } },
    { q: [1], b: { atk: 0.04 } },
    { q: [2], x: 5, b: { upk: 0.1, fac: 0.03 }, u: { cp: 'reactor' } },
    { q: [3], b: { spd: 0.04, scan: 0.04 } },
    { q: [4], b: { scan: 0.1 } },
    { a: [5, 7], b: { sci: 0.05 } },
    { q: [6], x: 13, b: { atk: 0.06 }, u: { ed: 'asalto' } },
    { a: [7, 5], b: { hp: 0.03, spd: 0.03 } },
    { q: [8], x: 11, b: { spd: 0.1, ship: 0.03 }, u: { cp: 'curva' } },
    { q: [9], b: { scan: 0.1, sci: 0.03 } },
    { q: [10], b: { sci: 0.1 } },
    { q: [11], b: { atk: 0.07 }, u: { cp: 'foton' } },
    { q: [12], b: { hp: 0.04 }, u: { cp: 'fase' } },
    { q: [13], b: { spd: 0.08, trade: 0.04 }, u: { ed: 'salto' } },
    { q: [14], b: { sci: 0.05 }, u: { mod: 'neu' } },
    { a: [15, 17], b: { sci: 0.14 } },
    { a: [16, 18], b: { atk: 0.06 }, u: { cp: 'singular' } },
    { q: [17], b: { sci: 0.06, fac: 0.04 } },
    { a: [18, 16], b: { spd: 0.08, upk: 0.08 } },
    { q: [19], b: { scan: 0.15, sci: 0.04 } },
  ],
  ing: [
    { b: { mine: 0.04 } },
    { b: { fac: 0.02 } },
    { b: { hp: 0.03 } },
    { b: { ship: 0.02 } },
    { b: { def: 0.04 } },
    { q: [0], x: 6, b: { mine: 0.08 }, u: { ub: 'refineria' } },
    { q: [1], x: 5, b: { fac: 0.05 }, u: { ub: 'complejo' } },
    { q: [2], b: { hp: 0.04 } },
    { q: [3], b: { ship: 0.03 } },
    { q: [4], b: { def: 0.04 }, u: { ub: 'bastion' } },
    { a: [5, 6], b: { mine: 0.07 } },
    { a: [6, 5], b: { fac: 0.04 } },
    { q: [7], x: 13, b: { hp: 0.06 }, u: { cp: 'celdas' } },
    { q: [8], x: 12, b: { ship: 0.06 } },
    { q: [9], b: { def: 0.05 }, u: { mod: 'pro' } },
    { q: [10], b: { mine: 0.15 } },
    { q: [11], b: { fac: 0.04 }, u: { ed: 'forjas' } },
    { q: [12], b: { hp: 0.06 }, u: { cp: 'regen' } },
    { q: [13], b: { ship: 0.05 }, u: { ru: 'Cada astillero puede botar una nave más por turno.' } },
    { q: [14], b: { def: 0.06 } },
    { a: [15, 16], b: { mine: 0.15, fac: 0.05 } },
    { q: [16], b: { fac: 0.05 }, u: { ru: 'Cada 30 fábricas producen 1 de cristal por turno.' } },
    { a: [17, 18], b: { hp: 0.06 }, u: { ru: 'Modernizar naves cuesta la mitad.' } },
    { a: [18, 17], b: { ship: 0.04 }, u: { ru: 'Las naves de guerra nuevas salen con rango de veterana.' } },
    { q: [19], b: { def: 0.08 }, u: { ru: '+25 % de guarnición en todos tus planetas.' } },
  ],
  bio: [
    { b: { grow: 0.04 } },
    { b: { pop: 0.02 } },
    { b: { trade: 0.04 } },
    { b: { sci: 0.02 } },
    { b: { admin: 4 } },
    { q: [0], b: { grow: 0.05 } },
    { q: [1], b: { pop: 0.02 } },
    { q: [2], x: 8, b: { trade: 0.07, tax: 0.02 }, u: { ub: 'mercado' } },
    { q: [3], x: 7, b: { sci: 0.04 }, u: { ub: 'academia' } },
    { q: [4], b: { admin: 8 } },
    { q: [5], b: { grow: 0.06 }, u: { ub: 'clinica' } },
    { q: [6], b: { pop: 0.02, tol: 6 } },
    { q: [7], b: { trade: 0.06 }, u: { ed: 'transito' } },
    { q: [8], b: { sci: 0.04, coh: 0.1 }, u: { ed: 'memoria' } },
    { q: [9], b: { admin: 10 }, u: { ed: 'coordina' } },
    { q: [10], b: { grow: 0.15, pop: 0.03 } },
    { q: [11], b: { pop: 0.03 }, u: { ru: 'Terraformar cuesta un 30 % menos.' } },
    { a: [12, 13], b: { trade: 0.05, tax: 0.01 } },
    { a: [13, 12], x: 19, b: { sci: 0.06 } },
    { q: [14], x: 18, b: { stab: 5, admin: 12 } },
    { a: [15, 16], b: { pop: 0.06, grow: 0.12 } },
    { q: [16], b: { pop: 0.03, tol: 6 } },
    { q: [17], b: { tax: 0.03, trade: 0.05 } },
    { a: [18, 19], b: { coh: 0.15, sci: 0.03 } },
    { a: [19, 18], b: { admin: 20, stab: 3 } },
  ],
};
// tecnologías peligrosas: −2 de estabilidad y, cada turno, SCI_RISK_P de sufrir un accidente
const SCI_RISK_P = 0.015,
  SCI_RISK = {
    fis_15: {
      d: 'Una burbuja de vacío engulle parte de los laboratorios de un planeta.',
      w: p => p.labs,
      f: p => {
        p.labs = Math.floor(p.labs * 0.8);
      },
    },
    fis_20: {
      d: 'La red se bloquea y pierdes la investigación en reserva.',
      f: (p, f) => {
        for (const k in f.science.bank) f.science.bank[k] = 0;
      },
    },
    ing_15: {
      d: 'Un seísmo sepulta parte de las minas de un planeta.',
      w: p => p.mines,
      f: p => {
        p.mines = Math.floor(p.mines * 0.8);
      },
    },
    ing_20: {
      d: 'La corteza se abre: un planeta pierde habitantes y calma.',
      w: p => p.mines,
      f: p => {
        p.pop = Math.max(5, p.pop * 0.88);
        (p.tm = p.tm || []).push({ s: -15, t: G.turn + 6 });
      },
    },
    bio_15: {
      d: 'Los simbiontes se rebelan: una plaga diezma un planeta.',
      w: p => p.pop,
      f: p => {
        p.pop = Math.max(5, p.pop * 0.88);
      },
    },
    bio_20: {
      d: 'Mutaciones y protestas: −10 de estabilidad en todo el imperio durante 6 turnos.',
      f: (p, f) => {
        (f.tm = f.tm || []).push({ s: -10, t: G.turn + 6 });
      },
    },
  };
const SCI_CARDS = Object.fromEntries(
  Object.entries(SCI_NAMES).flatMap(([branch, names]) =>
    names.map((n, i) => {
      const t = SCI_TREE[branch][i],
        era = Math.floor(i / 5) + 1,
        id = branch + '_' + i,
        ids = l => (l || []).map(j => branch + '_' + j);
      return [
        id,
        {
          id,
          n,
          branch,
          era,
          track: i % 5,
          row: branch === 'fis' ? [0, 2, 1, 3, 4][i % 5] : i % 5,
          rarity: SCI_RISK[id] ? 'danger' : t.x != null ? 'fork' : t.u ? 'key' : 'std',
          req: ids(t.q),
          any: ids(t.a),
          x: t.x != null ? branch + '_' + t.x : null,
          b: t.b,
          u: t.u || null,
          cost: [70, 150, 280, 470, 720][era - 1],
        },
      ];
    }),
  ),
);
const SCI_LIST = Object.fromEntries(Object.keys(SCI_NAMES).map(k => [k, Object.values(SCI_CARDS).filter(c => c.branch === k)]));
const SCI_CACHE = new WeakMap();
// resumen de lo descubierto por un imperio: conjunto, suma de bonos, peligrosas y número por rama
function sciOf(o) {
  if (o < 0 || !G || !G.f || !G.f[o]) return null;
  const f = G.f[o],
    done = f.science && f.science.done;
  if (!done) return null;
  let c = SCI_CACHE.get(f);
  if (!c || c.done !== done || c.n !== done.length) {
    c = { done, n: done.length, set: new Set(done), b: {}, dg: 0, ct: { fis: 0, ing: 0, bio: 0 } };
    for (const id of done) {
      const t = SCI_CARDS[id];
      if (!t) continue;
      c.ct[t.branch]++;
      if (t.rarity === 'danger') c.dg++;
      for (const k in t.b) c.b[k] = (c.b[k] || 0) + t.b[k];
    }
    SCI_CACHE.set(f, c);
  }
  return c;
}
const hasSci = (o, id) => {
  const c = sciOf(o);
  return !!c && c.set.has(id);
};
const scienceBonus = (o, key) => sciOf(o)?.b[key] || 0;
const scienceCount = (o, k) => (sciOf(o)?.ct[k] || 0) + (G.f[o].science?.plus?.[k] || 0);
// una tecnología está cerrada si se eligió la otra del cruce o si ya no queda camino hasta ella
function scienceClosed(o, id) {
  const c = SCI_CARDS[id];
  if (!c || hasSci(o, id)) return false;
  if (c.x && hasSci(o, c.x)) return true;
  return c.req.some(q => scienceClosed(o, q)) || (c.any.length > 0 && c.any.every(q => scienceClosed(o, q)));
}
function scienceEligible(o, c) {
  return (
    !hasSci(o, c.id) &&
    !(c.x && hasSci(o, c.x)) &&
    c.req.every(q => hasSci(o, q)) &&
    (!c.any.length || c.any.some(q => hasSci(o, q))) &&
    scienceCount(o, c.branch) >= (c.era - 1) * SCI_GATE
  );
}
const scienceOpen = (o, k) => SCI_LIST[k].filter(c => scienceEligible(o, c));
function scienceIdle(o) {
  const s = G.f[o].science;
  return !!s && Object.keys(TECH).some(k => !s.active[k] && scienceOpen(o, k).length > 0);
}
function syncScience(f) {
  f.res = Object.keys(TECH).find(k => f.science.active[k]) || null;
}
// completa los descubrimientos que exige el nivel de una rama; los cruces y las peligrosas nunca se deciden solos
function fillScience(f, k) {
  const s = f.science,
    o = f.id,
    need = SCI_LEVELS[f.tech[k]];
  while (scienceCount(o, k) < need) {
    const c = scienceOpen(o, k)
      .filter(c => !c.x && c.rarity !== 'danger' && s.active[k] !== c.id)
      .sort((a, b) => a.cost - b.cost)[0];
    if (c) s.done.push(c.id);
    else s.plus[k] = (s.plus[k] || 0) + need - scienceCount(o, k);
  }
}
function initScience(f) {
  const legacy = !f.science || !(f.science.v >= 2),
    oldRes = f.res;
  if (legacy) f.science = { v: 3, done: [], active: {}, bank: { fis: 0, ing: 0, bio: 0 }, plus: {}, goal: null, auto: false };
  const s = f.science;
  s.v = 3;
  delete s.offers;
  delete s.draw;
  s.done = [...new Set((Array.isArray(s.done) ? s.done : []).filter(id => SCI_CARDS[id]))];
  for (const field of ['active', 'bank', 'plus']) if (!s[field] || typeof s[field] !== 'object' || Array.isArray(s[field])) s[field] = {};
  s.auto = s.auto === true;
  if (!SCI_CARDS[s.goal] || scienceClosed(f.id, s.goal) || s.done.includes(s.goal)) s.goal = null;
  for (const k of Object.keys(TECH)) {
    f.tech[k] = Math.max(0, Math.min(MAXL, Math.trunc(f.tech[k] || 0)));
    if (!Number.isFinite(s.bank[k]) || s.bank[k] < 0) s.bank[k] = 0;
    if (!Number.isSafeInteger(s.plus[k]) || s.plus[k] < 0) s.plus[k] = 0;
    fillScience(f, k);
    f.tech[k] = Math.max(f.tech[k], SCI_LEVELS.filter(n => n <= scienceCount(f.id, k)).length - 1);
    const c = SCI_CARDS[s.active[k]];
    if (!c || c.branch !== k || !scienceEligible(f.id, c)) s.active[k] = null;
  }
  if (legacy)
    for (const k of [oldRes, ...(Array.isArray(f.rq) ? f.rq : [])])
      if (TECH[k] && !s.active[k]) s.active[k] = scienceOpen(f.id, k).find(c => !c.x && c.rarity !== 'danger')?.id || null;
  f.rq = [];
  syncScience(f);
}
function grantScienceLevel(o, k) {
  const f = G.f[o];
  if (!TECH[k] || f.tech[k] >= MAXL) return false;
  f.tech[k]++;
  initScience(f);
  return true;
}
function chooseScience(o, id) {
  const c = SCI_CARDS[id],
    f = G.f[o];
  if (!c || !f?.alive) return false;
  const s = f.science;
  if (s.active[c.branch] || !scienceEligible(o, c)) return false;
  s.active[c.branch] = id;
  syncScience(f);
  return true;
}
// lo que falta por descubrir para llegar a una tecnología, ella incluida; en los cruces prefiere el camino más barato
function sciencePath(o, id, seen = new Set()) {
  const c = SCI_CARDS[id];
  if (!c || hasSci(o, id) || seen.has(id)) return seen;
  if (scienceClosed(o, id)) return seen;
  seen.add(id);
  for (const q of c.req) sciencePath(o, q, seen);
  if (c.any.length && !c.any.some(q => hasSci(o, q) || seen.has(q))) {
    const best = c.any
      .filter(q => !scienceClosed(o, q))
      .map(q => ({ q, n: sciencePath(o, q, new Set()).size }))
      .sort((a, b) => a.n - b.n)[0];
    if (best) sciencePath(o, best.q, seen);
  }
  return seen;
}
function setScienceGoal(o, id) {
  const s = G.f[o].science;
  if (id !== null && (!SCI_CARDS[id] || hasSci(o, id) || scienceClosed(o, id))) return false;
  s.goal = id;
  stepGoal(o);
  return true;
}
// la ciencia avanza sola hacia la meta: elige la siguiente del camino y, si falta abrir una era, la más barata que no decida nada importante
// siguiente paso hacia la meta en una rama
function goalNext(o, k, path) {
  const mine = path.filter(c => c.branch === k);
  if (!mine.length) return null;
  return (
    mine.filter(c => scienceEligible(o, c)).sort((a, b) => a.cost - b.cost)[0] ||
    scienceOpen(o, k)
      .filter(c => !c.x && c.rarity !== 'danger')
      .sort((a, b) => a.cost - b.cost)[0] ||
    null
  );
}
// recorrido completo hasta una tecnología, con las que hacen falta para abrir cada era
function scienceRoute(o, id) {
  const s = G.f[o].science,
    was = s.done,
    k = SCI_CARDS[id].branch,
    out = [];
  s.done = was.slice();
  try {
    while (!hasSci(o, id) && out.length < 25) {
      const c = goalNext(
        o,
        k,
        [...sciencePath(o, id)].map(x => SCI_CARDS[x]),
      );
      if (!c) break;
      out.push(c);
      s.done.push(c.id);
    }
  } finally {
    s.done = was;
  }
  return out;
}
function stepGoal(o) {
  const f = G.f[o],
    s = f.science;
  if (!s.goal) return;
  if (hasSci(o, s.goal) || scienceClosed(o, s.goal)) {
    s.goal = null;
    return;
  }
  const path = [...sciencePath(o, s.goal)].map(id => SCI_CARDS[id]);
  for (const k of Object.keys(TECH)) {
    if (s.active[k]) continue;
    const c = goalNext(o, k, path);
    if (c) chooseScience(o, c.id);
  }
}
// imperios que decide la IA: todos menos el jugador, salvo que una simulación le ponga f.bot
const isBot = o => o > 0 || !!(o === 0 && G.f[0].bot);
// qué valora cada imperio: su forma de ser y los rasgos de su especie
const SCI_W = {
  agresivo: { atk: 3, hp: 2.2, ship: 1.6, spd: 1, def: 0.6 },
  cientifico: { sci: 3, scan: 0.6, admin: 1.4 },
  mercader: { trade: 3, tax: 2.6, fac: 1.6, upk: 1 },
  diplomatico: { stab: 2, coh: 2, trade: 1.6, pop: 1.4, def: 1.2 },
  expansionista: { grow: 2.6, pop: 2.2, mine: 1.6, spd: 1.2, admin: 1.6 },
};
const SCI_K = {
  sci: 1.6,
  tax: 1.8,
  mine: 1.1,
  fac: 1.1,
  pop: 1.5,
  grow: 0.8,
  atk: 1.4,
  hp: 1.4,
  ship: 1.6,
  trade: 0.7,
  def: 0.7,
  spd: 0.5,
  scan: 0.15,
  upk: 0.8,
  coh: 0.4,
};
function scienceValue(o, c) {
  const r = RC(o),
    w = SCI_W[r.pers] || {};
  let v = 6;
  for (const k in c.b) {
    const n = k === 'admin' ? c.b[k] * 0.25 : k === 'stab' ? c.b[k] * 0.8 : k === 'tol' ? c.b[k] * 0.4 : c.b[k] * 100 * (SCI_K[k] ?? 1);
    v += n * (w[k] || 1) * ((r.b[k] || 1) > 1 && !ADDB.includes(k) ? 1.25 : 1);
  }
  if (c.u) v += c.u.ub ? 5 : 3;
  if (c.rarity === 'danger') v -= 4;
  return v / c.cost;
}
// el jugador con investigación automática decide él los cruces y las peligrosas; la IA lo elige todo
function autoScience(o, all = isBot(o)) {
  const s = G.f[o].science;
  for (const k of Object.keys(TECH))
    if (!s.active[k]) {
      const c = scienceOpen(o, k)
        .filter(c => all || (!c.x && c.rarity !== 'danger'))
        .map(c => ({
          c,
          v: scienceValue(o, c) * (all && c.x ? 0.75 + 0.5 * seeded((G.opt.seed || 'SCI') + '|cruce|' + o + '|' + c.id)() : 1),
        }))
        .sort((a, b) => b.v - a.v)[0];
      if (c) chooseScience(o, c.c.id);
    }
}
// La dispersión encarece las cartas y permite competir a imperios compactos.
function empireSprawl(o) {
  const ps = G.planets.filter(p => p.owner === o),
    systems = new Set(ps.map(p => p.sys));
  const size = ps.length * 8 + systems.size * 4 + ps.reduce((a, p) => a + p.pop, 0) * 0.06;
  const capacity = 45 + governmentBonus(o, 'admin') + scienceBonus(o, 'admin') + edictB(o, 'admin') + (hasDoc(o, 'exp1') ? 15 : 0);
  return { size, capacity, mult: 1 + Math.max(0, size - capacity) * 0.012 };
}
function scienceCost(o, id) {
  const c = SCI_CARDS[id];
  return c ? Math.round(c.cost * empireSprawl(o).mult * (hasDoc(o, 'dis1') ? 0.92 : 1)) : 0;
}
function scienceProduction(o) {
  const out = { fis: 0, ing: 0, bio: 0 };
  for (const p of G.planets)
    if (p.owner === o) {
      const w = {
        fis: 1 + (p.ptype === 'helado' ? 0.5 : 0) + (hasUb(p, 'centro') ? 0.4 : 0),
        ing: 1 + (p.spec === 'industrial' || p.spec === 'minero' ? 0.6 : 0) + Math.min(0.5, p.fac * 0.01),
        bio: 1 + (p.ptype === 'oceanico' || p.ptype === 'continental' ? 0.4 : 0) + (p.bioSt === 'apr' ? 0.5 : 0),
      };
      const total = w.fis + w.ing + w.bio,
        r = research(p);
      for (const k of Object.keys(TECH)) out[k] += (r * w[k]) / total;
    }
  for (const a of G.ships)
    if (a.owner === o && a.mods && a.mods.includes('neu')) for (const k in out) out[k] += (NEU_SCI * (a.slv || 1)) / 3;
  for (const k of Object.keys(TECH)) out[k] *= scientistMult(o, k);
  return out;
}
const sciGives = c =>
  !c.u
    ? ''
    : c.u.ub
      ? `Edificio: ${UBLD[c.u.ub].n}`
      : c.u.cp
        ? `Pieza de nave: ${COMP[c.u.cp].n}`
        : c.u.mod
          ? `Módulo de estación: ${STAMOD[c.u.mod].n}`
          : c.u.ed
            ? `Edicto: ${EDICTS[c.u.ed].n}`
            : '';
function completeScience(o, id) {
  const f = G.f[o],
    s = f.science,
    c = SCI_CARDS[id];
  if (!c || s.done.includes(id)) return;
  const before = o === 0 ? BUILDABLE.filter(k => unl(o, k)) : [];
  s.done.push(id);
  f.tech[c.branch] = Math.max(f.tech[c.branch], SCI_LEVELS.filter(n => n <= scienceCount(o, c.branch)).length - 1);
  s.active[c.branch] = null;
  stepGoal(o);
  syncScience(f);
  if (isBot(o)) botTpls(o);
  if (o === 0) {
    log('Tecnología completada: ' + c.n + '.', 'g');
    pushNotif('sci', c.branch, c.n, 'Investigación completada', { v: 'sci' });
    if (c.u && !c.u.ru) {
      log(sciGives(c) + '.', 'g');
      pushNotif('sci', 'star', sciGives(c), c.n, { v: c.u.cp ? 'dsg' : c.u.ed ? 'doc' : 'sci' });
    }
    if (c.x) moment(`Eliges ${c.n} y se cierra el camino de ${SCI_CARDS[c.x].n}.`);
    for (const k of BUILDABLE)
      if (unl(o, k) && !before.includes(k)) {
        log('Nuevo diseño de nave disponible: ' + T[k].n + '.', 'g');
        pushNotif('sci', 'ship', 'Casco: ' + T[k].n, 'Desbloqueado en astilleros', { v: 'dsg' });
      }
    if (SCI_LIST[c.branch].every(x => hasSci(o, x.id) || scienceClosed(o, x.id)))
      moment('Completas la rama de ' + TECH[c.branch].n + '.', 'g');
  }
}
// accidentes de las tecnologías peligrosas
function scienceRisk(f) {
  const c = sciOf(f.id);
  if (!c || !c.dg || (typeof isTuto === 'function' && isTuto())) return;
  for (const id in SCI_RISK)
    if (c.set.has(id) && Math.random() < SCI_RISK_P) {
      const r = SCI_RISK[id],
        ps = G.planets.filter(p => p.owner === f.id && !isGas(p)),
        p = r.w ? ps.sort((a, b) => r.w(b) - r.w(a))[(Math.random() * Math.min(3, ps.length)) | 0] : null;
      if (r.w && !p) continue;
      r.f(p, f);
      if (f.id === 0) {
        log(`Accidente de ${SCI_CARDS[id].n}${p ? ' en ' + p.name : ''}: ${r.d}`, 'r', p ? p.id : undefined);
        pushNotif(
          'war',
          SCI_CARDS[id].branch,
          'Accidente: ' + SCI_CARDS[id].n,
          p ? p.name : 'Todo el imperio',
          p ? { p: p.id } : { v: 'sci' },
        );
      }
      return;
    }
}
function stepScience(f) {
  if (!f.science) initScience(f);
  const s = f.science,
    pick = () => {
      stepGoal(f.id);
      if (isBot(f.id) || s.auto) autoScience(f.id);
    };
  pick();
  const rates = scienceProduction(f.id),
    extra = Math.max(0, f.rp || 0) / 3;
  f.rp = 0;
  for (const k of Object.keys(TECH)) {
    s.bank[k] += rates[k] * (f.id ? DF().sci : 1) + extra;
    const id = s.active[k];
    if (id && s.bank[k] >= scienceCost(f.id, id)) {
      s.bank[k] -= scienceCost(f.id, id);
      completeScience(f.id, id);
    }
  }
  if (hasSci(f.id, 'ing_21')) f.cry = (f.cry || 0) + G.planets.reduce((a, p) => a + (p.owner === f.id ? p.fac : 0), 0) / 30;
  scienceRisk(f);
  pick();
}
