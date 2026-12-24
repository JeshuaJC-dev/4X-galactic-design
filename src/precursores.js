/* ---------- precursores: la historia oculta de la galaxia ----------
 En cada partida hay una sola civilización antigua (PREC). Se descubre con cuatro pistas y termina en su ruina.
 G.prec {k:civilización, n:pistas halladas (en los planetas pl), m:mundos vistos sin suerte, wait:turno en que se descifra la siguiente, at:planeta de la pista,
  site:planeta de la ruina, seen:has llegado, left:turnos de expedición, open:hallazgos publicados, sh:imperio socio, riv:ya se ha propuesto, out:'est'|'arm'|'sel', cd:turno en que el arma vuelve a estar lista}
 Solo para el jugador. logic/ y meta/ la llaman si existe: las pruebas que solo cargan esos dos archivos funcionan sin ella. */
const PRE_WAIT = [0, 6, 8, 10],
  PRE_FIRST = 26,
  PRE_CR = 120,
  PRE_T = 5,
  PRE_CD = 15,
  PRE_COH = 60;
const PRE_CH = ['Una huella imposible', 'Los símbolos hablan', 'Lo que salió mal', 'El último mapa'];
const PREC = {
  arq: {
    n: 'Los Arquitectos',
    col: '#f4c14e',
    rel: 'plano',
    s: 'Levantaron una ciudad que no sabía parar.',
    ch: [
      'En {p} hay una escalera que baja once kilómetros. Los peldaños están hechos para piernas que ya no existen.',
      'Los símbolos de {p} no son un texto, son un plano. Describe una ciudad sin bordes y una orden que se repite: sigue.',
      'En {p} hay ciudades enteras sin una sola cama. Las máquinas siguieron construyendo cuando ya no quedaba nadie a quien alojar.',
      'Una placa de {p} señala un punto de la carta estelar. Según el plano, allí la obra sigue en marcha.',
    ],
    site: 'La ruina ocupa medio cielo de {p}. Entre las torres se mueven luces: aún hay grúas trabajando.',
    fin: 'En el centro no hay trono ni tumba, solo la primera máquina. Sigue esperando a que alguien le diga qué construir.',
    est: 'Copias el plano. Te llevará siglos leerlo entero, pero los primeros capítulos bastan.',
    arm: {
      n: 'El Desmontaje',
      d: 'Desmonta un sistema enemigo: sus planetas pierden todas las defensas y la mitad de las fábricas, y tú ganas mineral.',
      r: 'La máquina aprende una palabra nueva: deshacer.',
    },
  },
  cor: {
    n: 'El Coro',
    col: '#b48cff',
    rel: 'voz',
    s: 'Miles de millones de voces que decidieron ser una.',
    ch: [
      'El viento de {p} atraviesa miles de columnas huecas y suena como una voz. Tus técnicos se sorprenden tarareándola.',
      'Las columnas de {p} son una partitura. Cada nota era una persona que aceptó unirse a las demás.',
      'En {p} nadie huyó ni luchó. Se sentaron todos a la vez y dejaron de hablar por separado.',
      'La última nota de {p} no se apaga, porque llega de otra parte. Ya sabes de dónde.',
    ],
    site: 'Las columnas de la ruina de {p} son más altas que una atmósfera. Cantan, y las radios de tus naves cantan con ellas.',
    fin: 'El Coro sigue ahí dentro, despierto. No pide nada. Solo deja un silencio en la melodía, del tamaño exacto de tu voz.',
    est: 'Escuchas sin responder. Tu pueblo aprende a ponerse de acuerdo un poco antes.',
    arm: {
      n: 'La Nota Única',
      d: 'Hace cantar a un sistema enemigo: sus planetas quedan en disturbios 8 turnos y su guarnición baja un 60 %.',
      r: 'Aprendes la nota que hace callar a todas las demás.',
    },
  },
  jar: {
    n: 'Los Jardineros',
    col: '#7be08f',
    rel: 'semillero',
    s: 'Sembraron la vida en la galaxia. También la podaban.',
    ch: [
      'En {p} crece un bosque en hileras perfectas. Alguien lo plantó hace cuatro millones de años y algo lo sigue regando.',
      'Los símbolos de {p} son un catálogo de semillas. Entre ellas reconoces la de tu propia especie.',
      'En {p} hay campos enteros arrancados de raíz. Los Jardineros también podaban, y en algunas ramas había ciudades.',
      'Una semilla de {p} se abre en tus manos y dibuja un mapa. El primer invernadero sigue cerrado por dentro.',
    ],
    site: 'Los anillos de la ruina de {p} guardan selvas enteras bajo el cristal. Desde fuera se ve llover.',
    fin: 'La última sala tiene dos estantes: uno con todo lo que sembraron y otro con todo lo que arrancaron. En los dos queda sitio.',
    est: 'Te llevas esquejes del primer estante. En una generación, tus mundos huelen distinto.',
    arm: {
      n: 'La Poda',
      d: 'Marchita un sistema enemigo: sus planetas pierden el 35 % de la población.',
      r: 'Abres el segundo estante. Las tijeras siguen afiladas.',
    },
  },
  vig: {
    n: 'Los Vigías',
    col: '#ff8a5c',
    rel: 'ojo',
    s: 'Miraban hacia fuera. Un día algo les devolvió la mirada.',
    ch: [
      'En {p} hay un ojo de piedra de veinte kilómetros. Mira hacia fuera de la galaxia y todavía enfoca.',
      'Los símbolos de {p} son un parte de guardia. Durante nueve mil años se repite la misma línea: sin novedad.',
      'El último parte de {p} es distinto. Vieron algo, apagaron todas las luces y esperaron que no los hubiera visto.',
      'El ojo de {p} gira por primera vez y señala una estrella. Allí está la torre de guardia, y sigue encendida.',
    ],
    site: 'La torre de {p} es una lente del tamaño de una luna. Gira despacio hasta encontrarte y se detiene.',
    fin: 'En la sala de guardia hay una silla vacía y un cuaderno abierto. La última página lleva la fecha de hoy.',
    est: 'Alguien tuyo ocupa la silla. Desde allí se ve todo, y se duerme peor.',
    arm: {
      n: 'La Mirada',
      d: 'Quema un sistema enemigo: sus naves pierden el 60 % del casco y sus planetas, tres cuartas partes de las defensas.',
      r: 'La lente deja de mirar y empieza a arder.',
    },
  },
};
// opciones de cada pista: [rótulo, efectos (FX), resultado, ¿se hace público?]
const PRE_OPT = [
  [
    ['Enviar a los lingüistas', { cr: -40, rp: 70 }, 'Traducen una sola palabra. Es un verbo.'],
    ['Vender las imágenes', { cr: 110 }, 'La cola da la vuelta al museo.', 1],
  ],
  [
    ['Publicar la traducción', { rp: 50, opall: 6 }, 'En toda la galaxia se habla de lo mismo.', 1],
    ['Guardarla bajo llave', { coh: 30 }, 'Solo la conocen doce personas. De momento.'],
  ],
  [
    ['Contar toda la verdad', { rp: 150, em: [-4, 10] }, 'Esa noche nadie apaga la luz.', 1],
    ['Quitar las últimas páginas', { coh: 40 }, 'El informe oficial tiene once páginas. El original tenía doce.'],
  ],
  [
    ['Compartir el mapa', { opall: 10, coh: 15 }, 'Nadie va solo a un sitio así.', 1],
    ['Borrar las coordenadas', { rp: 90 }, 'Ya solo quedan en tu cabeza y en una nave.'],
  ],
];
Object.assign(RELICS, {
  plano: { n: 'Plano Infinito', col: '#f4c14e', d: '+20 % fábricas y −10 % coste de naves.', b: { fac: 0.2, ship: 0.1 } },
  voz: { n: 'Voz del Coro', col: '#b48cff', d: '+8 de estabilidad y +4 cohesión/turno.', b: { stab: 8, coh: 4 } },
  semillero: { n: 'Primer Semillero', col: '#7be08f', d: '+20 % crecimiento y +10 % población máxima.', b: { grow: 0.2, pop: 0.1 } },
  ojo: { n: 'Ojo de los Vigías', col: '#ff8a5c', d: '+40 % sensores y +25 % defensas planetarias.', b: { scan: 0.4, def: 0.25 } },
  sello: {
    n: 'Sello de la Ruina',
    col: '#9fe6ff',
    d: '+6 de estabilidad. La Crisis Galáctica llega con menos naves y las repone más despacio.',
    b: { stab: 6 },
  },
});
const preOn = () => !!G && !isTuto() && !isBot(0);
const preH = s => {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
function precOf() {
  if (!preOn()) return null;
  if (!G.prec)
    G.prec = {
      k: Object.keys(PREC)[(preH((G.opt.seed || 'x') + '|prec') * 4) | 0],
      n: 0,
      m: 0,
      wait: 0,
      at: null,
      site: null,
      seen: false,
      left: null,
      open: 0,
      sh: null,
      riv: false,
      out: null,
      cd: 0,
    };
  return G.prec;
}
// pista marcada: los exploradores en automático van primero a por ella
const precGoal = () => {
  const pr = precOf();
  return pr && pr.n < 4 ? pr.at : null;
};
const precC = () => PREC[precOf().k];
const preHere = pid => G.ships.some(s => s.owner === 0 && s.at === pid && !isSta(s));
const preGo = p => {
  const h = capitalOf(0);
  return h && canEnter(0, p) && !!sysRoute(h.sys, p.sys, 0);
};
// planeta para la pista n (o la ruina, n=4): cada vez más lejos de casa, al que puedas llegar y mejor si no tiene dueño
function prePick(n) {
  const h = capitalOf(0),
    pr = G.prec;
  if (!h) return null;
  const l = G.planets.filter(
    p => p.owner !== 0 && p.id !== pr.at && p.sys !== h.sys && !isGas(p) && preGo(p) && !G.ships.some(s => s.owner < 0 && s.at === p.id),
  );
  if (!l.length) return null;
  const free = l.filter(p => p.owner < 0),
    un = n < 4 ? free.filter(p => !G.visited[p.id]) : free,
    c = (un.length > 2 ? un : free.length ? free : l).sort((a, b) => dst(a, h) - dst(b, h) || a.id - b.id),
    f = 0.12 + 0.13 * n + 0.2 * preH(G.opt.seed + '|prec|' + n);
  return c[Math.min(c.length - 1, (c.length * f) | 0)].id;
}
// una pista encontrada en el planeta p
function preClue(p) {
  const pr = precOf();
  if (!pr || pr.n >= 4) return false;
  pr.n++;
  (pr.pl = pr.pl || []).push(p.id);
  pr.at = null;
  pr.wait = G.turn + (PRE_WAIT[pr.n] || 4);
  G.events.push({ k: 'pre_' + pr.n, p: p.id });
  log(`Hallazgo precursor en ${p.name}: ${PRE_CH[pr.n - 1].toLowerCase()}.`, 'g', p.id);
  return true;
}
// al llegar a un mundo sin visitar: la primera pista puede estar en cualquiera (true = no hay otra anomalía)
function precArrive(p) {
  const pr = precOf();
  if (!pr || pr.n || isGas(p) || p.owner >= 0 || G.turn < 4) return false;
  if (Math.random() > 0.1 + 0.07 * pr.m) {
    pr.m++;
    return false;
  }
  return preClue(p);
}
// una excavación arqueológica siempre da una pista
const precDig = p => {
  const pr = precOf();
  return !!pr && pr.n < 4 && preClue(p);
};
function precStep() {
  const pr = precOf();
  if (!pr || pr.out) return;
  const C = PREC[pr.k];
  if (pr.n === 0) {
    if (G.turn >= PRE_FIRST) {
      const p = pickOf(G.planets.filter(p => p.owner === 0 && !p.gb));
      if (p) preClue(p);
    }
    return;
  }
  if (pr.n < 4) {
    if (pr.at == null) {
      if (G.turn < pr.wait) return;
      pr.at = prePick(pr.n);
      // rodeado de fronteras cerradas: la pista acaba apareciendo en casa
      if (pr.at == null) {
        const p = G.turn >= pr.wait + 8 ? pickOf(G.planets.filter(p => p.owner === 0 && !p.gb)) : null;
        if (p) preClue(p);
        return;
      }
      seen(P(pr.at));
      log(`Los símbolos de ${tr(C.n)} apuntan a ${P(pr.at).name}: envía una nave.`, 'g', pr.at);
      pushNotif('sci', 'star', 'Pista precursora', P(pr.at).name, { p: pr.at });
    }
    const p = P(pr.at);
    if (preHere(p.id) || p.owner === 0) preClue(p);
    else if (!preGo(p)) pr.at = null;
    return;
  }
  if (pr.site == null) {
    if (G.turn < pr.wait) return;
    pr.site = prePick(4) ?? capitalOf(0)?.id ?? null;
    if (pr.site == null) return;
    const p = P(pr.site);
    seen(p);
    OWNV++;
    log(`Aparece la ruina de ${tr(C.n)} en ${p.name}.`, 'g', p.id);
    moment(`Localizas la ruina de los precursores en ${p.name}.`, 'g');
    pushNotif('sci', 'star', 'La ruina precursora', p.name, { p: p.id });
    if (typeof addFx === 'function') addFx('pulse', p.x, p.y, C.col);
    return;
  }
  const p = P(pr.site);
  // un vecino que también tiene el mapa propone entrar juntos
  if (!pr.riv && G.turn >= pr.wait + 3) {
    const l = metAI().filter(i => G.dip[i].state === 'paz' && !isVas(i));
    if (l.length && Math.random() < 0.2 + 0.12 * pr.open) {
      pr.riv = true;
      G.events.push({ k: 'pre_socio', o: l.sort((a, b) => G.dip[b].op - G.dip[a].op)[0], p: p.id });
    }
  }
  if (pr.left != null) {
    if (!preHere(p.id)) {
      if (!pr.stop) {
        pr.stop = true;
        log(`La expedición de ${p.name} espera: hace falta una nave en órbita.`, 'r', p.id);
      }
      return;
    }
    pr.stop = false;
    if (--pr.left <= 0) {
      pr.left = 0;
      if (!G.events.some(e => e.k === 'pre_final')) G.events.push({ k: 'pre_final', p: p.id });
    }
    return;
  }
  if (!pr.seen && preHere(p.id)) {
    pr.seen = true;
    G.events.push({ k: 'pre_sitio', p: p.id });
  }
}
const preCanGo = () => {
  const pr = precOf();
  return !!pr && pr.site != null && pr.left == null && !pr.out && preHere(pr.site) && G.f[0].cr >= PRE_CR;
};
function preSend() {
  if (!preCanGo()) return false;
  const pr = G.prec;
  G.f[0].cr -= PRE_CR;
  pr.left = PRE_T;
  pr.seen = true;
  log(`La expedición entra en la ruina de ${P(pr.site).name}.`, 'g', pr.site);
  return true;
}
function preEnd(out) {
  const pr = G.prec,
    C = PREC[pr.k];
  pr.out = out;
  pr.left = null;
  if (out === 'est') {
    grantRelic(0, C.rel);
    G.f[0].rp += 200;
    if (pr.sh != null && G.f[pr.sh].alive) {
      grantRelic(pr.sh);
      addMem(pr.sh, 'Compartisteis la ruina precursora', 15, 10);
    }
    moment(`Estudias la ruina de los precursores: ${RELICS[C.rel].n}.`, 'g');
    return C.est;
  }
  if (out === 'arm') {
    for (const i of metAI()) opAdd(i, -12 - 4 * pr.open);
    if (pr.sh != null && G.f[pr.sh].alive) addMem(pr.sh, 'Convertiste la ruina en un arma', -30, -25);
    pr.cd = G.turn + 3;
    moment(`Conviertes la ruina de los precursores en un arma: ${C.arm.n}.`, 'r');
    return C.arm.r;
  }
  grantRelic(0, 'sello');
  G.f[0].coh = (G.f[0].coh || 0) + 80;
  for (const i of metAI()) opAdd(i, 12);
  moment('Sellas la ruina de los precursores para siempre.', 'g');
  return 'La puerta se cierra sin ruido. Los símbolos se apagan uno a uno, como si dieran las gracias.';
}
/* el arma: un disparo sobre un sistema enemigo en guerra */
const preTargets = () => {
  const o = new Map();
  for (const p of G.planets)
    if (p.owner > 0 && G.known[p.id] && hostile(0, p.owner)) {
      const e = o.get(p.sys) || { s: p.sys, o: p.owner, n: 0, pop: 0 };
      e.n++;
      e.pop += p.pop;
      o.set(p.sys, e);
    }
  return [...o.values()].sort((a, b) => b.pop - a.pop);
};
function preFireWhy() {
  const pr = precOf();
  if (!pr || pr.out !== 'arm') return 'No tienes el arma';
  if (pr.cd > G.turn) return `Lista en ${pr.cd - G.turn} t`;
  if ((G.f[0].coh || 0) < PRE_COH) return `Requiere ${PRE_COH} de cohesión`;
  return '';
}
function preFire(sid) {
  const S = G.sys[sid];
  if (!S || preFireWhy()) return false;
  const pr = G.prec,
    C = PREC[pr.k],
    ps = S.pl.map(P).filter(p => p.owner > 0 && hostile(0, p.owner));
  if (!ps.length) return false;
  const o = ps[0].owner;
  let ore = 0;
  for (const p of ps) {
    if (pr.k === 'arq') {
      p.def = 0;
      const n = Math.floor(p.fac / 2);
      p.fac -= n;
      ore += 60 + n * 8;
    } else if (pr.k === 'cor') {
      p.riot = Math.max(p.riot || 0, G.turn + 8);
      if (p.gar != null) p.gar = Math.round(p.gar * 0.4);
    } else if (pr.k === 'jar') p.pop = Math.max(5, p.pop * 0.65);
    else p.def = Math.floor(p.def * 0.25);
  }
  if (pr.k === 'vig')
    for (const s of G.ships) if (s.owner > 0 && hostile(0, s.owner) && s.at != null && P(s.at).sys === sid) s.hp = Math.max(1, s.hp * 0.4);
  const h = capitalOf(0);
  if (ore && h) h.ore += ore;
  G.f[0].coh -= PRE_COH;
  pr.cd = G.turn + PRE_CD;
  addWx(o, 12);
  for (const i of metAI()) opAdd(i, i === o ? -20 : -10);
  log(`${tr(C.arm.n)} alcanza el sistema ${S.name}.`, 'g', ps[0].id);
  moment(`Usas el arma de los precursores contra ${empA(o)}.`, 'r');
  if (typeof addFx === 'function') for (const p of ps) addFx('pulse', p.x, p.y, C.col);
  return true;
}
/* sucesos */
const preT = s => c => sucTxt(s(PREC[(G.prec || {}).k] || PREC.arq), c);
PRE_CH.forEach((t, i) => {
  EV['pre_' + (i + 1)] = {
    prec: 1,
    t,
    d: preT(C => C.ch[i]),
    o: PRE_OPT[i].map((o, j) => ({
      l: o[0],
      h: fxTxt(o[1]),
      ok: () => fxOk(o[1]) || j === 1,
      f: c => {
        applyFx(o[1], c);
        if (o[3]) G.prec.open++;
        return o[2];
      },
    })),
  };
});
EV.pre_sitio = {
  prec: 1,
  t: 'La ruina precursora',
  d: preT(C => C.site),
  o: [
    {
      l: 'Enviar la expedición',
      h: `${sg(-PRE_CR)} créditos · ${PRE_T} turnos con una nave en órbita`,
      ok: preCanGo,
      f: () => (preSend() ? 'Se encienden los focos. La puerta era lo de menos.' : 'Hace falta una nave en órbita.'),
    },
    {
      l: 'Esperar en órbita',
      h: 'Podrás enviarla cuando quieras desde el Diario',
      f: () => 'La ruina ha esperado millones de años. Puede esperar un poco más.',
    },
  ],
};
EV.pre_socio = {
  art: 'dip',
  t: 'Dos copias del mismo mapa',
  d: c => sucTxt('{o} ha llegado a la misma conclusión que tú. Proponen entrar juntos, y no suena del todo a pregunta.', c),
  o: [
    {
      l: 'Entrar juntos',
      h: '+20 de su opinión · si estudiáis la ruina, también ganarán una reliquia',
      f: c => {
        G.prec.sh = c.o;
        opAdd(c.o, 20);
        return 'Sus científicos traen linternas mejores que las tuyas.';
      },
    },
    {
      l: 'Comprar su silencio',
      h: '−150 créditos · +5 de su opinión',
      ok: () => G.f[0].cr >= 150,
      f: c => {
        G.f[0].cr -= 150;
        opAdd(c.o, 5);
        return 'El mapa se pierde en un archivo. El archivo también.';
      },
    },
    {
      l: 'Negarlo todo',
      h: '−18 de su opinión · +25 de cohesión',
      f: c => {
        opAdd(c.o, -18);
        G.f[0].coh = (G.f[0].coh || 0) + 25;
        return '«¿Qué ruina?», respondes. Nadie se ríe.';
      },
    },
  ],
};
EV.pre_final = {
  prec: 1,
  t: 'El corazón de la ruina',
  d: preT(C => C.fin),
  o: [
    {
      l: 'Estudiarla',
      h: () => {
        const r = RELICS[precC().rel];
        return `${tr('Reliquia')}: ${tr(r.n)} · ${tr(r.d)} · ${tr('+200 de investigación')}`;
      },
      f: () => preEnd('est'),
    },
    {
      l: 'Convertirla en arma',
      h: () => {
        const a = precC().arm;
        return `${tr(a.n)} · ${tr(a.d)} · ${tr('todos desconfiarán de ti')}`;
      },
      f: () => preEnd('arm'),
    },
    {
      l: 'Sellarla para siempre',
      h: () =>
        `${tr('Reliquia')}: ${tr(RELICS.sello.n)} · ${tr(RELICS.sello.d)} · ${tr('+80 de cohesión')} · ${tr('+12 de opinión con todos')}`,
      f: () => preEnd('sel'),
    },
  ],
};
