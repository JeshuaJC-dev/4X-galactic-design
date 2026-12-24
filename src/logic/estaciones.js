/* ---------- estaciones orbitales: una «nave» fija con nivel (slv) y módulos (mods) ---------- */
const STAMOD = {
    bat: { n: 'Baterías', d: '+120 % ataque y +50 % casco.' },
    mue: { n: 'Muelle', d: 'Repara un 25 % por turno a tus naves en órbita.' },
    rad: { n: 'Radar', d: '+150 de alcance de sensores.' },
    col: { n: 'Colector', d: 'Solo en gigantes gaseosos: extrae +5 de cristal por turno de la atmósfera.' },
    lon: { n: 'Lonja', d: 'Centro comercial: recoge el comercio de los planetas cercanos (lente Comercio).' },
    neu: { n: 'Detector de neutrinos', tec: 'fis_19', d: '+5 de ciencia por turno y por nivel de la estación.' },
    pro: { n: 'Proyector de escudos', tec: 'ing_14', d: '+60 % de casco de la estación y +30 % de guarnición en su planeta.' },
  },
  NEU_SCI = 5;
const STA_UP = [null, { cr: 180, ore: 100 }, { cr: 260, ore: 130, req: ['ing', 2] }, { cr: 400, ore: 200, cry: 40, req: ['ing', 4] }],
  STA_MOD = { cr: 120, ore: 60 };
function staSt(s) {
  const b = st('est', s.owner, s.lv),
    L = s.slv || 1,
    m = s.mods || [];
  return Object.assign({}, b, {
    hp: Math.round(b.hp * L * (m.includes('bat') ? 1.5 : 1) * (m.includes('pro') ? 1.6 : 1)),
    atk: Math.round(b.atk * L * (m.includes('bat') ? 2.2 : 1)),
    scan: b.scan + (m.includes('rad') ? 150 : 0),
    spd: 0,
  });
}
const isSta = s => !!T[s.type].fixed;
const staAt = p => G.ships.find(s => s.at === p.id && isSta(s));
const staCount = o => G.ships.filter(s => s.owner === o && isSta(s)).length;
const maxSta = o => 2 + Math.floor(G.planets.filter(p => p.owner === o).length / 4);
// en un sistema sin colonizar no hay mineral: se paga todo en créditos
const staPay = (p, o, c) =>
  p.owner === o ? { cr: c.cr, ore: c.ore, cry: c.cry || 0 } : { cr: Math.round(c.cr + c.ore * 1.5), ore: 0, cry: c.cry || 0 };
const payable = (p, o, c) => G.f[o].cr >= c.cr && (!c.ore || p.ore >= c.ore) && (G.f[o].cry || 0) >= (c.cry || 0);
function staWhy(p, o) {
  if (staAt(p)) return 'Ya hay una estación';
  if (p.owner >= 0 && p.owner !== o) return 'Planeta ajeno';
  {
    const so = sysOwner(p);
    if (so >= 0 && so !== o) return 'Sistema ajeno';
  }
  if (p.owner < 0 && !G.ships.some(s => s.at === p.id && s.owner === o && !isSta(s))) return 'Necesitas una nave en órbita';
  if (G.ships.some(s => s.at === p.id && T[s.type].atk > 0 && hostile(o, s.owner))) return 'Hay enemigos en órbita';
  if (staCount(o) >= maxSta(o)) return `Límite de estaciones (${maxSta(o)})`;
  if (!payable(p, o, staPay(p, o, STA_UP[1]))) return 'Faltan recursos';
  return '';
}
const canSta = (p, o) => !staWhy(p, o);
function pay(p, o, c) {
  G.f[o].cr -= c.cr;
  if (c.ore) p.ore -= c.ore;
  if (c.cry) G.f[o].cry -= c.cry;
}
function fitSta(s) {
  const old = s.mhp,
    n = shSt(s).hp;
  s.mhp = n;
  s.hp = Math.min(n, s.hp + Math.max(0, n - old));
}
function buildSta(p, o) {
  if (!canSta(p, o)) return null;
  pay(p, o, staPay(p, o, STA_UP[1]));
  const s = addShip(o, 'est', p);
  s.slv = 1;
  s.mods = [];
  s.name = 'Estación ' + p.name;
  s.mhp = s.hp = shSt(s).hp;
  expelFrom(p, o);
  return s;
}
function staUpWhy(s) {
  const L = s.slv || 1,
    n = STA_UP[L + 1],
    p = P(s.at);
  if (!n) return 'Nivel máximo';
  if (n.req && TL(s.owner, n.req[0]) < n.req[1]) return `Requiere ${TECH[n.req[0]].n} ${n.req[1]}`;
  if (!payable(p, s.owner, staPay(p, s.owner, n))) return 'Faltan recursos';
  return '';
}
function upSta(s) {
  if (staUpWhy(s)) return false;
  const p = P(s.at);
  pay(p, s.owner, staPay(p, s.owner, STA_UP[s.slv + 1]));
  s.slv++;
  fitSta(s);
  return true;
}
function modWhy(s, k) {
  const p = P(s.at);
  if (k === 'col' && !gasBody(p)) return 'Solo en gigantes gaseosos';
  if (STAMOD[k].tec && !hasSci(s.owner, STAMOD[k].tec)) return 'Requiere ' + SCI_CARDS[STAMOD[k].tec].n;
  if (s.mods.includes(k)) return 'Ya instalado';
  if (s.mods.length >= s.slv) return 'Sin huecos: mejora la estación';
  if (!payable(p, s.owner, staPay(p, s.owner, STA_MOD))) return 'Faltan recursos';
  return '';
}
function addMod(s, k) {
  if (!STAMOD[k] || modWhy(s, k)) return false;
  const p = P(s.at);
  pay(p, s.owner, staPay(p, s.owner, STA_MOD));
  s.mods.push(k);
  fitSta(s);
  return true;
}
