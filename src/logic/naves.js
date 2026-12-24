function addShip(o, type, p, ds) {
  const t = T[type],
    lv = { fis: TL(o, 'fis'), ing: TL(o, 'ing') },
    m = st(type, o, lv, ds).hp;
  const s = {
    id: G.nid++,
    owner: o,
    type,
    lv,
    x: p.x,
    y: p.y,
    at: p.id,
    sys: p.sys,
    dest: null,
    hp: m,
    mhp: m,
    cargo: { pop: 0, ore: 0 },
    name: (ds ? ds.n : t.n) + ' ' + (G.nid - 1),
  };
  if (ds) s.ds = ds;
  if (t.atk && !t.fixed && hasSci(o, 'ing_23')) s.xp = 3;
  G.ships.push(s);
  if (o === 0 && typeof visS !== 'undefined') visS.add(s.id);
  return s;
}
function addNeut(o, type, p, lv) {
  lv = lv || { fis: 0, ing: 0 };
  const t = T[type],
    m = st(type, o, lv).hp;
  const s = {
    id: G.nid++,
    owner: o,
    type,
    lv,
    x: p.x,
    y: p.y,
    at: p.id,
    sys: p.sys,
    dest: null,
    hp: m,
    mhp: m,
    cargo: { pop: 0, ore: 0 },
    name: t.n,
  };
  G.ships.push(s);
  return s;
}
// mantenimiento: cada nave cuesta un 3 % de su precio por turno, pero las que caben en la capacidad naval (4 + 1 por planeta) no pagan;
// las estaciones pagan siempre la mitad por nivel
const UPK = 0.04;
const upkOf = s => {
  const t = T[s.type];
  return t.npc || s.owner < 0
    ? 0
    : t.cr * UPK * (t.fixed ? 0.5 * (s.slv || 1) : 1) * B(s.owner, 'ship') * (1 - scienceBonus(s.owner, 'upk')) * (RC(s.owner).b.upk || 1);
};
const navCap = o => (fedOf(o)?.lv >= 2 ? 6 : 4) + G.planets.filter(p => p.owner === o).length;
function upkeep(o) {
  let st = 0,
    tot = 0,
    n = 0;
  for (const s of G.ships) {
    if (s.owner !== o || s.fed) continue;
    if (isSta(s)) st += upkOf(s);
    else {
      tot += upkOf(s);
      n++;
    }
  }
  const cap = navCap(o);
  return st + (n > cap ? (tot * (n - cap)) / n : 0);
}
function moment(m, c) {
  m = alDel(m);
  if (!G.moments) G.moments = [];
  G.moments.push({ t: G.turn, m, c: c || '' });
  if (G.moments.length > 150) G.moments.splice(1, 1);
}
// contrae «a el» y «de el» delante del nombre de un imperio (en los demás idiomas, el diccionario necesita el texto tal cual)
const alDel = m =>
  typeof LANG === 'undefined' || LANG === 'es' ? m.replace(/(^|\s)([Aa]|[Dd]e) el (?=[A-Z])/g, (q, s, a) => s + a + 'l ') : m;
function log(m, c, p, b) {
  m = alDel(m);
  G.log.unshift({ t: G.turn, m, c: c || '', p: p == null ? null : p, b: b == null ? null : b });
  if (G.log.length > 180) G.log.length = 180;
}
function pushNotif(cat, ic, title, sub = '', tg = null) {
  if (!G || isTuto()) return;
  if (!Array.isArray(G.notifs)) G.notifs = [];
  const ex = G.notifs.find(n => n.cat === cat && n.title === title);
  if (ex) {
    ex.t = G.turn;
    ex.exp = G.turn + 6;
    ex.sub = sub;
    if (tg) ex.tg = tg;
    ex.cnt = (ex.cnt || 1) + 1;
    return;
  }
  G.notifs.unshift({ id: (G.nfid = (G.nfid || 0) + 1), t: G.turn, exp: G.turn + 6, cat, ic, title, sub, tg, cnt: 1 });
  if (G.notifs.length > 8) G.notifs.length = 8;
}
const room = s => T[s.type].cargo - s.cargo.pop - s.cargo.ore;
function take(s, p, k, n, any) {
  n = Math.floor(Math.max(0, Math.min(n, room(s), k === 'pop' ? p.pop - 5 : p.ore)));
  if (n <= 0) return 0;
  if (k === 'pop' && (p.mix || s.cargo.mix)) {
    const b = boardMix(p, n, any);
    n = b.n;
    if (n <= 0) return 0;
    s.cargo.mix = normMix(blendMix(s.cargo.pop > 0 ? cargoMix(s) : {}, s.cargo.pop, b.m, n), s.owner);
    if (p.mix) {
      const m = {};
      for (const q in p.mix) m[q] = Math.max(0, (p.mix[q] * p.pop - (b.m[q] || 0) * n) / (p.pop - n));
      p.mix = normMix(m, p.owner);
    }
  }
  s.cargo[k] += n;
  p[k] -= n;
  return n;
}
// desembarca n colonos de la nave en el planeta (ya con dueño), con su especie
function landPop(s, p, n) {
  if (n <= 0) return;
  addPop(p, cargoMix(s), n);
  s.cargo.pop -= n;
  if (s.cargo.pop <= 0) s.cargo.mix = null;
}
const COL_MIN = 10;
// descarga parcial: np colonos y no mineral (sin indicar, toda la carga). Una colonia nueva exige COL_MIN colonos como mínimo
function unload(s, p, np, no) {
  if (isGas(p) || (p.owner >= 0 && p.owner !== s.owner)) return false;
  const cl = (v, m) => (v == null ? m : Math.min(m, Math.max(0, Math.floor(+v) || 0)));
  np = cl(np, s.cargo.pop);
  no = cl(no, s.cargo.ore);
  if (np + no <= 0) return false;
  if (p.owner < 0) {
    if (np <= 0 || np < Math.min(COL_MIN, s.cargo.pop)) return false;
    const so = sysOwner(p);
    if (so >= 0 && so !== s.owner) {
      if (s.owner === 0) log(`No puedes colonizar ${p.name}: el sistema ${SY(p.sys).name} pertenece a ${empA(so)}.`, 'r', p.id);
      return false;
    }
    const gOn = s.owner === 0 && !!(G.f[0] && G.f[0].govNew);
    p.owner = s.owner;
    OWNV++;
    p.tax = 10;
    p.built = false;
    p.spec = gOn ? autoSpecFor(p) : null;
    p.gov = gOn;
    p.govLast = gOn ? 'Gobernador asignado' : '';
    p.terra = false;
    expelFrom(p, s.owner);
    if (s.owner === 0) {
      log(`Has fundado una colonia en ${p.name} (habitabilidad ${Math.round(hab(p, 0) * 100)} %).`, 'g', p.id);
      pushNotif('col', 'pl', 'Nueva colonia: ' + p.name, `Habitabilidad ${Math.round(hab(p, 0) * 100)} %` + (gOn ? ' · Gob. activo' : ''), {
        p: p.id,
      });
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, col(0));
      if (typeof playSfx === 'function') playSfx('col');
    }
  }
  const nw = p.pop <= 0 && np > 0;
  if (nw) {
    p.mix = null;
    p.emb = null;
  }
  landPop(s, p, np);
  p.ore += no;
  s.cargo.ore -= no;
  if (nw && RU(p.owner) === 'enj') p.pop += Math.min(10, np);
  return true;
}
// ajusta la carga de la nave en un planeta propio hasta «to» unidades a bordo (carga o descarga)
function setCargo(s, p, k, to) {
  if (p.owner !== s.owner || isGas(p)) return 0;
  const cur = s.cargo[k];
  to = Math.max(0, Math.floor(+to) || 0);
  if (to > cur) return take(s, p, k, to - cur);
  const g = Math.min(cur, cur - to);
  if (k === 'pop') landPop(s, p, g);
  else {
    s.cargo[k] -= g;
    p[k] += g;
  }
  return -g;
}
const canAfford = (p, c) =>
  G.f[p.owner].cr >= c.cr &&
  (p.ore >= c.ore || oreAvail(p) >= c.ore) &&
  (G.f[p.owner].cry || 0) >= (c.cry || 0) &&
  (G.f[p.owner].gas || 0) >= (c.gas || 0) &&
  (G.f[p.owner].mo || 0) >= (c.mo || 0);
function buildStr(p, k, n) {
  const c = strCost(p.owner, k),
    f = G.f[p.owner];
  let d = 0;
  for (let i = 0; i < n; i++) {
    const lim = k === 'def' ? capDef(p) : cap(p),
      cur = k === 'def' ? Math.ceil(p.def) : p[k];
    if (cur >= lim || !canAfford(p, c)) break;
    f.cr -= c.cr;
    spendOre(p, c.ore);
    p[k]++;
    d++;
  }
  return d;
}
function buildShip(p, key) {
  const c = shipCost(p, key);
  if (!canBuildHere(p) || !unl(p.owner, key) || !canAfford(p, c)) return null;
  G.f[p.owner].cr -= c.cr;
  spendOre(p, c.ore);
  if (c.cry) G.f[p.owner].cry -= c.cry;
  if (c.gas) G.f[p.owner].gas -= c.gas;
  if (c.mo) G.f[p.owner].mo -= c.mo;
  p.built = (p.built | 0) + 1;
  const tp = kTpl(p.owner, key);
  p.lastShip = tp ? kBase(key) : kType(key);
  const s = addShip(p.owner, kType(key), p, snapDs(tp)),
    fl = kFlt(key);
  if (fl != null && p.owner === 0 && (G.flts || []).some(f => f.id === fl)) {
    s.fl = fl;
    s.jn = true;
  }
  return s;
}
function queueShip(p, type) {
  if (!p.yard || !unl(p.owner, type)) return false;
  if (!p.queue) p.queue = [];
  if (p.queue.length >= 8) return false;
  p.queue.push(type);
  p.lastShip = kTpl(p.owner, type) ? kBase(type) : kType(type);
  return true;
}
function autoExplore(s, taken) {
  if (!s.auto || s.owner !== 0 || s.dest != null) return false;
  const busy =
    taken ||
    new Set(G.ships.filter(q => q.owner === 0 && q.id !== s.id && q.auto && (q.goal != null || q.dest != null)).map(q => q.goal ?? q.dest));
  const safe = q => {
    const k = G.known[q.id];
    return canEnter(0, q) && (!k || k.o <= 0 || !hostile(0, k.o)) && !G.ships.some(x => x.at === q.id && x.owner < 0 && visS.has(x.id));
  };
  {
    const g = typeof precGoal === 'function' ? precGoal() : null;
    if (g != null && g !== s.at && !busy.has(g) && safe(P(g)) && canReach(s, g)) {
      s.dest = g;
      s.goal = g;
      s.cap = null;
      busy.add(g);
      return true;
    }
  }
  const unvis = G.planets.filter(q => !G.visited[q.id] && !busy.has(q.id) && safe(q));
  if (!unvis.length) {
    s.auto = false;
    log(`${s.name} ha terminado la exploración automática.`, '', s.at);
    return false;
  }
  const here = startSys(s);
  for (const q of unvis.slice().sort((a, b) => dst(s, a) - (a.sys === here ? 1e4 : 0) - (dst(s, b) - (b.sys === here ? 1e4 : 0)))) {
    if (canReach(s, q.id)) {
      s.dest = q.id;
      s.goal = q.id;
      s.cap = null;
      busy.add(q.id);
      return true;
    }
  }
  s.auto = false;
  log(`${s.name} detiene la exploración automática: sin planetas alcanzables.`, '', s.at);
  return false;
}
// colonización automática: carga colonos en un planeta propio y funda colonias en mundos habitables libres conocidos
function autoColonize(s, taken) {
  if (!s || !s.auto || s.type !== 'col' || s.owner !== 0) return false;
  if (s.at != null) {
    const p = P(s.at);
    if (p.owner < 0 && !isGas(p) && s.cargo.pop >= Math.min(COL_MIN, s.cargo.pop) && s.cargo.pop >= COL_MIN) {
      if (unload(s, p)) {
        s.dest = null;
        s.goal = null;
        s.cap = null;
        return true;
      }
    }
    if (s.cargo.pop < COL_MIN) {
      if (p.owner === 0 && p.pop >= 45) {
        take(s, p, 'pop', Math.min(60, Math.floor(p.pop - 30)));
        if (s.cargo.pop < COL_MIN) take(s, p, 'pop', Math.min(60, Math.floor(p.pop - 30)), true);
        if (room(s) > 0 && p.ore > 30) take(s, p, 'ore', Math.min(30, p.ore));
      } else if (s.dest == null) {
        const src = G.planets.filter(q => q.owner === 0 && q.pop >= 45 && canReach(s, q.id)).sort((a, b) => dst(s, a) - dst(s, b))[0];
        if (src) {
          s.dest = src.id;
          s.goal = src.id;
          s.cap = null;
          return true;
        }
        s.auto = false;
        log(`${s.name} detiene la colonización automática: ningún planeta propio tiene población suficiente (≥45k).`, '', s.at);
        return false;
      }
    }
  }
  if (s.cargo.pop >= COL_MIN && s.dest == null) {
    const busy =
      taken ||
      new Set(
        G.ships
          .filter(q => q.owner === 0 && q.id !== s.id && q.type === 'col' && (q.goal != null || q.dest != null))
          .map(q => q.goal ?? q.dest),
      );
    const cm = cargoMix(s),
      cands = G.planets
        .filter(
          q =>
            q.owner < 0 &&
            !isGas(q) &&
            G.known[q.id] &&
            habM(q, 0, cm) >= 0.35 &&
            !busy.has(q.id) &&
            !(staAt(q) && staAt(q).owner !== 0) &&
            !(sysOwner(q) >= 0 && sysOwner(q) !== 0) &&
            canEnter(0, q) &&
            !G.ships.some(x => x.at === q.id && x.owner < 0 && visS.has(x.id)),
        )
        .sort((a, b) => dst(s, a) - habM(a, 0, cm) * 500 - (dst(s, b) - habM(b, 0, cm) * 500));
    for (const q of cands) {
      if (canReach(s, q.id)) {
        s.dest = q.id;
        s.goal = q.id;
        s.cap = null;
        if (taken) taken.add(q.id);
        return true;
      }
    }
    s.auto = false;
    log(`${s.name} detiene la colonización automática: no hay mundos habitables libres conocidos.`, '', s.at);
    return false;
  }
  return false;
}
function autoFreighter(s) {
  if (!s || !s.auto || s.route || s.type !== 'car' || s.owner < 0) return false;
  const o = s.owner,
    mine = G.planets.filter(p => p.owner === o);
  if (mine.length < 2) return false;
  if (s.at != null) {
    const p = P(s.at);
    if (p && p.owner === o) {
      const needHere = (p.yard && p.ore < 260) || p.ore < 180 || !mine.some(q => q !== p && q.ore < p.ore - 80);
      if (s.cargo.ore > 0 && needHere) {
        const amt = s.cargo.ore;
        unload(s, p, 0, amt);
        G.f[o].cr += Math.round(6 + amt * 0.04);
        s.dest = null;
        s.goal = null;
        s.cap = null;
      }
      if (s.cargo.pop > 0 && p.pop < maxPop(p) * 0.75) {
        unload(s, p, s.cargo.pop, 0);
        s.dest = null;
        s.goal = null;
        s.cap = null;
      }
      if (room(s) > 80 && p.ore > 220 && (!p.yard || p.ore > 380)) {
        take(s, p, 'ore', Math.min(room(s), Math.floor(p.ore - 140)));
        s.dest = null;
        s.goal = null;
        s.cap = null;
      }
    }
  }
  if (s.dest == null) {
    if (s.cargo.ore > 0) {
      const tg = mine
        .filter(q => q.id !== s.at && canReach(s, q.id))
        .sort((a, b) => (b.yard && b.ore < 260 ? 1 : 0) - (a.yard && a.ore < 260 ? 1 : 0) || a.ore - b.ore)[0];
      if (tg) {
        s.dest = tg.id;
        s.goal = tg.id;
        s.cap = null;
        return true;
      }
    } else {
      const src = mine
        .filter(q => q.id !== s.at && q.ore > 220 && (!q.yard || q.ore > 380) && canReach(s, q.id))
        .sort((a, b) => b.ore - a.ore)[0];
      if (src) {
        s.dest = src.id;
        s.goal = src.id;
        s.cap = null;
        return true;
      }
    }
  }
  return false;
}
// rutas repetitivas de carguero: lleva mineral de a -> b de forma automática
function stepFreighter(s) {
  if (!s || !s.route || s.type !== 'car' || s.owner !== 0) return false;
  const pa = P(s.route.a),
    pb = P(s.route.b);
  if (!pa || !pb || pa.owner !== 0 || pb.owner !== 0 || pa.id === pb.id) {
    s.route = null;
    s.dest = null;
    s.goal = null;
    s.cap = null;
    log(`${s.name} cancela su ruta comercial: uno de los planetas ya no es tuyo.`, 'r', s.at);
    return false;
  }
  if (s.at == null) return false;
  if (s.at === pa.id) {
    if (room(s) > 0 && pa.ore > 0) take(s, pa, 'ore', room(s));
    if (s.cargo.ore > 0 && s.dest == null) {
      if (canReach(s, pb.id)) {
        s.dest = pb.id;
        s.goal = pb.id;
        s.cap = null;
        return true;
      }
    }
    return false;
  }
  if (s.at === pb.id) {
    if (s.cargo.ore > 0) unload(s, pb, 0, s.cargo.ore);
    if (s.dest == null) {
      if (canReach(s, pa.id)) {
        s.dest = pa.id;
        s.goal = pa.id;
        s.cap = null;
        return true;
      }
    }
    return false;
  }
  if (s.dest == null) {
    const tg = s.cargo.ore > 0 ? pb.id : pa.id;
    if (canReach(s, tg)) {
      s.dest = tg;
      s.goal = tg;
      s.cap = null;
      return true;
    }
  }
  return false;
}
function setFreightRoute(s, a, b) {
  if (!s || s.type !== 'car' || s.owner !== 0) return false;
  const pa = P(a),
    pb = P(b);
  if (!pa || !pb || pa.owner !== 0 || pb.owner !== 0 || pa.id === pb.id) return false;
  s.route = { a: pa.id, b: pb.id };
  s.hold = false;
  s.auto = false;
  s.dest = null;
  s.goal = null;
  s.cap = null;
  stepFreighter(s);
  return true;
}
