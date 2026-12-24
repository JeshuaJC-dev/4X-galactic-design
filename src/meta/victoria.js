/* ---------- victorias y puntuación ---------- */
const VIC = {
  conq: { n: 'Conquista', v: 'Victoria por conquista', d: 'Elimina o somete como vasallos a todos los imperios rivales. Siempre activa.' },
  score: { n: 'Por puntos', v: 'Victoria por puntos', d: 'Ten la mejor puntuación de la galaxia al llegar al límite de turnos.' },
};
const techSum = o => Object.values(G.f[o].tech).reduce((a, b) => a + b, 0);
const nameOf = o => (o === 0 || o < -1 || (G.dip[o] && G.dip[o].met) ? empA(o) : 'un imperio desconocido');
const NameOf = o => {
  const s = nameOf(o);
  return s[0].toUpperCase() + s.slice(1);
};
// socios: imperios con acuerdo comercial en paz (con el jugador) o alianza (entre IAs)
function partnersOf(o) {
  const out = [];
  if (o === 0) {
    for (let i = 1; i < G.f.length; i++)
      if (G.f[i].alive && G.dip[i] && G.dip[i].trade && G.dip[i].state === 'paz' && !G.dip[i].vas) out.push(i);
    return out;
  }
  if (isVas(o)) return out;
  if (G.f[0].alive && G.dip[o] && G.dip[o].trade && G.dip[o].state === 'paz') out.push(0);
  for (const x of G.f) if (x.id && x.id !== o && x.alive && getAid(o, x.id) && getAid(o, x.id).state === 'ali') out.push(x.id);
  return out;
}
function baseScore(o) {
  const f = G.f[o],
    ps = G.planets.filter(p => p.owner === o);
  const r = {
    pl: ps.length * 10,
    pop: Math.round(ps.reduce((a, p) => a + p.pop, 0) / 10),
    sci: techSum(o) * 18,
    fl: Math.round(G.ships.filter(s => s.owner === o).reduce((a, s) => a + shSt(s).atk + s.mhp * 0.1, 0) / 4),
    eco: Math.round((ps.reduce((a, p) => a + income(p), 0) + (f.trd || 0)) / 2),
    rel: (f.relics || []).length * 40,
    meg: ps.reduce((a, p) => a + (p.megaDone ? (MEGAS[p.megaDone].uni ? 80 : 30) : 0), 0),
    thr: (f.thr || 0) * 10,
    mis: o ? 0 : (G.stats.mis || 0) * 5,
  };
  r.base = r.pl + r.pop + r.sci + r.fl + r.eco + r.rel + r.meg + r.thr + r.mis;
  return r;
}
function score(o) {
  const r = baseScore(o);
  r.soc = Math.round(partnersOf(o).reduce((a, i) => a + baseScore(i).base, 0) * 0.1);
  r.vas = o === 0 ? Math.round(vassals().reduce((a, i) => a + baseScore(i).base, 0) * VAS_SC) : 0;
  r.tot = r.base + r.soc + r.vas;
  return r;
}
const ranking = () =>
  G.f
    .filter(f => f.alive)
    .map(f => ({ o: f.id, s: score(f.id).tot }))
    .sort((a, b) => b.s - a.s);
function endGame(win, k, o) {
  G.over = win ? 'win' : 'lose';
  G.end = { k, o, t: G.turn };
  moment(
    win
      ? (VIC[k] ? VIC[k].v : 'Victoria') + '.'
      : k === 'fall'
        ? 'Tu imperio cae.'
        : `Derrota: ${nameOf(o)} ${vb(o, 'gana', 'ganan')} la partida.`,
    win ? 'g' : 'r',
  );
  log(
    win
      ? `${VIC[k] ? VIC[k].v : 'Victoria'}: ${empA(0)} ${vb(0, 'triunfa', 'triunfan')}.`
      : k === 'fall'
        ? 'Tu imperio ha caído.'
        : `Derrota: ${nameOf(o)} ${vb(o, 'gana', 'ganan')} la partida.`,
    win ? 'g' : 'r',
  );
}
function checkVictory() {
  const V = G.opt.vic;
  if (!G.f[0].alive) return endGame(false, 'fall', -1);
  if (G.endless) return; // tras ganar, el jugador sigue sin más condiciones de victoria
  if (G.f.slice(1).every(f => !f.alive || isVas(f.id))) return endGame(true, 'conq', 0);
  if (V.score && G.turn > G.opt.limit) {
    const r = ranking();
    return endGame(r[0].o === 0, 'score', r[0].o);
  }
}
const endKind = () => (G.end || {}).k || (G.over === 'win' ? 'conq' : 'fall');
function endText() {
  const w = G.over === 'win',
    e = G.end || {},
    o = e.o,
    t = e.t || G.turn,
    me = empA(0),
    Me = EmpA(0);
  const nameOf = x => empA(x),
    NameOf = x => EmpA(x);
  switch (endKind()) {
    case 'conq':
      return `${Me} ${vb(0, 'ha', 'han')} ${G.f.slice(1).some(f => f.alive) ? 'sometido' : 'eliminado'} a ${G.f.length > 2 ? 'todos sus rivales' : 'su único rival'} en ${t} turnos. La galaxia entera responde ahora ante ti.`;
    case 'dom':
      return w
        ? `${Me} ${vb(0, 'controla', 'controlan')} ${G.planets.filter(p => p.owner === 0).length} de los ${G.planets.filter(p => !isGas(p)).length} planetas habitables en el turno ${t}. Ningún imperio puede desafiar ya tu hegemonía.`
        : `${NameOf(o)} ${vb(o, 'controla', 'controlan', 1)} el 50 % de los planetas habitables en el turno ${t}. Tu imperio sobrevive, pero ya no decide su destino.`;
    case 'sci':
      return w
        ? `La Puerta Estelar se abre en el turno ${t}. ${Me} ${vb(0, 'da', 'dan')} el salto a otras galaxias y ${vb(0, 'deja', 'dejan')} atrás a sus rivales.`
        : `${NameOf(o)} ${vb(o, 'ha', 'han', 1)} abierto su Puerta Estelar en el turno ${t} y ${vb(o, 'ha', 'han', 1)} dado el salto a otras galaxias. Tu imperio queda atrás.`;
    case 'dip':
      return `Tras 20 turnos de paz, comercio y amistad, los imperios de la galaxia reconocen a ${me} como guía de una nueva federación.`;
    case 'eco':
      return `${Me} ${vb(0, 'reúne', 'reúnen')} ${fmt(G.f[0].cr)} créditos en el turno ${t}. Su riqueza compra la lealtad de la galaxia entera.`;
    case 'score': {
      const r = ranking(),
        mine = (r.find(x => x.o === 0) || { s: 0 }).s;
      return w
        ? `Al llegar el turno ${G.opt.limit}, ${me} ${vb(0, 'tiene', 'tienen')} la mejor puntuación de la galaxia: ${fmt(mine)} puntos.`
        : `Al llegar el turno ${G.opt.limit}, ${nameOf(o)} te ${vb(o, 'supera', 'superan', 1)} en puntuación: ${fmt(r[0].s)} puntos contra tus ${fmt(mine)}.`;
    }
    default:
      return `${Me} ${vb(0, 'ha', 'han')} caído en el turno ${t}. Sus últimos mundos están en manos enemigas.`;
  }
}
