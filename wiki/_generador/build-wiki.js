// Genera el vault de Obsidian «wiki/» de Imperios del Vacío a partir del código y los .md del proyecto.
// Uso: node wiki/_generador/build-wiki.js [raíz-del-proyecto]   (por defecto, dos carpetas más arriba)
'use strict';
const fs = require('fs'),
  path = require('path'),
  vm = require('vm');

const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
const SRC = path.join(ROOT, 'src');
const WIKI = path.join(ROOT, 'wiki');
const warn = [];

/* ---------- extracción de constantes del código ---------- */
const ORDEN = Object.values(JSON.parse(fs.readFileSync(path.join(SRC, 'orden.json'), 'utf8'))).flat();
// un archivo de src/ o, sin «.js», todos los de una carpeta en su orden
const lee = f =>
  f.endsWith('.js')
    ? fs.readFileSync(path.join(SRC, f), 'utf8')
    : ORDEN.filter(x => x.startsWith(f + '/'))
        .map(lee)
        .join('\n');
function grab(file, name) {
  const s = lee(file);
  const m = new RegExp('(?:^|\\n)(?:const |  |const [^\\n]*, )' + name + '\\s*=\\s*').exec(s);
  if (!m) throw new Error('No encuentro const ' + name + ' en ' + file);
  const i = m.index + m[0].length;
  let d = 0,
    q = null,
    esc = false;
  for (let k = i; k < s.length; k++) {
    const c = s[k];
    if (q) {
      if (esc) {
        esc = false;
        continue;
      }
      if (c === '\\') {
        esc = true;
        continue;
      }
      if (c === q) q = null;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      q = c;
      continue;
    }
    if (c === '/' && s[k + 1] === '/') {
      while (s[k] !== '\n') k++;
      continue;
    }
    if (c === '/' && s[k + 1] === '*') {
      k = s.indexOf('*/', k) + 1;
      continue;
    }
    if (c === '[' || c === '{' || c === '(') d++;
    if (c === ']' || c === '}' || c === ')') {
      d--;
      if (d === 0) return s.slice(i, k + 1);
    }
  }
  throw new Error('Bloque sin cerrar: ' + name);
}
// Cualquier identificador desconocido (funciones del juego) se sustituye por un comodín inofensivo.
const ph = t => {
  const f = function () {
    return ph('«…»');
  };
  return new Proxy(f, {
    get: (_, k) => (k === Symbol.toPrimitive ? () => t : k === 'name' ? t : typeof k === 'symbol' ? undefined : ph(t)),
    apply: () => ph(t),
    construct: () => ph(t),
  });
};
const overrides = {
  emp: () => '«un imperio»',
  empA: () => '«el imperio»',
  empName: () => '«un imperio»',
  ag: () => 'o',
  vb: (o, a) => a,
  plural: () => '',
  Math,
  JSON,
  Number,
  String,
  Object,
  Array,
};
const sandbox = new Proxy(
  {},
  {
    has: (_, k) => typeof k === 'string' && k !== '__r' && !(k in globalThis && !['name', 'status', 'length'].includes(k)),
    get: (_, k) => (typeof k === 'symbol' ? undefined : k in overrides ? overrides[k] : ph('«…»')),
  },
);
function evalConst(file, name) {
  const ctx = vm.createContext({ __p: sandbox, __r: null });
  vm.runInContext('with(__p){__r=(' + grab(file, name) + ')}', ctx);
  return ctx.__r;
}
const mkCtx = () => ({ p: { name: '«planeta»', sys: 0 }, s: { name: '«nave»' }, o: 1, c: ph('«…»') });
const callText = (v, key) => {
  if (typeof v !== 'function') return String(v ?? '');
  try {
    return String(v(mkCtx()));
  } catch (e) {
    warn.push('Texto dinámico de ' + (key || 'opción') + ': ' + e.message);
    return '';
  }
};

/* ---------- utilidades ---------- */
const clean = s =>
  String(s)
    .replace(/[\\/:*?"<>|#^\[\]]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
const slug = s =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const pct = v => {
  const p = Math.round((v - 1) * 100);
  return (p > 0 ? '+' : p < 0 ? '−' : '±') + Math.abs(p) + ' %';
};
function write(rel, text) {
  const f = path.join(WIKI, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text.replace(/\r\n/g, '\n'), 'utf8');
}
const fm = o =>
  '---\n' +
  Object.entries(o)
    .map(([k, v]) =>
      Array.isArray(v) ? `${k}: [${v.join(', ')}]` : `${k}: ${typeof v === 'string' && /[:#]/.test(v) ? JSON.stringify(v) : v}`,
    )
    .join('\n') +
  '\n---\n';

/* ---------- imágenes ---------- */
const ASSETS = path.join(ROOT, 'assets');
const IMG = path.join(WIKI, 'Imagenes');
fs.rmSync(IMG, { recursive: true, force: true });
fs.mkdirSync(IMG, { recursive: true });
const haveImg = new Set();
for (const f of fs.readdirSync(ASSETS)) {
  if (!/^(?:(especie|evento|nave|planeta|recurso)-.*|mega-\w+-4)\.webp$/.test(f) && f !== 'portada.webp') continue;
  fs.copyFileSync(path.join(ASSETS, f), path.join(IMG, f));
  haveImg.add(f.replace(/\.webp$/, ''));
}
const img = (name, w = 420) => (haveImg.has(name) ? `![[${name}.webp|${w}]]\n\n` : '');

/* ---------- datos ---------- */
const RACES = evalConst('logic', 'RACES');
const EV = evalConst('meta', 'EV');
const ANOMK = evalConst('meta', 'ANOMK');
const EMPK = evalConst('meta', 'EMPK');
const DOCTRINES = evalConst('logic', 'DOCTRINES');
const ASCENSIONS = evalConst('logic', 'ASCENSIONS');
const LAWS = evalConst('meta', 'LAWS');
const VIC = evalConst('meta', 'VIC');
const PTYPES = evalConst('logic', 'PTYPES');
const SPECS = evalConst('logic', 'SPECS');
const TECH = evalConst('logic', 'TECH');
const ETHICS = evalConst('logic', 'ETHICS');
const AUTHORITIES = evalConst('logic', 'AUTHORITIES');
const CIVICS = evalConst('logic', 'CIVICS');
const SCI_NAMES = (overrides.SCI_NAMES = evalConst('logic', 'SCI_NAMES'));
const SCI_TREE = (overrides.SCI_TREE = evalConst('logic', 'SCI_TREE'));
const SCI_RISK = (overrides.SCI_RISK = evalConst('logic', 'SCI_RISK'));
const SCI_U = { ub: ['Edificio', 'UBLD'], cp: ['Pieza de nave', 'COMP'], mod: ['Módulo de estación', 'STAMOD'], ed: ['Edicto', 'EDICTS'] };
for (const k in SCI_U) SCI_U[k][2] = evalConst('logic', SCI_U[k][1]);
const SCI_CARDS = evalConst('logic', 'SCI_CARDS');
const SCI_LEVELS = evalConst('logic', 'SCI_LEVELS');
const T = evalConst('logic', 'T');
const CRISIS = evalConst('meta', 'CRISIS_TYPES');

const TRAITS = evalConst('logic', 'TRAITS');
const UNIQ = evalConst('logic', 'UNIQ');
const tolOf = r => r.t.reduce((a, id) => a + (TRAITS[id].b.tol || 0), r.tol);
const BL = {
  lead: 'Experiencia de líderes',
  upk: 'Mantenimiento de naves',
  tol: 'Tolerancia al clima',
  tax: 'Impuestos',
  atk: 'Ataque',
  sci: 'Ciencia',
  grow: 'Crecimiento',
  mine: 'Minería',
  spd: 'Velocidad',
  scan: 'Sensores',
  hp: 'Casco',
  def: 'Defensas planetarias',
  pop: 'Población máxima',
  fac: 'Fábricas',
  ship: 'Coste de naves',
  trade: 'Comercio',
  stab: 'Estabilidad',
};
const efectos = b =>
  Object.entries(b)
    .map(([k, v]) => `${BL[k]} ${k === 'stab' || k === 'tol' ? (v > 0 ? '+' : '−') + Math.abs(v) + (k === 'tol' ? '°' : '') : pct(v)}`)
    .join(' · ');
function bonusLine(k, v) {
  if (k === 'stab') return `${v > 0 ? '🟢' : '🔴'} **${BL[k]}**: ${v > 0 ? '+' : '−'}${Math.abs(v)} puntos`;
  const good = k === 'ship' ? v < 1 : v >= 1;
  return `${good ? '🟢' : '🔴'} **${BL[k] || k}**: ${pct(v)}`;
}

/* ---------- RAZAS ---------- */
fs.rmSync(path.join(WIKI, 'Razas'), { recursive: true, force: true });
fs.rmSync(path.join(WIKI, 'Sistemas'), { recursive: true, force: true });
const raceRows = [];
RACES.forEach((r, i) => {
  const im = 'especie-' + slug(r.n);
  const rasgos = r.t.map(id => TRAITS[id]);
  raceRows.push(`| [[${r.n}]] | ${r.emp} | ${r.temp}° ± ${tolOf(r)}° | ${r.lvl ? 'Fácil' : '—'} | ${rasgos.map(t => t.n).join(' · ')} |`);
  write(
    `Razas/${r.n}.md`,
    fm({ tipo: 'raza', imperio: r.emp, color: r.col, temperatura_ideal: r.temp, tolerancia: tolOf(r), tags: ['raza'] }) +
      `# ${r.n}\n\n**Imperio:** ${r.emp} · **Número de especie:** ${i + 1}\n\n` +
      img(im, 460) +
      `> ${r.d}\n\n## Rasgos\n\n${rasgos.map(t => `- ${t.c > 0 ? '🟢' : '🔴'} **${t.n}**: ${efectos(t.b)}`).join('\n')}\n\n**Mecánica única · ${UNIQ[r.u].n}:** ${UNIQ[r.u].d}\n\n` +
      `## Clima\n\n- **Temperatura ideal:** ${r.temp}°\n- **Tolerancia:** ±${tolOf(r)}° (fuera de ese rango sus colonias crecen peor)\n\n` +
      (r.lvl ? '## Dificultad\n\nEspecie «sencilla»: sin defectos, la mejor opción para empezar.\n\n' : '') +
      `---\nVolver a [[Razas]] · [[00 Inicio]]\n`,
  );
});
write(
  'Razas/Razas.md',
  fm({ tipo: 'índice', tags: ['índice'] }) +
    `# Razas\n\nHay **${RACES.length} especies** jugables. 🟢 = bono, 🔴 = defecto. Cada raza tiene su propia nota con imagen y rasgos.\n\n` +
    '| Especie | Imperio | Clima ideal | Nivel | Rasgos |\n|---|---|---|---|---|\n' +
    raceRows.join('\n') +
    '\n\n' +
    '## Galería\n\n' +
    RACES.map(r => `[[${r.n}]]\n${img('especie-' + slug(r.n), 220)}`).join('\n') +
    '\n\nVolver a [[00 Inicio]]\n',
);

/* ---------- EVENTOS ---------- */
// sucesos con condiciones: src/sucesos.js se carga con lo mínimo y convierte sus datos en entradas de EV
const SUCK = new Function('EV', 'emp', fs.readFileSync(path.join(SRC, 'sucesos.js'), 'utf8') + '\nreturn Object.keys(SUC)')(
  EV,
  () => 'otro imperio',
);
fs.rmSync(path.join(WIKI, 'Eventos'), { recursive: true, force: true });
const EVIMG = {
  deuterio: 'evento-oceano-deuterio',
  veta: 'evento-veta-colosal',
  ch_viltrum: 'evento-caelis',
  ch_cyber: 'evento-neon',
  ch_aot: 'evento-murallas',
  ch_kyber: 'evento-luna-prisma',
  ch_halo: 'evento-anillo',
};
const TITLES = {
  desertores: 'Desertores',
  contact: 'Primer contacto',
  demand: 'Exigencia de un imperio',
  tradeoffer: 'Propuesta comercial',
  scioffer: 'Propuesta científica',
  vasoffer: 'Juramento de vasallaje',
  war: 'Declaración de guerra',
  peaceoffer: 'Petición de paz',
  tri_trade: 'Presión comercial',
  def_call: 'Llamada defensiva',
  crisis: 'Crisis Galáctica',
};
const DIPK = ['desertores', 'contact', 'demand', 'tradeoffer', 'vasoffer', 'scioffer', 'war', 'peaceoffer', 'tri_trade', 'def_call'];
const SPECIAL = ['arrakis', 'vegeta', 'cadia', 'pandora', 'ciudadela'];
const CHAINS = {
  prec: 'Los precursores',
  merc: 'Mercenarios y contrabando',
  eco: 'Ecos de la colmena',
  viltrum: 'Viltrum',
  cyber: 'Night City',
  aot: 'Las Murallas',
  kyber: 'Estrella Kyber',
  halo: 'El Anillo',
};
function category(k) {
  if (ANOMK.includes(k)) return 'Anomalías';
  if (EMPK.includes(k) || ['revuelta', 'heroe', 'piratas', 'refug', 'agot', 'eleccion', 'golpe'].includes(k)) return 'Imperio';
  if (DIPK.includes(k)) return 'Diplomacia';
  if (SUCK.includes(k)) return EV[k].art === 'dip' ? 'Diplomacia' : 'Imperio';
  if (/^ch_/.test(k)) return 'Cadenas';
  if (/^crisis/.test(k)) return 'Crisis';
  if (SPECIAL.includes(k)) return 'Mundos especiales';
  warn.push('Evento sin categoría: ' + k);
  return 'Otros';
}
const evFile = {},
  evTitle = {},
  byCat = {},
  noImg = [];
for (const k of Object.keys(EV)) {
  let t = TITLES[k] || callText(EV[k].t).replace(/«[^»]*»/g, 'un imperio');
  if (!t) t = k;
  const cat = category(k);
  const chain = (k.match(/^ch_([a-z]+)_(\d)$/) || [])[1];
  evTitle[k] = clean(t.replace(/\s*\((I|II|III)\/III\)/, (m, n) => ` (${n})`));
  evFile[k] = `Eventos/${cat}/${evTitle[k]}`;
  (byCat[cat] = byCat[cat] || []).push(k);
}
for (const k of Object.keys(EV)) {
  const e = EV[k],
    cat = category(k),
    m = k.match(/^ch_([a-z]+)_(\d)$/);
  const imName = typeof e.art === 'string' && haveImg.has(e.art) ? e.art : EVIMG[k] || (m && EVIMG['ch_' + m[1]]) || 'evento-' + k;
  const hasImg = haveImg.has(imName);
  if (!hasImg) noImg.push(`${evTitle[k]} (${k})`);
  const hint = o => {
    const h = o.h ? callText(o.h) : '';
    return (
      (h ? '\n   - ' + h : '') +
      (o.ok && !/^Requiere/.test(h)
        ? '\n   - *Requiere cumplir una condición (por ejemplo, tener créditos suficientes o una nave armada).*'
        : '')
    );
  };
  const opts = (e.o || []).map((o, n) => `${n + 1}. **${callText(o.l) || '—'}**${hint(o)}`).join('\n');
  let nav = '';
  if (m) {
    const n = +m[2];
    nav =
      `\n**Cadena:** [[${CHAINS[m[1]] || m[1]}]] — parte ${n} de 3` +
      (n > 1 ? ` · anterior: [[${evTitle[`ch_${m[1]}_${n - 1}`]}]]` : '') +
      (n < 3 ? ` · siguiente: [[${evTitle[`ch_${m[1]}_${n + 1}`]}]]` : '') +
      '\n';
  }
  write(
    `${evFile[k]}.md`,
    fm({ tipo: 'evento', categoria: cat, clave: k, tiene_imagen: hasImg, tags: ['evento', slug(cat)] }) +
      `# ${evTitle[k]}\n\n**Categoría:** ${cat}${nav}\n\n` +
      img(imName, 520) +
      `## Qué ocurre\n\n${(callText(e.d, k) || '*El texto de este evento depende de la partida (imperios, planetas y naves concretos).*')
        .replace(/«planeta»/g, 'un planeta')
        .replace(/«nave»/g, 'tu nave')
        .replace(
          /«un imperio»|«el imperio»/g,
          'un imperio rival',
        )}\n\n## Opciones\n\n${opts || 'Sin opciones.'}\n\n---\nVolver a [[Eventos]] · [[00 Inicio]]\n`,
  );
}
for (const [id, name] of Object.entries(CHAINS)) {
  const parts = [1, 2, 3].map(n => `ch_${id}_${n}`).filter(k => EV[k]);
  write(
    `Eventos/Cadenas/${name}.md`,
    fm({ tipo: 'cadena', tags: ['evento', 'cadena'] }) +
      `# ${name}\n\nCadena de sucesos en ${parts.length} partes. Se encadenan: cada decisión abre la siguiente.\n\n` +
      img(EVIMG['ch_' + id] || '', 420) +
      parts.map((k, n) => `${n + 1}. [[${evTitle[k]}]]`).join('\n') +
      '\n\nVolver a [[Eventos]]\n',
  );
}
const CATDESC = {
  Anomalías: 'Hallazgos al explorar planetas: tú eliges qué hacer con ellos.',
  Imperio: 'Sucesos internos que ocurren dentro de tu imperio.',
  Diplomacia: 'Mensajes y propuestas de los imperios rivales.',
  Cadenas: 'Historias de tres partes: cada decisión abre la siguiente.',
  Crisis: 'La gran amenaza galáctica de final de partida y sus secuelas.',
  'Mundos especiales': 'Planetas únicos con su propio suceso.',
};
write(
  'Eventos/Eventos.md',
  fm({ tipo: 'índice', tags: ['índice'] }) +
    `# Eventos\n\nEl juego tiene **${Object.keys(EV).length} eventos** con decisiones. Cada nota muestra la imagen del evento, lo que ocurre y las opciones con su riesgo.\n\n` +
    Object.keys(CATDESC)
      .map(c => `## ${c}\n\n${CATDESC[c]}\n\n${(byCat[c] || []).map(k => `- [[${evTitle[k]}]]`).join('\n')}\n`)
      .join('\n') +
    `\n## Cadenas\n\n${Object.values(CHAINS)
      .map(n => `- [[${n}]]`)
      .join('\n')}\n\n` +
    (noImg.length ? `## Eventos sin imagen\n\n${noImg.map(n => `- ${n}`).join('\n')}\n` : '') +
    '\nVolver a [[00 Inicio]]\n',
);

/* ---------- SISTEMAS ---------- */
write(
  'Sistemas/Doctrinas.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Doctrinas\n\nLas doctrinas se adoptan con Cohesión y dan rasgos permanentes al imperio.\n\n' +
    Object.values(DOCTRINES)
      .map(d => `## ${d.n}\n\n${d.perks.map(p => `- **${p.n}:** ${p.d}`).join('\n')}\n`)
      .join('\n') +
    '\nVolver a [[00 Inicio]]\n',
);
write(
  'Sistemas/Ascensiones.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Sendas de Ascensión\n\n' +
    Object.values(ASCENSIONS)
      .map(a => `## ${a.n}\n\n${a.d}\n`)
      .join('\n') +
    '\nVolver a [[00 Inicio]]\n',
);
write(
  'Sistemas/Leyes del Consejo.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Leyes del Consejo Galáctico\n\nLos imperios votan estas leyes según su personalidad.\n\n' +
    Object.values(LAWS)
      .map(l => `## ${l.n}\n\n${l.d}\n\n- **A favor:** ${(l.fav || []).join(', ')}\n- **En contra:** ${(l.opp || []).join(', ')}\n`)
      .join('\n') +
    '\nVolver a [[00 Inicio]]\n',
);
write(
  'Sistemas/Formas de ganar.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Formas de ganar\n\n' +
    Object.values(VIC)
      .map(v => `## ${v.v || v.n}\n\n${v.d}\n`)
      .join('\n') +
    '\nVolver a [[00 Inicio]]\n',
);
write(
  'Sistemas/Gobierno.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Identidad política y gobierno\n\nLa configuración explica cuatro pasos, conciencia, convicciones, autoridad y pilares. Cada opción muestra su significado, bono y requisito. Los puntos elegidos muestran el bono acumulado y el resumen reúne los efectos de toda la identidad. El catálogo desplegable permite consultar pilares con otros requisitos. En Gobierno, los pilares vigentes y el resumen se distinguen de la selección pendiente de reforma.\n\nLa identidad se configura al fundar el imperio y se mantiene al guardar y cargar. Los guardados anteriores reciben un perfil compatible con su especie.\n\n## Convicciones y conciencia\n\nHay tres puntos de convicción. Cada convicción admite uno o dos puntos, con exclusión de su opuesta. Cada punto da un 4 % a su efecto, salvo Conciliador que suma 3 de estabilidad. La Mente unida emplea los tres puntos y no tiene facciones políticas. Coro añade un 3 % de crecimiento y Núcleo sintético un 6 % de casco con una compensación de −3 % de crecimiento, además del efecto de su autoridad.\n\n' +
    Object.entries(ETHICS)
      .map(([k, e]) => '- ' + e.n + ' mejora ' + (e.effect === 'coh' ? 'Cohesión' : BL[e.effect]) + ' y excluye ' + ETHICS[e.opp].n + '.')
      .join('\n') +
    '\n\n## Autoridades\n\n' +
    Object.values(AUTHORITIES)
      .map(a => '- ' + a.n + ' aporta un 3 % de ' + (a.effect === 'coh' ? 'Cohesión' : BL[a.effect]) + '.')
      .join('\n') +
    '\n\nLa Asamblea excluye Jerárquico y la Dinastía excluye Comunal. La Mente unida exige conciencia Coro o Núcleo sintético.\n\n## Pilares\n\nSe eligen dos pilares iniciales y un tercero con 15 niveles tecnológicos. Reformar cuesta 100 de cohesión y exige 20 turnos entre reformas.\n\n' +
    Object.values(CIVICS)
      .map(
        c =>
          '### ' +
          c.n +
          '\n\nEfecto ' +
          (c.effect === 'admin'
            ? '+15 capacidad administrativa'
            : c.effect === 'stab'
              ? '+5 estabilidad'
              : (c.effect === 'ship' ? '−' : '+') + '6 % ' + (c.effect === 'coh' ? 'Cohesión' : BL[c.effect])) +
          '. ' +
          (c.eth
            ? 'Exige ' + ETHICS[c.eth].n + '. '
            : c.auth
              ? 'Exige autoridad ' + AUTHORITIES[c.auth].n + '. '
              : 'Sin restricción adicional.') +
          '\n',
      )
      .join('\n') +
    '\n## Facciones internas\n\nEl apoyo se calcula con población, convicción, laboratorios, minas e impuestos. Cada corriente tiene una demanda. Cumplirla produce una aprobación del 80 %, incumplirla un 25 %. Los efectos de cohesión y estabilidad se ponderan por apoyo. La afiliación individual de población queda para la Fase 4.\n\n## Consejo de líderes\n\nCientíficos y gobernadores civiles se reclutan por 80 créditos, mantienen 2 por turno y ganan experiencia al ejercer. Alcanzan el nivel 5. Cada rama y planeta admite una persona, que puede reasignarse conservando experiencia. Analítico mejora ciencia, Organizador acelera experiencia un 20 % y mejora fábricas al gobernar, y Mediador mejora estabilidad al gobernar. Los almirantes conservan sus reglas y aparecen en el mismo panel. La automatización de edificios es independiente del gobernador civil.\n\n## Sucursales comerciales\n\nUna autoridad corporativa puede invertir 180 créditos por socio con comercio y paz. Obtiene un 5 % de los ingresos planetarios del socio, quien recibe un 2 % adicional sin perder ingresos. La actividad queda suspendida si se rompe el comercio o empieza una guerra.\n\nVolver a [[00 Inicio]]\n',
);
const sciB = (k, v) =>
  k === 'admin'
    ? '+' + v + ' capacidad administrativa'
    : k === 'stab'
      ? '+' + v + ' estabilidad'
      : k === 'tol'
        ? '+' + v + '° de tolerancia'
        : (k === 'ship' || k === 'upk' ? '−' : '+') +
          Math.round(v * 100) +
          ' % ' +
          ({ coh: 'Cohesión', upk: 'Mantenimiento de naves', ship: 'Coste de naves' }[k] || BL[k] || k);
const sciU = u =>
  u.ru ||
  Object.entries(SCI_U)
    .filter(([k]) => u[k])
    .map(([k, [t, , c]]) => t + ': **' + c[u[k]].n + '**' + (c[u[k]].d ? '. ' + String(c[u[k]].d).replace(/\.$/, '') : ''))
    .join(', ') + '.';
const sciN = (l, j) => l.map(id => SCI_CARDS[id].n).join(j);
write(
  'Sistemas/Tecnología.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Árbol de ciencia\n\n75 tecnologías en tres ramas, Física, Ingeniería y Sociedad, y cinco eras. Cada rama acumula sus propios puntos e investiga una tecnología a la vez. Puedes elegir cualquiera que tenga sus requisitos cumplidos, o marcar una lejana como meta para que se investigue sola todo el camino. Los puntos sin gastar se conservan.\n\n## Eras y niveles\n\nPara pasar de era en una rama hacen falta tres tecnologías de la anterior. Los ocho niveles de cada rama se alcanzan con ' +
    SCI_LEVELS.slice(1).join(', ') +
    ' descubrimientos.\n\n## Cruces\n\nSeis parejas de tecnologías se excluyen: al descubrir una, la otra se cierra para toda la partida.\n\n' +
    Object.values(SCI_CARDS)
      .filter(c => (c.x && c.id < c.x) || (c.x && +c.id.split('_')[1] < +c.x.split('_')[1]))
      .filter((c, i, a) => a.findIndex(d => d.id === c.x) < 0 || +c.id.split('_')[1] < +c.x.split('_')[1])
      .map(c => '- ' + c.n + ' o ' + SCI_CARDS[c.x].n)
      .join('\n') +
    '\n\n## Tecnologías peligrosas\n\nSon seis, dan más y restan dos puntos de estabilidad cada una. Además pueden sufrir un accidente, que se anuncia antes de empezar. Nunca se investigan sin que lo aceptes.\n\n## Dispersión imperial\n\nEl tamaño suma 8 por colonia, 4 por sistema y 0,06 por unidad de población. La capacidad inicial es 45 y aumenta con administración y con la doctrina de expansión. Cada punto que excede la capacidad aumenta el coste un 1,2 %.\n\n' +
    Object.entries(TECH)
      .map(
        ([k, t]) =>
          '## ' +
          t.n +
          '\n\n' +
          t.d +
          '\n\n' +
          Object.values(SCI_CARDS)
            .filter(c => c.branch === k)
            .map(
              c =>
                '### ' +
                c.n +
                '\n\n- Era ' +
                c.era +
                ' · ' +
                { std: 'Estándar', key: 'Clave', fork: 'Cruce', danger: 'Peligrosa' }[c.rarity] +
                ' · ' +
                c.cost +
                ' puntos antes de dispersión\n- ' +
                Object.entries(c.b)
                  .map(([b, v]) => sciB(b, v))
                  .join(' · ') +
                '\n' +
                (c.u ? '- ' + sciU(c.u) + '\n' : '') +
                (SCI_RISK[c.id] ? '- Riesgo: ' + SCI_RISK[c.id].d + '\n' : '') +
                (c.req.length || c.any.length
                  ? '- Requiere ' +
                    [c.req.length ? sciN(c.req, ' y ') : '', c.any.length ? sciN(c.any, ' o ') : ''].filter(Boolean).join(', y ') +
                    '\n'
                  : '') +
                (c.x ? '- Cierra ' + SCI_CARDS[c.x].n + '\n' : ''),
            )
            .join('\n'),
      )
      .join('\n') +
    '\nVolver a [[00 Inicio]]\n',
);
const planetImgs = art => {
  const b = art || '',
    st = b.replace(/-\d+$/, '');
  return [b, st + '-2', st + '-3']
    .filter((k, i, a) => k && a.indexOf(k) === i && haveImg.has(k))
    .map(k => `![[${k}.webp|200]]`)
    .join(' ');
};
// megaproyectos: los clásicos están en logic/ y el archivo de reglas añade los únicos y los dos usos de cada uno
const megSrc = fs.readFileSync(path.join(SRC, 'megaproyectos.js'), 'utf8');
const { MEGAS, MEGV } = new Function('MEGAS', megSrc.slice(0, megSrc.indexOf('const megReq')) + '\nreturn { MEGAS, MEGV }')(
  evalConst('logic', 'MEGAS'),
);
write(
  'Sistemas/Megaproyectos.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Megaproyectos\n\nSe levantan en cuatro fases (cimientos, armazón, ensamblaje y puesta en marcha) y se pagan fase a fase. Se ven crecer en la galaxia y en su sistema.\n\n## Decisiones\n\n- **Tras los cimientos:** seguir por tu cuenta, doblar turnos (más rápido, −10 de estabilidad en el planeta) o buscar un socio que pague la mitad del resto a cambio de un tercio de la ventaja.\n- **Tras el armazón:** cuál de sus dos usos tendrá.\n- **Tras el ensamblaje:** hacer todas las pruebas, encenderlo ya con un 25 % de riesgo o inaugurarlo ante la galaxia.\n\nLas obras únicas solo existen una vez: son de quien las termine primero. Desde el Diario puedes entrar como socio en la obra de un rival o sabotearla, y los rivales pueden hacer lo mismo. Quien conquista el planeta se queda la obra.\n\n' +
    Object.entries(MEGAS)
      .map(
        ([k, m]) =>
          `## ${m.n}${m.uni ? ' (única)' : ''}\n\n${haveImg.has(`mega-${k}-4`) ? `![[mega-${k}-4.webp|260]]` : ''}\n\n${m.uni ? m.d + '\n\n' : ''}- **${MEGV[k].a.n}:** ${MEGV[k].a.d}\n- **${MEGV[k].b.n}:** ${MEGV[k].b.d}\n- Coste total: ${m.cr} créditos, ${m.ore} de mineral${m.gas ? `, ${m.gas} de gas` : ''}${m.mo ? ` y ${m.mo} de materia oscura` : ''}. ${m.t} turnos.\n`,
      )
      .join('\n') +
    '\nVolver a [[00 Inicio]]\n',
);
write(
  'Sistemas/Planetas.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Planetas\n\n## Tipos\n\n' +
    Object.values(PTYPES)
      .map(p => {
        const imgs = planetImgs(p.art);
        return `### ${p.n}\n\n${imgs ? imgs + '\n\n' : ''}${p.d}\n`;
      })
      .join('\n') +
    '\n## Especializaciones\n\n' +
    Object.values(SPECS)
      .map(s => `- **${s.n}:** ${s.d}`)
      .join('\n') +
    '\n\nVolver a [[00 Inicio]]\n',
);
const TL = {
  spd: 'Velocidad',
  hp: 'Casco',
  atk: 'Ataque',
  cr: 'Coste (créditos)',
  ore: 'Coste (mineral)',
  cargo: 'Carga',
  scan: 'Sensores',
  cry: 'Cristal',
};
const shipImg = (k, v) => {
  const sl = slug(v.n);
  const c = [`nave-${sl}`, ...[...haveImg].filter(x => x.startsWith('nave-') && sl.includes(x.slice(5)))];
  return c.find(x => haveImg.has(x)) || '';
};
write(
  'Sistemas/Naves.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Naves y unidades\n\n' +
    Object.entries(T)
      .filter(([k]) => !/^cri_|^pbase$|^mon$|^pir$/.test(k))
      .map(
        ([k, v]) =>
          `## ${v.n}\n\n${img(shipImg(k, v), 300)}${Object.entries(v)
            .filter(([a]) => TL[a] && v[a])
            .map(([a, b]) => `- **${TL[a]}:** ${b}`)
            .join('\n')}\n`,
      )
      .join('\n') +
    '\nVolver a [[00 Inicio]]\n',
);
write(
  'Sistemas/Crisis galáctica.md',
  fm({ tipo: 'sistema', tags: ['sistema'] }) +
    '# Crisis galáctica\n\n' +
    Object.values(CRISIS || {})
      .map(c => `## ${c.n}\n\n${c.d || ''}\n`)
      .join('\n') +
    '\nVer también [[Eventos]].\n',
);

/* ---------- documentos ---------- */
const DOCS = [['README.md', 'Presentación del proyecto']];
fs.rmSync(path.join(WIKI, 'Documentos'), { recursive: true, force: true });
for (const [src, name] of DOCS) {
  const f = path.join(ROOT, src);
  if (!fs.existsSync(f)) {
    warn.push('Falta ' + src);
    continue;
  }
  write(
    `Documentos/${name}.md`,
    `> [!info] Copia de \`${src}\`\n> Esta nota se genera sola desde el proyecto. Edita el original, no esta copia.\n\n` +
      fs.readFileSync(f, 'utf8').replace(/^﻿/, ''),
  );
}

/* ---------- INICIO ---------- */
const cnt = c => (byCat[c] || []).length;
write(
  '00 Inicio.md',
  fm({ tipo: 'inicio', tags: ['inicio'] }) +
    `# Imperios del Vacío

Juego de estrategia espacial **4X por turnos**, para un jugador, en el navegador. Todo va en un único \`index.html\`, sin servidores, y guarda la partida solo.

${img('portada', 700)}## Por dónde empezar

| Quiero ver… | Ir a |
|---|---|
| Las ${RACES.length} especies y sus rasgos | [[Razas]] |
| Los ${Object.keys(EV).length} eventos con sus imágenes y decisiones | [[Eventos]] |

## Reglas del juego

- [[Gobierno]] · [[Doctrinas]] · [[Ascensiones]] · [[Leyes del Consejo]]
- [[Tecnología]] · [[Naves]] · [[Planetas]] · [[Megaproyectos]]
- [[Formas de ganar]] · [[Crisis galáctica]]

## Eventos por tipo

${Object.keys(CATDESC)
  .map(c => `- **${c}** (${cnt(c)}): ${CATDESC[c]}`)
  .join('\n')}

## Mapa del código

El grafo automático del código (funciones, archivos y relaciones) está fuera de esta guía: ábrelo en \`graphify-out/graph.html\` o lee \`graphify-out/GRAPH_REPORT.md\`.

---
*Generado el ${new Date().toISOString().slice(0, 10)} con \`wiki/_generador/build-wiki.js\`.*
`,
);

/* ---------- configuración de Obsidian ---------- */
const OBS = path.join(WIKI, '.obsidian');
fs.mkdirSync(OBS, { recursive: true });
fs.writeFileSync(
  path.join(OBS, 'app.json'),
  JSON.stringify({ attachmentFolderPath: 'Imagenes', showFrontmatter: false, readableLineLength: true }, null, 2),
);
const col = hex => parseInt(hex.slice(1), 16);
fs.writeFileSync(
  path.join(OBS, 'graph.json'),
  JSON.stringify(
    {
      colorGroups: [
        { query: 'tag:#raza', color: { a: 1, rgb: col('#4fd8ef') } },
        { query: 'tag:#evento', color: { a: 1, rgb: col('#f4c14e') } },
        { query: 'tag:#sistema', color: { a: 1, rgb: col('#a68bff') } },
        { query: 'tag:#índice', color: { a: 1, rgb: col('#ff6b5b') } },
        { query: 'tag:#inicio', color: { a: 1, rgb: col('#ffffff') } },
      ],
      showTags: false,
      showAttachments: false,
      hideUnresolved: true,
      nodeSizeMultiplier: 1.2,
      linkDistance: 160,
    },
    null,
    2,
  ),
);

/* ---------- copia del generador ---------- */
fs.mkdirSync(path.join(WIKI, '_generador'), { recursive: true });
if (path.resolve(__filename) !== path.join(WIKI, '_generador', 'build-wiki.js'))
  fs.copyFileSync(__filename, path.join(WIKI, '_generador', 'build-wiki.js'));

const nFiles = d =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .reduce((n, e) => n + (e.isDirectory() ? nFiles(path.join(d, e.name)) : /\.md$/.test(e.name) ? 1 : 0), 0);
console.log(`OK · ${nFiles(WIKI)} notas · ${haveImg.size} imágenes · ${RACES.length} razas · ${Object.keys(EV).length} eventos`);
console.log('Eventos sin imagen:', noImg.length, noImg.join('; '));
if (warn.length) console.log('Avisos:', [...new Set(warn)].join('\n  '));
