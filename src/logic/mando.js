// Posturas de flota, veteranía, almirantes y tropas
const POSTS = {
  agr: { n: 'Agresiva', d: 'Combate con normalidad.' },
  def: { n: 'Defensiva', d: '−20 % de daño recibido y −10 % de ataque.' },
  eva: { n: 'Evasiva', d: 'Se retira a tu planeta más cercano si el enemigo es claramente más fuerte.' },
  ase: {
    n: 'Asedio',
    d: 'En órbita de un planeta enemigo sin naves que lo defiendan: −50 % de producción, la población baja y se pierden edificios.',
  },
};
const RANKS = [
  { n: 'Novata', atk: 1, tk: 1 },
  { n: 'Veterana', atk: 1.1, tk: 0.95 },
  { n: 'Élite', atk: 1.2, tk: 0.88 },
];
const rankOf = s => ((s.xp || 0) >= 8 ? 2 : (s.xp || 0) >= 3 ? 1 : 0);
const ADMT = {
  ofe: { n: 'Ofensivo', d: '+15 % de ataque a las naves que lo acompañan.' },
  ten: { n: 'Tenaz', d: '−15 % de daño recibido por las naves que lo acompañan.' },
  log: { n: 'Logístico', d: 'Las naves que lo acompañan reparan un 10 % por turno aunque estén lejos de casa.' },
};
const ADMN = [
  'Ilsa Varn',
  'Doran Kett',
  'Mira Sol',
  'Tavek Oru',
  'Nessa Quill',
  'Bren Halor',
  'Yara Tenn',
  'Odo Fasse',
  'Lio Marek',
  'Seren Vaul',
  'Kael Dross',
  'Ana Rhee',
  'Juno Basq',
  'Teo Varga',
  'Rasha Ilm',
  'Corvin Hale',
];
const ADMCOST = 150;
const maxAdm = o => 1 + Math.floor(G.planets.filter(p => p.owner === o).length / 6);
const admCount = o => G.ships.filter(s => s.owner === o && s.adm).length;
const canAdm = s =>
  !!s &&
  s.owner >= 0 &&
  T[s.type].atk > 0 &&
  !T[s.type].fixed &&
  !s.adm &&
  G.f[s.owner].cr >= ADMCOST &&
  admCount(s.owner) < maxAdm(s.owner);
function recruitAdm(s, t) {
  if (!canAdm(s) || !ADMT[t]) return false;
  G.f[s.owner].cr -= ADMCOST;
  const used = new Set(G.ships.filter(x => x.adm).map(x => x.adm.n));
  s.adm = { n: ADMN.find(x => !used.has(x)) || 'Almirante ' + G.nid, t, v: 0 };
  return true;
}
const shipAtk = (s, a) => shSt(s).atk * RANKS[rankOf(s)].atk * (s.post === 'def' ? 0.9 : 1) * (a && a.t === 'ofe' ? 1.15 : 1);
const dmgTaken = (s, a) => RANKS[rankOf(s)].tk * (s.post === 'def' ? 0.8 : 1) * (a && a.t === 'ten' ? 0.85 : 1);
const besieged = p =>
  p.owner >= 0 &&
  G.ships.some(s => s.at === p.id && s.post === 'ase' && T[s.type].atk > 0 && hostile(s.owner, p.owner)) &&
  !G.ships.some(s => s.at === p.id && s.owner === p.owner && T[s.type].atk > 0);
