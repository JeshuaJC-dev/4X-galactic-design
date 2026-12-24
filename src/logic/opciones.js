/* ---------- opciones de partida ---------- */
const SIZES = {
  s: { n: 'Pequeña', pl: 30, ns: 15, w: 860, h: 620 },
  m: { n: 'Media', pl: 54, ns: 27, w: 1120, h: 800 },
  l: { n: 'Grande', pl: 90, ns: 45, w: 1440, h: 1040 },
  xl: { n: 'Enorme', pl: 150, ns: 75, w: 1860, h: 1340 },
};
const SHAPES = { disco: 'Disco', espiral: 'Espiral', anillo: 'Anillo', cumulos: 'Cúmulos' };
const DIFF = {
  facil: { n: 'Fácil', d: 'Los rivales ingresan e investigan un 25 % menos.', inc: 0.75, sci: 0.75, cr: 300 },
  normal: { n: 'Normal', d: 'Los rivales juegan con tus mismas reglas.', inc: 1, sci: 1, cr: 450 },
  dificil: { n: 'Difícil', d: 'Los rivales ingresan un 18 % más e investigan un 15 % más.', inc: 1.18, sci: 1.15, cr: 550 },
  brutal: {
    n: 'Brutal',
    d: 'Los rivales ingresan un 50 % más, investigan un 45 % más y empiezan con más créditos.',
    inc: 1.5,
    sci: 1.45,
    cr: 800,
  },
};
const CRISIS_OPT = { on: 'Activa', off: 'Desactivada' };
const LEGEND_OPT = { off: 'Desactivados', on: 'Activos' };
const IRON_OPT = { off: 'Normal', on: 'Modo hierro' };
const SCENARIOS = {
  guerra: {
    n: 'Galaxia en guerra',
    col: '#ff6b5b',
    d: 'Todos los imperios se conocen y están en guerra abierta desde el turno 1. Empiezas con flota de choque, Física 1 y +350 cr. Solo victorias militares.',
    o: { size: 'm', rivals: 4, diff: 'normal', crisis: 'off', vic: { conq: true, score: false } },
  },
  bastion: {
    n: 'Último bastión',
    col: '#f4c14e',
    d: 'La Crisis Galáctica irrumpe en el turno 12. Empiezas con tu capital fortificada (Escudo planetario), Ingeniería 2, 2 cruceros, 2 fragatas y +500 cr.',
    o: { size: 'm', rivals: 3, diff: 'dificil', crisis: 'on', vic: { conq: true, score: true } },
  },
  carrera: {
    n: 'Carrera científica',
    col: '#a68bff',
    d: 'Todos empiezan con Ciencia nivel 3, Centro de investigación y +600 cr. Compite por liderar la puntuación en el turno 120.',
    o: { size: 'm', rivals: 4, diff: 'normal', crisis: 'off', limit: 120, vic: { conq: true, score: true } },
  },
};
// solo dos formas de ganar: conquista (siempre) y puntos al llegar al límite de turnos (opcional)
const DEFVIC = { conq: true, score: true };
const normVic = v => ({ conq: true, score: !v || v.score !== false });
const DEFOPT = {
  size: 'm',
  shape: 'disco',
  lanes: 'rutas',
  crisis: 'on',
  legend: 'off',
  iron: 'off',
  scen: '',
  rivals: 3,
  diff: 'normal',
  seed: '',
  limit: 200,
  vic: DEFVIC,
};
const isIron = () => !!(G && G.opt && G.opt.iron === 'on');
