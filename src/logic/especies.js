const $ = s => document.querySelector(s);
const KEY = 'imperios-vacio-v2',
  OPTKEY = 'imperios-vacio-opciones',
  MAXL = 8;
let W = 1400,
  H = 1000;
const RACES = [
  {
    n: 'Humanos',
    u: 'dipl',
    emp: 'Unión Terrana',
    col: '#4fd8ef',
    temp: 50,
    tol: 27,
    t: ['adap', 'noma'],
    lvl: 1,
    d: 'Adaptables e inquietos: arraigan en climas muy variados y sus naves llegan antes que nadie. Sin defectos: la mejor opción para empezar.',
  },
  {
    n: 'Kessari',
    u: 'guer',
    emp: 'Hegemonía Kessari',
    col: '#ff6b5b',
    temp: 78,
    tol: 54,
    t: ['beli', 'fabr', 'tosc', 'este'],
    d: 'Reptiles de mundos desérticos, con una cultura guerrera: temibles en el campo de batalla y hábiles en la forja, pero desprecian el estudio.',
  },
  {
    n: 'Vey',
    u: 'enj',
    emp: 'Colmena Vey',
    col: '#a68bff',
    temp: 25,
    tol: 48,
    t: ['prol', 'aust', 'derr', 'frag'],
    d: 'Insectoides de mundos fríos que se multiplican sin descanso. Sus tripulaciones viven con casi nada, pero sus naves son endebles y su colmena gasta todo lo que gana.',
  },
  {
    n: 'Solanos',
    u: 'grem',
    emp: 'Gremio Solano',
    col: '#f4c14e',
    temp: 62,
    tol: 41,
    t: ['merc', 'mine', 'docl', 'conf'],
    d: 'Mercaderes e ingenieros mineros de mundos templados y cálidos. Prefieren pagar a luchar y descuidan sus defensas.',
  },
  {
    n: 'Lumini',
    u: 'cri',
    emp: 'Concordia Lumini',
    col: '#ff8fd0',
    temp: 18,
    tol: 64,
    t: ['erud', 'fabr', 'muro', 'frag'],
    d: 'Seres cristalinos de mundos helados, obsesionados con el saber y hábiles artesanos. Sus ciudades son fortalezas, pero sus naves se quiebran con facilidad.',
  },
  {
    n: 'Tharn',
    u: 'saq',
    emp: 'Clanes Tharn',
    col: '#6fe08a',
    temp: 86,
    tol: 38,
    t: ['noma', 'mine', 'aust', 'conf', 'revo'],
    d: 'Nómadas de mundos volcánicos, exploradores incansables: viven de lo que encuentran y apenas fortifican sus mundos.',
  },
  {
    n: 'Jesuitas',
    u: 'mis',
    emp: 'Orden Jesuita',
    col: '#efe6cf',
    temp: 45,
    tol: 57,
    t: ['erud', 'unid', 'long', 'greg', 'frag'],
    d: 'Una orden de eruditos y misioneros que funda colegios y observatorios en cada mundo que alcanza. Sus maestros viven siglos, pero sus naves son frágiles.',
  },
  {
    n: 'Ondari',
    u: 'flo',
    emp: 'Confluencia Ondari',
    col: '#4a7dff',
    temp: 48,
    tol: 27,
    t: ['greg', 'deli', 'docl'],
    d: 'Anfibios de mundos oceánicos: muy exigentes con el clima y poco dados a la guerra, pero sus ciudades rebosan de gente.',
  },
  {
    n: 'Grakk',
    u: 'lito',
    emp: 'Dominio Grakk',
    col: '#c8894a',
    temp: 95,
    tol: 52,
    t: ['mine', 'cora', 'greg', 'tosc'],
    d: 'Gigantes de roca que se alimentan de minerales y blindan sus naves con su propia piel. Llenan sus mundos de colonias y desdeñan la ciencia.',
  },
  {
    n: 'Syllar',
    u: 'tel',
    emp: 'Red Syllar',
    col: '#b6e340',
    temp: 35,
    tol: 55,
    t: ['vigi', 'erud', 'fabr', 'unid', 'docl'],
    d: 'Una mente colectiva telepática que percibe lo que ocurre a años luz. Poco dada a la guerra.',
  },
  {
    n: 'Varuun',
    u: 'flota',
    emp: 'Armada Varuun',
    col: '#2ec4a6',
    temp: 70,
    tol: 35,
    t: ['nava', 'noma', 'derr', 'conf', 'este'],
    d: 'Nacidos en flotas generacionales: construyen naves más baratas y veloces que nadie, pero el dinero se les va en ellas y descuidan sus mundos.',
  },
  {
    n: 'Myrr',
    u: 'mic',
    emp: 'Micelio Myrr',
    col: '#c93a5a',
    temp: 58,
    tol: 46,
    t: ['muro', 'unid', 'greg', 'lent', 'efim'],
    d: 'Una red de hongos que convierte cada colonia en una fortaleza viva. Unida como nadie, pero lenta, y ningún individuo dura mucho.',
  },
];
['la', 'la', 'la', 'el', 'la', 'los', 'la', 'la', 'el', 'la', 'la', 'el'].forEach((a, i) => (RACES[i].art = a));
// Rasgos de especie: c es su coste en puntos en el imperio propio (negativo: defecto que devuelve puntos) y b sus efectos.
// stab y tol se suman; el resto multiplica (ship y upk son costes: menos de 1 es mejor; lead, experiencia de los líderes civiles).
const TRAITS = {
  erud: { n: 'Eruditos', c: 2, b: { sci: 1.45 } },
  beli: { n: 'Sanguinarios', c: 2, b: { atk: 1.25 } },
  cora: { n: 'Piel de coraza', c: 2, b: { hp: 1.25 } },
  nava: { n: 'Ingenieros navales', c: 2, b: { ship: 0.9 } },
  greg: { n: 'Gregarios', c: 1, b: { pop: 1.15 } },
  merc: { n: 'Mercaderes natos', c: 2, b: { tax: 1.05, trade: 1.15 } },
  fabr: { n: 'Manos hábiles', c: 2, b: { fac: 1.2 } },
  mine: { n: 'Mineros natos', c: 1, b: { mine: 1.4 } },
  prol: { n: 'Prolíficos', c: 2, b: { grow: 1.25 } },
  noma: { n: 'Nómadas', c: 1, b: { spd: 1.25, scan: 1.25 } },
  muro: { n: 'Constructores de murallas', c: 1, b: { def: 1.35 } },
  unid: { n: 'Pueblo unido', c: 1, b: { stab: 15 } },
  vigi: { n: 'Vigías', c: 1, b: { scan: 1.5 } },
  long: { n: 'Longevos', c: 1, b: { lead: 2 } },
  aust: { n: 'Tripulaciones austeras', c: 1, b: { upk: 0.7 } },
  adap: { n: 'Adaptables', c: 1, b: { tol: 15 } },
  frag: { n: 'Frágiles', c: -1, b: { hp: 0.85 } },
  docl: { n: 'Reacios a luchar', c: -1, b: { atk: 0.88 } },
  tosc: { n: 'Desdeñan el saber', c: -1, b: { sci: 0.85 } },
  derr: { n: 'Derrochadores', c: -1, b: { tax: 0.92 } },
  lent: { n: 'Lentos', c: -1, b: { spd: 0.8 } },
  este: { n: 'Poco fértiles', c: -1, b: { grow: 0.85 } },
  conf: { n: 'Confiados', c: -1, b: { def: 0.75 } },
  revo: { n: 'Revoltosos', c: -1, b: { stab: -6 } },
  deli: { n: 'Delicados', c: -1, b: { tol: -12 } },
  efim: { n: 'Vida breve', c: -1, b: { lead: 0.5 } },
};
const ADDB = ['stab', 'tol'],
  LOWB = ['ship', 'upk'],
  goodB = (k, v) => (ADDB.includes(k) ? v > 0 : LOWB.includes(k) ? v < 1 : v > 1);
const mixTraits = ids => {
  const b = {};
  for (const id of ids)
    for (const [k, v] of Object.entries(TRAITS[id].b)) b[k] = ADDB.includes(k) ? (b[k] || 0) + v : +((b[k] || 1) * v).toFixed(3);
  return b;
};
for (const r of RACES) r.b = mixTraits(r.t);
const PIR = -2,
  MON = -3,
  CRI = -4,
  MAQ = -5;
const NEUT = {
  [-2]: { n: 'Piratas', emp: 'Piratas del Vacío', col: '#ff9340', art: 'los' },
  [-3]: { n: 'Bestias', emp: 'Bestias del Vacío', col: '#d95bff', art: 'las' },
  [-4]: { n: 'Crisis', emp: 'Crisis Galáctica', col: '#ff2e63', art: 'la' },
  [-5]: { n: 'Relojeros', emp: 'Relojeros', col: '#e9edf5', art: 'los' },
};
const vb = (o, s, p, rev) =>
    o === CRI ? s : o < -1 ? p : RC(o).art === 'los' && (rev || o === 0 || (G.dip && G.dip[o] && G.dip[o].met)) ? p : s,
  ag = o => (o === CRI ? 'a' : o < -1 ? (o === MON ? 'as' : 'os') : { la: 'a', el: 'o', los: 'os' }[RC(o).art]);
const empA = o => (o < -1 ? NEUT[o].art + ' ' + NEUT[o].emp : RC(o).art + ' ' + RC(o).emp),
  EmpA = o => {
    const s = empA(o);
    return s[0].toUpperCase() + s.slice(1);
  };
const BL = {
  tax: 'ingresos',
  atk: 'ataque',
  sci: 'ciencia',
  grow: 'crecimiento',
  mine: 'minería',
  spd: 'velocidad',
  scan: 'sensores',
  hp: 'casco de naves',
  def: 'defensas planetarias',
  pop: 'población máxima',
  fac: 'fábricas',
  ship: 'coste de naves',
  stab: 'estabilidad',
  trade: 'comercio',
  lead: 'experiencia de líderes',
  upk: 'mantenimiento de naves',
  tol: 'tolerancia al clima',
};
// mecánica única de cada especie (RACES[i].u); RU(o) da la del imperio o null (las especies propias no tienen)
const UNIQ = {
  dipl: { c: 1, n: 'Diplomáticos', d: '+20 de opinión en cada primer contacto y sus acuerdos comerciales rinden el doble.' },
  guer: {
    c: 1,
    n: 'Sangre guerrera',
    d: 'Sus naves ganan experiencia el doble de rápido y cada planeta conquistado deja un botín de créditos.',
  },
  enj: {
    c: 2,
    n: 'Enjambre',
    d: 'Sus colonias nuevas nacen con hasta 10k colonos extra, pero los planetas casi llenos pierden 10 de estabilidad.',
  },
  grem: {
    c: 1,
    n: 'Gremio mercante',
    d: 'Compran un 15 % más barato y venden un 15 % más caro en el mercado galáctico, y sus rutas comerciales rinden un 20 % más.',
  },
  cri: { c: 1, n: 'Cristalinos', d: 'Extraen el doble de cristal de sus planetas y convierten el cristal sobrante en investigación.' },
  saq: {
    c: 1,
    n: 'Saqueadores',
    d: 'Encuentran más anomalías, los pecios les rinden el doble y sus flotas saquean los planetas que asedian.',
  },
  mis: {
    c: 1,
    n: 'Misiones',
    d: 'Los demás imperios los aprecian más cada turno y los planetas que conquistan ganan +15 de estabilidad durante 25 turnos.',
  },
  flo: { c: 2, n: 'Ciudades flotantes', d: '+10 % de población máxima en mundos oceánicos y continentales.' },
  lito: {
    c: 2,
    n: 'Litófagos',
    d: 'Habitan mundos áridos, volcánicos y yermos (45 % de habitabilidad como mínimo) y crecen un 20 % más rápido comiendo mineral.',
  },
  tel: {
    c: 1,
    n: 'Telepatía',
    d: 'Detectan flotas al doble de su alcance de sensores, conocen a todos los imperios desde el principio y combaten con +10 % de ataque en sus propios sistemas.',
  },
  flota: { c: 2, n: 'Flota hogar', d: 'Sus naves se reparan un 10 % por turno en cualquier lugar y sus colonizadores cuestan la mitad.' },
  mic: { c: 1, n: 'Micelio', d: 'Sus planetas con 50k habitantes se extienden solos a los planetas libres de su sistema.' },
};
const RU = o => (o >= 0 && G && G.f && G.f[o] ? RC(o).u || null : null);
// estilo de las naves de cada especie, en el orden de RACES; la especie propia elige el suyo (custom.sh)
const SHIPK = ['a', 'b', 'vey', 'sol', 'lum', 'tha', 'jes', 'ond', 'gra', 'syl', 'var', 'myr'];
function shipSty(o) {
  return o < 0 || !G ? 'b' : o === 0 && G.custom ? (SHIPK.includes(G.custom.sh) ? G.custom.sh : 'a') : SHIPK[G.f[o].race] || 'a';
}
const uniqHTML = r => (r && r.u && UNIQ[r.u] ? `<span class="uniq"><b>${UNIQ[r.u].n}</b> <span>${UNIQ[r.u].d}</span></span>` : '');
const LITHO = ['arido', 'volcanico', 'yermo'];
const bTxt = b =>
  Object.entries(b)
    .map(([k, v]) =>
      ADDB.includes(k)
        ? `${v > 0 ? '+' : '−'}${Math.abs(v)}${k === 'tol' ? '°' : ''} ${BL[k]}`
        : `${v > 1 ? '+' : '−'}${Math.round(Math.abs(v - 1) * 100)} % ${BL[k]}`,
    )
    .join(' · ');
// los imperios propios de partidas antiguas no tienen t, solo b
const traits = r =>
  r.t
    ? `<span class="trs">${r.t
        .map(id => {
          const t = TRAITS[id];
          return `<span class="trt ${t.c > 0 ? 'good' : 'bad'}"><b>${t.n}</b> <span>${bTxt(t.b)}</span></span>`;
        })
        .join('')}</span>`
    : Object.entries(r.b)
        .map(([k, v]) => `<span class="${goodB(k, v) ? 'good' : 'bad'}">${bTxt({ [k]: v })}</span>`)
        .join(' · ');
const tolOf = r => r.tol + (r.b.tol || 0);
