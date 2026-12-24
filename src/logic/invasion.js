// ---------- invasión planetaria: guarnición, bombardeo, desembarco y combate terrestre ----------
// cada planeta poblado tiene una guarnición (p.gar) que crece con la población y las defensas; el asedio la desgasta.
// para conquistarlo hay que destruir sus defensas orbitales, controlar la órbita y desembarcar transportes de tropas:
// el combate terrestre (p.gb) dura varios turnos hasta que cae la guarnición o los invasores.
const ARMY = 25,
  GAR_FORT = 1.25;
const armyStr = o => Math.round(ARMY * (1 + 0.08 * TL(o, 'fis')) * B(o, 'atk'));
const garMax = p =>
  p.owner < 0
    ? 0
    : Math.round(
        (8 + p.pop / 6 + p.def * 2) *
          (1 + 0.08 * TL(p.owner, 'ing')) *
          BP(p, 'def') *
          (hasLaw('defensa') ? 1.25 : 1) *
          (hasEdict(p.owner, 'marcial') ? 1.2 : 1) *
          ubMul(p, 'gar') *
          (hasSci(p.owner, 'ing_24') ? 1.25 : 1) *
          (staAt(p)?.mods?.includes('pro') ? 1.3 : 1) *
          (p.leg ? 1.4 : 1),
      );
const garOf = p => (p.owner < 0 ? 0 : Math.round(p.gar ?? garMax(p)));
// transportes de tropas necesarios (con margen) para tomar un planeta poblado; 0 en colonias diminutas
const troopsNeed = (p, o) =>
  p.pop < 25 ? 0 : Math.max(1, Math.ceil(((p.owner >= 0 ? garOf(p) : 8 + p.pop / 6) * 1.45) / (o != null && o >= 0 ? armyStr(o) : ARMY)));
const troopsAt = (p, o) =>
  G.ships.filter(s => s.at === p.id && s.owner === o && T[s.type].troop && !LEGT[s.type] && (s.dest == null || s.dest === p.id));
// unidades legendarias que bajan con las tropas (f: transportes a los que equivalen, k: su unidad en desembarco.js). No se gastan: vuelven a órbita si se gana
// y se pierden si caen. s.noland las deja en órbita; p.leg es la que guarda un planeta rival (+40 % de guarnición)
const LEGT = { tit: { f: 3, k: 'col' }, vil: { f: 2, k: 'cae' } };
const legsIn = (p, o) => G.ships.filter(s => s.at === p.id && s.owner === o && LEGT[s.type] && (s.dest == null || s.dest === p.id)),
  legAt = (p, o) => legsIn(p, o).filter(s => !s.noland && s.hp >= s.mhp * 0.3);
const legStr = s => Math.round(LEGT[s.type].f * armyStr(s.owner) * Math.min(1, s.hp / s.mhp)),
  landStr = (p, o) => troopsAt(p, o).length * armyStr(o) + legAt(p, o).reduce((a, s) => a + legStr(s), 0);
// fin del combate para las legendarias: vuelven a órbita con la vida que les quede o se pierden. Devuelve la fuerza que se llevan
function legBack(p, ok) {
  const gb = p.gb,
    l = gb && gb.leg;
  if (!l) return 0;
  let f = 0;
  const k = Math.min(1, gb.str / Math.max(1, gb.s0 ?? gb.a0));
  gb.leg = null;
  for (const e of l) {
    if (!ok || e.q === 0) {
      if (gb.o === 0) {
        log(`${e.s.name} cae en combate en ${p.name}.`, 'r', p.id);
        moment(`Pierdes ${e.s.name} en ${p.name}.`, 'r');
      }
      continue;
    }
    const q = (e.q ?? 1) * k;
    f += e.f * q;
    e.s.hp = Math.max(e.s.mhp * 0.1, e.s.hp * q);
    G.ships.push(Object.assign(e.s, { at: p.id, sys: p.sys, x: p.x, y: p.y, dest: null, goal: null }));
  }
  return f;
}
const invOdds = (a, d) => (a >= d * 1.6 ? 'victoria segura' : a >= d * 1.25 ? 'favorable' : a >= d * 0.9 ? 'igualada' : 'desfavorable');
// por qué no se puede desembarcar todavía ('' si se puede)
function landWhy(p, o) {
  if (p.owner < 0 || !hostile(o, p.owner)) return 'paz';
  if (p.pop < 25) return 'vacio';
  if (p.gb && p.gb.o !== o) return 'otro';
  if (p.def >= 1) return 'def';
  if (G.ships.some(s => s.at === p.id && s.owner === p.owner && T[s.type].atk > 0)) return 'flota';
  if (!troopsAt(p, o).length && !legAt(p, o).length) return 'tropas';
  return '';
}
function conquerPlanet(p, w, quiet) {
  const old = p.owner,
    was = mixP(p),
    pop0 = p.pop;
  OWNV++;
  if (p.gb && p.gb.leg) legBack(p, 1);
  if (p.leg) {
    if (w === 0) {
      log(`Derrotas a ${p.leg === 'tit' ? 'los Titanes' : 'los Viltrumitas'} que guardaban ${p.name}.`, 'g', p.id);
      moment(`Derrotas a ${p.leg === 'tit' ? 'los Titanes' : 'los Viltrumitas'} en ${p.name}.`, 'g');
    }
    p.leg = null;
  }
  const gOn = w === 0 && !!(G.f[0] && G.f[0].govNew);
  if (w >= 0 && RU(w) === 'guer') {
    const loot = Math.round(p.pop * 2.5 + p.ore * 0.5);
    G.f[w].cr += loot;
    p.ore *= 0.5;
    if (w === 0) log(`Botín de guerra en ${p.name}: +${loot} créditos.`, 'g', p.id);
  }
  p.mis = w >= 0 && RU(w) === 'mis' ? G.turn + 25 : 0;
  p.subj = w >= 0 && old >= 0 && G.f[w]?.gov?.authority === 'sup' && (was[spKey(w)] || 0) < 0.5 ? { m: 'som', t: G.turn } : null;
  p.riot = 0;
  Object.assign(p, {
    owner: w,
    pop: Math.max(5, p.pop * 0.5),
    mines: Math.floor(p.mines * 0.6),
    fac: Math.floor(p.fac * 0.6),
    labs: Math.floor(p.labs * 0.5),
    def: 0,
    occ: w >= 0 && old >= 0 && !(p.occ && p.occ.f === w) ? { f: old, t: G.turn } : null,
    tax: 10,
    spec: gOn ? autoSpecFor(p) : null,
    gov: gOn,
    govLast: gOn ? 'Gobernador asignado' : '',
    terra: false,
    exc: null,
    mega: typeof megaLoot === 'function' ? megaLoot(p, w) : null,
    queue: [],
    lastShip: null,
    gb: null,
    mix: normMix(was, w),
    emb: null,
    tm: null,
  });
  expelFrom(p, w);
  if (w === 0 && old > 0 && typeof remWorld === 'function') remWorld(old, p);
  if (w >= 0 && old >= 0) {
    G.f[old].hit = { o: w, t: G.turn };
    addWx(old, 5 + (20 * pop0) / Math.max(1, pop0 + G.planets.reduce((a, q) => a + (q.owner === old ? q.pop : 0), 0)));
    addWx(w, -3);
  }
  if (w === 0) {
    G.stats.conq++;
    moment(`Conquistas ${p.name}${old > 0 && G.dip[old].met ? ', que era de ' + empA(old) : ''}.`, 'g');
  } else if (old === 0) moment(`${NameOf(w)} te ${vb(w, 'arrebata', 'arrebatan')} ${p.name}.`, 'r');
  if (!quiet && (w === 0 || old === 0 || inR.has(p.id)))
    log(
      `${NameOf(w)} ${vb(w, 'conquista', 'conquistan')} ${p.name}, que era de ${nameOf(old)}.`,
      w === 0 ? 'g' : old === 0 ? 'r' : '',
      p.id,
    );
  if (!quiet && w === 0 && p.mix)
    log(
      `${p.name} conserva a sus habitantes: ${popsOf(p)
        .slice(0, 3)
        .map(x => x.r.n + ' ' + Math.round(x.s * 100) + ' %')
        .join(' · ')}.`,
      '',
      p.id,
    );
  if (w >= 0 && old >= 0 && !quiet) sendRefugees(p, w, old, was, pop0);
  return { from: old, to: w };
}
function landTroops(p, o) {
  if (landWhy(p, o)) return false;
  const ts = troopsAt(p, o),
    lg = legAt(p, o).map(s => ({ s, f: legStr(s) })),
    str = landStr(p, o),
    u = new Set([...ts, ...lg.map(e => e.s)].map(s => s.id));
  G.ships = G.ships.filter(s => !u.has(s.id));
  if (p.gar == null) p.gar = garMax(p);
  if (p.gb && p.gb.o === o) {
    p.gb.str += str;
    p.gb.a0 += str;
    if (p.gb.s0 != null) p.gb.s0 += str;
  } else p.gb = { o, str, a0: str, d0: p.gar, t: G.turn, r: 0 };
  if (lg.length) p.gb.leg = [...(p.gb.leg || []), ...lg];
  if (o === 0)
    log(
      `Tus tropas desembarcan en ${p.name}: fuerza ${str} contra una guarnición de ${Math.round(p.gar)} (${invOdds(p.gb.str, p.gar * GAR_FORT)}).`,
      'g',
      p.id,
    );
  else if (p.owner === 0) {
    log(
      `¡${EmpA(o)} ${vb(o, 'desembarca', 'desembarcan')} tropas en ${p.name}! Fuerza ${str} contra tu guarnición de ${Math.round(p.gar)}.`,
      'r',
      p.id,
    );
    moment(`${EmpA(o)} ${vb(o, 'invade', 'invaden')} ${p.name}.`, 'r');
  } else if (inR.has(p.id)) log(`${NameOf(o)} ${vb(o, 'desembarca', 'desembarcan')} tropas en ${p.name}.`, '', p.id);
  return true;
}
// tus transportes en órbita de un planeta propio se suman a su guarnición
function reinforce(p) {
  const ts = troopsAt(p, p.owner);
  if (p.owner < 0 || !ts.length) return false;
  const u = new Set(ts.map(s => s.id));
  if (p.gar == null) p.gar = garMax(p);
  p.gar = Math.min(garMax(p) * 2 + ts.length * armyStr(p.owner), p.gar + ts.length * armyStr(p.owner));
  G.ships = G.ships.filter(s => !u.has(s.id));
  if (p.owner === 0)
    log(
      `${ts.length > 1 ? ts.length + ' transportes refuerzan' : 'Un transporte refuerza'} la guarnición de ${p.name} (${Math.round(p.gar)}).`,
      'g',
      p.id,
    );
  return true;
}
// final del combate terrestre: cae la guarnición o caen los invasores (también lo usa desembarco.js)
function groundWin(p) {
  const { o: w, r } = p.gb,
    left = Math.max(1, p.gb.str - legBack(p, 1));
  conquerPlanet(p, w);
  p.gar = Math.min(garMax(p), left);
  if (w === 0) log(`¡${p.name} es tuyo! La guarnición se rinde tras ${r} turno${r > 1 ? 's' : ''} de combate terrestre.`, 'g', p.id);
}
function groundLose(p) {
  const o = p.gb.o;
  legBack(p, 0);
  p.gb = null;
  if (o === 0) {
    log(`La invasión de ${p.name} fracasa: tus tropas han sido aniquiladas. Guarnición restante: ${Math.round(p.gar)}.`, 'r', p.id);
    moment(`Fracasa tu invasión de ${p.name}.`, 'r');
  } else if (p.owner === 0) {
    log(`¡Rechazas la invasión de ${empA(o)} en ${p.name}!`, 'g', p.id);
    moment(`Rechazas la invasión de ${p.name}.`, 'g');
  }
}
function stepGround() {
  // la IA desembarca cuando sus tropas en órbita superan la guarnición, y refuerza sus planetas invadidos
  for (const p of G.planets) {
    if (p.owner < 0) continue;
    for (const o of [...new Set(G.ships.filter(s => s.at === p.id && isBot(s.owner) && T[s.type].troop).map(s => s.owner))]) {
      if (o === p.owner) {
        if (p.gb) reinforce(p);
        continue;
      }
      if (landWhy(p, o)) continue;
      const str = troopsAt(p, o).length * armyStr(o);
      if ((p.gb && p.gb.o === o) || str >= garOf(p) * GAR_FORT * 1.15) landTroops(p, o);
    }
  }
  for (const p of G.planets) {
    if (p.owner < 0) {
      legBack(p, 1);
      p.gar = null;
      p.gb = null;
      continue;
    }
    const mx = garMax(p);
    if (p.gar == null) p.gar = mx;
    const gb = p.gb;
    if (gb && (!G.f[gb.o] || !G.f[gb.o].alive || !hostile(gb.o, p.owner))) {
      if (gb.o === 0 || p.owner === 0) log(`Cesan los combates en ${p.name}: las tropas invasoras se retiran.`, '', p.id);
      legBack(p, 1);
      p.gb = null;
    } else if (gb) {
      gb.r++;
      const dA = Math.max(2, gb.str * rnd(0.3, 0.45)),
        dD = Math.max(1, p.gar * rnd(0.3, 0.45) * GAR_FORT);
      p.gar = Math.max(0, p.gar - dA);
      gb.str = Math.max(0, gb.str - dD);
      p.pop = Math.max(5, p.pop * 0.96);
      const me = gb.o === 0 || p.owner === 0;
      if (p.gar <= 0.5) groundWin(p);
      else if (gb.str <= 0.5) groundLose(p);
      else if (me)
        log(
          `Combate terrestre en ${p.name}: ${gb.o === 0 ? 'tus tropas' : 'invasores'} ${Math.round(gb.str)} · guarnición ${Math.round(p.gar)}.`,
          gb.o === 0 ? '' : 'r',
          p.id,
        );
    } else if (besieged(p)) {
      const bomb = G.ships
        .filter(s => s.at === p.id && s.post === 'ase' && T[s.type].atk > 0 && hostile(s.owner, p.owner))
        .reduce((a, s) => a + shSt(s).atk, 0);
      p.gar = Math.max(0, p.gar - Math.max(1, bomb * 0.05));
    } else p.gar = Math.min(Math.max(mx, p.gar), p.gar + mx * 0.1);
    if (p.gar > mx * 2 + 60) p.gar = mx * 2 + 60;
  }
}
