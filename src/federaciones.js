/* ---------- federaciones: bloques de varios imperios con leyes, votaciones, niveles y flota común ---------- */
// G.feds[] {id,t:tipo,s:sistema que le da nombre,m:[imperios],lead,since,xp,uni:unidad 0-100,laws,bank,next:turno del relevo,end:apoyo del jugador,vote,last}
// Las reglas que otros archivos necesitan (FEDT, fedOf, sameFed, fedB) están en logic/ y los enganches de meta/ pasan por FH.
const FED_XP = [0, 80, 220, 420, 700],
  FED_COH = 60,
  FED_PROP = 15,
  FED_OP = 35,
  FED_TERM = 20,
  FED_LAWT = 8,
  FED_FLEET = lv => (lv < 2 ? 0 : lv + 1);
const FEDL = {
  guerra: {
    n: 'Declarar la guerra',
    o: {
      lib: ['Libre', 'Cada miembro declara sus guerras y las libra solo'],
      may: ['Mayoría', 'Se vota y, si gana el sí, entran todos'],
      una: ['Unanimidad', 'Un solo voto en contra la impide'],
    },
  },
  lider: {
    n: 'Presidencia',
    o: {
      rot: ['Rotación', 'Cambia de miembro cada 20 turnos'],
      fue: ['El más fuerte', 'La ocupa el de mayor poder militar'],
      ele: ['Elección', 'La gana el miembro mejor valorado'],
    },
  },
  entrada: {
    n: 'Nuevos miembros',
    o: { may: ['Mayoría', 'Basta con más votos a favor que en contra'], una: ['Unanimidad', 'Un solo voto en contra lo impide'] },
  },
  cuota: {
    n: 'Cuota para la flota',
    o: {
      no: ['Sin cuota', 'No hay flota común nueva'],
      baja: ['4 %', 'De los ingresos de cada miembro'],
      alta: ['8 %', 'Flota más rápida, pero resta unidad'],
    },
  },
};
const FED_Q = { no: 0, baja: 0.04, alta: 0.08 };
const opOf = (a, b) => (a === 0 || b === 0 ? (G.dip[a || b]?.op ?? 0) : (getAid(a, b)?.op ?? 0));
const atWar = (a, b) => a !== b && hostile(a, b);
const fedName = fd => tr(FEDT[fd.t].n + ' de {0}').replace('{0}', fd.s);
const fedKnown = fd => fd.m.some(o => o === 0 || G.dip[o]?.met);
const fedLvOf = xp => {
  let l = 1;
  for (let i = 1; i < FED_XP.length; i++) if (xp >= FED_XP[i]) l = i + 1;
  return l;
};
const fedLvl = fd => (fd.lv = fedLvOf(fd.xp));
const fedMax = () => Math.max(2, Math.ceil(G.f.filter(f => f.alive).length * 0.6));
const fedSay = (fd, m, c) => {
  if (fd.m.includes(0) || fedKnown(fd)) log(m, c || '');
};
function fedAlly(a, b, on) {
  if (a === 0 || b === 0) {
    const d = G.dip[a || b];
    if (!d) return;
    if (on)
      Object.assign(d, {
        met: true,
        state: 'paz',
        ally: true,
        trade: true,
        open: true,
        def: false,
        guar: false,
        emb: false,
        claim: null,
        clms: [],
        war: null,
      });
    else {
      d.ally = false;
      d.since = G.turn;
    }
  } else {
    const d = getAid(a, b);
    if (!d) return;
    const s = on ? 'ali' : 'paz';
    if (d.state !== s) {
      d.state = s;
      d.since = G.turn;
    }
  }
}
// ¿aceptaría i entrar en una federación con el jugador?
const fedWhy = i => {
  const d = G.dip[i],
    f = G.f[i];
  if (!d || !d.met || !f.alive) return 'Sin contacto';
  if (d.vas) return 'Es tu vasallo';
  if (fedOf(i)) return 'Ya está en una federación';
  if (d.state !== 'paz' || d.emb) return 'No estáis en paz';
  if (d.op + (d.trust || 0) * 0.4 < FED_OP) return 'Su opinión de ti es baja';
  return '';
};
function fedNew(t, m, s) {
  const mar = t === 'mar',
    fd = {
      id: (G.fedN = (G.fedN || 0) + 1),
      t,
      s,
      m: [...m],
      lead: m[0],
      since: G.turn,
      xp: 0,
      lv: 1,
      uni: 55,
      bank: 0,
      next: G.turn + FED_TERM,
      end: null,
      vote: null,
      last: null,
      laws: { guerra: mar ? 'may' : 'una', lider: mar ? 'fue' : 'rot', entrada: 'may', cuota: 'baja' },
    };
  if (!G.feds) G.feds = [];
  G.feds.push(fd);
  for (const a of m) for (const b of m) if (a < b) fedAlly(a, b, true);
  OWNV++;
  return fd;
}
const capName = o => {
  const p = G.planets.filter(p => p.owner === o).sort((a, b) => b.pop - a.pop)[0];
  return p ? G.sys[p.sys].name : RC(o).n;
};
function fedFound(t, i) {
  const f = G.f[0];
  if (fedOf(0) || !FEDT[t] || fedWhy(i) || (f.coh || 0) < FED_COH) return null;
  f.coh -= FED_COH;
  const fd = fedNew(t, [0, i], capName(0));
  addMem(i, 'Fundasteis juntos una federación', 12, 10);
  log(`Fundas la federación «${fedName(fd)}» con ${emp(i)}.`, 'g');
  moment(`Fundas la federación «${fedName(fd)}» con ${empA(i)}.`, 'g');
  return fd;
}
function fedJoin(fd, o) {
  if (!fd || fd.m.includes(o) || fd.m.some(x => atWar(x, o))) return false;
  for (const x of fd.m) fedAlly(Math.min(x, o), Math.max(x, o), true);
  fd.m.push(o);
  fd.uni = Math.max(20, fd.uni - 5);
  OWNV++;
  fedSay(fd, `${EmpA(o)} ${vb(o, 'entra', 'entran')} en «${fedName(fd)}».`, fd.m.includes(0) ? 'g' : '');
  if (o === 0 || fd.m.includes(0)) moment(`${EmpA(o)} ${vb(o, 'entra', 'entran')} en la federación «${fedName(fd)}».`, 'g');
  return true;
}
// la flota común pertenece a quien preside: al cambiar la presidencia cambia de manos
function fedLead(fd, o) {
  if (fd.lead === o) return;
  const was = fd.lead;
  fd.lead = o;
  for (const s of G.ships)
    if (s.fed === fd.id) {
      s.owner = o;
      s.auto = false;
      s.route = null;
      s.grp = null;
      s.post = null;
    }
  OWNV++;
  fedSay(fd, `${EmpA(o)} ${vb(o, 'preside', 'presiden')} ahora «${fedName(fd)}».`, o === 0 ? 'g' : '');
  if (o === 0 || was === 0)
    pushNotif('dip', 'flag', o === 0 ? 'Presides la federación' : 'Dejas la presidencia', fedName(fd), { v: 'dip', dtab: 'fed' });
}
function fedEnd(fd) {
  for (const a of fd.m) for (const b of fd.m) if (a < b) fedAlly(a, b, false);
  for (const s of G.ships) if (s.fed === fd.id) delete s.fed;
  G.feds = G.feds.filter(x => x !== fd);
  OWNV++;
  fedSay(fd, `La federación «${fedName(fd)}» se disuelve.`, fd.m.includes(0) ? 'r' : '');
}
function fedLeave(o, how = 'sale') {
  const fd = fedOf(o);
  if (!fd) return false;
  fd.vote = null;
  fedSay(
    fd,
    how === 'kick'
      ? `${EmpA(o)} ${vb(o, ag(o) === 'a' ? 'es expulsada' : 'es expulsado', 'son expulsados')} de «${fedName(fd)}».`
      : `${EmpA(o)} ${vb(o, 'abandona', 'abandonan')} «${fedName(fd)}».`,
    fd.m.includes(0) ? 'r' : '',
  );
  const rest = fd.m.filter(x => x !== o);
  if (rest.length < 2) {
    fedEnd(fd);
    if (how !== 'kick' && o === 0) for (const x of rest) addMem(x, 'Abandonaste la federación', -15, -10);
    return true;
  }
  if (fd.lead === o) fedLead(fd, rest.slice().sort((a, b) => power(b) - power(a))[0]);
  fd.m = rest;
  for (const x of rest) fedAlly(Math.min(x, o), Math.max(x, o), false);
  fd.uni = Math.max(5, fd.uni - 15);
  OWNV++;
  if (o === 0 && how !== 'kick') for (const x of rest) addMem(x, 'Abandonaste la federación', -15, -10);
  for (const x of rest) expelBorder(x, o);
  return true;
}
/* guerras y paces en bloque */
function fedHost(a, b, cb) {
  if (a === b || sameFed(a, b) || !G.f[a].alive || !G.f[b].alive || atWar(a, b)) return false;
  if (a === 0 || b === 0) {
    const i = a || b,
      d = G.dip[i];
    if (d.vas) return false;
    Object.assign(d, { met: true, state: 'war', trade: false, open: false, def: false, guar: false, ally: false, since: G.turn });
    d.war = { by: a, cb: cb && CB[cb] ? cb : 'sin', t: G.turn, k: 0, l: 0 };
    expelBorder(0, i);
  } else {
    const d = getAid(a, b);
    if (!d || d.vw) return false;
    d.state = 'war';
    d.since = G.turn;
    d.op = Math.min(d.op, -30);
    expelBorder(a, b);
  }
  return true;
}
const fedSide = (o, att) => {
  const fd = fedOf(o);
  return fd && !(att && fd.laws.guerra === 'lib') ? fd.m : [o];
};
FH.war = (a, b, cb) => {
  let n = 0;
  for (const x of fedSide(a, true))
    for (const y of fedSide(b)) {
      if (y === 0 && b !== 0 && a !== 0) continue;
      if (fedHost(x, y, cb)) n++;
    }
  if (n) {
    const fa = fedOf(a),
      fb = fedOf(b);
    if (fa && fa.laws.guerra !== 'lib') fedSay(fa, `«${fedName(fa)}» entra unida en guerra contra ${emp(b)}.`, b === 0 ? 'r' : '');
    if (fb) fedSay(fb, `«${fedName(fb)}» acude en defensa de ${emp(b)}.`, b === 0 ? 'g' : '');
  }
  OWNV++;
};
// el jugador responde a la llamada de un miembro atacado: entra contra todo el bando que lo ataca
FH.join = (friend, foe) => {
  for (const y of fedSide(foe, true)) if (atWar(friend, y)) fedHost(y, 0);
};
const fedLeads = o => {
  const fd = fedOf(o);
  return fd && fd.lead === o ? fd.m : [o];
};
FH.peace = (a, b) => {
  for (const o of [a, b]) {
    const fd = fedOf(o),
      x = o === a ? b : a;
    if (fd && fd.lead !== o && fd.m.some(y => y !== o && atWar(y, x))) {
      fd.uni = Math.max(0, fd.uni - 12);
      fedSay(fd, `${EmpA(o)} ${vb(o, 'firma', 'firman')} la paz por su cuenta: baja la unidad de «${fedName(fd)}».`, 'r');
    }
  }
  for (const x of fedLeads(a))
    for (const y of fedLeads(b)) {
      if (!atWar(x, y)) continue;
      if (x === 0 || y === 0) makePeace(x || y, { base: 'quo' });
      else {
        const d = getAid(x, y);
        if (!d || d.vw) continue;
        settleOcc(x, y);
        d.state = 'paz';
        d.since = G.turn;
        d.truce = G.turn + 15;
        d.op = Math.max(d.op, -15);
        expelBorder(x, y);
      }
    }
};
// entre IAs, solo quien preside negocia la paz (salvo agotamiento total)
FH.canPeace = (a, b) =>
  [a, b].every(o => {
    const fd = fedOf(o);
    return !fd || fd.lead === o || (G.f[o].wx || 0) >= 100 || !fd.m.some(y => y !== o && atWar(y, o === a ? b : a));
  });
/* votaciones */
const FED_LIKE = {
  agresivo: { guerra: 'lib', lider: 'fue', entrada: 'may', cuota: 'alta' },
  expansionista: { guerra: 'may', lider: 'fue', entrada: 'may', cuota: 'alta' },
  cientifico: { guerra: 'una', lider: 'ele', entrada: 'una', cuota: 'baja' },
  mercader: { guerra: 'una', lider: 'rot', entrada: 'may', cuota: 'no' },
  diplomatico: { guerra: 'una', lider: 'ele', entrada: 'may', cuota: 'baja' },
};
function fedVoteAI(fd, o, v) {
  const p = RC(o).pers,
    like = v.by !== o && opOf(o, v.by) >= 55;
  if (v.k === 'war') {
    if (atWar(o, v.arg)) return 'yes';
    const op = opOf(o, v.arg),
      lim =
        { agresivo: 25, expansionista: 12, mercader: -12, cientifico: -10, diplomatico: -25 }[p] +
        (like ? 18 : 0) +
        (power(v.arg) > 1.6 * fd.m.reduce((a, x) => a + power(x), 0) ? -30 : 0);
    return op < lim ? 'yes' : op < lim + 10 ? 'abs' : 'no';
  }
  if (v.k === 'law') {
    const [l, x] = v.arg.split(':'),
      w = FED_LIKE[p][l];
    return x === w ? 'yes' : fd.laws[l] === w ? (like && fd.uni >= 60 ? 'abs' : 'no') : like || fd.uni >= 65 ? 'yes' : 'abs';
  }
  if (v.k === 'add') {
    const op = opOf(o, v.arg);
    return op >= (v.arg ? 5 : 15) || (like && op >= -5) ? 'yes' : op >= (v.arg ? -10 : 0) ? 'abs' : 'no';
  }
  if (v.k === 'kick') return opOf(o, v.arg) < 5 ? 'yes' : opOf(o, v.arg) < 25 && like ? 'yes' : 'no';
  return 'abs';
}
const fedVoteTxt = v =>
  v.k === 'war'
    ? `${tr('Declarar la guerra')}: ${tr(RC(v.arg).emp)}`
    : v.k === 'law'
      ? (([l, x]) => `${tr(FEDL[l].n)}: ${tr(FEDL[l].o[x][0])}`)(v.arg.split(':'))
      : v.k === 'add'
        ? `${tr('Admitir')}: ${tr(RC(v.arg).emp)}`
        : `${tr('Expulsar')}: ${tr(RC(v.arg).emp)}`;
const fedNeed = (fd, v) => (v.k === 'war' ? fd.laws.guerra : v.k === 'add' ? fd.laws.entrada : 'may');
function fedTally(fd, v) {
  const r = { yes: 0, no: 0, abs: 0 };
  for (const o of fd.m) if (!(v.k === 'kick' && o === v.arg)) r[v.votes[o] || 'abs']++;
  r.ok = fedNeed(fd, v) === 'una' ? r.yes > 0 && !r.no : r.yes > r.no || (r.yes === r.no && v.votes[fd.lead] === 'yes');
  return r;
}
// papeleta con el voto de cada IA (el del jugador falta si no propone él); la interfaz la usa para prever el resultado
function fedVotes(fd, k, arg, by, cb) {
  const v = { k, arg, by, cb, t: G.turn, left: 4, votes: { [by]: 'yes' } };
  for (const o of fd.m) if (o !== 0 && o !== by) v.votes[o] = k === 'kick' && o === arg ? 'no' : fedVoteAI(fd, o, v);
  return v;
}
// propone una votación; si la propone el jugador se resuelve al momento y, si no, le llega como suceso
function fedPropose(fd, k, arg, by, cb) {
  if (!fd || fd.vote || !fd.m.includes(by)) return false;
  if (k === 'law') {
    const [l, x] = String(arg).split(':');
    if (!FEDL[l] || !FEDL[l].o[x] || fd.laws[l] === x || (fd.lawT || 0) > G.turn) return false;
  }
  if (k === 'add' && (fd.m.length >= fedMax() || fedOf(arg) || fd.m.some(o => atWar(o, arg)))) return false;
  if (k === 'war' && fd.m.includes(arg)) return false;
  if (k === 'kick' && (!fd.m.includes(arg) || arg === by)) return false;
  if (by === 0 && fd.lead !== 0) {
    if ((G.f[0].coh || 0) < FED_PROP) return false;
    G.f[0].coh -= FED_PROP;
  }
  const v = fedVotes(fd, k, arg, by, cb);
  fd.vote = v;
  if (fd.m.includes(0) && by !== 0 && !(k === 'kick' && arg === 0)) {
    G.events.push({ k: 'fedvote', o: by, fed: fd.id });
    return true;
  }
  return fedResolve(fd);
}
function fedResolve(fd) {
  const v = fd.vote;
  if (!v) return false;
  const r = fedTally(fd, v);
  fd.vote = null;
  fd.last = { ...v, ...r };
  fedSay(
    fd,
    `«${fedName(fd)}» ${r.ok ? 'aprueba' : 'rechaza'}: ${fedVoteTxt(v)} (${r.yes}–${r.no}).`,
    fd.m.includes(0) ? (r.ok ? 'g' : 'r') : '',
  );
  for (const o of fd.m) if (v.votes[o] === 'no' && r.ok) fd.uni = Math.max(0, fd.uni - 3);
  if (!r.ok) {
    fd.uni = Math.max(0, fd.uni - 2);
    return false;
  }
  if (v.k === 'law') {
    const [l, x] = v.arg.split(':');
    fd.laws[l] = x;
    fd.lawT = G.turn + FED_LAWT;
    if (l === 'lider') fd.next = Math.min(fd.next, G.turn + 3);
  } else if (v.k === 'add') {
    if (v.arg === 0) G.events.push({ k: 'fedinv', o: fd.lead, fed: fd.id });
    else if (fd.m.every(o => opOf(o, v.arg) >= -20)) fedJoin(fd, v.arg);
  } else if (v.k === 'kick') fedLeave(v.arg, 'kick');
  else if (v.k === 'war') {
    if (v.by === 0) playerDeclareWar(v.arg, v.cb || 'sin', true);
    else if (v.arg === 0) {
      declare(v.by);
      FH.war(v.by, 0);
    } else {
      const a = getAid(v.by, v.arg);
      if (a && a.state !== 'war') {
        fedHost(v.by, v.arg);
        FH.war(v.by, v.arg);
      }
    }
  }
  return true;
}
FH.ask = (i, cb) => fedPropose(fedOf(0), 'war', i, 0, cb);
// ¿puede la IA a empezar una guerra contra b? Con federación, decide el bloque
FH.go = (a, b) => {
  const fd = fedOf(a);
  if (!fd || fd.laws.guerra === 'lib') return true;
  if (fd.vote) return false;
  if (fd.m.includes(0)) {
    if ((fd.warCd || 0) <= G.turn) {
      fd.warCd = G.turn + 15;
      fedPropose(fd, 'war', b, a);
    }
    return false;
  }
  const v = { k: 'war', arg: b, by: a, votes: { [a]: 'yes' } };
  for (const o of fd.m) if (o !== a) v.votes[o] = fedVoteAI(fd, o, v);
  return fedTally(fd, v).ok;
};
/* turno */
function fedElect(fd) {
  const l = fd.laws.lider;
  if (l === 'fue') return fd.m.slice().sort((a, b) => power(b) - power(a))[0];
  if (l === 'rot') return fd.m[(fd.m.indexOf(fd.lead) + 1) % fd.m.length];
  const pts = o => fd.m.reduce((a, x) => a + (x === o ? 20 : x === 0 ? (fd.end === o ? 60 : 0) : opOf(x, o)), 0);
  return fd.m.slice().sort((a, b) => pts(b) - pts(a))[0];
}
const fedAff = (i, j, tp) => {
  const a = G.f[i].gov?.ethics || {},
    b = G.f[j].gov?.ethics || {};
  let v = Object.keys(a).some(k => b[k]) ? 0.7 : 0;
  if (ethClash(i, j)) v -= 0.4;
  if (G.f.some(f => f.alive && f.id !== i && f.id !== j && atWar(i, f.id) && atWar(j, f.id))) v += 1;
  if (tp && tp[0] !== i && tp[0] !== j && tp[1] > 1.4 * Math.max(power(i), power(j))) v += 0.5;
  return v;
};
const fedUni = fd => {
  let op = 0,
    cl = 0,
    n = 0;
  for (const a of fd.m)
    for (const b of fd.m)
      if (a < b) {
        op += opOf(a, b);
        cl += ethClash(a, b) ? 1 : 0;
        n++;
      }
  const foes = G.f.filter(f => f.alive && !fd.m.includes(f.id) && fd.m.filter(o => atWar(o, f.id)).length > 1).length;
  return {
    op: Math.max(-1.5, Math.min(1.5, op / Math.max(1, n) / 35)),
    cl: (-0.8 * cl) / Math.max(1, n),
    foe: foes ? 0.5 : 0,
    q: fd.laws.cuota === 'alta' ? -0.3 : 0,
    n: -0.15 * (fd.m.length - 2),
  };
};
const fedFleet = fd => G.ships.filter(s => s.fed === fd.id);
const fedShip = fd => {
  const t = ['aco', 'des', 'cru', 'fra'].find(k => unl(fd.lead, k)) || 'fra';
  return { t, cr: Math.round(T[t].cr * 1.5) };
};
/* liga: cuando el jugador y sus vasallos reúnen más de la mitad del poder de la galaxia, los imperios libres hacen las paces y forman un
   bloque (fd.liga) que se defiende unido y puede atacarlo si juntos lo superan. G.ligaT es el turno desde el que puede formarse otra */
const LIGA_F = 0.5,
  LIGA_T = 40,
  ligaPow = () => power(0) + vassals().reduce((a, i) => a + power(i), 0);
const ligaShare = () =>
  ligaPow() /
  Math.max(
    1,
    G.f.reduce((a, f) => a + (f.alive ? power(f.id) : 0), 0),
  );
function stepLiga() {
  const old = ligaFd();
  if (old) {
    const m = old.m.filter(i => i && G.dip[i].state === 'paz');
    if (
      m.length === old.m.length &&
      !old.m.includes(0) &&
      m.every(i => (G.dip[i].truce || 0) <= G.turn) &&
      G.turn - old.since >= 8 &&
      m.reduce((a, i) => a + power(i), 0) > ligaPow() * 0.9 &&
      Math.random() < 0.06
    ) {
      declare(old.lead);
      FH.war(old.lead, 0);
    }
    return;
  }
  if (G.turn < LIGA_T || (G.ligaT || 0) > G.turn || ligaShare() < LIGA_F) return;
  const m = rivals()
    .filter(i => G.f[i].alive && !isVas(i) && G.dip[i].met && !sameFed(0, i))
    .sort((a, b) => power(b) - power(a));
  if (m.length < 2) return;
  for (const i of m) if (fedOf(i)) fedLeave(i);
  for (const a of m)
    for (const b of m)
      if (a < b) {
        const d = getAid(a, b);
        if (d.state === 'war') settleOcc(a, b);
        d.vw = 0;
        d.state = 'paz';
        d.op = Math.max(d.op, 35);
        expelBorder(a, b);
      }
  const fd = fedNew('mar', m, capName(m[0]));
  fd.liga = 1;
  fd.uni = 70;
  fd.laws.cuota = 'alta';
  G.ligaT = G.turn + 45;
  for (const i of m) addMem(i, 'Temen tu dominio de la galaxia', -15, -5);
  log(`Los imperios libres se unen contra ti en «${fedName(fd)}».`, 'r');
  moment(`Los imperios libres forman «${fedName(fd)}» para frenarte.`, 'r');
  G.events.push({ k: 'liga', o: fd.lead });
}
FH.step = () => {
  if (!G.feds) G.feds = [];
  if (isTuto()) return;
  stepLiga();
  for (const fd of [...G.feds]) {
    if (!G.feds.includes(fd)) continue;
    for (const o of [...fd.m]) if (!G.f[o].alive || isVas(o)) fedLeave(o);
    if (!G.feds.includes(fd)) continue;
    for (const a of fd.m)
      for (const b of fd.m)
        if (a < b) {
          fedAlly(a, b, true);
          if (a === 0) G.dip[b].op = Math.min(100, G.dip[b].op + 0.5);
          else {
            const d = getAid(a, b);
            d.op = Math.min(100, d.op + 1);
          }
        }
    fd.uni = Math.max(0, Math.min(100, fd.uni + Object.values(fedUni(fd)).reduce((a, b) => a + b, 0.2)));
    const was = fd.lv;
    fd.xp += Math.max(0, fd.uni - 20) / 15;
    if (fedLvl(fd) > was) {
      fedSay(fd, `«${fedName(fd)}» sube al nivel ${fd.lv}.`, fd.m.includes(0) ? 'g' : '');
      if (fd.m.includes(0)) {
        pushNotif('dip', 'flag', 'La federación sube de nivel', `${fedName(fd)} · ${fd.lv}`, { v: 'dip', dtab: 'fed' });
        moment(`«${fedName(fd)}» alcanza el nivel ${fd.lv}.`, 'g');
      }
    }
    if (fd.vote && --fd.vote.left <= 0) fedResolve(fd);
    if (!G.feds.includes(fd)) continue;
    if (fd.uni <= 4 || (fd.uni < 18 && Math.random() < 0.1)) {
      const w = fd.m
        .filter(o => o !== 0)
        .map(o => ({ o, v: fd.m.reduce((a, x) => a + (x === o ? 0 : opOf(o, x)), 0) }))
        .sort((a, b) => a.v - b.v)[0];
      if (w) {
        fd.uni += 15;
        fedLeave(w.o);
        if (!G.feds.includes(fd)) continue;
      }
    }
    // cuota y flota común
    const q = FED_Q[fd.laws.cuota];
    fd.in = 0;
    if (q && fd.lv >= 2)
      for (const o of fd.m) {
        const c = Math.min(Math.max(0, G.f[o].cr), Math.round(q * G.planets.reduce((a, p) => a + (p.owner === o ? income(p) : 0), 0)));
        G.f[o].cr -= c;
        fd.bank += c;
        fd.in += c;
      }
    const sh = fedShip(fd),
      hp = G.planets.filter(p => p.owner === fd.lead).sort((a, b) => b.pop - a.pop)[0];
    if (hp && fd.bank >= sh.cr && fedFleet(fd).length < FED_FLEET(fd.lv)) {
      fd.bank -= sh.cr;
      const s = addShip(fd.lead, sh.t, hp);
      s.fed = fd.id;
      s.name = `${T[sh.t].n} federal ${fedFleet(fd).length}`;
      if (fd.m.includes(0)) log(`«${fedName(fd)}» bota una nave para la flota común: ${s.name}.`, 'g', fd.lead === 0 ? hp.id : null);
    }
    fd.bank = Math.min(fd.bank, sh.cr * 2);
    if (G.turn >= fd.next) {
      fd.next = G.turn + FED_TERM;
      fedLead(fd, fedElect(fd));
    }
    // propuestas de la IA que preside
    if (!fd.vote && fd.lead !== 0 && (fd.cd || 0) <= G.turn && Math.random() < 0.12) {
      fd.cd = G.turn + 10;
      const L = fd.lead,
        like = FED_LIKE[RC(L).pers],
        bad = fd.m.filter(o => o !== L && opOf(L, o) < 0)[0];
      const cand =
        fd.m.length < fedMax()
          ? G.f.filter(
              f =>
                f.alive &&
                !fd.m.includes(f.id) &&
                !fedOf(f.id) &&
                !isVas(f.id) &&
                (f.id !== 0 || G.dip[L].met) &&
                opOf(L, f.id) >= (f.id ? 10 : FED_OP - 5) &&
                !fd.m.some(o => atWar(o, f.id)),
            )[0]
          : null;
      if (cand) fedPropose(fd, 'add', cand.id, L);
      else if (bad != null) fedPropose(fd, 'kick', bad, L);
      else {
        const l = Object.keys(like).filter(k => fd.laws[k] !== like[k]);
        if (l.length) {
          const k = l[(Math.random() * l.length) | 0];
          fedPropose(fd, 'law', k + ':' + like[k], L);
        }
      }
    }
  }
  // afinidad entre IAs: se acercan si comparten convicción o enemigo, o si temen a un imperio mucho más fuerte que ellas
  {
    const al = G.f.filter(f => f.alive),
      pw = al.map(f => [f.id, power(f.id)]),
      tp = pw.slice().sort((a, b) => b[1] - a[1])[0];
    for (let i = 1; i < G.f.length; i++)
      for (let j = i + 1; j < G.f.length; j++) {
        const d = getAid(i, j);
        if (!d || d.state === 'war' || !G.f[i].alive || !G.f[j].alive) continue;
        d.op = Math.min(100, d.op + fedAff(i, j, tp));
      }
  }
  // la IA funda federaciones con imperios afines
  if (G.turn >= 25)
    for (let i = 1; i < G.f.length; i++) {
      if (!G.f[i].alive || isVas(i) || fedOf(i)) continue;
      for (let j = i + 1; j < G.f.length; j++) {
        if (!G.f[j].alive || isVas(j) || fedOf(j)) continue;
        const d = getAid(i, j);
        if (!d || d.state === 'war' || d.op < 10 || Math.random() > 0.06) continue;
        const [a, b] = power(i) >= power(j) ? [i, j] : [j, i],
          t = { agresivo: 'mar', expansionista: 'mar', cientifico: 'sci', mercader: 'com', diplomatico: 'uni' }[RC(a).pers],
          fd = fedNew(t, [a, b], capName(a));
        if (fedKnown(fd)) {
          log(`${EmpA(a)} y ${empA(b)} fundan «${fedName(fd)}».`);
          moment(`${EmpA(a)} y ${empA(b)} fundan la federación «${fedName(fd)}».`);
          pushNotif('dip', 'flag', 'Nueva federación', fedName(fd), { v: 'dip', dtab: 'fed' });
        }
        break;
      }
    }
};
// pedir la entrada en una federación existente
const fedAskWhy = fd =>
  fedOf(0)
    ? 'Ya estás en una federación'
    : fd.m.length >= fedMax()
      ? 'No admite más miembros'
      : fd.m.some(o => atWar(o, 0))
        ? 'Estás en guerra con un miembro'
        : (fd.ask || 0) > G.turn
          ? 'Han rechazado tu petición hace poco'
          : '';
const fedWant = fd => {
  const v = { k: 'add', arg: 0, by: fd.lead, votes: {} };
  for (const o of fd.m) v.votes[o] = opOf(o, 0) >= 20 ? 'yes' : opOf(o, 0) >= 5 ? 'abs' : 'no';
  return { v, ...fedTally(fd, v) };
};
function fedAsk(fd) {
  if (!fd || fedAskWhy(fd)) return false;
  const r = fedWant(fd);
  fd.last = { ...r.v, ...r, t: G.turn };
  if (!r.ok) {
    fd.ask = G.turn + 10;
    log(`«${fedName(fd)}» rechaza tu entrada (${r.yes}–${r.no}).`, 'r');
    return false;
  }
  return fedJoin(fd, 0);
}
const evFed = c => (G.feds || []).find(f => f.id === c.e.fed);
const fedCast = ch => c => {
  const fd = evFed(c);
  if (!fd || !fd.vote) return 'La votación ya ha terminado.';
  fd.vote.votes[0] = ch;
  const v = fd.vote,
    ok = fedResolve(fd);
  return `${tr(ok ? 'La propuesta sale adelante.' : 'La propuesta no sale adelante.')} ${fedVoteTxt(v)}`;
};
EV.fedvote = {
  art: 'dip',
  t: 'Votación en la federación',
  d: c => {
    const fd = evFed(c);
    if (!fd || !fd.vote) return 'La votación ya ha terminado.';
    const v = fd.vote,
      l = ['yes', 'no', 'abs'].map(k => [k, fd.m.filter(o => o !== 0 && (v.votes[o] || 'abs') === k)]).filter(x => x[1].length);
    return `${tr('{0} propone a «{1}»:').replace('{0}', emp(v.by)).replace('{1}', fedName(fd))} ${fedVoteTxt(v)}. ${l.map(([k, m]) => `${tr({ yes: 'A favor', no: 'En contra', abs: 'Se abstienen' }[k])}: ${m.map(o => tr(RC(o).emp)).join(', ')}`).join(' · ')}.`;
  },
  o: [
    { l: 'Votar a favor', h: c => (evFed(c)?.vote?.k === 'war' ? 'Si se aprueba, entráis todos en la guerra' : ''), f: fedCast('yes') },
    {
      l: 'Votar en contra',
      h: c => {
        const fd = evFed(c);
        return fd && fd.vote && fedNeed(fd, fd.vote) === 'una' ? 'Se exige unanimidad: tu voto la impide' : '';
      },
      f: fedCast('no'),
    },
    { l: 'Abstenerse', h: 'Decide el resto', f: fedCast('abs') },
  ],
};
EV.fedinv = {
  art: 'dip',
  t: c => `Invitación de ${emp(c.o)}`,
  d: c => {
    const fd = evFed(c);
    return fd
      ? `${tr('Te invitan a entrar en «{0}».').replace('{0}', fedName(fd))} ${tr('Miembros')}: ${fd.m.map(o => tr(RC(o).emp)).join(', ')}.`
      : 'La invitación ya no es válida.';
  },
  o: [
    {
      l: 'Entrar en la federación',
      h: 'Alianza con todos sus miembros y sus ventajas, pero sus leyes también te obligan',
      f: c => {
        const fd = evFed(c);
        return fd && !fedOf(0) && fedJoin(fd, 0) ? 'Entras en la federación.' : 'La invitación ya no es válida.';
      },
    },
    {
      l: 'Rechazar',
      h: 'Su opinión baja un poco',
      f: c => {
        const fd = evFed(c);
        if (fd) for (const o of fd.m) G.dip[o].op -= 3;
        return 'Prefieres seguir por tu cuenta.';
      },
    },
  ],
};
