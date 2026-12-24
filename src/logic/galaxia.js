const DF = () => DIFF[G.opt.diff] || DIFF.normal;
const rivals = () => G.f.slice(1).map(f => f.id);
function shapeGen(shape, nc) {
  const cx = W / 2,
    cy = H / 2,
    rx = W / 2 - 50,
    ry = H / 2 - 50,
    TAU = Math.PI * 2;
  if (shape === 'espiral') {
    const arms = 2 + (RNG() < 0.5),
      rot = RNG() * TAU;
    return () => {
      if (RNG() < 0.14) {
        const r = Math.sqrt(RNG()) * 0.22,
          a = RNG() * TAU;
        return [cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry];
      }
      const t = Math.pow(RNG(), 0.85),
        a = rot + (((RNG() * arms) | 0) * TAU) / arms + t * 3.4 + (RNG() - 0.5) * 0.55,
        r = 0.18 + 0.82 * t + (RNG() - 0.5) * 0.08;
      return [cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry];
    };
  }
  if (shape === 'anillo')
    return () => {
      const r = Math.sqrt(0.36 + RNG() * 0.64),
        a = RNG() * TAU;
      return [cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry];
    };
  if (shape === 'cumulos') {
    const n = Math.max(5, nc),
      rot = RNG() * TAU,
      cs = Array.from({ length: n }, (_, i) => {
        const a = rot + (i * TAU) / n + (RNG() - 0.5) * 0.4,
          r = 0.62 + (RNG() - 0.5) * 0.12;
        return [Math.cos(a) * r, Math.sin(a) * r];
      });
    cs.push([0, 0]);
    return () => {
      const c = cs[(RNG() * cs.length) | 0],
        g = () => (RNG() + RNG() + RNG() - 1.5) * 0.26;
      return [cx + (c[0] + g()) * rx, cy + (c[1] + g()) * ry];
    };
  }
  return () => {
    const r = Math.sqrt(RNG()),
      a = RNG() * TAU;
    return [cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry];
  };
}

// Mundos natales: se prueban varios repartos lejos del centro y se elige el que más separa a los imperios;
// después se sortea qué hueco toca a cada uno y se garantiza un mínimo de planetas buenos en su zona.
function placeHomes(planets, rs) {
  const c0 = { x: W / 2, y: H / 2 },
    nr = p => Math.hypot((p.x - c0.x) / (W / 2 - 50), (p.y - c0.y) / (H / 2 - 50));
  let cand = planets.filter(p => nr(p) >= 0.45);
  if (cand.length < rs.length * 4) cand = planets;
  let homes = null,
    best = -1;
  for (let k = 0; k < 24; k++) {
    const hs = [cand[(RNG() * cand.length) | 0]];
    while (hs.length < rs.length) {
      let b = null,
        bd = -1;
      for (const p of cand) {
        if (hs.includes(p)) continue;
        const d = Math.min(...hs.map(h => dst(h, p)));
        if (d > bd) {
          bd = d;
          b = p;
        }
      }
      hs.push(b);
    }
    const md = Math.min(...hs.flatMap((a, i) => hs.slice(i + 1).map(b => dst(a, b))));
    if (md > best) {
      best = md;
      homes = hs;
    }
  }
  for (let i = homes.length - 1; i > 0; i--) {
    const j = (RNG() * (i + 1)) | 0;
    [homes[i], homes[j]] = [homes[j], homes[i]];
  }
  const R = 2.3 * Math.sqrt((W * H) / planets.length);
  const protectedP = new Set(homes);
  homes.forEach((h, i) => {
    const r = RACES[rs[i]],
      good = p => Math.abs(p.temp - r.temp) <= tolOf(r) * 0.4;
    const zone = planets
      .filter(p => !homes.includes(p) && dst(p, h) <= R && homes.every(o => o === h || dst(p, o) > dst(p, h)))
      .sort((a, b) => dst(a, h) - dst(b, h));
    let n = 0;
    for (const p of zone) {
      if (n >= FAIRGOOD) break;
      if (!good(p)) p.temp = Math.round(Math.max(0, Math.min(100, r.temp + (RNG() * 2 - 1) * tolOf(r) * 0.35)));
      protectedP.add(p);
      n++;
    }
  });
  return { homes, protectedP };
}
const FAIRGOOD = 4;

function names(n, plain) {
  const sy = [
    'ka',
    'ri',
    'zon',
    'te',
    'vel',
    'mar',
    'os',
    'ul',
    'den',
    'sa',
    'tor',
    'qui',
    'lun',
    'ax',
    'be',
    'ne',
    'fi',
    'ra',
    'go',
    'ish',
    'dra',
    'me',
    'co',
    'pha',
    'yr',
  ];
  const out = new Set();
  while (out.size < n) {
    let s = '';
    const k = 2 + (RNG() < 0.4);
    for (let i = 0; i < k; i++) s += sy[(RNG() * sy.length) | 0];
    s = s[0].toUpperCase() + s.slice(1);
    if (!plain && RNG() < 0.16) s += ' ' + ['II', 'IV', 'Prime', 'Menor', 'VII'][(RNG() * 5) | 0];
    out.add(s);
  }
  return [...out];
}

// Galaxia guiada del tutorial: pequeña, sin amenazas y con tres mundos cercanos a medida; se guarda aparte de tus partidas
function newTutorial() {
  newGame(0, {
    size: 's',
    rivals: 1,
    crisis: 'off',
    legend: 'off',
    diff: 'facil',
    seed: 'TUTORIAL',
    vic: Object.assign({}, DEFVIC),
    limit: 200,
    tuto: true,
  });
  const h = homeP();
  G.ships = G.ships.filter(s => s.owner >= 0);
  const [a, b, c] = G.planets.filter(p => p.owner < 0).sort((x, y) => dst(x, h) - dst(y, h));
  Object.assign(a, { ptype: 'continental', temp: 52, feats: [], size: 7, dOre: 1400, ore: 30, spec: null });
  Object.assign(b, { ptype: 'gaseoso', temp: 60, feats: [], size: 8, ore: 0, dOre: 0 });
  Object.assign(c, { ptype: 'yermo', temp: 30, feats: ['anillos'], size: 6, dOre: 2000, ore: 60, spec: null });
  G.tuto = { target: a.id, gas: b.id, rich: c.id };
  G.f[1].cr = 0;
  updVis();
  save();
}
function applyScenario(k, homes) {
  const sc = SCENARIOS[k];
  if (!sc) return;
  if (k === 'guerra') {
    for (const f of G.f) {
      f.tech.fis = Math.max(f.tech.fis, 1);
      f.cr += 350;
      f.cry = (f.cry || 0) + 25;
      const hp = homes[f.id];
      if (hp) {
        for (let n = 0; n < 3; n++) addShip(f.id, 'fra', hp);
        addShip(f.id, 'cru', hp);
      }
    }
    for (let i = 1; i < G.f.length; i++) {
      const d = G.dip[i];
      if (d) {
        d.met = true;
        d.state = 'war';
        d.op = -60;
        d.since = 1;
      }
    }
    for (let i = 1; i < G.f.length; i++)
      for (let j = i + 1; j < G.f.length; j++) {
        const ad = G.aidip[aidKey(i, j)];
        if (ad) {
          ad.state = 'war';
          ad.op = -50;
          ad.since = 1;
        }
      }
    log('Escenario «Galaxia en guerra»: todos los imperios están en guerra total desde el turno 1.', 'r');
  } else if (k === 'bastion') {
    for (const f of G.f) {
      f.tech.ing = Math.max(f.tech.ing, 2);
      f.tech.fis = Math.max(f.tech.fis, 1);
      f.cr += 500;
      f.cry = (f.cry || 0) + 40;
      const hp = homes[f.id];
      if (hp) {
        hp.def += 6;
        hp.ub = hp.ub || [];
        if (!hp.ub.includes('escudo')) hp.ub.push('escudo');
        for (let n = 0; n < 2; n++) {
          addShip(f.id, 'cru', hp);
          addShip(f.id, 'fra', hp);
        }
      }
    }
    log('Escenario «Último bastión»: prepara tus flotas, la Crisis Galáctica llegará en el turno 12.', 'r');
  } else if (k === 'carrera') {
    for (const f of G.f) {
      f.tech.fis = 3;
      f.tech.ing = 3;
      f.tech.bio = 3;
      f.cr += 600;
      f.cry = (f.cry || 0) + 40;
      const hp = homes[f.id];
      if (hp) {
        hp.labs += 6;
        hp.ub = hp.ub || [];
        if (!hp.ub.includes('centro')) hp.ub.push('centro');
      }
    }
    log('Escenario «Carrera científica»: todos arrancan en tecnología 3. ¡Lidera la ciencia de la galaxia!', 'g');
  }
  for (const f of G.f) initScience(f);
  clearCaches();
}
function newGame(race, opt) {
  opt = Object.assign({}, DEFOPT, opt, { lanes: 'rutas' });
  opt.vic = normVic(opt.vic);
  opt.limit = +opt.limit || 200;
  opt.rivals = Math.max(1, Math.min(RACES.length - 1, +opt.rivals || 3));
  if (!opt.seed) opt.seed = newSeed();
  const sz = SIZES[opt.size] || SIZES.m;
  W = sz.w;
  H = sz.h;
  RNG = seeded(opt.seed + '|' + opt.size + '|' + opt.shape + '|' + opt.rivals);
  const gen = shapeGen(opt.shape, opt.rivals + 1),
    spts = [];
  let tries = 0,
    dmin = opt.shape === 'cumulos' ? 92 : 104;
  while (spts.length < sz.ns && tries < 20000) {
    tries++;
    if (tries % 3000 === 0) dmin *= 0.92;
    let [x, y] = gen();
    x = Math.max(55, Math.min(W - 55, x));
    y = Math.max(55, Math.min(H - 55, y));
    if (spts.some(p => Math.hypot(p.x - x, p.y - y) < dmin)) continue;
    spts.push({ x, y });
  }
  // cada estrella tiene de 1 a 4 cuerpos; en total, tantos como planetas tenía la galaxia antes
  const nb = spts.map(() => 1);
  let tot = spts.length;
  while (tot < sz.pl) {
    const i = (RNG() * nb.length) | 0;
    if (nb[i] < 4) {
      nb[i]++;
      tot++;
    }
  }
  const snm = names(spts.length, true),
    sys = [],
    planets = [],
    TAU = Math.PI * 2,
    sk = Object.keys(STARS);
  spts.forEach((q, si) => {
    let u = RNG(),
      cls = sk[sk.length - 1];
    for (const k of sk) {
      u -= STARS[k].w;
      if (u <= 0) {
        cls = k;
        break;
      }
    }
    const S = { id: si, name: snm[si], x: Math.round(q.x), y: Math.round(q.y), cls, pl: [], wa: +(RNG() * TAU).toFixed(2) };
    sys.push(S);
    let a = RNG() * TAU;
    for (let k = 0; k < nb[si]; k++) {
      const r = ORB0 + k * ORBD + rnd(0, 1.4);
      a += 0.95 + RNG() * 1.6;
      const id = planets.length;
      S.pl.push(id);
      planets.push({
        id,
        name: S.name + ' ' + ROMAN[k],
        sys: si,
        orb: k,
        x: +(q.x + Math.cos(a) * r).toFixed(1),
        y: +(q.y + Math.sin(a) * r).toFixed(1),
        temp: Math.round(Math.max(0, Math.min(100, STARS[cls].heat - k * 18 + rnd(-26, 26)))),
        size: Math.round(rnd(4, 9)),
        ptype: null,
        feats: [],
        spec: null,
        terra: false,
        queue: [],
        lastShip: null,
        owner: -1,
        pop: 0,
        mines: 0,
        fac: 0,
        labs: 0,
        def: 0,
        yard: false,
        tax: 10,
        ore: Math.round(rnd(0, 80)),
        fuel: Math.round(rnd(0, 60)),
        dOre: Math.round(rnd(300, 1800)),
        dFuel: Math.round(rnd(200, 1200)),
        built: false,
      });
    }
  });
  // los rivales se barajan con su propio generador: añadir especies no cambia la galaxia de cada semilla
  const RR = seeded(opt.seed + '|rivales'),
    others = RACES.map((_, i) => i).filter(i => i !== race);
  for (let i = others.length - 1; i > 0; i--) {
    const j = (RR() * (i + 1)) | 0;
    [others[i], others[j]] = [others[j], others[i]];
  }
  const rs = [race, ...others.slice(0, opt.rivals)];
  const { homes, protectedP } = placeHomes(planets, rs);
  if (opt.custom && homes[0]) {
    const cr = opt.custom;
    const R0 = 2.3 * Math.sqrt((W * H) / planets.length);
    const z = planets
      .filter(p => !homes.includes(p) && dst(p, homes[0]) <= R0 && homes.every(o => o === homes[0] || dst(p, o) > dst(p, homes[0])))
      .sort((a, b) => dst(a, homes[0]) - dst(b, homes[0]));
    let n = 0;
    for (const p of z) {
      if (n >= FAIRGOOD) break;
      if (Math.abs(p.temp - cr.temp) > tolOf(cr) * 0.4)
        p.temp = Math.round(Math.max(0, Math.min(100, cr.temp + (RNG() * 2 - 1) * tolOf(cr) * 0.35)));
      protectedP.add(p);
      n++;
    }
  }
  const hFeats = ['anillos', 'lunas', 'magneto', 'ruinas', 'geotermia', 'toxica', 'fauna'];
  for (const p of planets) {
    if (homes.includes(p)) continue;
    const prot = protectedP.has(p);
    if (!prot && RNG() < 0.03 + 0.07 * p.orb) {
      p.ptype = 'gaseoso';
      p.size = Math.round(rnd(8, 9));
      p.ore = 0;
      p.dOre = 0;
      p.fuel = Math.round(rnd(350, 650));
      p.dFuel = Math.round(rnd(2200, 3600));
      if (RNG() < 0.45) p.feats.push(RNG() < 0.6 ? 'anillos' : 'magneto');
      continue;
    }
    if (!prot && RNG() < 0.1) {
      p.ptype = 'yermo';
      p.dOre = Math.round(rnd(900, 2200));
    } else if (p.temp >= 40 && p.temp <= 60) p.ptype = RNG() < 0.45 ? 'oceanico' : 'continental';
    else p.ptype = tempType(p.temp, p.id);
    if (RNG() < 0.5) {
      const f = RNG() < 0.07 ? 'hogar' : hFeats[(RNG() * hFeats.length) | 0];
      p.feats.push(f);
      if (RNG() < 0.2) {
        const f2 = hFeats[(RNG() * hFeats.length) | 0];
        if (f2 !== f && !(f === 'hogar' && f2 === 'toxica')) p.feats.push(f2);
      }
    }
  }
  {
    const CR = seeded(opt.seed + '|cristal');
    for (const p of planets) {
      p.dCry = isGas(p) ? 1500 : homes.includes(p) ? 600 : CR() < 0.28 ? Math.round(250 + CR() * 650) : 0;
      p.dGas = isGas(p) ? Math.round(1400 + CR() * 600) : homes.includes(p) ? 350 : CR() < 0.22 ? Math.round(200 + CR() * 450) : 0;
      p.dMo = homes.includes(p) ? 180 : !isGas(p) && CR() < 0.12 ? Math.round(120 + CR() * 300) : 0;
    }
  }
  const lanes = genLanes(sys),
    nebs = [];
  const nWorm = opt.size === 's' ? 1 : opt.size === 'xl' ? 4 : 2,
    worms = [],
    usedW = new Set(homes.map(h => h.sys));
  for (let k = 0; k < nWorm; k++) {
    const cands = sys.filter(q => !usedW.has(q.id));
    if (cands.length < 2) break;
    const a = cands[(RNG() * cands.length) | 0],
      far = cands.filter(q => q.id !== a.id && dst(a, q) > W * 0.5).sort((x, y) => dst(a, y) - dst(a, x));
    const b = far[Math.min(far.length - 1, (RNG() * Math.min(4, far.length)) | 0)];
    if (b) {
      worms.push([a.id, b.id]);
      usedW.add(a.id);
      usedW.add(b.id);
    }
  }
  // restos de mundos especiales: una urbe en ruinas y un edén dormido (dos de cada en galaxias grandes)
  {
    const MR = seeded(opt.seed + '|mundos'),
      l = planets.filter(p => !homes.includes(p) && !protectedP.has(p) && !isGas(p));
    for (let i = 0; i < (opt.size === 'l' || opt.size === 'xl' ? 4 : 2) && l.length; i++)
      l.splice((MR() * l.length) | 0, 1)[0].feats.push(i % 2 ? 'eden' : 'urbe');
  }
  RNG = Math.random;
  G = {
    turn: 1,
    W,
    H,
    opt,
    sys,
    planets,
    lanes,
    nebs,
    worms,
    ships: [],
    f: rs.map((r, i) => ({
      id: i,
      race: r,
      cr: i ? DIFF[opt.diff].cr : 400,
      alive: true,
      tech: { fis: 0, ing: 0, bio: 0 },
      res: i ? null : 'ing',
      rp: 0,
      cry: 20,
      gas: 0,
      mo: 0,
      coh: 0,
      doc: [],
      asc: null,
      edicts: [],
      relics: [],
      loadout: { w: ['laser', 'cinetica', 'misil'][r % 3], d: ['escudo', 'blindaje', 'punto'][r % 3] },
    })),
    known: {},
    visited: {},
    events: [],
    battles: [],
    log: [],
    nid: 1,
    over: null,
  };
  if (opt.custom) G.custom = Object.assign({ art: 'el', lead: 'Líder Supremo', pers: 'diplomatico' }, opt.custom);
  for (const f of G.f) initGovernment(f);
  homes.forEach((b, i) => {
    const ht = (i === 0 && G.custom ? G.custom : RACES[rs[i]]).temp;
    Object.assign(b, {
      owner: i,
      temp: ht,
      ptype: ht >= 40 && ht <= 60 ? 'continental' : tempType(ht, b.id),
      feats: [],
      spec: null,
      terra: false,
      size: 9,
      pop: 260,
      mines: 22,
      fac: 22,
      labs: 5,
      def: 12,
      yard: true,
      tax: 10,
      ore: 320,
      fuel: 300,
      dOre: 2500,
      dFuel: 1800,
    });
    addShip(i, 'exp', b);
    const c = addShip(i, 'col', b);
    take(c, b, 'pop', 60);
    take(c, b, 'ore', 40);
  });
  // Monstruos espaciales protegiendo planetas ricos lejos de los mundos natales
  const nMon = { s: 1, m: 2, l: 3, xl: 5 }[opt.size] || 2;
  const mCands = planets
    .filter(p => p.owner < 0 && !protectedP.has(p) && !isGas(p) && homes.every(h => dst(p, h) > 220))
    .sort((a, b) => b.dOre + b.dFuel - (a.dOre + a.dFuel));
  for (let i = 0; i < Math.min(nMon, mCands.length); i++) {
    const mp = mCands[i];
    mp.dOre += 700;
    mp.dFuel += 500;
    if (!mp.feats.includes('ruinas') && !mp.feats.includes('hogar')) mp.feats.push('ruinas');
    addNeut(MON, 'mon', mp, { fis: 0, ing: 0 });
  }
  const h = homes[0];
  G.visited[h.id] = 1;
  cam = { x: sys[h.sys].x, y: sys[h.sys].y, z: 6 };
  sel = { k: 'p', id: h.id };
  view = 'sel';
  initMeta();
  if (opt.scen && SCENARIOS[opt.scen]) applyScenario(opt.scen, homes);
  moment(`${vb(0, 'Nace', 'Nacen')} ${empA(0)} en ${h.name}.`, 'g');
  log(`${vb(0, 'Nace', 'Nacen')} ${empA(0)}. Tu mundo natal es ${h.name}. Explora, investiga y coloniza para crecer.`, 'g');
  updVis();
  save();
}
// partidas guardadas antes de los sistemas estelares: cada planeta pasa a ser un sistema de un solo cuerpo
function convertSys() {
  if (G.sys) return;
  G.sys = G.planets.map(p => ({ id: p.id, name: p.name, x: p.x, y: p.y, cls: 'amarilla', pl: [p.id], wa: 1 }));
  for (const p of G.planets) {
    p.sys = p.id;
    p.orb = 0;
    p.x = +(p.x + ORB0 + 2).toFixed(1);
  }
  for (const s of G.ships) {
    if (s.goal != null && s.goal !== s.dest) s.dest = s.goal;
    if (s.at != null) {
      const p = P(s.at);
      s.x = p.x;
      s.y = p.y;
      s.sys = p.sys;
      s.hop = null;
      continue;
    }
    const d = s.dest != null ? P(s.dest) : nearest(s, G.planets);
    if (!d) continue;
    const fr = nearest(
      s,
      G.sys.filter(q => q.id !== d.sys),
    );
    s.sys = null;
    s.hop = d.sys;
    s.hf = fr ? fr.id : d.sys;
    if (s.dest == null) {
      s.dest = d.id;
      s.goal = d.id;
    }
  }
}
