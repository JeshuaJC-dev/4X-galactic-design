/* ---------- diplomacy ---------- */
const PERS = {
  diplomatico: { n: 'Diplomático', base: 20, war: -50, ratio: 1.5, trade: 0.05, sci: 0.03, dem: 0 },
  mercader: { n: 'Mercader', base: 10, war: -40, ratio: 1.5, trade: 0.08, sci: 0.02, dem: 0.01 },
  cientifico: { n: 'Científico', base: 5, war: -40, ratio: 1.3, trade: 0.03, sci: 0.08, dem: 0.01 },
  expansionista: { n: 'Expansionista', base: -10, war: -10, ratio: 1.1, trade: 0.02, sci: 0.01, dem: 0.04 },
  agresivo: { n: 'Agresivo', base: -20, war: 10, ratio: 0.9, trade: 0.01, sci: 0.01, dem: 0.06 },
};
[
  [
    'Presidente Elías Varga',
    'diplomatico',
    'Saludos, vecinos. La galaxia es grande: hay sitio para todos si sabemos hablar.',
    'Nos habéis dejado sin alternativa.',
  ],
  [
    'Señor de la guerra Sszar',
    'agresivo',
    'Huelo vuestro miedo a través del vacío. Interesante.',
    'Vuestros mundos arderán bajo nuestras garras.',
  ],
  ['Reina Ktik-Ah', 'expansionista', 'La Colmena crece. La Colmena observa. La Colmena decidirá.', 'La Colmena necesita vuestros mundos.'],
  [
    'Gran Mercader Oruno',
    'mercader',
    '¡Clientes nuevos! Seguro que podemos hacer grandes negocios juntos.',
    'Lamentablemente, la guerra también es un negocio.',
  ],
  [
    'El Coro de Ilith',
    'cientifico',
    'Vuestra señal es nueva para nosotros. Queremos comprenderla.',
    'Hemos calculado que vuestra existencia es un riesgo.',
  ],
  ['Kan Durgo', 'agresivo', 'Los clanes no se arrodillan. Veremos si vosotros sí.', '¡A la caza, clanes!'],
  [
    'Padre General Tomás de Lira',
    'diplomatico',
    'La paz sea con vosotros. Llevamos siglos fundando colegios entre las estrellas: quizá podamos aprender juntos.',
    'Hemos agotado la vía de la razón. Que el cielo juzgue lo que viene.',
  ],
  [
    'Marea Alta Sheluun',
    'mercader',
    'Las corrientes nos traen hasta vosotros. Fluyamos juntos y prosperaremos.',
    'Hasta el mar más tranquilo conoce la tormenta.',
  ],
  ['Gran Roca Durmak', 'agresivo', 'Vuestros planetas parecen… nutritivos.', 'Os masticaremos como a la piedra.'],
  [
    'La Voz Única',
    'cientifico',
    'Ya sabíamos que vendríais. Os escuchamos desde hace tiempo.',
    'Vuestros pensamientos se han vuelto hostiles. Respondemos igual.',
  ],
  ['Capitán Ysran Vel', 'agresivo', 'No tenemos hogar, solo rumbo. ¿Qué rumbo tomáis vosotros?', 'La Armada nunca retrocede.'],
  ['El Primer Esporo', 'expansionista', 'Crecemos despacio. Crecemos siempre.', 'Os cubriremos como cubrimos la roca.'],
].forEach((x, i) => {
  const r = RACES[i];
  r.lead = x[0];
  r.pers = x[1];
  r.hi = x[2];
  r.wq = x[3];
});
// enganches de las federaciones: federaciones.js los sustituye; sin él, no hacen nada
const FH = { go: () => true, war() {}, join() {}, peace() {}, canPeace: () => true, ask: () => false, step() {} };
const aidKey = (a, b) => (a < b ? a + '-' + b : b + '-' + a);
const getAid = (a, b) => G.aidip && G.aidip[aidKey(a, b)];
const hostile = (a, b) =>
  a !== b &&
  a !== -1 &&
  b !== -1 &&
  (a < -1 || b < -1
    ? (a === PIR && b === 0) || (b === PIR && a === 0)
      ? !(G.pirates && G.pirates.truce > G.turn)
      : (a === MAQ && b === 0) || (b === MAQ && a === 0)
        ? !(G.mid && G.mid.truce > G.turn)
        : true
    : a === 0 || b === 0
      ? G.dip[a || b].state === 'war'
      : getAid(a, b)
        ? getAid(a, b).state === 'war'
        : true);
const power = o =>
  G.ships.filter(s => s.owner === o).reduce((a, s) => a + shSt(s).atk + s.hp * 0.15, 0) +
  G.planets.filter(p => p.owner === o).reduce((a, p) => a + 8 + p.def * 2, 0);
const ratio = o => power(o) / Math.max(1, power(0));
const opTxt = v => (v >= 50 ? 'Amistosa' : v >= 15 ? 'Cordial' : v > -15 ? 'Neutral' : v > -50 ? 'Fría' : 'Hostil');
const trustTxt = v => (v >= 25 ? 'Alta' : v >= 10 ? 'Buena' : v > -10 ? 'Neutra' : v > -25 ? 'Baja' : 'Rota');
function addMem(i, m, v = 0, tr = 0) {
  const d = G.dip && G.dip[i];
  if (!d) return;
  if (!Array.isArray(d.mem)) d.mem = [];
  d.mem.unshift({ t: G.turn, m, v });
  if (d.mem.length > 6) d.mem.length = 6;
  if (typeof remNote === 'function') remNote(i, m);
  if (v) d.op = Math.max(-100, Math.min(100, d.op + v));
  if (tr) d.trust = Math.max(-50, Math.min(50, (d.trust || 0) + tr));
}
// lo que un líder te guarda (lideres.js); sin ese archivo, nada
const gr = i => (typeof grudge === 'function' ? grudge(i) : 0);
function globalTrust(tr, m) {
  for (const j of rivals()) if (G.f[j].alive && G.dip[j] && G.dip[j].met) addMem(j, m, Math.round(tr * 0.6), tr);
}
function initMeta() {
  if (typeof clearCaches === 'function') clearCaches();
  if (typeof clearUndo === 'function') clearUndo();
  if (!G.opt) G.opt = Object.assign({}, DEFOPT, { rivals: G.f.length - 1 });
  if (!G.opt.lanes) G.opt.lanes = 'libre';
  if (!G.opt.crisis) G.opt.crisis = 'on';
  if (!G.opt.legend) G.opt.legend = 'off';
  if (!G.W) {
    G.W = 1400;
    G.H = 1000;
  }
  W = G.W;
  H = G.H;
  convertSys();
  if (!Array.isArray(G.flts)) G.flts = [];
  if (!Array.isArray(G.lanes)) G.lanes = [];
  if (!Array.isArray(G.nebs)) G.nebs = [];
  if (!Array.isArray(G.worms)) G.worms = [];
  genPrims();
  legRename();
  for (const f of G.f) {
    if (f.cry == null) f.cry = 0;
    if (f.coh == null) f.coh = 0;
    if (!Array.isArray(f.doc)) f.doc = [];
    if (f.asc === undefined) f.asc = null;
    if (!Array.isArray(f.edicts)) f.edicts = [];
    if (!Array.isArray(f.relics)) f.relics = [];
    if (!f.loadout) f.loadout = { w: ['laser', 'cinetica', 'misil'][f.race % 3], d: ['escudo', 'blindaje', 'punto'][f.race % 3] };
    if (f.tech && (f.tech.fis == null || f.tech.ing == null)) {
      const t = f.tech,
        mp = { prop: 'fis', arm: 'fis', def: 'ing', ind: 'ing', bio: 'bio' };
      f.tech = {
        fis: Math.min(MAXL, Math.round(((t.arm || 0) + (t.prop || 0)) * 0.65)),
        ing: Math.min(MAXL, Math.round(((t.ind || 0) + (t.def || 0)) * 0.65)),
        bio: Math.min(MAXL, Math.round((t.bio || 0) * 1.3)),
      };
      if (f.res && !TECH[f.res]) f.res = mp[f.res] || 'ing';
      if (Array.isArray(f.rq)) f.rq = [...new Set(f.rq.map(k => mp[k]).filter(Boolean))];
    }
  }
  for (const f of G.f) {
    initScience(f);
    initGovernment(f);
  }
  if (!G.council) G.council = { founded: false, laws: [], vote: null, next: 20 };
  if (!G.crisis) G.crisis = { active: false, defeated: false, k: null, p: null, nextWave: 0 };
  if (!G.dip)
    G.dip = [
      null,
      ...rivals().map(i => ({
        met: false,
        state: 'paz',
        op: PERS[RC(i).pers].base,
        trade: false,
        open: false,
        def: false,
        guar: false,
        emb: false,
        ally: false,
        trust: 0,
        mem: [],
        claim: null,
        clms: [],
        triCd: 0,
        spy: 0,
        spyCd: 0,
        since: 0,
        truce: 0,
        fear: 0,
        ask: 0,
      })),
    ];
  for (let i = 1; i < G.dip.length; i++)
    if (G.dip[i]) {
      const d = G.dip[i];
      if (d.ally === undefined) d.ally = false;
      if (d.open === undefined) d.open = false;
      if (d.def === undefined) d.def = false;
      if (d.guar === undefined) d.guar = false;
      if (d.emb === undefined) d.emb = false;
      if (d.trust === undefined) d.trust = 0;
      if (!Array.isArray(d.mem)) d.mem = [];
      if (d.claim === undefined) d.claim = null;
      if (!Array.isArray(d.clms)) d.clms = d.myClaim != null ? [d.myClaim] : [];
      delete d.myClaim;
      if (d.state === 'war') warOf(i);
      if (d.triCd === undefined) d.triCd = 0;
      if (d.spy === undefined) d.spy = 0;
      if (d.spyCd === undefined) d.spyCd = 0;
    }
  if (!G.market) G.market = { offer: null, next: 18, oreP: ORE_P, cryP: CRY_P };
  if (G.market.oreP == null) G.market.oreP = ORE_P;
  if (G.market.cryP == null) G.market.cryP = CRY_P;
  if (!G.aidip) G.aidip = {};
  if (!Array.isArray(G.feds)) G.feds = [];
  for (let i = 1; i < G.f.length; i++)
    for (let j = i + 1; j < G.f.length; j++) {
      const k = aidKey(i, j);
      if (!G.aidip[k])
        G.aidip[k] = { state: 'paz', op: Math.round((PERS[RC(i).pers].base + PERS[RC(j).pers].base) / 2), since: G.turn, truce: 0 };
    }
  if (!G.pirates) G.pirates = { base: null, nextRaid: 0, truce: 0, slain: 0, spawned: false };
  if (!G.chains) G.chains = { active: null, done: {} };
  if (!G.opt.vic) {
    G.opt.vic = Object.assign({}, DEFVIC);
    G.opt.limit = Math.max(200, Math.ceil((G.turn + 50) / 50) * 50);
  }
  // 0.9.3: solo quedan conquista y puntos; la Puerta Estelar a medio construir devuelve sus créditos
  G.opt.vic = normVic(G.opt.vic);
  for (const f of G.f)
    if (f.gate) {
      f.cr += 3900;
      f.gate = null;
    }
  if (!G.vic) G.vic = { dip: 0 };
  if (!G.stats) G.stats = { kills: 0, conq: 0, ev: 0, mis: 0 };
  if (!G.missions) {
    G.missions = [];
    fillMissions();
  }
  if (!G.moments) G.moments = [];
  if (G.stats.maxPl == null) G.stats.maxPl = Math.max(1, G.planets.filter(p => p.owner === 0).length);
  if (!G.battles) G.battles = [];
  if (!Array.isArray(G.notifs)) G.notifs = [];
  if (G.f[0]) {
    if (G.f[0].govRes == null) G.f[0].govRes = 300;
    if (G.f[0].govNew == null) G.f[0].govNew = false;
    ensureMktAuto(G.f[0]);
  }
  for (const f of G.f) if (f.logUsed == null) f.logUsed = 0;
  for (const p of G.planets) {
    if (!p.ptype) p.ptype = tempType(p.temp, p.id);
    if (p.dCry === undefined) {
      const h = (((p.id + 1) * 2654435761) >>> 0) % 100;
      p.dCry = isGas(p) ? 1500 : h < 28 ? 300 + ((h * 17) % 600) : 0;
    }
    if (p.dGas === undefined) {
      const h = (((p.id + 7) * 2654435761) >>> 0) % 100;
      p.dGas = isGas(p) ? 1600 : h < 22 ? 200 + ((h * 19) % 450) : 0;
    }
    if (p.dMo === undefined) {
      const h = (((p.id + 13) * 2654435761) >>> 0) % 100;
      p.dMo = !isGas(p) && h < 12 ? 120 + ((h * 23) % 300) : 0;
    }
    if (!Array.isArray(p.feats)) p.feats = [];
    if (p.spec === undefined) p.spec = null;
    if (p.gov === undefined) p.gov = false;
    if (p.terra === undefined) p.terra = false;
    if (p.exc === undefined) p.exc = null;
    if (p.excDone === undefined) p.excDone = false;
    if (p.mega === undefined) p.mega = null;
    if (p.megaDone === undefined) p.megaDone = null;
    if (!Array.isArray(p.queue)) p.queue = [];
    if (p.lastShip === undefined) p.lastShip = null;
    if (p.bio === undefined) genSurface(p, p.owner >= 0 ? () => 1 : seeded(G.opt.seed + '|sup|' + p.id));
  }
  for (const s of G.ships)
    if (!s.lv || s.lv.fis == null)
      s.lv = { fis: s.lv ? Math.max(s.lv.arm || 0, s.lv.prop || 0) : TL(s.owner, 'fis'), ing: s.lv ? s.lv.def || 0 : TL(s.owner, 'ing') };
  genObs();
  if (typeof megaInit === 'function') megaInit();
  if (!G.hist || G.hist.d.length !== G.f.length) {
    G.hist = { t: [], d: G.f.map(() => ({ sc: [], pl: [], pop: [], fl: [], sci: [] })) };
    record();
  }
}
function record() {
  const h = G.hist;
  if (h.t[h.t.length - 1] === G.turn) return;
  h.t.push(G.turn);
  G.f.forEach((f, o) => {
    const d = h.d[o];
    if (!f.alive) {
      for (const k in d) d[k].push(null);
      return;
    }
    const ps = G.planets.filter(p => p.owner === o);
    d.sc.push(score(o).tot);
    d.pl.push(ps.length);
    d.pop.push(Math.round(ps.reduce((a, p) => a + p.pop, 0)));
    d.fl.push(Math.round(G.ships.filter(s => s.owner === o).reduce((a, s) => a + shSt(s).atk + s.mhp * 0.1, 0)));
    d.sci.push(techSum(o));
  });
}
