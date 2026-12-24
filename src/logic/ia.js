// un edicto a la vez, el que mejor le va, cuando le sobra cohesión después de la siguiente doctrina
function edictsAI(o) {
  const f = G.f[o];
  if (!f.edicts) f.edicts = [];
  if (
    f.edicts.length ||
    G.turn % 5 !== o % 5 ||
    (f.coh || 0) < EDICT_ACT + 20 ||
    ((f.doc || []).length < 12 && (f.coh || 0) < docCost((f.doc || []).length) * 0.5 + EDICT_ACT) ||
    cohRate(o) < 5
  )
    return;
  const l = {
    agresivo: ['asalto', 'forjas', 'memoria', 'transito'],
    cientifico: ['memoria', 'coordina', 'forjas', 'transito'],
    mercader: ['transito', 'forjas', 'memoria', 'coordina'],
    diplomatico: ['memoria', 'transito', 'coordina', 'forjas'],
    expansionista: ['coordina', 'forjas', 'salto', 'memoria'],
  }[RC(o).pers] || ['memoria', 'transito'];
  const k = l.find(k => edictOk(o, k));
  if (k) toggleEdict(o, k);
}

// la IA de un imperio, una vez por turno. «c» lleva lo que usan todas las fases: el imperio (o, f), su personalidad, sus planetas y sus naves
function ai(o) {
  const f = G.f[o],
    c = {
      o,
      f,
      pers: RC(o).pers,
      mine: G.planets.filter(p => p.owner === o).sort((a, b) => b.pop - a.pop),
      myS: G.ships.filter(s => s.owner === o && !isSta(s)),
    };
  aiDoctrines(c);
  autoScience(o, true);
  governmentAI(o);
  edictsAI(o);
  aiWorlds(c);
  aiSpecs(c);
  aiMarket(c);
  const cols = aiShipyards(c);
  aiStations(c);
  aiSurface(c);
  aiUniques(c);
  aiMega(c);
  aiIndustry(c);
  aiColonise(c, cols);
  aiWar(c);
}

// doctrinas y senda de ascensión según la personalidad
function aiDoctrines({ o, pers }) {
  if (canUnlockDoc(o)) {
    const pref = {
      agresivo: ['sup', 'exp', 'pro', 'dis'],
      expansionista: ['exp', 'sup', 'pro', 'dis'],
      cientifico: ['dis', 'pro', 'exp', 'sup'],
      mercader: ['pro', 'dis', 'exp', 'sup'],
      diplomatico: ['pro', 'exp', 'dis', 'sup'],
    }[pers] || ['pro', 'sup', 'dis', 'exp'];
    for (const tr of pref) {
      const idx = DOCTRINES[tr].perks.findIndex((_, j) => canPickPerk(o, tr, j));
      if (idx >= 0) {
        unlockPerk(o, tr, idx);
        break;
      }
    }
  }
  if (canAscend(o)) {
    const ap =
      { agresivo: 'energetica', cientifico: 'energetica', mercader: 'sintetica', diplomatico: 'sintetica', expansionista: 'biologica' }[
        pers
      ] || 'sintetica';
    pickAsc(o, ap);
  }
}

// mundos especiales: hábitats en gigantes gaseosos propios, ciudad en los más poblados y vergel en mundos perfectos; compra lo que le falte
function aiWorlds({ o, f, mine }) {
  if (f.cr > 800 && techSum(o) >= 7 && !G.planets.some(q => q.wk && q.wk.o === o)) {
    const go = (k, l) => {
      for (const q of l) {
        const w = wcWhy(q, k, o);
        if (w && w !== 'Faltan recursos') continue;
        const c = wcCost(q, k, o),
          y = wcPay(q, k, o),
          d = { ore: Math.ceil(c.ore - oreAvail(y)), cry: Math.ceil(c.cry - (f.cry || 0)), gas: Math.ceil(c.gas - (f.gas || 0)) };
        let need = c.cr + 120;
        for (const x in d) if (d[x] > 0) need += d[x] * mktPrice(x, false) * 1.3;
        if (f.cr < need) return false;
        if (d.ore > 0) buyOre(y, d.ore);
        if (d.cry > 0) buyCry(o, d.cry);
        if (d.gas > 0) buyGas(o, d.gas);
        return startWorld(q, k, o);
      }
      return false;
    };
    go(
      'habitat',
      G.planets.filter(q => isGas(q) && q.owner < 0 && sysOwnS(q.sys) === o),
    ) ||
      go(
        'ciudad',
        mine.filter(q => q.pop >= 220),
      ) ||
      go(
        'vergel',
        mine.filter(q => !needsTerra(q)),
      );
  }
}

// impuestos y especialización de cada planeta
function aiSpecs({ mine }) {
  for (const p of mine) {
    p.tax = p.pop > maxPop(p) * 0.85 ? 14 : 8;
    if (!p.spec && p.pop >= 70) {
      const cnt = k => mine.filter(x => x.spec === k).length;
      if (p.yard && cnt('astillero') < 1) p.spec = 'astillero';
      else if ((p.feats || []).includes('ruinas') || (p.feats || []).includes('hogar') || (cnt('cientifico') < 2 && p.labs >= 6))
        p.spec = 'cientifico';
      else if (p.dOre > 1200 && cnt('minero') < 2) p.spec = 'minero';
      else if (p.fac >= 12 && cnt('industrial') < 2) p.spec = 'industrial';
    }
  }
}

// si sobra dinero, compra recursos en el mercado galáctico; si le faltan créditos y sobra mineral, exporta
function aiMarket({ o, f, mine }) {
  if (f.cr < 240) {
    const rp = mine.filter(p => p.ore > 850).sort((a, b) => b.ore - a.ore)[0];
    if (rp) mktSell('ore', 120, rp.id, o);
  }
  {
    if (f.cr > 900 && (f.cry || 0) < 60) buyCry(o, Math.min(35, Math.floor((f.cr - 800) / Math.max(1, mktPrice('cry', false)))));
    if (f.cr > 1100 && (f.gas || 0) < 40) buyGas(o, Math.min(22, Math.floor((f.cr - 950) / Math.max(1, mktPrice('gas', false)))));
    if (f.cr > 1500 && (f.mo || 0) < 25) buyMo(o, Math.min(12, Math.floor((f.cr - 1300) / Math.max(1, mktPrice('mo', false)))));
    if (f.cr > 1200)
      for (const y of mine.filter(p => p.yard && p.ore < 250)) {
        const n = Math.min(250 - y.ore, Math.floor((f.cr - 1000) / Math.max(1, mktPrice('ore', false))));
        if (n > 0) buyOre(y, n);
      }
  }
}

// transportes que quiere tener: los que pida su objetivo de guerra o el planeta que ya asedia (hasta 24)
function aiWantTroops({ o, f, myS }, nWar) {
  let needTro = f.war && P(f.war.tg).owner >= 0 ? troopsNeed(P(f.war.tg), o) : 0;
  for (const q of G.planets)
    if (q.owner >= 0 && q.owner !== o && hostile(o, q.owner) && q.pop >= 25 && myS.some(x => x.at === q.id && T[x.type].atk > 0))
      needTro += troopsNeed(q, o);
  return Math.min(30, Math.max(Math.min(3, 1 + Math.floor(nWar / 5)), needTro + 1));
}

// la mejor nave de guerra que puede pagar: su plantilla, si la tiene, o el diseño estándar
function aiBestShip(f, y) {
  const vt = k => {
    const t = (f.tpls || []).find(t => t.h === k);
    return t && dsgReqOk(f.id, t) ? k + '@' + t.id : k;
  };
  return (
    ['aco', 'des', 'cru', 'fra']
      .flatMap(k => (vt(k) === k ? [k] : [vt(k), k]))
      .find(
        k =>
          unl(f.id, k) &&
          f.cr >= shipCost(y, k).cr * (k.includes('@') ? 1.3 : 0) &&
          oreAvail(y) >= shipCost(y, k).ore &&
          (f.cry || 0) >= shipCost(y, k).cry &&
          (f.gas || 0) >= (shipCost(y, k).gas || 0) &&
          (f.mo || 0) >= (shipCost(y, k).mo || 0),
      ) || 'fra'
  );
}

// astilleros: colonizadores, cargueros, transportes y naves de guerra. Devuelve los colonizadores, contando los nuevos
function aiShipyards(c) {
  const { o, f, pers, mine, myS } = c;
  const cols = myS.filter(s => s.type === 'col'),
    cars = myS.filter(s => s.type === 'car'),
    free = G.planets.filter(p => p.owner < 0 && !isGas(p) && !(sysOwner(p) >= 0 && sysOwner(p) !== o));
  const colLim = pers === 'expansionista' ? 4 : 3;
  let nWar = myS.filter(s => T[s.type].atk > 0).length,
    nTro = myS.filter(s => T[s.type].troop).length;
  const wantTro = aiWantTroops(c, nWar);
  for (const y of mine.filter(p => p.yard).flatMap(p => Array(buildLim(p)).fill(p))) {
    if (cols.length < Math.min(colLim, free.length) && y.pop > 90) {
      const nc = buildShip(y, 'col');
      if (nc) cols.push(nc);
    } else if (
      mine.length >= 2 &&
      cars.length < Math.max(1, Math.floor(mine.length / 4)) &&
      f.cr > 260 &&
      mine.some(p => p.ore > 300) &&
      y.ore < 180
    ) {
      const ca = buildShip(y, 'car');
      if (ca) {
        ca.auto = true;
        cars.push(ca);
      }
    } else if (G.turn > 12 && nWar >= 3 && nTro < wantTro && f.cr > T.tro.cr + 60) {
      if (buildShip(y, 'tro')) nTro++;
    } else if (G.turn > 4) {
      const best = aiBestShip(f, y);
      if (!buildShip(y, best) && G.turn % 3 === 0 && f.cr > shipCost(y, 'fra').cr * 2) buildShip(y, 'fra');
    }
  }
  // cargueros de la IA: usan logística automática
  for (const ca of cars) {
    if (!ca.auto && !ca.route) ca.auto = true;
    if (ca.auto) autoFreighter(ca);
  }
  if (f.cr > 700) {
    const ny = mine.find(p => !p.yard && p.pop > 80 && p.ore >= 150);
    if (ny) buildYard(ny);
  }
  return cols;
}

// estaciones: una nueva en el planeta más expuesto y módulos o mejoras para las que hay
function aiStations({ o, f, pers, mine }) {
  if (f.cr > 480 && staCount(o) < maxSta(o)) {
    const foes = G.planets.filter(q => q.owner >= 0 && q.owner !== o);
    const cp = mine
      .filter(p => !staAt(p) && p.pop > 60 && canSta(p, o))
      .sort((a, b) => Math.min(...foes.map(q => dst(a, q)), 9e9) - Math.min(...foes.map(q => dst(b, q)), 9e9))[0];
    if (cp) buildSta(cp, o);
  } else if (f.cr > 420) {
    const mOrd =
      pers === 'mercader'
        ? ['lon', 'neu', 'bat', 'pro', 'mue', 'rad']
        : pers === 'cientifico'
          ? ['neu', 'rad', 'lon', 'bat', 'pro', 'mue']
          : ['bat', 'pro', 'lon', 'neu', 'mue', 'rad'];
    for (const s of G.ships.filter(s => s.owner === o && isSta(s))) {
      if (s.mods.length < s.slv) {
        const k = mOrd.find(k => !s.mods.includes(k) && (!STAMOD[k].tec || hasSci(o, STAMOD[k].tec)));
        if (k && addMod(s, k)) break;
      } else if (f.cr > 650 && upSta(s)) break;
    }
  }
}

// superficie: obstáculos, biosferas, nativos, terraformación y excavaciones cuando sobra dinero
function aiSurface({ o, f, pers, mine }) {
  if (f.cr > 320) {
    const cp = mine.filter(p => !p.clr && p.obs.length && p.pop > 40).sort((a, b) => b.pop - a.pop)[0];
    if (cp) {
      const k = cp.obs.find(k => canClear(cp, k));
      if (k) startClear(cp, k);
    }
  }
  if (f.cr > 260)
    for (const p of mine.filter(p => p.bio)) {
      const bi = BIOS[p.bio],
        bad = Object.values(bi.b).every(v => v < 1) && !(bi.st > 0);
      if (bad && p.bioSt === 'con' && canBio(p, 'err')) {
        bioAct(p, 'err');
        break;
      }
      if (canBio(p, 'est')) {
        bioAct(p, 'est');
        break;
      }
      if (!bad && f.cr > 500 && canBio(p, 'apr')) {
        bioAct(p, 'apr');
        break;
      }
    }
  if (f.cr > 200)
    for (const p of mine.filter(p => p.prim && p.prim.st === 'nat')) {
      primAct(p, pers === 'agresivo' ? 'exp' : pers === 'cientifico' ? 'pro' : 'int');
      break;
    }
  if (TL(o, 'bio') >= TERRA_REQ && f.cr > 850) {
    const tp = mine.find(
      p => !p.terra && needsTerra(p, o) && (Math.abs(p.temp - domR(p).temp) >= 20 || (p.feats || []).includes('toxica')) && canTerra(p),
    );
    if (tp) buildTerra(tp);
  }
  if (f.cr > 350) {
    const ep = mine.find(p => canExc(p));
    if (ep) startExc(ep);
  }
}

// edificios únicos que prefiere cada especialización y, si no manda ella, cada personalidad
const UB_SPEC = {
  cientifico: ['centro', 'academia', 'observa', 'arcologia', 'monumento'],
  minero: ['refineria', 'ascensor', 'bolsa', 'escudo'],
  astillero: ['ascensor', 'complejo', 'bolsa', 'escudo'],
  industrial: ['ascensor', 'complejo', 'bolsa', 'escudo'],
  fortaleza: ['bastion', 'escudo', 'ascensor', 'monumento'],
};
const UB_PERS = {
  cientifico: ['centro', 'academia', 'observa', 'arcologia', 'monumento'],
  mercader: ['mercado', 'bolsa', 'complejo', 'ascensor', 'arcologia'],
  agresivo: ['complejo', 'refineria', 'ascensor', 'escudo', 'monumento'],
  expansionista: ['clinica', 'bolsa', 'arcologia', 'refineria', 'centro', 'monumento'],
  diplomatico: ['bolsa', 'mercado', 'academia', 'centro', 'arcologia', 'monumento'],
};
// un edificio único por turno en el planeta más poblado con sitio
function aiUniques({ f, pers, mine }) {
  if (f.cr > 520) {
    const up = mine.find(p => p.pop >= 55 && (p.ub || []).length < ubMax(p));
    if (up) {
      const pref = UB_SPEC[up.spec] || UB_PERS[pers] || UB_PERS.diplomatico;
      const uk = pref.find(k => canUb(up, k)) || Object.keys(UBLD).find(k => canUb(up, k));
      if (uk) buildUb(up, uk);
    }
  }
}

// megaproyectos (sin megaproyectos.js, solo los clásicos)
function aiMega({ o, f, pers, mine }) {
  if (typeof megaAI === 'function') megaAI(o, f, mine, pers);
  else if (techSum(o) >= MEGA_REQ && f.cr > 1500) {
    const mp = mine.find(p => p.yard && !p.mega && !p.megaDone);
    if (mp) {
      const mk = ['recolector', 'megaast', 'matriz'].find(k => canMega(mp, k));
      if (mk) startMega(mp, mk);
    }
  }
}

// minas, fábricas, laboratorios y defensas, guardando dinero para la próxima nave
function aiIndustry({ o, f, pers, mine }) {
  const w = k => (k === 'labs' ? (pers === 'cientifico' ? 1.35 : 2) : k === 'fac' ? (pers === 'mercader' ? 0.78 : 1) : 1);
  const reserve = G.turn > 4 ? T[['aco', 'des', 'cru', 'fra'].find(k => unl(o, k))].cr + 30 : 60;
  for (const p of mine) {
    let k = 0;
    while (k++ < 30 && f.cr > reserve) {
      const ord = ['mines', 'fac', 'labs'].sort((a, b) => p[a] * w(a) - p[b] * w(b));
      if (!ord.some(x => buildStr(p, x, 1))) break;
    }
    if (p.def < Math.min(capDef(p), G.turn / 2) && f.cr > 80) buildStr(p, 'def', 2);
  }
}

// ordena a una nave ir a un planeta
const aiSend = (s, tg) => sendShipPath(s, tg.id);

// colonizadores: cargar colonos, elegir mundo libre y fundar la colonia
function aiColonise({ o, mine }, cols) {
  const taken = new Set(cols.filter(c => c.goal != null || c.dest != null).map(c => c.goal ?? c.dest));
  const pick = s => {
    const cm = cargoMix(s),
      cands = G.planets
        .filter(
          q =>
            q.owner < 0 &&
            !(staAt(q) && staAt(q).owner !== o) &&
            !(sysOwner(q) >= 0 && sysOwner(q) !== o) &&
            !isGas(q) &&
            !taken.has(q.id) &&
            !G.ships.some(x => x.at === q.id && x.owner < 0),
        )
        .sort((a, b) => dst(s, a) + (400 - maxPopM(a, o, cm)) * 0.6 - (dst(s, b) + (400 - maxPopM(b, o, cm)) * 0.6));
    for (const t of cands) {
      if (aiSend(s, t)) {
        taken.add(t.id);
        break;
      }
    }
  };
  for (const s of cols) {
    if (s.dest != null || s.at == null) continue;
    const p = P(s.at);
    if (s.cargo.pop > 0) {
      if (p.owner < 0) unload(s, p);
      else pick(s);
    } else if (p.owner === o && p.pop > 50) {
      take(s, p, 'pop', Math.min(80, p.pop - 35));
      take(s, p, 'ore', 30);
      pick(s);
    } else {
      const h = nearest(
        s,
        mine.filter(q => q.pop > 60),
      );
      if (h && h.id !== p.id) aiSend(s, h);
    }
  }
}

// flotas: primero las emergencias de la galaxia y después reparar, defender, asediar y atacar
function aiWar(c) {
  const { o, mine, myS } = c;
  const war = myS.filter(s => T[s.type].atk > 0),
    idle = war.filter(s => s.dest == null && s.at != null);
  aiFleetCare(c, war, idle);
  if (aiCrisis(idle)) return;
  aiMidThreat(o, idle);
  // retirada: naves muy dañadas lejos de sus planetas vuelven a reparar a uno propio
  for (const s of idle) {
    if (s.hp >= s.mhp * 0.5 || (s.at != null && P(s.at).owner === o)) continue;
    const dp = nearest(s, mine);
    if (dp) aiSend(s, dp);
  }
  const free = idle.filter(s => s.dest == null && (P(s.at).owner === o || !(P(s.at).owner >= 0 && hostile(o, P(s.at).owner))));
  const { pool, thr } = aiDefend(c, free);
  // flotas ya en un planeta enemigo: asedian y piden tropas
  for (const s of idle.filter(s => {
    const q = P(s.at);
    return q.owner >= 0 && hostile(o, q.owner);
  }))
    s.post = 'ase';
  const tros = myS.filter(s => T[s.type].troop && s.dest == null && s.at != null);
  aiSiege(o, tros);
  aiAttack(c, pool, thr, tros);
}

// moderniza naves en los astilleros y nombra almirantes
function aiFleetCare({ o, f, pers }, war, idle) {
  for (const s of idle) {
    const pl = P(s.at);
    if (pl.owner === o && pl.yard && f.cr > 280 && upgradeDiff(s) >= 2) upgradeShip(s, pl);
  }

  if (f.cr > 550 && war.length >= 5 && admCount(o) < maxAdm(o)) {
    const c = war.filter(s => !s.adm).sort((a, b) => T[b.type].hp - T[a.type].hp)[0];
    if (c) recruitAdm(c, pers === 'agresivo' ? 'ofe' : 'ten');
  }
}

// si el Nexo de la Crisis está a la vista, todas las naves libres van a por él
function aiCrisis(idle) {
  const criShip = G.crisis && G.crisis.active ? G.ships.find(s => s.type === 'cri_q' && s.at != null) : null;
  if (criShip && idle.length >= 3) {
    const tg = P(criShip.at);
    for (const s of idle)
      if (s.at !== tg.id) {
        s.post = 'agr';
        aiSend(s, tg);
      }
    return true;
  }
  return false;
}

// frente común contra la amenaza de media partida: van juntas las naves libres
function aiMidThreat(o, idle) {
  const m = typeof midFoe === 'function' ? midFoe(o) : null;
  if (m && idle.length >= 2) {
    const tg = P(m.at);
    for (const s of idle)
      if (s.at !== tg.id && s.hp > s.mhp * 0.6) {
        s.post = 'agr';
        aiSend(s, tg);
      }
  }
}

// fuerza de las defensas de un planeta y, con aiDefOf, también la de las naves que lo guardan
const aiPDef = p => p.def * 2 * (1 + 0.12 * TL(p.owner, 'ing')) * pm(p, 'def');
const aiDefOf = p =>
  aiPDef(p) + G.ships.filter(x => x.at === p.id && x.owner === p.owner && T[x.type].atk > 0).reduce((a, x) => a + shSt(x).atk, 0);

// defiende los dos planetas propios más poblados que están amenazados. Devuelve las naves que siguen libres y las amenazas
function aiDefend({ o, mine }, pool) {
  // amenaza real: naves enemigas que están en el planeta, van hacia él o están a punto de llegar
  const incoming = p =>
    G.ships
      .filter(
        x =>
          T[x.type].atk > 0 &&
          hostile(o, x.owner) &&
          (x.at === p.id || x.dest === p.id || x.goal === p.id || (x.at == null && dst(x, p) <= 80)),
      )
      .reduce((a, x) => a + shSt(x).atk, 0);
  const thr = mine
    .map(p => ({ p, a: incoming(p) }))
    .filter(x => x.a > aiPDef(x.p))
    .sort((a, b) => b.p.pop - a.p.pop)
    .slice(0, 2);
  for (const { p, a } of thr) {
    let got =
      G.ships
        .filter(x => x.owner === o && T[x.type].atk > 0 && (x.at === p.id || x.dest === p.id || x.goal === p.id))
        .reduce((s, x) => s + shSt(x).atk, 0) +
      p.def * 2;
    for (const s of pool.slice().sort((a, b) => dst(a, p) - dst(b, p))) {
      if (got >= a * 1.1) break;
      if (s.at === p.id) {
        got += shSt(s).atk;
        pool = pool.filter(x => x !== s);
        continue;
      }
      if (dst(s, p) > 450) continue;
      s.post = 'def';
      aiSend(s, p);
      if (s.dest != null) {
        got += shSt(s).atk;
        pool = pool.filter(x => x !== s);
      }
    }
  }
  return { pool, thr };
}

// manda transportes a los planetas enemigos cuya órbita ya está ganada
function aiSiege(o, tros) {
  for (const tg of G.planets.filter(
    q => q.owner >= 0 && hostile(o, q.owner) && G.ships.some(x => x.at === q.id && x.owner === o && T[x.type].atk > 0),
  )) {
    if (tg.def >= 1 || G.ships.some(x => x.at === tg.id && x.owner === tg.owner && T[x.type].atk > 0)) continue; // primero se gana la órbita
    const need =
      troopsNeed(tg, o) -
      G.ships.filter(x => x.owner === o && T[x.type].troop && (x.at === tg.id || x.goal === tg.id || x.dest === tg.id)).length;
    for (const t of tros
      .filter(t => t.at !== tg.id)
      .sort((a, b) => dst(a, tg) - dst(b, tg))
      .slice(0, Math.max(0, need)))
      aiSend(t, tg);
  }
}

// enemigo principal: el rival hostil más débil y cercano; se le persigue hasta acabar con él (se revisa cada 30 turnos)
function aiFoe({ o, f, mine }) {
  const fp = i => G.ships.filter(x => x.owner === i && T[x.type].atk > 0 && !isSta(x)).reduce((a, x) => a + shSt(x).atk, 0);
  if (!f.foe || !G.f[f.foe.o] || !G.f[f.foe.o].alive || !hostile(o, f.foe.o) || G.turn - f.foe.t > 30) {
    const my = fp(o) + 1;
    let best = null,
      bv = 9e9;
    for (const x of G.f) {
      if (x.id === o || !x.alive || !hostile(o, x.id)) continue;
      const ps = G.planets.filter(p => p.owner === x.id);
      if (!ps.length) continue;
      const d = Math.min(...ps.map(p => Math.min(...mine.map(q => dst(p, q)), 9e9))),
        v = fp(x.id) / my + d / 600;
      if (v < bv) {
        bv = v;
        best = x.id;
      }
    }
    f.foe = best == null ? null : { o: best, t: f.foe && f.foe.o === best ? f.foe.t : G.turn };
  }
}

// reúne la flota en un planeta propio y la lanza cuando hay ventaja clara. El plan se guarda en f.war
function aiAttack(c, pool, thr, tros) {
  const { o, f, pers, mine } = c;
  const reachFrom = (fromId, tgId) => !isLanes() || !!findPath(fromId, tgId, o);
  if (f.war && (P(f.war.tg).owner < 0 || !hostile(o, P(f.war.tg).owner) || P(f.war.rally).owner !== o || G.turn - f.war.t > 40))
    f.war = null;
  const power = pool.reduce((a, s) => a + shSt(s).atk, 0);
  const atkR = pers === 'agresivo' ? 1.15 : pers === 'mercader' || pers === 'diplomatico' ? 1.45 : 1.3;
  if (!f.war && pool.length >= 3) {
    const cen = { x: pool.reduce((a, s) => a + s.x, 0) / pool.length, y: pool.reduce((a, s) => a + s.y, 0) / pool.length };
    const rallies = mine.filter(q => !thr.some(x => x.p === q));
    let cand = G.planets.filter(
      p => p.owner >= 0 && hostile(o, p.owner) && aiDefOf(p) * atkR < power + 40 && rallies.some(r => reachFrom(r.id, p.id)),
    );
    aiFoe(c);
    if (f.foe) {
      const fc = cand.filter(p => p.owner === f.foe.o);
      if (fc.length) cand = fc;
    }
    const tg = nearest(cen, cand, p => aiDefOf(p) * 6 - p.pop * 0.5);
    if (tg) {
      const rally = nearest(
        tg,
        rallies.filter(q => reachFrom(q.id, tg.id)),
      );
      if (rally) f.war = { tg: tg.id, rally: rally.id, t: G.turn };
    }
  }
  if (f.war) {
    const tg = P(f.war.tg),
      rally = P(f.war.rally),
      at = pool.filter(s => s.at === rally.id),
      gp = at.reduce((a, s) => a + shSt(s).atk, 0);
    const nt = troopsNeed(tg, o),
      tr = tros.filter(t => t.at === rally.id).slice(0, nt);
    if (at.length >= 2 && gp >= aiDefOf(tg) * atkR + 10 && (tr.length >= nt || G.turn - f.war.t >= 12)) {
      for (const s of at) {
        s.post = 'eva';
        aiSend(s, tg);
      }
      for (const t of tr) aiSend(t, tg);
      f.war = null;
    } else {
      for (const s of pool)
        if (s.at !== rally.id) {
          s.post = 'agr';
          aiSend(s, rally);
        }
      for (const t of tros) if (t.dest == null && t.at !== rally.id && P(t.at).owner === o) aiSend(t, rally);
    }
  }
}
