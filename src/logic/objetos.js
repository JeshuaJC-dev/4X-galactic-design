/* ---------- objetos espaciales de los sistemas: cinturones, asteroides, cometas… explotables con estaciones de extracción ---------- */
// S.ob = [{k,a,r,o}] (clave de SOBJ, ángulo, radio de su órbita y dueño de la estación: -1 sin explotar)
// tipos de sistema: aspecto propio y un modificador para los planetas que contiene (S.sv, null = corriente)
const SVAR = {
  bin: { n: 'Estrella binaria', w: 13, b: { tax: 1.1 }, d: '+10 % ingresos', x: 'Una segunda estrella gira junto a la principal.' },
  pul: {
    n: 'Púlsar',
    w: 4,
    b: { sci: 1.25, grow: 0.85 },
    d: '+25 % ciencia · −15 % crecimiento',
    x: 'Un astro muerto barre el sistema con haces de radiación.',
  },
  neb: { n: 'Nebulosa interior', w: 10, b: { sci: 1.1 }, d: '+10 % ciencia', x: 'Nubes de gas ionizado envuelven las órbitas.' },
  ion: {
    n: 'Tormentas iónicas',
    w: 6,
    b: { def: 0.8, sci: 1.1 },
    d: '−20 % defensas · +10 % ciencia',
    x: 'Descargas eléctricas recorren el sistema.',
  },
  met: {
    n: 'Sistema metálico',
    w: 9,
    b: { mine: 1.15 },
    d: '+15 % minería · más asteroides',
    x: 'Restos ricos en metales de un planeta que nunca llegó a formarse.',
  },
  dis: {
    n: 'Disco protoplanetario',
    w: 8,
    b: { mine: 1.05, grow: 1.05 },
    d: '+5 % minería y crecimiento · más objetos',
    x: 'Un disco de polvo y rocas en plena formación.',
  },
  fla: {
    n: 'Fulguraciones estelares',
    w: 6,
    b: { fac: 1.12, grow: 0.92 },
    d: '+12 % fábricas · −8 % crecimiento',
    x: 'La estrella escupe llamaradas que alimentan la industria.',
  },
  oor: { n: 'Nube de cometas', w: 7, b: { grow: 1.05 }, d: '+5 % crecimiento · más cometas', x: 'Un halo de hielo rodea el sistema.' },
  rui: {
    n: 'Megaestructura en ruinas',
    w: 3,
    b: { sci: 1.15, tax: 1.05 },
    d: '+15 % ciencia · +5 % ingresos',
    x: 'Los restos de un anillo artificial de una era olvidada.',
  },
};
const svOf = S => (S && S.sv ? SVAR[S.sv] : null);
const SOBJ = {
  ast: { n: 'Cinturón de asteroides', w: 26, y: { ore: 5 }, d: 'Un anillo de rocas ricas en hierro y níquel rodea la estrella.' },
  met: { n: 'Asteroide metálico', w: 20, y: { ore: 7 }, d: 'Un pedrusco de metal casi puro del tamaño de una ciudad.' },
  cri: { n: 'Asteroide cristalino', w: 13, y: { cry: 2 }, d: 'Vetas de cristal estratégico atraviesan esta roca errante.' },
  com: { n: 'Cometa helado', w: 13, y: { sci: 3 }, d: 'Hielo primordial y compuestos orgánicos de la formación del sistema.' },
  gas: { n: 'Nube de deuterio', w: 14, y: { cr: 5, gas: 2 }, d: 'Una nube de gas exótico y combustible pesado que se puede recolectar.' },
  geo: { n: 'Geoda exótica', w: 7, y: { cry: 1, sci: 2 }, d: 'Una roca hueca tapizada de cristales que no existen en ningún planeta.' },
  pla: { n: 'Planetoide helado', w: 12, y: { ore: 3, sci: 1 }, d: 'Un mundo enano de hielo y roca, demasiado pequeño para colonizarlo.' },
  pec: { n: 'Pecio antiguo', w: 9, y: { sci: 2, ore: 3 }, d: 'Los restos de una nave de una civilización desaparecida.' },
  neg: {
    n: 'Microagujero negro',
    w: 5,
    y: { sci: 5, mo: 1 },
    d: 'Una singularidad diminuta y estable: fuente de materia oscura y física extrema.',
  },
};
const OB_COST = { cr: 110, ore: 50 };
const obKey = (sid, i) => sid * 10 + i;
const obPos = (S, ob) => ({ x: S.x + Math.cos(ob.a) * ob.r, y: S.y + Math.sin(ob.a) * ob.r });
function genObs(force) {
  if (!G || !G.sys) return;
  const homes = new Set(G.planets.filter(p => p.owner >= 0 && p.pop >= 150).map(p => p.sys));
  for (const S of G.sys) {
    if (S.sv === undefined || force) {
      const R = seeded((G.opt.seed || 'x') + '|variante|' + S.id);
      S.sv = null;
      if (!homes.has(S.id) && R() < 0.62) {
        const tot = Object.values(SVAR).reduce((a, v) => a + v.w, 0);
        let q = R() * tot;
        for (const [k, v] of Object.entries(SVAR)) {
          q -= v.w;
          if (q <= 0) {
            S.sv = k;
            break;
          }
        }
      }
      S.sa = +(R() * Math.PI * 2).toFixed(2);
      S.sh = Math.floor(R() * 360);
    }
    if (S.ob && !force) continue;
    const R = seeded((G.opt.seed || 'x') + '|objetos|' + S.id);
    S.ob = [];
    const extra =
      {
        met: ['ast', 'met', 'met'],
        dis: ['ast', 'pla', 'geo'],
        oor: ['com', 'com', 'pla'],
        rui: ['pec', 'pec'],
        neb: ['gas'],
        pul: ['neg'],
      }[S.sv] || [];
    let n = homes.has(S.id)
      ? 1
      : (() => {
          const q = R();
          return q < 0.22 ? 0 : q < 0.55 ? 1 : q < 0.82 ? 2 : q < 0.95 ? 3 : 4;
        })();
    const want = [];
    if (homes.has(S.id)) want.push('ast');
    else {
      for (const k of extra) if (R() < 0.6) want.push(k);
      const tot = Object.values(SOBJ).reduce((a, o) => a + o.w, 0);
      while (want.length < n) {
        let q = R() * tot,
          k = 'ast';
        for (const [kk, o] of Object.entries(SOBJ)) {
          q -= o.w;
          if (q <= 0) {
            k = kk;
            break;
          }
        }
        want.push(k);
      }
    }
    const radii = S.pl.map(id => Math.hypot(P(id).x - S.x, P(id).y - S.y));
    for (let k of want.slice(0, 6)) {
      if (k === 'ast' && S.ob.some(o => o.k === 'ast')) k = 'met';
      let r = 0;
      for (let t = 0; t < 40; t++) {
        const c = 6 + R() * (RJ - 10);
        if (radii.every(d => Math.abs(d - c) > 2.6) && S.ob.every(o => Math.abs(o.r - c) > (k === 'ast' || o.k === 'ast' ? 2.2 : 1.3))) {
          r = c;
          break;
        }
      }
      if (!r) r = RJ - 4 - S.ob.length * 1.2;
      S.ob.push({ k, a: +(R() * Math.PI * 2).toFixed(2), r: +r.toFixed(2), o: -1 });
    }
  }
}
// el planeta que recibe el mineral: el tuyo más poblado del sistema o, si no hay, tu capital
function obHub(o, S) {
  const own = S.pl.map(P).filter(p => p.owner === o);
  const pool = own.length ? own : G.planets.filter(p => p.owner === o);
  return pool.sort((a, b) => b.pop - a.pop)[0] || null;
}
const obYield = (o, k) => {
  const m = (1 + 0.08 * TL(o, 'ing') * 1 + (hasDoc(o, 'pro1') ? 0.1 : 0)) * (k === 'pec' && RU(o) === 'saq' ? 2 : 1),
    y = SOBJ[k].y,
    r = {};
  for (const x in y) r[x] = +(y[x] * m).toFixed(1);
  return r;
};
function obWhy(o, S, ob) {
  if (ob.o === o) return 'ya';
  if (ob.o >= 0) return 'otro';
  if (sysOwnS(S.id) !== o) return 'sistema';
  const h = obHub(o, S);
  if (!h || !canAfford(h, OB_COST)) return 'coste';
  return '';
}
function buildOb(o, sid, i) {
  const S = SY(sid),
    ob = S && S.ob && S.ob[i];
  if (!ob || obWhy(o, S, ob)) return false;
  const h = obHub(o, S);
  G.f[o].cr -= OB_COST.cr;
  spendOre(h, OB_COST.ore);
  ob.o = o;
  if (ob.k === 'pec') {
    h.ore += 60;
    G.f[o].rp += 60;
    if (o === 0)
      log(`Al montar la estación en el ${SOBJ.pec.n.toLowerCase()} de ${S.name} recuperas +60 de mineral y +60 de ciencia.`, 'g');
  }
  return true;
}
function obsOf(o) {
  const r = [];
  for (const S of G.sys) for (let i = 0; i < (S.ob || []).length; i++) if (S.ob[i].o === o) r.push([S, S.ob[i], i]);
  return r;
}
function stepObs() {
  for (const S of G.sys) {
    if (!S.ob) continue;
    const so = sysOwnS(S.id);
    for (const ob of S.ob) {
      if (ob.o < 0) continue;
      if (ob.o >= 0 && (!G.f[ob.o] || !G.f[ob.o].alive)) {
        ob.o = -1;
        continue;
      }
      if (so >= 0 && so !== ob.o) {
        const old = ob.o;
        ob.o = so;
        if (old === 0 || so === 0)
          log(
            `${so === 0 ? 'Tomas' : `${NameOf(so)} ${vb(so, 'toma', 'toman')}`} la estación de extracción del ${SOBJ[ob.k].n.toLowerCase()} de ${S.name}${old === 0 ? '' : ''}.`,
            so === 0 ? 'g' : 'r',
          );
        continue;
      }
      const y = obYield(ob.o, ob.k),
        f = G.f[ob.o];
      if (y.cr) f.cr += y.cr * (ob.o ? DF().inc : 1);
      if (y.sci) f.rp += y.sci * (ob.o ? DF().sci : 1);
      if (y.cry) f.cry = (f.cry || 0) + y.cry;
      if (y.gas) f.gas = (f.gas || 0) + y.gas;
      if (y.mo) f.mo = (f.mo || 0) + y.mo;
      if (y.ore) {
        const h = obHub(ob.o, S);
        if (h) h.ore += y.ore;
      }
    }
  }
  // la IA explota los objetos de sus sistemas cuando le sobra dinero
  if (!isTuto())
    for (let o = 0; o < G.f.length; o++) {
      const f = G.f[o];
      if (!isBot(o) || !f.alive || f.cr < OB_COST.cr + 260) continue;
      for (const S of G.sys) {
        if (!S.ob || sysOwnS(S.id) !== o) continue;
        const i = S.ob.findIndex(ob => ob.o < 0);
        if (i >= 0 && buildOb(o, S.id, i)) break;
      }
    }
}
