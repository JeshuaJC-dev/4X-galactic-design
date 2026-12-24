// Movimiento por turno: dentro de un sistema a velocidad sublumínica (SLK) hasta un punto de salto,
// y de ahí por el hiperespacio hasta el punto de entrada del siguiente sistema.
// live=false simula sin efectos (estimar turnos y dibujar rutas).
const MPATH = new Map();
function advance(s, live, rec) {
  if (s.at != null) {
    const p = P(s.at);
    s.sys = p.sys;
    s.hop = null;
  }
  let tau = 1,
    g = 0;
  const fv = Math.min(shSt(s).spd, s.cap || 1e9),
    sv = fv * SLK,
    wp = rec || (live ? [] : null);
  const go = (tx, ty, v) => {
    const dd = Math.hypot(tx - s.x, ty - s.y);
    if (live && dd > 1e-3) s.ang = Math.atan2(ty - s.y, tx - s.x);
    if (dd <= v * tau + 1e-6) {
      tau -= v > 0 ? dd / v : tau;
      s.x = tx;
      s.y = ty;
      if (wp) wp.push([tx, ty]);
      return true;
    }
    if (v > 0) {
      s.x += ((tx - s.x) / dd) * v * tau;
      s.y += ((ty - s.y) / dd) * v * tau;
    }
    tau = 0;
    return false;
  };
  while (tau > 1e-4 && g++ < 16) {
    if (s.sys == null) {
      if (s.hop == null) break;
      const e = jumpPt(s.hop, s.hf != null ? s.hf : s.hop);
      if (!go(e.x, e.y, fv)) break;
      s.sys = s.hop;
      s.hop = null;
      if (live) enterSys(s);
      continue;
    }
    if (s.dest == null) break;
    const d = P(s.dest);
    if (d.sys === s.sys) {
      s.at = null;
      if (!go(d.x, d.y, sv)) break;
      s.at = d.id;
      s.dest = null;
      s.goal = null;
      s.cap = null;
      if (live) arriveAt(s, d);
      break;
    }
    const r = sysRoute(s.sys, d.sys, s.owner);
    if (!r || !r.length) {
      if (live) stuck(s);
      else s.dest = null;
      if (s.dest == null || P(s.dest).sys !== s.sys) break;
      continue;
    }
    const nx = r[0],
      wm = wormOf(s.sys) === nx,
      jp = wm ? wormPt(s.sys) : jumpPt(s.sys, nx);
    s.at = null;
    if (!go(jp.x, jp.y, sv)) break;
    if (wm) {
      const e = wormPt(nx);
      s.x = e.x;
      s.y = e.y;
      s.sys = nx;
      if (wp) wp.push(null, [e.x, e.y]);
      if (live) {
        if (s.owner === 0) log(`${s.name} cruza el agujero de gusano hacia ${SY(nx).name}.`, 'g');
        enterSys(s);
      }
      break;
    }
    s.hf = s.sys;
    s.hop = nx;
    s.sys = null;
  }
  if (live && !rec && wp.length) MPATH.set(s.id, wp);
}
// al entrar en un sistema de paso, las naves armadas hostiles en sus planetas cortan el camino y obligan a combatir
function enterSys(s) {
  if (s.dest == null) return;
  const d = P(s.dest);
  if (d.sys === s.sys) return;
  const by = {};
  for (const x of G.ships)
    if (x.at != null && T[x.type].atk > 0 && hostile(s.owner, x.owner) && P(x.at).sys === s.sys) by[x.at] = (by[x.at] || 0) + shSt(x).atk;
  const ks = Object.keys(by);
  if (!ks.length) return;
  const tg = +ks.sort((a, b) => by[b] - by[a])[0];
  if (s.owner === 0)
    log(
      `${s.name} es interceptada en ${SY(s.sys).name}: naves hostiles cierran el paso y la obligan a combatir en ${P(tg).name}.`,
      'r',
      tg,
    );
  s.dest = tg;
  s.goal = tg;
}
function arriveAt(s, d) {
  if (s.owner === 0) {
    log(s.name + ' llega a ' + d.name + '.', '', d.id);
    arrive(d, s);
  }
  // la IA no resuelve anomalías: los Tharn sacan un botín la primera vez que llegan a un mundo libre
  if (isBot(s.owner) && d.owner < 0 && RU(s.owner) === 'saq') {
    const f = G.f[s.owner];
    if (!f.saq) f.saq = [];
    if (!f.saq.includes(d.id)) {
      f.saq.push(d.id);
      if (Math.random() < 0.5) f.cr += 10;
    }
  }
}
// sin ruta posible: se queda en el planeta más cercano del sistema en el que está
function stuck(s) {
  const ps = SY(s.sys).pl.map(P),
    ok = ps.filter(q => canEnter(s.owner, q)),
    q = nearest(s, ok.length ? ok : ps);
  if (s.owner === 0 && s.dest != null && (!q || q.id !== s.dest))
    log(`${s.name} no encuentra paso hacia ${P(s.dest).name} y se detiene en ${SY(s.sys).name}.`, 'r', q ? q.id : null);
  s.dest = q ? q.id : null;
  s.goal = s.dest;
  s.cap = null;
}
function move() {
  MPATH.clear();
  for (const s of G.ships) {
    if (T[s.type].fixed) continue;
    const hyp = s.at == null && s.sys == null && s.hop != null;
    if (s.dest == null && !hyp) continue;
    if (s.dest != null && s.at != null && !canEnter(s.owner, P(s.dest))) {
      s.dest = null;
      s.goal = null;
      s.cap = null;
      continue;
    }
    advance(s, true);
  }
}
// simulación de un viaje: turnos, puntos del trazado y posición al final de cada turno
function simTrip(s, pid, cap) {
  const c = {
    id: s.id,
    owner: s.owner,
    type: s.type,
    lv: s.lv,
    x: s.x,
    y: s.y,
    at: s.at,
    sys: s.sys,
    hop: s.hop,
    hf: s.hf,
    dest: pid,
    cap: cap !== undefined ? cap : s.cap,
  };
  const pts = [[c.x, c.y]],
    ticks = [];
  let n = 0;
  if (pid == null || c.at === pid) return { n: 0, ok: pid != null, pts, ticks };
  while (n < 80) {
    n++;
    advance(c, false, pts);
    ticks.push([c.x, c.y]);
    pts.push([c.x, c.y]);
    if (c.at === pid || c.dest == null) break;
  }
  return { n, ok: c.at === pid, pts, ticks };
}
