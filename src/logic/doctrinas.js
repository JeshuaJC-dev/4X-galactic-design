const DOCTRINES = {
  exp: {
    n: 'Expansión',
    col: '#7be08f',
    perks: [
      { k: 'exp1', n: 'Pioneros', d: '+15 % crecimiento poblacional' },
      { k: 'exp2', n: 'Frontera abierta', d: '−20 % coste de colonizadores y +25 % velocidad de naves civiles' },
      { k: 'exp3', n: 'Logística estelar', d: '+15 % velocidad de las naves de guerra' },
    ],
  },
  sup: {
    n: 'Supremacía',
    col: '#ff6b5b',
    perks: [
      { k: 'sup1', n: 'Flota de choque', d: '+15 % ataque en todas las naves' },
      { k: 'sup2', n: 'Astilleros bélicos', d: '−15 % coste de naves de guerra' },
      { k: 'sup3', n: 'Muralla orbital', d: '+25 % fuerza y límite de defensas planetarias' },
    ],
  },
  pro: {
    n: 'Prosperidad',
    col: '#f4c14e',
    perks: [
      { k: 'pro1', n: 'Redes de extracción', d: '+20 % minería' },
      { k: 'pro2', n: 'Banca estelar', d: '+15 % ingresos por impuestos y fábricas' },
      { k: 'pro3', n: 'Ingeniería avanzada', d: '−20 % coste de edificios planetarios' },
    ],
  },
  dis: {
    n: 'Descubrimiento',
    col: '#a68bff',
    perks: [
      { k: 'dis1', n: 'Red de sensores', d: '+25 % alcance de sensores y −8 % coste de las tecnologías' },
      { k: 'dis2', n: 'Academias unificadas', d: '+15 % investigación' },
      { k: 'dis3', n: 'Bóvedas del saber', d: '+12 % investigación adicional y +35 % ciencia de anomalías' },
    ],
  },
};
const ASCENSIONS = {
  sintetica: { n: 'Ascensión Sintética', col: '#4fd8ef', d: '+25° de tolerancia térmica · +20 % fábricas y minería.' },
  biologica: {
    n: 'Maestría Biológica',
    col: '#7be08f',
    d: '+25 % crecimiento · +20 % pob. máx. · terraformación a mitad de coste y doble de rápida (10°/t).',
  },
  energetica: {
    n: 'Despertar Energético',
    col: '#d95bff',
    d: '+20 % ataque y velocidad de flotas · +30 % sensores · +20 % investigación.',
  },
};
const ASC_NEED = 4;
const LOAD_W = {
  laser: { n: 'Láser', d: '+25 % daño vs Blindaje · −15 % vs Escudos' },
  cinetica: { n: 'Cinética', d: '+25 % daño vs Escudos · −15 % vs Blindaje' },
  misil: { n: 'Misiles', d: '+20 % daño vs Escudos y Blindaje · −30 % vs Punto de defensa' },
};
const LOAD_D = {
  escudo: { n: 'Escudos', d: 'Resiste Láser (−15 %) · débil a Cinética (+25 %)' },
  blindaje: { n: 'Blindaje', d: 'Resiste Cinética (−15 %) · débil a Láser (+25 %)' },
  punto: { n: 'Punto de defensa', d: 'Intercepta Misiles (−30 %) · neutro vs Láser/Cinética' },
};
const EDICTS = {
  sobrecarga: { n: 'Sobrecarga Industrial', up: 3, d: '+25 % minería y fábricas · −10 % estabilidad · −3 cohesión/t' },
  fomento: { n: 'Fomento Científico', up: 3, d: '+20 % investigación · −15 % ingresos · −3 cohesión/t' },
  marcial: { n: 'Ley Marcial', up: 2, d: '+18 % estabilidad y +20 % defensas · −10 % crecimiento · −2 cohesión/t' },
  armada: { n: 'Flota de Emergencia', up: 3, d: '+15 % ataque y −15 % coste de naves · −15 % ciencia · −3 cohesión/t' },
  // los del árbol de ciencia (tec) llevan sus bonos en b, que ya aplica B
  asalto: {
    n: 'Doctrina de asalto',
    up: 3,
    tec: 'fis_11',
    b: { atk: 0.12, def: -0.2 },
    d: '+12 % ataque de naves y tropas · −20 % defensas · −3 cohesión/t',
  },
  salto: {
    n: 'Corredores de salto',
    up: 2,
    tec: 'fis_18',
    b: { spd: 0.2, tax: -0.06 },
    d: '+20 % velocidad de tus naves · −6 % impuestos · −2 cohesión/t',
  },
  forjas: {
    n: 'Forjas sin descanso',
    up: 3,
    tec: 'ing_16',
    b: { fac: 0.2, ship: 0.08, stab: -8 },
    d: '+20 % fábricas y −8 % coste de naves · −8 % estabilidad · −3 cohesión/t',
  },
  transito: {
    n: 'Franquicia de tránsito',
    up: 2,
    tec: 'bio_12',
    b: { trade: 0.25, def: -0.1 },
    d: '+25 % comercio · −10 % defensas · −2 cohesión/t',
  },
  memoria: {
    n: 'Archivo común',
    up: 3,
    tec: 'bio_13',
    b: { sci: 0.12, stab: 4, grow: -0.05 },
    d: '+12 % ciencia y +4 % estabilidad · −5 % crecimiento · −3 cohesión/t',
  },
  coordina: {
    n: 'Coordinación imperial',
    up: 2,
    tec: 'bio_14',
    b: { admin: 30, tax: -0.05 },
    d: '+30 de capacidad administrativa · −5 % impuestos · −2 cohesión/t',
  },
};
function edictB(o, k) {
  const l = o >= 0 && G && G.f[o] && G.f[o].edicts;
  if (!l || !l.length) return 0;
  let v = 0;
  for (const e of l) v += EDICTS[e]?.b?.[k] || 0;
  return v;
}
const edictOk = (o, k) => !EDICTS[k].tec || hasSci(o, EDICTS[k].tec);
const EDICT_ACT = 30;
const RELICS = {
  orbe: { n: 'Orbe de los Arquitectos', col: '#a68bff', d: '+15 % investigación en todo el imperio.' },
  forja: { n: 'Yunque Estelar', col: '#f4a24e', d: '−15 % coste de naves y edificios planetarios.' },
  corazon: { n: 'Semilla Primordial', col: '#7be08f', d: '+15° tolerancia térmica y +15 % crecimiento.' },
  baliza: { n: 'Baliza Cuántica', col: '#4fd8ef', d: '+35 % sensores y +15 % velocidad de flotas.' },
  corona: { n: 'Sello del Cónclave', col: '#f4c14e', d: '+25 % peso diplomático y +3 cohesión/turno.' },
  nucleo: { n: 'Núcleo de la Crisis', col: '#ff2e63', d: '+15 % ataque naval y +15 % investigación (trofeo de la Crisis).' },
};
// Tecnologías raras: solo se descubren en anomalías, ruinas y excavaciones arqueológicas
const RTECH = {
  antimat: { n: 'Propulsión de antimateria', col: '#4fd8ef', d: '+20 % velocidad de todas tus naves.' },
  nanorep: { n: 'Nanomáquinas de casco', col: '#7be08f', d: 'Todas tus naves reparan +8 % de casco cada turno en cualquier lugar.' },
  plasma: { n: 'Cañones de plasma oscuro', col: '#ff6b5b', d: '+15 % ataque de todas tus naves de guerra.' },
  cuant: { n: 'Computación cuántica', col: '#a68bff', d: '+15 % investigación en todo el imperio.' },
  hipermin: { n: 'Extractores de fase', col: '#f4a24e', d: '+20 % minería y extracción de cristal en tus planetas.' },
  escudo0: { n: 'Escudos de punto cero', col: '#6fe3c4', d: '+15 % casco de naves y +15 % defensas planetarias.' },
};
const hasRTech = (o, k) => o >= 0 && G && G.f[o] && Array.isArray(G.f[o].rtech) && G.f[o].rtech.includes(k);
function grantRareTech(o, forced) {
  const f = G && G.f[o];
  if (!f) return null;
  if (!f.rtech) f.rtech = [];
  const pool = forced ? [forced] : Object.keys(RTECH).filter(k => !f.rtech.includes(k));
  const k = pool[0] ? pool[(Math.random() * pool.length) | 0] : null;
  if (k && !f.rtech.includes(k)) {
    f.rtech.push(k);
    return k;
  }
  return null;
}
const EXC_COST = { cr: 120, ore: 0 },
  EXC_TURNS = 4;
const MEGAS = {
  matriz: {
    n: 'Matriz de Sensores',
    cr: 1200,
    ore: 600,
    gas: 20,
    mo: 10,
    t: 8,
    col: '#4fd8ef',
    d: 'Revela toda la galaxia y todas las flotas enemigas en tiempo real.',
  },
  megaast: {
    n: 'Megaastillero',
    cr: 1100,
    ore: 700,
    gas: 20,
    mo: 10,
    t: 8,
    col: '#f4a24e',
    d: 'Bota hasta 2 naves/turno en este planeta y −15 % coste en su astillero.',
  },
  recolector: {
    n: 'Recolector Estelar',
    cr: 1000,
    ore: 500,
    gas: 15,
    mo: 8,
    t: 8,
    col: '#f4c14e',
    d: 'Espejos gigantes que recogen la luz de la estrella.',
  },
};
const MEGA_REQ = 10;
