/* ---------- mundos especiales: obras en cuatro fases que transforman un planeta ----------
 p.wc es la clase terminada (clave de WCLS) y p.wk {k,left,t,o} la obra en curso (o = imperio que la paga). */
const WCLS = {
  ciudad: {
    n: 'Mundo Ciudad',
    col: '#ffc65a',
    cr: 900,
    ore: 500,
    cry: 25,
    t: 12,
    req: ['ing', 5],
    hab: 0.8,
    b: { pop: 1.6, tax: 1.25, fac: 1.3, mine: 0.3 },
    st: -4,
    feat: 'urbe',
    d: '+60 % pob. máx., +25 % ingresos y +30 % fábricas. Pierde la biosfera y el 70 % de la minería, y consume 12 de mineral por turno.',
    ph: ['Cimientos', 'Primeras torres', 'Bóvedas climáticas', 'Fusión de distritos'],
  },
  vergel: {
    n: 'Mundo Vergel',
    col: '#7be08f',
    cr: 750,
    ore: 150,
    gas: 15,
    t: 12,
    req: ['bio', 5],
    hab: 1,
    b: { grow: 1.25, pop: 1.15, sci: 1.1, fac: 0.7 },
    st: 10,
    feat: 'eden',
    d: 'Clima ideal para cualquier especie, +25 % crecimiento, +15 % pob. máx., +10 % ciencia y +10 de estabilidad. −30 % fábricas.',
    ph: ['Semillas', 'Primeros brotes', 'Bosques jóvenes', 'Equilibrio'],
  },
  habitat: {
    n: 'Hábitat orbital',
    col: '#4fd8ef',
    cr: 650,
    ore: 350,
    cry: 15,
    t: 10,
    req: ['ing', 3],
    hab: 0.7,
    b: { pop: 0.5, sci: 1.15, def: 1.2 },
    st: 0,
    d: 'Un anillo habitable alrededor de un gigante gaseoso: nueva colonia de hasta unos 140k, +15 % ciencia, +20 % defensas y minería de cristal y gas exótico.',
    ph: ['Anclajes', 'Costillas del anillo', 'Presurización', 'Llegada de colonos'],
  },
};
const WC_ORE = 12,
  WC_COL = 20,
  WC_POP = 150;
const MEGA_PH = ['Cimientos', 'Armazón', 'Ensamblaje', 'Puesta en marcha'];
const phaseOf = w => Math.max(0, Math.min(3, Math.floor(((w.t - w.left) / w.t) * 4)));
// cada mundo de la misma clase que ya tengas encarece el siguiente un 50 %; las ruinas adecuadas lo dejan a la mitad
function wcCost(p, k, o) {
  const c = WCLS[k],
    n = G.planets.filter(q => q.owner === o && q.wc === k).length,
    m = (1 + 0.5 * n) * (c.feat && (p.feats || []).includes(c.feat) ? 0.5 : 1),
    q = v => Math.round((v || 0) * m);
  return { cr: q(c.cr), ore: q(c.ore), cry: q(c.cry), gas: q(c.gas), mo: 0 };
}
// planeta que paga la obra: el propio o, en un hábitat, tu colonia más poblada del sistema
const wcPay = (p, k, o) =>
  k === 'habitat'
    ? SY(p.sys)
        .pl.map(P)
        .filter(q => q.owner === o && q.pop >= WC_COL * 2)
        .sort((a, b) => b.pop - a.pop)[0] || null
    : p.owner === o
      ? p
      : null;
const wcFits = (p, k) => (k === 'habitat' ? isGas(p) && p.owner < 0 : !isGas(p) && p.wc !== 'habitat');
function wcWhy(p, k, o) {
  const c = WCLS[k];
  if (!c || p.wc || p.wk || !wcFits(p, k)) return 'No disponible aquí';
  if (TL(o, c.req[0]) < c.req[1]) return `Requiere ${TECH[c.req[0]].n} ${c.req[1]}`;
  if (G.planets.some(q => q.wk && q.wk.o === o)) return 'Ya tienes otra obra en curso';
  if (k === 'habitat') {
    if (sysOwnS(p.sys) !== o) return 'El sistema no es tuyo';
    if (G.ships.some(s => s.at === p.id && s.owner !== o && T[s.type].atk > 0 && hostile(o, s.owner)))
      return 'Hay naves hostiles en órbita';
  }
  const y = wcPay(p, k, o);
  if (!y) return k === 'habitat' ? 'Necesitas una colonia de 40k en el sistema' : 'El planeta no es tuyo';
  if (k === 'ciudad' && p.pop < WC_POP) return `Requiere ${WC_POP}k de población`;
  if (k === 'vergel' && (p.terra || needsTerra(p))) return 'Termina antes la terraformación';
  return canAfford(y, wcCost(p, k, o)) ? '' : 'Faltan recursos';
}
function startWorld(p, k, o) {
  if (wcWhy(p, k, o)) return false;
  const c = wcCost(p, k, o),
    y = wcPay(p, k, o),
    f = G.f[o];
  f.cr -= c.cr;
  spendOre(y, c.ore);
  f.cry = (f.cry || 0) - c.cry;
  f.gas = (f.gas || 0) - c.gas;
  p.wk = { k, left: WCLS[k].t, t: WCLS[k].t, o };
  return true;
}
function finishWorld(p) {
  const { k, o } = p.wk,
    c = WCLS[k];
  p.wk = null;
  if (k === 'habitat') {
    const y = wcPay(p, k, o);
    if (!y) {
      p.wk = { k, left: 1, t: c.t, o };
      return;
    }
    const n = Math.min(WC_COL, y.pop - 10),
      m = mixP(y);
    y.pop -= n;
    OWNV++;
    Object.assign(p, {
      wc: k,
      owner: o,
      pop: n,
      mix: normMix(m, o),
      emb: null,
      tax: 10,
      mines: 4,
      fac: 4,
      labs: 4,
      def: 4,
      ore: 0,
      built: 0,
      spec: null,
      ub: [],
      obs: [],
      gov: o === 0 && !!G.f[0].govNew,
      queue: [],
      lastShip: null,
    });
  } else {
    p.wc = k;
    p.terra = false;
    if (k === 'ciudad') {
      p.bio = null;
      p.obs = [];
      p.clr = null;
    }
    if (k === 'vergel') ((p.ptype = 'continental'), (p.feats = (p.feats || []).filter(x => x !== 'toxica')));
  }
  if (o === 0) {
    log(`${p.name} ya es un ${c.n}.`, 'g', p.id);
    moment(`${p.name} se convierte en un ${c.n}.`, 'g');
    if (typeof pushNotif === 'function') pushNotif('gov', 'pl', c.n, p.name, { p: p.id });
    if (typeof addFx === 'function') addFx('pulse', p.x, p.y, c.col);
    if (typeof playSfx === 'function') playSfx('col');
  } else if (G.known[p.id] && G.dip[o]?.met) log(`${p.name} ya es un ${c.n} (${emp(o)}).`, '', p.id);
}
// avanza las obras (el asedio las detiene y perder el sistema las cancela) y cobra el mineral de los Mundos Ciudad
function stepWorlds() {
  for (const p of G.planets) {
    if (p.wk) {
      const w = p.wk,
        ok = G.f[w.o]?.alive && (w.k === 'habitat' ? p.owner < 0 && sysOwnS(p.sys) === w.o : p.owner === w.o);
      if (!ok) {
        p.wk = null;
        if (w.o === 0) log(`Se abandona la obra de ${p.name}.`, 'r', p.id);
      } else if (
        !(p.owner >= 0
          ? besieged(p)
          : SY(p.sys)
              .pl.map(P)
              .some(q => q.owner === w.o && besieged(q))) &&
        --w.left <= 0
      )
        finishWorld(p);
    }
    if (p.wc === 'ciudad' && p.owner >= 0) {
      const had = p.hun;
      p.hun = oreAvail(p) < WC_ORE;
      if (!p.hun) spendOre(p, WC_ORE);
      else if (!had && p.owner === 0) log(`${p.name} se ha quedado sin mineral: −15 de estabilidad hasta que lo reciba.`, 'r', p.id);
    }
  }
}
