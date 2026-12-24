const LAWS = {
  desarme: {
    n: 'Tratado de Desarme',
    d: 'Los cruceros, destructores y acorazados cuestan +30 % más.',
    fav: ['diplomatico', 'mercader', 'cientifico'],
    opp: ['agresivo', 'expansionista'],
  },
  ciencia: {
    n: 'Red Científica Común',
    d: '+15 % investigación para imperios en paz con la mayoría.',
    fav: ['cientifico', 'diplomatico'],
    opp: ['agresivo'],
  },
  librecom: {
    n: 'Libre Comercio Galáctico',
    d: 'Los acuerdos comerciales dan +25 cr/turno y +10 % ingresos globales.',
    fav: ['mercader', 'diplomatico'],
    opp: ['agresivo'],
  },
  ecologia: {
    n: 'Protección Planetaria',
    d: 'Terraformación −30 % más barata y +10 % crecimiento en toda la galaxia.',
    fav: ['diplomatico', 'expansionista'],
    opp: ['agresivo'],
  },
  defensa: {
    n: 'Pacto de Defensa Mutua',
    d: '+25 % fuerza a las defensas planetarias en toda la galaxia.',
    fav: ['diplomatico', 'mercader', 'cientifico'],
    opp: ['agresivo'],
  },
  carrera: {
    n: 'Movilización Galáctica',
    d: '−15 % coste de naves de guerra y +10 % ataque, pero −10 % ingresos.',
    fav: ['agresivo', 'expansionista'],
    opp: ['diplomatico', 'mercader'],
  },
};
function dipWeight(o) {
  if (o < 0 || !G.f[o] || !G.f[o].alive) return 0;
  const s = score(o);
  return Math.max(1, Math.round((s.pl * 1.2 + s.pop + s.sci * 1.1 + s.fl * 1.3 + G.f[o].cr / 120) * (hasRelic(o, 'corona') ? 1.25 : 1)));
}
function councilTally(v) {
  const r = { yes: 0, no: 0, abs: 0 };
  for (const f of G.f) {
    if (!f.alive) continue;
    const ch = isVas(f.id) && v.votes[0] != null ? v.votes[0] : v.votes[f.id];
    if (ch === 'yes') r.yes += dipWeight(f.id);
    else if (ch === 'no') r.no += dipWeight(f.id);
    else r.abs += dipWeight(f.id);
  }
  return r;
}
function voteCouncil(ch) {
  const v = G.council && G.council.vote;
  if (!v) return false;
  v.votes[0] = ch;
  return true;
}
function stepCouncil() {
  if (!G.council) G.council = { founded: false, laws: [], vote: null, next: 20 };
  const aliveRiv = rivals().filter(i => G.f[i].alive),
    metRiv = aliveRiv.filter(i => G.dip && G.dip[i] && G.dip[i].met);
  if (!G.council.founded) {
    if (aliveRiv.length >= 1 && (metRiv.length >= Math.min(2, aliveRiv.length) || (G.turn >= 18 && metRiv.length >= 1))) {
      G.council.founded = true;
      G.council.next = G.turn + 4;
      log('Se funda el Consejo Galáctico: pronto comenzarán las votaciones de leyes comunes.', 'g');
      moment('Se funda el Consejo Galáctico.', 'g');
    }
    return;
  }
  const c = G.council;
  if (c.vote) {
    if (--c.vote.left <= 0) {
      const v = c.vote,
        t = councilTally(v),
        pass = t.yes > t.no,
        L = LAWS[v.law];
      if (pass) {
        if (v.repeal) c.laws = c.laws.filter(x => x !== v.law);
        else if (!c.laws.includes(v.law)) c.laws.push(v.law);
        const msg = v.repeal
          ? `El Consejo Galáctico deroga «${L.n}» (${t.yes} vs ${t.no}).`
          : `El Consejo Galáctico aprueba «${L.n}» (${t.yes} vs ${t.no}).`;
        log(msg, v.votes[0] === 'no' ? 'r' : 'g');
        moment(msg, v.votes[0] === 'no' ? 'r' : 'g');
      } else log(`El Consejo Galáctico rechaza ${v.repeal ? 'derogar ' : ''}«${L.n}» (${t.yes} vs ${t.no}).`);
      c.vote = null;
      c.next = G.turn + 14;
    }
    return;
  }
  if (G.turn >= c.next && aliveRiv.length >= 1) {
    const ks = Object.keys(LAWS),
      inact = ks.filter(k => !c.laws.includes(k));
    let law,
      repeal = false;
    if (c.laws.length >= 2 && (!inact.length || Math.random() < 0.28)) {
      law = c.laws[(Math.random() * c.laws.length) | 0];
      repeal = true;
    } else if (inact.length) {
      law = inact[(Math.random() * inact.length) | 0];
    } else return;
    const L = LAWS[law],
      votes = { 0: null };
    for (const i of aliveRiv) {
      const pe = RC(i).pers;
      let ch = L.fav.includes(pe) ? 'yes' : L.opp.includes(pe) ? 'no' : Math.random() < 0.5 ? 'yes' : 'abs';
      if (repeal) ch = ch === 'yes' ? 'no' : ch === 'no' ? 'yes' : 'abs';
      votes[i] = ch;
    }
    c.vote = { law, repeal, left: 4, votes };
    pushNotif('dip', 'flag', 'Sesión del Consejo', `${repeal ? 'Derogar' : 'Aprobar'} «${L.n}» · ${c.vote.left} t`, {
      v: 'dip',
      dtab: 'con',
    });
    log(`Consejo Galáctico: se vota ${repeal ? 'derogar ' : ''}«${L.n}» (${c.vote.left} turnos para votar).`, 'g');
  }
}
