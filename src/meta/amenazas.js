function stepThreats() {
  if (!G.pirates) G.pirates = { base: null, nextRaid: 0, truce: 0, slain: 0, spawned: false };
  const hp = homeP();
  if (!G.pirates.spawned && G.turn >= 24 && Math.random() < 0.22) {
    const cands = G.planets
      .filter(p => p.owner < 0 && !isGas(p) && !G.ships.some(s => s.at === p.id))
      .sort(
        (a, b) =>
          Math.min(...G.planets.filter(q => q.owner >= 0).map(q => dst(b, q))) -
          Math.min(...G.planets.filter(q => q.owner >= 0).map(q => dst(a, q))),
      );
    const bp = cands[0];
    if (bp) {
      const lv = { fis: Math.min(4, (G.turn / 22) | 0), ing: Math.min(4, (G.turn / 22) | 0) };
      addNeut(PIR, 'pbase', bp, lv);
      addNeut(PIR, 'pir', bp, lv);
      addNeut(PIR, 'pir', bp, lv);
      G.pirates.spawned = true;
      G.pirates.base = bp.id;
      G.pirates.nextRaid = G.turn + 6;
      seen(bp);
      G.events.push({ k: 'piratas', p: bp.id });
      log(`Piratas del Vacío establecen una base oculta en ${bp.name}.`, 'r', bp.id);
      moment(`Los Piratas del Vacío establecen una base en ${bp.name}.`, 'r');
    }
  }
  const baseShip = G.ships.find(s => s.type === 'pbase');
  if (baseShip && baseShip.at != null) {
    const bp = P(baseShip.at),
      pirs = G.ships.filter(s => s.type === 'pir');
    if (G.turn >= G.pirates.nextRaid) {
      G.pirates.nextRaid = G.turn + 7;
      const lv = { fis: Math.min(5, (G.turn / 22) | 0), ing: Math.min(5, (G.turn / 22) | 0) };
      const mx = typeof pirMax === 'function' ? pirMax() : 4;
      for (let k = 0; k < 2 && pirs.length + k < mx; k++) addNeut(PIR, 'pir', bp, lv);
    }
  }
  for (const s of G.ships) {
    if (s.type === 'pir' && s.dest == null && s.at != null) {
      const cur = P(s.at);
      if (cur.owner >= 0 && hostile(PIR, cur.owner)) {
        const steal = Math.min(typeof pirLoot === 'function' ? pirLoot() : 25, Math.floor(G.f[cur.owner].cr));
        if (steal > 0) {
          G.f[cur.owner].cr -= steal;
          if (typeof midRob === 'function') midRob();
          if (cur.owner === 0) log(`Corsarios piratas saquean ${steal} créditos en ${cur.name}.`, 'r', cur.id);
        }
        if (baseShip && baseShip.at != null && sendShipPath(s, baseShip.at)) continue;
      }
      const aim = typeof midAim === 'function' ? midAim() : null;
      const tgs = G.planets.filter(
        p =>
          p.id !== s.at &&
          p.owner >= 0 &&
          (aim == null || p.owner === aim) &&
          hostile(PIR, p.owner) &&
          (!isLanes() || findPath(s.at, p.id, PIR)),
      );
      if (tgs.length) {
        const tg = nearest(s, tgs, p => p.def * 10 - (p.owner === 0 && G.dip.some(d => d && d.trade) ? 60 : 0));
        if (tg) sendShipPath(s, tg.id);
      } else if (baseShip && baseShip.at != null && s.at !== baseShip.at) sendShipPath(s, baseShip.at);
    }
    if (s.type === 'mon' && G.turn % 4 === 0 && s.dest == null && s.at != null && Math.random() < 0.35) {
      const pool = isLanes() ? laneNeighbors(s.at).map(P) : G.planets.filter(q => q.id !== s.at && dst(s, q) < 220);
      const near = pool.filter(q => sysOwner(q) < 0 && !G.ships.some(x => x.at === q.id));
      if (near.length) {
        const tg = near[(Math.random() * near.length) | 0];
        s.dest = tg.id;
        s.goal = tg.id;
      }
    }
  }
}
const CRISIS_TYPES = {
  enjambre: {
    n: 'Enjambre del Abismo',
    w: 'misil',
    d: 'blindaje',
    tip: 'Usa Misiles y Blindaje: contrarréstalo con Láser y Punto de defensa.',
  },
  maquinas: { n: 'Flota Autónoma Antigua', w: 'laser', d: 'escudo', tip: 'Usa Láser y Escudos: contrarréstala con Cinética y Escudos.' },
};
function stepCrisis() {
  if (!G.crisis) G.crisis = { active: false, defeated: false, k: null, p: null, nextWave: 0 };
  if (G.opt.crisis === 'off' || G.crisis.defeated) return;
  const trig = G.opt.scen === 'bastion' ? 12 : Math.max(85, Math.min(130, Math.round((G.opt.limit || 200) * 0.62)));
  if (!G.crisis.active) {
    if (G.turn >= trig && (G.opt.scen === 'bastion' || Math.random() < 0.22)) {
      const k = G.mid && G.mid.t0 && G.mid.k === 'maq' ? 'enjambre' : Math.random() < 0.5 ? 'enjambre' : 'maquinas',
        hp = homeP() || G.ships.find(s => s.owner === 0) || G.planets[0];
      const cands = G.planets
        .filter(p => !isGas(p) && p.owner !== 0)
        .sort((a, b) => (a.owner < 0 ? -200 : 0) - (b.owner < 0 ? -200 : 0) + dst(b, hp) - dst(a, hp));
      const bp = cands[0];
      if (!bp) return;
      if (bp.owner >= 0) {
        bp.owner = -1;
        bp.pop = 0;
        bp.mix = null;
        bp.emb = null;
        bp.def = 0;
        bp.spec = null;
        bp.terra = false;
        bp.exc = null;
        bp.mega = null;
        bp.queue = [];
      }
      const lv = { fis: 4, ing: 4 };
      addNeut(CRI, 'cri_q', bp, lv);
      for (let i = 0; i < (hasRelic(0, 'sello') ? 1 : 3); i++) addNeut(CRI, 'cri_s', bp, lv);
      G.crisis = { active: true, defeated: false, k, p: bp.id, nextWave: G.turn + 5 };
      seen(bp);
      for (const i of rivals()) if (G.f[i].alive && G.dip[i]) G.dip[i].op = Math.min(100, G.dip[i].op + 25);
      G.events.push({ k: 'crisis', p: bp.id });
      log(`¡CRISIS GALÁCTICA! ${CRISIS_TYPES[k].n} irrumpe en ${bp.name}. Destruye el Nexo para detener la invasión.`, 'r', bp.id);
      moment(`Estalla la Crisis Galáctica: ${CRISIS_TYPES[k].n} en ${bp.name}.`, 'r');
    }
    return;
  }
  const nex = G.ships.find(s => s.type === 'cri_q');
  if (!nex) {
    G.crisis.active = false;
    G.crisis.defeated = true;
    G.crisis.p = null;
    if (!G.crisis.after) G.events.push({ k: 'crisis_after' });
    return;
  }
  const bp = P(nex.at);
  G.crisis.p = bp.id;
  const vangs = G.ships.filter(s => s.type === 'cri_s');
  if (G.turn >= G.crisis.nextWave) {
    G.crisis.nextWave = G.turn + (hasRelic(0, 'sello') ? 9 : 5);
    const lv = { fis: 5, ing: 4 };
    for (let i = 0; i < 2 && vangs.length + i < 6; i++) addNeut(CRI, 'cri_s', bp, lv);
  }
  for (const s of G.ships)
    if (s.type === 'cri_s' && s.dest == null && s.at != null) {
      const tgs = G.planets.filter(q => q.owner >= 0 && q.id !== s.at && (!isLanes() || findPath(s.at, q.id, CRI)));
      if (tgs.length) {
        const tg = nearest(s, tgs);
        sendShipPath(s, tg.id);
      }
    }
}
