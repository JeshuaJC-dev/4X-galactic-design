/* ---------- missions ---------- */
const MIS = {
  col: {
    t: n => `Coloniza ${n} planeta${n > 1 ? 's' : ''} más`,
    m: () => G.planets.filter(p => p.owner === 0).length,
    d: () => 1 + (Math.random() < 0.5),
    r: () => ({ cr: 120 }),
  },
  exp: { t: n => `Visita ${n} planetas nuevos`, m: () => Object.keys(G.visited).length, d: () => 3, r: () => ({ rp: 60 }) },
  tech: {
    t: n => `Completa ${n} niveles de investigación`,
    m: () => Object.values(G.f[0].tech).reduce((a, b) => a + b, 0),
    d: () => 2,
    r: () => ({ cr: 100 }),
  },
  war: {
    t: n => `Bota ${n} naves de guerra nuevas`,
    m: () => G.ships.filter(s => s.owner === 0 && T[s.type].atk > 0).length,
    d: () => 2,
    r: () => ({ ore: 150 }),
  },
  pop: {
    t: n => `Aumenta tu población en ${n}k`,
    m: () => Math.floor(G.planets.filter(p => p.owner === 0).reduce((a, p) => a + p.pop, 0)),
    d: () => 60,
    r: () => ({ rp: 80 }),
  },
  yard: {
    t: () => 'Construye un astillero más',
    m: () => G.planets.filter(p => p.owner === 0 && p.yard).length,
    d: () => 1,
    need: () => G.planets.filter(p => p.owner === 0).length > 1,
    r: () => ({ cr: 150 }),
  },
  kill: {
    t: n => `Destruye ${n} naves enemigas`,
    m: () => G.stats.kills,
    d: () => 3,
    need: () => G.dip.some(d => d && d.state === 'war'),
    r: () => ({ cr: 200 }),
  },
  conq: {
    t: () => 'Conquista un planeta enemigo',
    m: () => G.stats.conq,
    d: () => 1,
    need: () => G.dip.some(d => d && d.state === 'war'),
    r: () => ({ cr: 250, rp: 80 }),
  },
  labs: {
    t: n => `Construye ${n} laboratorios`,
    m: () => G.planets.filter(p => p.owner === 0).reduce((a, p) => a + p.labs, 0),
    d: () => 8,
    r: () => ({ rp: 70 }),
  },
  met: {
    t: () => 'Contacta con otro imperio',
    m: () => G.dip.filter(d => d && d.met).length,
    d: () => 1,
    need: () => G.dip.some(d => d && !d.met),
    r: () => ({ rp: 50 }),
  },
  trade: {
    t: () => 'Firma un acuerdo comercial',
    m: () => G.stats.trades || 0,
    d: () => 1,
    need: () => G.dip.some(d => d && d.met && d.state === 'paz' && !d.trade),
    r: () => ({ cr: 120 }),
  },
  anom: { t: n => `Resuelve ${n} sucesos`, m: () => G.stats.ev, d: () => 2, r: () => ({ cr: 80, rp: 40 }) },
};
const rTxt = r => [r.cr && `+${r.cr} cr`, r.rp && `+${r.rp} ciencia`, r.ore && `+${r.ore} mineral`].filter(Boolean).join(' · ');
function fillMissions() {
  let tries = 0;
  while (G.missions.length < 3 && tries++ < 40) {
    const ks = Object.keys(MIS).filter(k => !G.missions.some(m => m.k === k) && (!MIS[k].need || MIS[k].need()));
    if (!ks.length) break;
    const k = ks[(Math.random() * ks.length) | 0],
      M = MIS[k],
      n = M.d(),
      b = M.m();
    G.missions.push({ k, base: b, n, goal: b + n, r: M.r() });
  }
}
function checkMissions() {
  if (!G.missions) return;
  let done = false;
  G.missions = G.missions.filter(m => {
    if (MIS[m.k].m() < m.goal) return true;
    const r = m.r,
      h = homeP();
    G.f[0].cr += r.cr || 0;
    G.f[0].rp += r.rp || 0;
    G.f[0].coh = (G.f[0].coh || 0) + 25;
    if (r.ore && h) h.ore += r.ore;
    G.stats.mis = (G.stats.mis || 0) + 1;
    log(`Objetivo cumplido: ${MIS[m.k].t(m.n)} (${rTxt(r)} · +25 cohesión).`, 'g');
    done = true;
    return false;
  });
  fillMissions();
  return done;
}
