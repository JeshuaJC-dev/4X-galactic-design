/* ---------- guerra: motivos, marcador, desgaste y tratados de paz ---------- */
// op: opinión que pierdes con los demás; coh: cohesión que cuesta; wx: desgaste inicial; m: ritmo del desgaste
const CB = {
  rec: {
    n: 'Reclamación territorial',
    d: 'Exiges los sistemas que reclamas. Pedirlos en la paz es más fácil.',
    op: -4,
    coh: 0,
    wx: 0,
    m: 1,
  },
  ame: { n: 'Amenaza en la frontera', d: 'Reclaman un sistema tuyo y te adelantas.', op: -2, coh: 0, wx: 0, m: 0.85 },
  lib: { n: 'Liberación', d: 'Tienen sometida a gente de tu especie.', op: 0, coh: 0, wx: 0, m: 0.8 },
  ide: { n: 'Guerra ideológica', d: 'Sus convicciones son contrarias a las tuyas.', op: -5, coh: 0, wx: 0, m: 0.9 },
  sub: {
    n: 'Subyugación',
    d: 'Quieres convertirlos en tu estado vasallo. Es más fácil imponerlo en la paz.',
    op: -8,
    coh: 40,
    wx: 0,
    m: 1.1,
  },
  sin: {
    n: 'Sin motivo',
    d: 'Nadie lo entenderá: pierdes reputación y tu pueblo se cansa antes.',
    op: -14,
    tr: -5,
    coh: 0,
    wx: 10,
    m: 1.3,
  },
  def: { n: 'Guerra defensiva', d: 'Te han atacado: tu pueblo aguanta más.', op: 0, coh: 0, wx: 0, m: 0.7 },
};
const CLAIM_MAX = 4,
  OCC_T = 30;
const claimCost = i => 20 + 10 * (G.dip[i].clms || []).length;
const ethClash = (a, b) => {
  const x = G.f[a].gov?.ethics || {},
    y = G.f[b].gov?.ethics || {};
  return Object.keys(x).some(k => x[k] && y[ETHICS[k].opp]);
};
const oppressed = (o, by) => {
  const k = spKey(o);
  return G.planets.some(
    p => p.owner === by && ((p.occ && p.occ.f === o) || ((mixP(p)[k] || 0) > 0.1 && (rightOf(by, k) === 'ser' || p.subj))),
  );
};
function canCB(i, k) {
  const d = G.dip[i];
  if (!d || !CB[k] || (G.f[0].coh || 0) < CB[k].coh) return false;
  return k === 'rec'
    ? (d.clms || []).length > 0
    : k === 'ame'
      ? d.claim != null
      : k === 'lib'
        ? oppressed(0, i)
        : k === 'ide'
          ? ethClash(0, i)
          : k === 'sub'
            ? ratio(i) < 0.7
            : k === 'sin';
}
const aiCB = i => (G.dip[i].claim != null ? 'rec' : oppressed(i, 0) ? 'lib' : ethClash(i, 0) ? 'ide' : 'sin');
const startWar = (i, by, cb) => {
  G.dip[i].war = { by, cb, t: G.turn, k: 0, l: 0 };
  G.f[by].wx = Math.min(100, (G.f[by].wx || 0) + CB[cb].wx);
};
const warOf = i => {
  const d = G.dip[i];
  return d.war || (d.war = { by: i, cb: 'sin', t: d.since || G.turn, k: 0, l: 0 });
};
const warsOf = o =>
  G.f.filter(f => f.alive && f.id !== o && hostile(o, f.id) && (o === 0 || f.id === 0 || !getAid(o, f.id)?.vw)).map(f => f.id);
const wxMult = (o, wars) => {
  let m = 0;
  for (const j of wars) {
    if (o !== 0 && j !== 0) {
      m = Math.max(m, 1);
      continue;
    }
    const w = warOf(o || j);
    m = Math.max(m, w.by === o ? CB[w.cb].m : CB.def.m);
  }
  const g = G.f[o].gov,
    e = g?.ethics || {};
  return m * (1 - 0.15 * (e.mil || 0) + 0.15 * (e.pac || 0)) * (g?.authority === 'jun' ? 0.85 : 1);
};
function addWx(o, n) {
  const f = G.f[o];
  if (f) f.wx = Math.max(0, Math.min(100, (f.wx || 0) + n));
}
// planetas de b que ocupa a en la guerra actual
const occBy = (a, b) => G.planets.filter(p => p.owner === a && p.occ && p.occ.f === b);
const plVal = p => 10 + p.pop * 0.15 + (p.fac + p.mines + p.labs) * 0.1;
// marcador de la guerra con i, de -100 (te ganan) a 100 (ganas)
function warScore(i) {
  const w = warOf(i),
    sum = l => l.reduce((a, p) => a + plVal(p), 0),
    m = sum(occBy(0, i)),
    h = sum(occBy(i, 0)),
    a = sum(G.planets.filter(p => p.owner === i)) - h + m,
    b = sum(G.planets.filter(p => p.owner === 0)) - m + h;
  return Math.max(
    -100,
    Math.min(100, Math.round((110 * m) / Math.max(1, a) - (110 * h) / Math.max(1, b) + (25 * (w.k - w.l)) / (w.k + w.l + 400))),
  );
}
// disposición de i a ceder en la paz: va perdiendo, está cansado, eres más fuerte...
function peaceWill(i) {
  const d = G.dip[i];
  return Math.round(
    warScore(i) +
      (G.f[i].wx || 0) * 0.5 -
      (G.f[0].wx || 0) * 0.25 +
      Math.max(-35, Math.min(40, (1 - ratio(i)) * 45)) +
      Math.min(12, (G.turn - d.since) * 0.8) +
      (d.op > -30 ? 8 : 0),
  );
}
const claimable = i => {
  const d = G.dip[i],
    my = G.planets.filter(p => p.owner === 0);
  return G.planets
    .filter(p => p.owner === i && G.known?.[p.id]?.o === i && !(d.clms || []).includes(p.id))
    .map(p => ({ p, x: Math.min(...my.map(q => dst(p, q))) }))
    .sort((a, b) => a.x - b.x)
    .map(x => x.p);
};
function claimEnemy(i, pid) {
  const d = G.dip[i];
  if (!d || d.vas) return false;
  d.clms = d.clms || [];
  const c = claimCost(i),
    tg = pid != null ? P(pid) : claimable(i)[0];
  if (!tg || tg.owner !== i || d.clms.includes(tg.id) || d.clms.length >= CLAIM_MAX || (G.f[0].coh || 0) < c) return false;
  G.f[0].coh -= c;
  d.clms.push(tg.id);
  addMem(i, `Reclamaste su sistema ${tg.name}`, -12, -3);
  log(`Reclamas ${tg.name}, de ${emp(i)}: es motivo de guerra y podrás exigirlo en la paz.`, 'g', tg.id);
  return true;
}
/* tratado t: base 'bla' (cada uno devuelve lo ocupado) o 'quo' (cada uno se lo queda), ask[] sistemas reclamados que exiges,
   rep 'win' (cobras) o 'pay' (pagas) y vas (vasallaje) */
const peaceRepCr = i => Math.round(140 + G.turn * 2);
const askable = i => (G.dip[i].clms || []).map(P).filter(p => p && p.owner === i);
function peaceCost(i, t) {
  const cb = warOf(i).by === 0 ? warOf(i).cb : 'def',
    mine = occBy(0, i),
    his = occBy(i, 0),
    cl = G.dip[i].clms || [],
    all = G.planets.filter(p => p.owner === i),
    tot = all.reduce((a, p) => a + plVal(p), 0) || 1;
  let c = 12;
  if (t.base === 'bla' || t.vas) c += his.length * 10 - (t.vas ? 0 : mine.length * 8);
  else for (const p of mine) c += cl.includes(p.id) ? 1 : cb === 'sin' ? 6 : 3;
  if (t.base !== 'bla' && !t.vas) c -= his.length * 4;
  if (!t.vas)
    for (const id of t.ask || []) {
      const p = P(id);
      if (p && p.owner === i && !(t.base === 'bla' && p.occ && p.occ.f === 0)) c += (18 + (60 * plVal(p)) / tot) * (cb === 'rec' ? 0.7 : 1);
    }
  if (t.vas) c += (cb === 'sub' ? 22 : 36) + 10 * vassals().length;
  if (t.rep === 'win') c += 14;
  if (t.rep === 'pay') c -= 18;
  return Math.round(c);
}
// solo se somete quien ha perdido la guerra (marcador) o no tiene nada que hacer contra tu flota
const PEACE_T = 4,
  VAS_WS = 30,
  vasBeat = i => warScore(i) >= VAS_WS || ratio(i) <= 0.15;
function peaceWhy(i, t) {
  const d = G.dip[i];
  if (d.state !== 'war') return 'no hay guerra';
  if (G.turn - d.since < (t.vas ? 6 : PEACE_T)) return 'la guerra acaba de empezar';
  if (t.rep === 'pay' && G.f[0].cr < peaceRepCr(i)) return 'te faltan créditos';
  if ((t.ask || []).length >= G.planets.filter(p => p.owner === i).length && !t.vas) return 'no entregarán todos sus sistemas';
  if (t.vas && !vasBeat(i)) return 'antes tienes que derrotarlos';
  return peaceWill(i) >= peaceCost(i, t) ? null : 'piden mejores condiciones';
}
function givePlanet(p, to) {
  if (to > 0 && p.owner === 0 && G.dip[to]?.rem?.mundo?.p === p.name) delete G.dip[to].rem.mundo;
  const was = mixP(p);
  Object.assign(p, {
    owner: to,
    def: 0,
    spec: null,
    terra: false,
    exc: null,
    mega: typeof megaLoot === 'function' ? megaLoot(p, to) : null,
    queue: [],
    lastShip: null,
    gb: null,
    occ: null,
    subj: null,
    riot: 0,
    gov: false,
    emb: null,
    mix: p.pop > 0 ? normMix(was, to) : null,
  });
  OWNV++;
  p.gar = garMax(p) * 0.5;
  const sa = staAt(p);
  if (sa && sa.owner >= 0) sa.owner = to;
}
function settleOcc(a, b, back) {
  for (const p of G.planets)
    if (p.occ && ((p.owner === a && p.occ.f === b) || (p.owner === b && p.occ.f === a))) {
      if (back && G.f[p.occ.f].alive) {
        const to = p.occ.f;
        givePlanet(p, to);
        if (to === 0) log(`Recuperas ${p.name} por el tratado de paz.`, 'g', p.id);
        else if (a === 0) log(`Devuelves ${p.name} a ${emp(to)}.`, '', p.id);
      } else p.occ = null;
    }
}
function makePeace(i, t = { base: 'quo' }) {
  const d = G.dip[i],
    kept = t.base === 'quo' && !t.vas ? occBy(0, i).length : 0;
  let extra = '';
  d.state = 'paz';
  d.since = G.turn;
  d.truce = G.turn + 15;
  d.op = Math.max(d.op, -20);
  d.war = null;
  settleOcc(0, i, t.base === 'bla' || t.vas);
  if (kept) extra += ` Conservas ${kept} ${kept > 1 ? 'planetas ocupados' : 'planeta ocupado'}.`;
  if (!t.vas)
    for (const id of t.ask || []) {
      const p = P(id);
      if (!p || p.owner !== i) continue;
      givePlanet(p, 0);
      addMem(i, `Cedieron ${p.name} en la paz`, -15, 0);
      extra += ` Te ceden ${p.name}.`;
      moment(`Obtienes ${p.name} en el tratado de paz con ${empA(i)}.`, 'g');
    }
  if (t.rep === 'win') {
    const cr = Math.min(peaceRepCr(i), Math.floor(G.f[i].cr + 80));
    G.f[i].cr = Math.max(0, G.f[i].cr - cr);
    G.f[0].cr += cr;
    G.f[0].cry = (G.f[0].cry || 0) + 12;
    addMem(i, `Paz con reparaciones (${cr} cr)`, -5, 2);
    extra += ` Cobras ${cr} cr y 12 cristal en reparaciones.`;
  }
  if (t.rep === 'pay') {
    const cr = Math.min(G.f[0].cr, peaceRepCr(i));
    G.f[0].cr -= cr;
    G.f[i].cr += cr;
    addMem(i, `Pagaste reparaciones de paz (${cr} cr)`, 10, 5);
    extra += ` Pagas ${cr} cr de indemnización.`;
  }
  if (t.vas) {
    makeVassal(i, 'peace');
    extra += ' Se convierte en tu estado vasallo.';
  } else if (!(t.ask || []).length && t.rep !== 'win') addMem(i, 'Tratado de paz firmado', 5, 4);
  d.clms = (d.clms || []).filter(id => P(id).owner === i);
  expelBorder(0, i);
  G.stats.peace = (G.stats.peace || 0) + 1;
  log(`Paz firmada con ${emp(i)}.${extra}`, 'g');
  moment(`Firmas la paz con ${empA(i)}.`, 'g');
  FH.peace(0, i);
}
// liga de los imperios libres contra el jugador (la forma federaciones.js)
const ligaFd = () => (G.feds || []).find(fd => fd.liga),
  ligaM = () => {
    const fd = ligaFd();
    return fd ? fd.m.filter(i => i) : [];
  },
  ligaName = () => {
    const fd = ligaFd();
    return fd ? tr(FEDT[fd.t].n + ' de {0}').replace('{0}', fd.s) : tr('Liga de los libres');
  };
const rendOk = i => G.f[i].alive && G.dip[i].state === 'war' && !isVas(i);
function offerPeace(i, t) {
  const d = G.dip[i];
  if (d.ask > G.turn) return false;
  if (peaceWhy(i, t)) {
    d.ask = G.turn + 3;
    log(`${EmpA(i)} ${vb(i, 'rechaza', 'rechazan')} tus condiciones de paz.`, 'r');
    return false;
  }
  makePeace(i, t);
  return true;
}
/* rendición: un imperio que ha perdido casi todo a manos de otro mucho más fuerte deja de luchar.
   f.pk es lo máximo que llegó a valer y f.pn sus planetas entonces, f.hit quién le quitó el último planeta y cuándo, y f.rendT el turno desde el que puede volver a ofrecérselo al jugador */
const REND_F = 0.45,
  REND_P = 2.5,
  empVal = o => G.planets.reduce((a, p) => a + (p.owner === o ? plVal(p) : 0), 0);
function annexEmp(i, w) {
  const ps = G.planets.filter(p => p.owner === i);
  for (const p of ps) {
    givePlanet(p, w);
    p.tm = (p.tm || []).concat({ s: -12, t: G.turn + 15 });
  }
  G.ships = G.ships.filter(s => s.owner !== i || s.fed || isSta(s));
  for (const s of G.ships) if (s.owner === i && isSta(s)) s.owner = w;
  G.f[i].alive = false;
  G.f[i].war = null;
  OWNV++;
}
function rendTo(i) {
  const f = G.f[i],
    v = empVal(i),
    pk = f.pk || 0,
    n = G.planets.filter(p => p.owner === i).length;
  if (!v || pk < 110 || (v >= pk * REND_F && n > f.pn * REND_F)) return -1;
  const h = f.hit;
  return h && G.turn - h.t <= 25 && G.f[h.o]?.alive && hostile(h.o, i) && power(h.o) >= REND_P * power(i) ? h.o : -1;
}
function stepRend() {
  for (const f of G.f) {
    if (!f.alive) continue;
    f.pk = Math.max(f.pk || 0, empVal(f.id));
    f.pn = Math.max(f.pn || 0, G.planets.filter(p => p.owner === f.id).length);
    if (!isBot(f.id) || isVas(f.id)) continue;
    const w = rendTo(f.id);
    if (w < 0) continue;
    if (!isBot(w)) {
      if ((f.rendT || 0) <= G.turn && !G.events.some(e => e.k === 'rend' && e.o === f.id)) {
        f.rendT = G.turn + 12;
        G.events.push({ k: 'rend', o: f.id });
      }
      continue;
    }
    const kn = f.id === 0 || w === 0 || G.dip[f.id]?.met || G.dip[w]?.met;
    annexEmp(f.id, w);
    if (kn) {
      log(`${EmpA(f.id)} se ${vb(f.id, 'rinde', 'rinden')} ante ${empA(w)}, que se ${vb(w, 'queda', 'quedan')} con todos sus mundos.`, 'r');
      moment(`${EmpA(f.id)} se ${vb(f.id, 'rinde', 'rinden')} ante ${empA(w)}.`, 'r');
    }
  }
}
// desgaste de cada imperio: sube en guerra y baja en paz; al llegar a 100 hay que buscar la paz
function stepWar() {
  stepRend();
  for (const p of G.planets)
    if (p.occ && (p.owner < 0 || !G.f[p.occ.f]?.alive || !hostile(p.owner, p.occ.f) || G.turn - p.occ.t >= OCC_T)) p.occ = null;
  for (const f of G.f) {
    if (!f.alive) continue;
    const w = warsOf(f.id);
    if (!w.length) {
      addWx(f.id, -2);
      continue;
    }
    addWx(f.id, (0.5 + 0.15 * (w.length - 1)) * wxMult(f.id, w));
    if (f.id === 0 && f.wx >= 100 && !G.events.some(e => e.k === 'agot')) {
      const i = w.filter(j => !isVas(j) && G.dip[j]?.met).sort((a, b) => warScore(a) - warScore(b))[0];
      if (i != null) G.events.push({ k: 'agot', o: i });
    }
  }
}
function declare(i) {
  const d = G.dip[i],
    cb = aiCB(i);
  d.state = 'war';
  d.trade = false;
  d.open = false;
  d.def = false;
  d.guar = false;
  d.ally = false;
  d.since = G.turn;
  startWar(i, i, cb);
  G.events.push({ k: 'war', o: i, cb });
  log(`${EmpA(i)} te ${vb(i, 'ha', 'han')} declarado la guerra.`, 'r');
  moment(`${EmpA(i)} te ${vb(i, 'declara', 'declaran')} la guerra.`, 'r');
  // aliados y pactos defensivos acuden en tu defensa
  for (const j of rivals()) {
    if (j === i || !G.f[j].alive) continue;
    const dj = G.dip[j],
      ad = getAid(j, i);
    if (dj && (dj.ally || dj.def) && dj.state === 'paz' && ad && ad.state !== 'war') {
      ad.state = 'war';
      ad.since = G.turn;
      ad.op = -50;
      addMem(j, `Acudió a tu defensa contra ${RC(i).n}`, 10, 10);
      log(
        `${EmpA(j)} ${vb(j, 'cumple', 'cumplen')} su pacto y ${vb(j, 'declara', 'declaran')} la guerra a ${emp(i)} para defenderte.`,
        'g',
      );
    }
  }
}
function playerDeclareWar(i, cb = 'sin', voted) {
  const d = G.dip[i];
  if (sameFed(0, i)) return false;
  {
    const fd = fedOf(0);
    if (fd && fd.laws.guerra !== 'lib' && !voted) return FH.ask(i, cb);
  }
  if (!canCB(i, cb)) cb = 'sin';
  const C = CB[cb];
  if (d.truce > G.turn) {
    globalTrust(-15, `Rompiste la tregua con ${RC(i).n}`);
    d.op = Math.max(-100, d.op - 20);
  }
  if (d.ally || d.def) globalTrust(-12, `Traicionaste tu pacto con ${RC(i).n}`);
  d.state = 'war';
  d.trade = false;
  d.open = false;
  d.def = false;
  d.guar = false;
  d.ally = false;
  d.since = G.turn;
  addMem(i, 'Les declaraste la guerra', -30, -15);
  startWar(i, 0, cb);
  G.f[0].coh -= C.coh;
  if (C.tr) globalTrust(C.tr, `Atacaste sin motivo a ${RC(i).n}`);
  for (let j = 1; j < G.f.length; j++) if (j !== i && G.dip[j] && G.dip[j].met) G.dip[j].op = Math.max(-100, G.dip[j].op + C.op);
  log(`Declaras la guerra a ${emp(i)}. Motivo: ${C.n}.`, 'r');
  moment(`Declaras la guerra a ${empA(i)}.`, 'r');
  // coalición defensiva: aliados de la IA atacada pueden intervenir
  for (const j of rivals()) {
    if (j === i || !G.f[j].alive) continue;
    const ad = getAid(i, j),
      dj = G.dip[j];
    if (ad && ad.state === 'ali' && dj && dj.met && dj.state === 'paz' && !dj.ally && !dj.def) {
      declare(j);
      log(`${EmpA(j)} ${vb(j, 'entra', 'entran')} en guerra para defender a su aliado ${emp(i)}.`, 'r');
    }
  }
  FH.war(0, i, cb);
  return true;
}
const tradeOk = i => !G.dip[i].emb && G.dip[i].op + (G.dip[i].trust || 0) * 0.4 >= 15;
const openOk = i => {
  const d = G.dip[i];
  return d && d.met && d.state === 'paz' && !d.open && !d.emb && d.op + (d.trust || 0) * 0.4 >= 18;
};
const defOk = i => {
  const d = G.dip[i];
  return d && d.met && d.state === 'paz' && !d.ally && !d.def && !d.emb && d.op + (d.trust || 0) * 0.5 >= 32;
};
const tribOk = i => ratio(i) <= 0.66;
const allyOk = i => {
  const d = G.dip[i];
  return d && d.met && d.state === 'paz' && !d.ally && !d.emb && d.op + (d.trust || 0) * 0.5 >= 60;
};
function toggleOpen(i) {
  const d = G.dip[i];
  if (!d || d.state !== 'paz') return false;
  if (d.open) {
    d.open = false;
    addMem(i, 'Cerraste tus fronteras', -8, -4);
    expelBorder(0, i);
    log(`Cierras fronteras con ${emp(i)}.`);
    return true;
  }
  if (!openOk(i)) {
    d.ask = G.turn + 3;
    log(`${EmpA(i)} ${vb(i, 'rechaza', 'rechazan')} abrir fronteras.`, 'r');
    return false;
  }
  d.open = true;
  addMem(i, 'Fronteras abiertas acordadas', 5, 4);
  log(`Acuerdo de fronteras abiertas con ${emp(i)}.`, 'g');
  return true;
}
function toggleDef(i) {
  const d = G.dip[i];
  if (!d || d.state !== 'paz') return false;
  if (d.def) {
    d.def = false;
    addMem(i, 'Rompiste el pacto defensivo', -18, -12);
    expelBorder(0, i);
    log(`Rompes el pacto defensivo con ${emp(i)}.`, 'r');
    return true;
  }
  if (!defOk(i)) {
    d.ask = G.turn + 3;
    log(`${EmpA(i)} ${vb(i, 'rechaza', 'rechazan')} el pacto defensivo.`, 'r');
    return false;
  }
  d.def = true;
  d.open = true;
  addMem(i, 'Pacto defensivo firmado', 10, 8);
  log(`Pacto defensivo firmado con ${emp(i)}: os defenderéis mutuamente y compartís paso por fronteras.`, 'g');
  moment(`Firmas un pacto defensivo con ${empA(i)}.`, 'g');
  return true;
}
function toggleGuar(i) {
  const d = G.dip[i];
  if (!d || d.state !== 'paz') return false;
  if (d.guar) {
    d.guar = false;
    addMem(i, 'Retiraste la garantía de independencia', -12, -8);
    log(`Retiras la garantía de independencia a ${emp(i)}.`, 'r');
    return true;
  }
  if (ratio(i) >= 1.15) {
    log(`${emp(i)} es demasiado fuerte para necesitar tu garantía.`, 'r');
    return false;
  }
  d.guar = true;
  addMem(i, 'Garantizaste su independencia', 12, 6);
  log(`Garantizas la independencia de ${emp(i)} (+12 opinión).`, 'g');
  return true;
}
function toggleEmb(i) {
  const d = G.dip[i];
  if (!d || d.state !== 'paz') return false;
  if (d.emb) {
    d.emb = false;
    addMem(i, 'Embargo comercial levantado', 10, 4);
    log(`Levantas el embargo comercial contra ${emp(i)}.`, 'g');
    return true;
  }
  d.emb = true;
  d.trade = false;
  d.open = false;
  d.def = false;
  d.ally = false;
  expelBorder(0, i);
  addMem(i, 'Impuesto embargo comercial', -20, -8);
  for (const j of rivals())
    if (j !== i && G.f[j].alive && G.dip[j] && G.dip[j].met && getAid(i, j) && getAid(i, j).state === 'war')
      addMem(j, `Sancionaste a su enemigo ${RC(i).n}`, 8, 3);
  log(`Impones un embargo comercial a ${emp(i)} (−15 cr/t a su economía).`, 'r');
  return true;
}
function makeAlly(i) {
  if (!allyOk(i)) return false;
  const d = G.dip[i];
  d.ally = true;
  d.trade = true;
  d.open = true;
  d.def = false;
  addMem(i, 'Alianza militar firmada', 10, 12);
  log(`Alianza militar firmada con ${emp(i)}: compartís sensores, fronteras (+15 cr/t) y defensa mutua.`, 'g');
  moment(`Formas una alianza militar con ${empA(i)}.`, 'g');
  return true;
}
function callAlly(i, foe) {
  const d = G.dip[i],
    ad = getAid(i, foe);
  if (!d || !d.ally || !ad || ad.state === 'war' || (G.f[0].coh || 0) < 30) return false;
  G.f[0].coh -= 30;
  ad.state = 'war';
  ad.since = G.turn;
  ad.op = -50;
  log(`${EmpA(i)} ${vb(i, 'responde', 'responden')} a tu llamada y ${vb(i, 'declara', 'declaran')} la guerra a ${emp(foe)}.`, 'g');
  moment(`${EmpA(i)} ${vb(i, 'entra', 'entran')} en guerra contra ${empA(foe)} a tu lado.`, 'g');
  return true;
}
