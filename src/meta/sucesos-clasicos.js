/* ---------- events with decisions ---------- */
const randTech = pre => {
  const ks = Object.keys(TECH).filter(k => TL(0, k) < MAXL);
  if (!ks.length) {
    G.f[0].rp += 100;
    return pre + ' +100 de investigación.';
  }
  const k = ks[(Math.random() * ks.length) | 0];
  grantScienceLevel(0, k);
  return `${pre} ${TECH[k].n} sube al nivel ${TL(0, k)}.`;
};
const hurt = (s, f) => {
  if (s) s.hp = Math.max(1, s.hp - s.mhp * f);
};
function electTxt(w) {
  if (!w) return 'Las elecciones se anulan.';
  const t = `${w.n} (${ETHICS[w.k].n}) gana las elecciones con el ${w.p} % de los votos.`;
  if (G.f[0].gov.ruler) moment(w.re ? `${w.n} renueva su mandato.` : `${w.n} gana las elecciones.`, 'g');
  return w.re ? t + ' Renueva su mandato.' : t;
}
const homeP = () => G.planets.filter(p => p.owner === 0).sort((a, b) => b.pop - a.pop)[0];
const metAI = () => rivals().filter(i => G.dip[i].met && G.f[i].alive);
const armed = c => c.s && T[c.s.type].atk > 0;
const anomRp = n => {
  const v = Math.round(n * (hasDoc(0, 'dis3') ? 1.35 : 1));
  G.f[0].rp += v;
  return v;
};
const addFeat = (p, k) => {
  if (p && PFEATS[k] && !(p.feats || []).includes(k)) {
    if (!p.feats) p.feats = [];
    p.feats.push(k);
  }
};
const LEG_FEATS = new Set(['viltrum', 'nightcity', 'paradis', 'arrakis', 'vegeta', 'cadia', 'pandora', 'ciudadela']);
// partidas anteriores a la 0.9.15: los nombres guardados en naves, almirantes y planetas pasan a los propios
const LEG_REN = {
  'Escuadra Caelita': 'Escuadra Viltrumita',
  'Corvan Drae': 'Omni-Man',
  Caelis: 'Viltrum',
  'Escuadrón Kade Ruptor': 'Escuadrón Adam Smasher',
  'Kade Ruptor': 'Adam Smasher',
  'Escuadrón Nyx Calder': 'Escuadrón Weak Kingsley',
  'Nyx Calder': 'Weak Kingsley',
  'Puerto Neón': 'Night City',
  'Flota de Colosos': 'Flota de Titanes',
  'Ilan Rhode': 'Eren Jaeger',
  'Vanguardia de Ostren': 'Cuerpo de Exploración',
  'Sera Kolt': 'Capitán Levi',
  Ostren: 'Paradis',
  'Cápsula Kharun': 'Cápsula Saiyajin',
  Rhazek: 'Vegeta',
  'Luna Prisma': 'Estrella Kyber',
  'Oberon Krast': 'Gran Moff Tarkin',
  'Bram Ivar': 'Jefe Maestro',
  'Guardia de Korvath I': 'Guardia de Cadia I',
  'Guardia de Korvath II': 'Guardia de Cadia II',
  'Odran Vesk': 'Castellan Creed',
  Korvath: 'Cadia',
  Sahrim: 'Arrakis',
  Lumbria: 'Pandora',
  'El Ágora': 'La Ciudadela',
  Gravón: 'Vegeta',
  'Escuadrón Cromo': 'Escuadrón Ciberpunk',
};
function legRename() {
  const ks = Object.keys(LEG_REN).sort((a, b) => b.length - a.length),
    re = new RegExp(ks.join('|'), 'g'),
    q = t => (typeof t === 'string' ? t.replace(re, k => LEG_REN[k]) : t);
  for (const s of G.ships) {
    if (Object.hasOwn(LEG_REN, s.name)) s.name = LEG_REN[s.name];
    if (s.adm && Object.hasOwn(LEG_REN, s.adm.n)) s.adm.n = LEG_REN[s.adm.n];
  }
  for (const p of G.planets) if (Object.hasOwn(LEG_REN, p.name)) p.name = LEG_REN[p.name];
  for (const l of [...(G.log || []), ...(G.moments || [])]) l.m = q(l.m);
}
const renameLeg = (p, n) => {
  if (p && n && !G.planets.some(q => q !== p && q.name === n)) p.name = n;
  if (p && typeof addFx === 'function') addFx('pulse', p.x, p.y, '#f4c14e');
};
function addLegendShip(type, p, name, admN, admT, xp = 3) {
  const tg = p || homeP();
  if (!tg) return null;
  const s = addShip(0, type, tg);
  if (name) s.name = name;
  if (admN) s.adm = { n: admN, t: admT || 'ofe', v: xp };
  s.xp = xp;
  return s;
}
const EV = {
  ruinas: {
    t: 'Ruinas precursoras',
    d: c =>
      `Bajo el polvo de ${c.p.name} yacen las ruinas de una civilización extinta. En su centro, una cámara sellada emite un zumbido grave.`,
    o: [
      {
        l: 'Estudiarlas con calma',
        h: '+50 de investigación',
        f: () => {
          const v = anomRp(50);
          return `Tus arqueólogos catalogan cientos de inscripciones. +${v} de investigación.`;
        },
      },
      {
        l: 'Forzar la cámara sellada',
        h: 'Arriesgado: puede darte una tecnología rara o dañar tu nave',
        f: c => {
          if (Math.random() < 0.55) {
            const rt = grantRareTech(0);
            if (rt) {
              moment(`Tecnología rara en ${c.p.name}: ${RTECH[rt].n}.`, 'g');
              return `Dentro hay un archivo intacto. ¡Descubres la tecnología rara «${RTECH[rt].n}» (${RTECH[rt].d})!`;
            }
            return randTech('Dentro hay un archivo intacto.');
          }
          hurt(c.s, 0.6);
          G.f[0].rp += 10;
          return 'Un sistema de defensa se activa y daña tu nave. Solo recuperas fragmentos: +10 de investigación.';
        },
      },
    ],
  },
  pecio: {
    t: 'Pecio a la deriva',
    d: c => `Un viejo buque de guerra sin tripulación orbita ${c.p.name}. El casco parece casi entero.`,
    o: [
      {
        l: 'Desguazarlo',
        h: '+130 créditos',
        f: () => {
          G.f[0].cr += 130;
          return 'Vendes las piezas por 130 créditos.';
        },
      },
      {
        l: 'Intentar repararlo',
        h: '70 %: consigues una fragata gratis',
        f: c => {
          if (Math.random() < 0.7) {
            const s = addShip(0, 'fra', c.p);
            s.name = 'Fragata rescatada ' + s.id;
            return 'Tus ingenieros reactivan el reactor. ¡Una fragata se une a tu flota!';
          }
          hurt(c.s, 0.5);
          return 'El reactor estalla durante la reparación y daña tu nave.';
        },
      },
    ],
  },
  veta: {
    t: 'Veta colosal',
    d: c => `El núcleo de ${c.p.name} es extraordinariamente rico en metales pesados.`,
    o: [
      {
        l: 'Registrarla para una futura colonia',
        h: '+1.500 de mineral en la veta',
        f: c => {
          c.p.dOre += 1500;
          c.p.ore += 100;
          return `La veta de ${c.p.name} crece en 1.500 de mineral. Colonízalo para explotarla.`;
        },
      },
      {
        l: 'Vender los derechos de extracción',
        h: '+200 créditos',
        f: () => {
          G.f[0].cr += 200;
          return 'Un consorcio minero paga 200 créditos por los derechos.';
        },
      },
    ],
  },
  deuterio: {
    t: 'Océano de deuterio',
    d: c => `Bajo la corteza de ${c.p.name} se extiende un mar de deuterio, muy codiciado por la industria.`,
    o: [
      {
        l: 'Cartografiar el yacimiento',
        h: '+600 de mineral en la veta',
        f: c => {
          c.p.dOre += 600;
          return 'El yacimiento queda registrado para el futuro.';
        },
      },
      {
        l: 'Vender los derechos de extracción',
        h: '+150 créditos',
        f: () => {
          G.f[0].cr += 150;
          return 'Una compañía minera paga 150 créditos por los derechos.';
        },
      },
    ],
  },
  biosfera: {
    t: 'Biosfera singular',
    d: c => `La vida microbiana de ${c.p.name} sintetiza proteínas que nadie había visto.`,
    o: [
      {
        l: 'Tomar muestras',
        h: '+45 de investigación',
        f: () => {
          G.f[0].rp += 45;
          return 'Las muestras llegan intactas al laboratorio. +45 de investigación.';
        },
      },
      {
        l: 'Llevar los microbios a tu mundo natal',
        h: '60 %: gran avance biológico · 40 %: una plaga',
        f: () => {
          const h = homeP();
          if (Math.random() < 0.6) {
            if (TL(0, 'bio') < MAXL) {
              grantScienceLevel(0, 'bio');
              return `Los microbios mejoran tus cultivos. Biología sube al nivel ${TL(0, 'bio')}.`;
            }
            G.f[0].rp += 100;
            return '+100 de investigación.';
          }
          if (h) h.pop *= 0.85;
          return `Una plaga se extiende por ${h ? h.name : 'tu mundo'}: pierdes el 15 % de la población.`;
        },
      },
    ],
  },
  baliza: {
    t: 'Baliza silenciosa',
    d: c => `Una baliza antigua en ${c.p.name} emite un mapa estelar y, de fondo, una señal que se repite.`,
    o: [
      {
        l: 'Descifrar el mapa',
        h: 'Revela los planetas cercanos',
        f: c => {
          let n = 0;
          for (const q of G.planets)
            if (dst(q, c.p) < 320 && !G.known[q.id]) {
              seen(q);
              n++;
            }
          return `${n} planeta(s) cartografiado(s).`;
        },
      },
      {
        l: 'Responder a la señal',
        h: '50 %: revela toda la galaxia',
        f: () => {
          if (Math.random() < 0.5) {
            for (const q of G.planets) if (!G.known[q.id]) seen(q);
            return 'La red de balizas te devuelve un mapa completo de la galaxia.';
          }
          return 'La baliza se apaga. Nadie responde.';
        },
      },
    ],
  },
  cristales: {
    t: 'Cristales resonantes',
    d: c => `Los cristales de ${c.p.name} vibran en una frecuencia que tus físicos no esperaban.`,
    o: [
      { l: 'Estudiarlos', h: '+1 nivel en una rama al azar', f: () => randTech('Los cristales revelan una nueva física.') },
      {
        l: 'Venderlos a coleccionistas',
        h: '+220 créditos',
        f: () => {
          G.f[0].cr += 220;
          return 'Los coleccionistas pagan 220 créditos.';
        },
      },
    ],
  },
  criatura: {
    t: 'Criatura del vacío',
    d: c => `Una criatura colosal duerme en la órbita de ${c.p.name}. Su piel brilla con minerales incrustados.`,
    o: [
      {
        l: 'Observarla',
        h: '+60 de investigación',
        f: () => {
          G.f[0].rp += 60;
          return 'Registras su ciclo de sueño. +60 de investigación.';
        },
      },
      {
        l: 'Atacarla',
        h: 'Requiere nave armada · 50 %: botín de 180 créditos · 50 %: pierdes la nave',
        ok: armed,
        f: c => {
          if (Math.random() < 0.5) {
            G.f[0].cr += 180;
            return 'La criatura huye herida y deja atrás minerales por valor de 180 créditos.';
          }
          if (c.s) c.s.hp = 0;
          G.ships = G.ships.filter(s => s.hp > 0);
          return 'La criatura despierta y destruye tu nave.';
        },
      },
      { l: 'Alejarse en silencio', h: 'Sin riesgos', f: () => 'Tu nave se aleja sin despertarla.' },
    ],
  },
  colonia: {
    t: 'Colonia perdida',
    d: c => `Descendientes de una antigua nave colonia sobreviven en ${c.p.name}. Piden protección.`,
    o: [
      {
        l: 'Incorporarlos a tu imperio',
        h: `El planeta pasa a ser tuyo con 25k habitantes`,
        f: c => {
          if (c.p.owner >= 0 || isGas(c.p)) return 'Otro imperio se te ha adelantado.';
          Object.assign(c.p, { owner: 0, pop: 25, tax: 10, spec: null, terra: false });
          return `${c.p.name} se une a tu imperio.`;
        },
      },
      {
        l: 'Llevarlos a tu mundo natal',
        h: '+25k de población',
        f: () => {
          const h = homeP();
          if (h) h.pop += 25;
          return 'Los colonos se instalan en tu mundo natal.';
        },
      },
    ],
  },
  jardin: {
    t: 'Mundo jardín',
    d: c => `El clima de ${c.p.name} responde a sus visitantes: unas máquinas antiguas regulan la atmósfera.`,
    o: [
      {
        l: 'Ajustarlo a tu especie',
        h: 'El planeta pasa a tener tu temperatura ideal',
        f: c => {
          c.p.temp = RC(0).temp;
          syncType(c.p);
          return `${c.p.name} pasa a ${c.p.temp}° (${PTYPES[c.p.ptype].n.toLowerCase()}): habitabilidad perfecta para tu especie.`;
        },
      },
      {
        l: 'Estudiar las máquinas',
        h: '+70 de investigación',
        f: () => {
          G.f[0].rp += 70;
          return '+70 de investigación.';
        },
      },
    ],
  },
  socorro: {
    t: 'Señal de socorro',
    d: c => `Una nave civil averiada pide ayuda cerca de ${c.p.name}.`,
    o: [
      {
        l: 'Ayudarla',
        h: 'Cuesta 50 créditos',
        ok: () => G.f[0].cr >= 50,
        f: () => {
          G.f[0].cr -= 50;
          const m = metAI();
          if (m.length) {
            const i = m[(Math.random() * m.length) | 0];
            G.dip[i].op += 15;
            return `Era una nave de ${emp(i)}. Te lo agradecen: su opinión de ti mejora.`;
          }
          G.f[0].rp += 80;
          return 'Los supervivientes comparten sus datos de navegación. +80 de investigación.';
        },
      },
      { l: 'Ignorarla', h: 'Sin coste', f: () => 'La señal se apaga poco después.' },
    ],
  },
  /* empire events */
  huelga: {
    t: 'Huelga minera',
    d: c => `Los mineros de ${c.p.name} se niegan a trabajar por los bajos salarios.`,
    o: [
      {
        l: 'Subir los salarios',
        h: 'Cuesta 60 créditos',
        ok: () => G.f[0].cr >= 60,
        f: () => {
          G.f[0].cr -= 60;
          return 'La producción vuelve a la normalidad.';
        },
      },
      {
        l: 'Reprimir la huelga',
        h: 'Pierdes 3 minas y algo de población',
        f: c => {
          c.p.mines = Math.max(0, c.p.mines - 3);
          c.p.pop *= 0.95;
          return 'La huelga termina, pero con daños.';
        },
      },
    ],
  },
  academia: {
    t: 'Avance académico',
    d: c => `Un equipo de ${c.p.name} está cerca de un descubrimiento, pero necesita fondos.`,
    o: [
      {
        l: 'Financiarlo',
        h: '80 créditos → +130 de investigación',
        ok: () => G.f[0].cr >= 80,
        f: () => {
          G.f[0].cr -= 80;
          G.f[0].rp += 130;
          return 'El descubrimiento se confirma. +130 de investigación.';
        },
      },
      { l: 'Archivar el proyecto', h: 'Sin coste', f: () => 'El equipo vuelve a sus tareas.' },
    ],
  },
  refugiados: {
    t: 'Refugiados',
    d: c =>
      c.e?.sp != null
        ? `Una flota de refugiados de un mundo arrasado pide asilo en ${c.p.name}. Son ${SPR(c.e.sp).n}.`
        : `Una flota de refugiados de un mundo arrasado pide asilo en ${c.p.name}.`,
    o: [
      {
        l: 'Acogerlos',
        h: '+30k de población · cuesta 20 créditos',
        ok: () => G.f[0].cr >= 20,
        f: c => {
          G.f[0].cr -= 20;
          addPop(c.p, { [c.e?.sp ?? spKey(0)]: 1 }, 30);
          return `30.000 refugiados se instalan en ${c.p.name}.`;
        },
      },
      { l: 'Rechazarlos', h: 'Sin coste', f: () => 'La flota sigue su camino.' },
    ],
  },
  refug: {
    t: 'Refugiados de guerra',
    d: c =>
      `${c.e.from} ha caído y ${c.e.n}k de sus habitantes huyen de la guerra. Piden asilo en ${c.p.name}. La mayoría son ${SPR(c.e.sp).n}.`,
    o: [
      {
        l: 'Acogerlos',
        h: c => `+${c.e.n}k de población en ${c.p.name} · cuesta 20 créditos`,
        ok: () => G.f[0].cr >= 20,
        f: c => {
          G.f[0].cr -= 20;
          addPop(c.p, c.e.mx, c.e.n);
          if (G.f[c.e.src]?.alive) addMem(c.e.src, 'Acogiste a sus refugiados', 10);
          return `${c.e.n}k refugiados se instalan en ${c.p.name}.`;
        },
      },
      {
        l: 'Acogerlos como ciudadanos',
        h: 'Cuesta 40 créditos · su especie recibe la ciudadanía y mejora más la opinión de su imperio',
        ok: c => G.f[0].cr >= 40 && c.e.sp !== spKey(0) && canRight(0, 'ciu'),
        f: c => {
          G.f[0].cr -= 40;
          addPop(c.p, c.e.mx, c.e.n);
          setRight(0, c.e.sp, 'ciu', true);
          if (G.f[c.e.src]?.alive) addMem(c.e.src, 'Diste un hogar a sus refugiados', 18);
          return `${c.e.n}k refugiados empiezan una nueva vida en ${c.p.name}.`;
        },
      },
      {
        l: 'Cerrarles la puerta',
        h: c => (G.f[0].gov?.ethics?.xen ? 'Tus Xenófilos protestan: −15 de cohesión' : 'Sin coste'),
        f: () => {
          if (G.f[0].gov?.ethics?.xen) G.f[0].coh = Math.max(0, G.f[0].coh - 15);
          return 'La flota sigue su camino.';
        },
      },
    ],
  },
  meteorito: {
    t: 'Meteorito en ruta',
    d: c => `Un asteroide va a impactar en ${c.p.name}.`,
    o: [
      {
        l: 'Desviarlo',
        h: 'Cuesta 50 créditos',
        ok: () => G.f[0].cr >= 50,
        f: () => {
          G.f[0].cr -= 50;
          return 'Tus defensas desvían el asteroide.';
        },
      },
      {
        l: 'Dejar que impacte',
        h: '50 %: destrozos · 50 %: 250 de mineral',
        f: c => {
          if (Math.random() < 0.5) {
            c.p.ore += 250;
            return 'El impacto cae en una zona deshabitada y deja 250 de mineral.';
          }
          c.p.pop *= 0.85;
          c.p.mines = Math.max(0, c.p.mines - 2);
          return 'El impacto causa graves daños.';
        },
      },
    ],
  },
  boom: {
    t: 'Edad de oro',
    d: c => `La cultura florece en ${c.p.name}. Los ciudadanos quieren invertir su entusiasmo.`,
    o: [
      {
        l: 'En industria',
        h: '+5 fábricas',
        f: c => {
          c.p.fac += 5;
          return '+5 fábricas.';
        },
      },
      {
        l: 'En ciencia',
        h: '+5 laboratorios',
        f: c => {
          c.p.labs += 5;
          return '+5 laboratorios.';
        },
      },
    ],
  },
  contrabando: {
    t: 'Red de contrabando',
    d: c => `Descubres contrabandistas operando desde ${c.p.name}.`,
    o: [
      {
        l: 'Cobrarles un impuesto',
        h: '+120 créditos',
        f: () => {
          G.f[0].cr += 120;
          return 'Los contrabandistas pagan y siguen a lo suyo.';
        },
      },
      {
        l: 'Desmantelar la red',
        h: 'Cuesta 30 créditos · +40 de investigación',
        ok: () => G.f[0].cr >= 30,
        f: () => {
          G.f[0].cr -= 30;
          G.f[0].rp += 40;
          return 'Requisas su tecnología. +40 de investigación.';
        },
      },
    ],
  },
  revuelta: {
    t: 'Revuelta colonial',
    d: c =>
      `La inestabilidad en ${c.p.name} estalla en protestas masivas. Los líderes locales exigen bajar los impuestos y concesiones inmediatas.`,
    o: [
      {
        l: 'Conceder reformas y bajar impuestos',
        h: 'Cuesta 80 cr · impuestos al 6 % en el planeta y +25 cohesión',
        ok: () => G.f[0].cr >= 80,
        f: c => {
          G.f[0].cr -= 80;
          c.p.tax = 6;
          G.f[0].coh = (G.f[0].coh || 0) + 25;
          return `Bajas los impuestos de ${c.p.name} al 6 % y recuperas la calma (+25 cohesión).`;
        },
      },
      {
        l: 'Reprimir la revuelta',
        h: '−18 % población y −2 defensas · +100 cr en requisas',
        f: c => {
          c.p.pop = Math.max(10, c.p.pop * 0.82);
          c.p.def = Math.max(0, c.p.def - 2);
          G.f[0].cr += 100;
          return `El orden se impone por la fuerza en ${c.p.name}, pero con duras pérdidas.`;
        },
      },
    ],
  },
  heroe: {
    t: 'Héroe de guerra',
    d: c => `Tras la gran victoria en ${c.p.name}, una oficial destacada se gana la admiración de toda la flota.`,
    o: [
      {
        l: 'Ascenderla a almirante',
        h: 'Asigna gratis un almirante Ofensivo/Tenaz a una nave de guerra sin mando (o +100 cohesión)',
        f: c => {
          const sh = G.ships
            .filter(s => s.owner === 0 && T[s.type].atk > 0 && !T[s.type].fixed && !s.adm)
            .sort((a, b) => (b.at === c.p.id ? 1 : 0) - (a.at === c.p.id ? 1 : 0) || T[b.type].hp - T[a.type].hp)[0];
          if (sh) {
            const used = new Set(G.ships.filter(x => x.adm).map(x => x.adm.n)),
              nm = ADMN.find(x => !used.has(x)) || 'Comandante ' + G.nid,
              tr = Math.random() < 0.5 ? 'ofe' : 'ten';
            sh.adm = { n: nm, t: tr, v: 3 };
            sh.xp = Math.max(sh.xp || 0, 3);
            moment(`${nm} asciende a almirante tras la batalla de ${c.p.name}.`, 'g');
            return `${nm} (${ADMT[tr].n}) toma el mando a bordo de ${sh.name}.`;
          }
          G.f[0].coh = (G.f[0].coh || 0) + 100;
          return 'Toda tu flota ya tiene almirantes: su ejemplo suma +100 cohesión.';
        },
      },
      {
        l: 'Celebrar un desfile imperial',
        h: '+80 cohesión y +120 créditos',
        f: () => {
          G.f[0].coh = (G.f[0].coh || 0) + 80;
          G.f[0].cr += 120;
          return 'La moral del imperio se dispara: +80 cohesión y +120 créditos.';
        },
      },
    ],
  },
  desertores: {
    art: 'dip',
    t: c => `Desertores de ${emp(c.o)}`,
    d: c => `Un grupo de oficiales disidentes de ${emp(c.o)} ofrece entregarte sus claves de sensores y rutas de flota a cambio de asilo.`,
    o: [
      {
        l: 'Aceptar las claves',
        h: 'Cuesta 90 cr · revela sus planetas y flotas durante 10 turnos',
        ok: () => G.f[0].cr >= 90,
        f: c => {
          G.f[0].cr -= 90;
          G.dip[c.o].spy = Math.max(G.dip[c.o].spy || 0, G.turn + 10);
          updVis();
          return `Consigues acceso a las redes de ${emp(c.o)} durante 10 turnos.`;
        },
      },
      {
        l: 'Rechazar la oferta',
        h: '+35 cohesión',
        f: () => {
          G.f[0].coh = (G.f[0].coh || 0) + 35;
          return 'No confías en traidores: refuerzas tu contrainteligencia (+35 cohesión).';
        },
      },
    ],
  },
  /* diplomacy events */
  contact: {
    art: 'dip',
    t: c => `Primer contacto: ${emp(c.o)}`,
    d: c => `${RC(c.o).lead} (${RC(c.o).n}, ${PERS[RC(c.o).pers].n.toLowerCase()}) aparece en tus pantallas: «${RC(c.o).hi}»`,
    o: [
      {
        l: 'Saludo cordial',
        h: 'Mejora su opinión de ti',
        f: c => {
          G.dip[c.o].op += 15;
          return 'El primer contacto es amistoso.';
        },
      },
      {
        l: 'Mostrar fuerza',
        h: 'Empeora su opinión, pero no te exigirán tributos en un tiempo',
        f: c => {
          G.dip[c.o].op -= 10;
          G.dip[c.o].fear = G.turn + 25;
          return 'Toman nota de tu determinación.';
        },
      },
      { l: 'No responder', h: 'Sin efecto', f: () => 'Cortas la comunicación.' },
    ],
  },
  demand: {
    art: 'dip',
    t: c => `Exigencia de ${emp(c.o)}`,
    d: c => `${RC(c.o).lead}: «Vuestro imperio es débil. Entregadnos ${c.e.n} créditos o lo pagaréis caro.»`,
    o: [
      {
        l: 'Pagar',
        h: c => `Cuesta ${c.e.n} créditos`,
        ok: c => G.f[0].cr >= c.e.n,
        f: c => {
          G.f[0].cr -= c.e.n;
          G.f[c.o].cr += c.e.n;
          G.dip[c.o].op += 5;
          G.dip[c.o].fear = G.turn + 15;
          return 'Se dan por satisfechos. Por ahora.';
        },
      },
      {
        l: 'Negarse',
        h: 'Empeora mucho su opinión; pueden declararte la guerra',
        f: c => {
          const d = G.dip[c.o];
          d.op -= 25;
          if (PERS[RC(c.o).pers].base < 0 && ratio(c.o) > 1) {
            declare(c.o);
            G.events.splice(
              G.events.findIndex(e => e.k === 'war' && e.o === c.o),
              1,
            );
            return `${EmpA(c.o)} ${vb(c.o, 'responde', 'responden')} con la guerra.`;
          }
          return 'Se retiran entre amenazas.';
        },
      },
    ],
  },
  tradeoffer: {
    art: 'dip',
    t: c => `Propuesta de ${emp(c.o)}`,
    d: c => `${RC(c.o).lead} propone un acuerdo comercial: ambos imperios ganaríais 15 créditos por turno.`,
    o: [
      {
        l: 'Aceptar',
        h: '+15 créditos por turno y mejora su opinión',
        f: c => {
          G.dip[c.o].trade = true;
          G.dip[c.o].op += 5;
          G.stats.trades = (G.stats.trades || 0) + 1;
          return 'Acuerdo comercial firmado.';
        },
      },
      {
        l: 'Rechazar',
        h: 'Empeora un poco su opinión',
        f: c => {
          G.dip[c.o].op -= 5;
          return 'Rechazas la oferta.';
        },
      },
    ],
  },
  vasoffer: {
    art: 'dip',
    t: c => `Juramento de ${emp(c.o)}`,
    d: c => `${RC(c.o).lead}: «Vuestro poder no tiene rival en esta región. Os ofrecemos nuestra lealtad a cambio de vuestra protección.»`,
    o: [
      {
        l: 'Aceptar el vasallaje',
        h: c => `Te pagarán el ${Math.round(VAS_TRIB * 100)} % de sus ingresos (unos ${vasTrib(c.o)} cr/t) y lucharán en tus guerras`,
        f: c => {
          if (!G.f[c.o].alive || G.dip[c.o].state !== 'paz') return 'La oferta ya no es válida.';
          makeVassal(c.o, 'offer');
          return 'Un nuevo estado vasallo se une a tu imperio.';
        },
      },
      {
        l: 'Rechazar',
        h: 'Mejora un poco su opinión',
        f: c => {
          G.dip[c.o].op += 5;
          return 'Les aseguras que su independencia está a salvo.';
        },
      },
    ],
  },
  liga: {
    art: 'dip',
    t: 'Una liga contra ti',
    d: c =>
      `Con más de la mitad del poder de la galaxia en tus manos, los imperios libres han olvidado sus disputas y se han unido en «${ligaName()}». Si atacas a uno, lucharás contra todos.`,
    o: [
      {
        l: 'Aceptar el desafío',
        h: '+25 de cohesión · −10 de opinión con sus miembros',
        f: () => {
          G.f[0].coh += 25;
          for (const i of ligaM()) addMem(i, 'Te burlaste de su liga', -10, -4);
          return 'Que vengan. Tu pueblo cierra filas.';
        },
      },
      {
        l: 'Ofrecer garantías',
        h: 'Cuesta 40 de cohesión · tregua de 20 turnos y +12 de opinión con los miembros que estén en paz contigo',
        ok: () => (G.f[0].coh || 0) >= 40,
        f: () => {
          G.f[0].coh -= 40;
          for (const i of ligaM())
            if (G.dip[i].state === 'paz') {
              G.dip[i].truce = Math.max(G.dip[i].truce || 0, G.turn + 20);
              addMem(i, 'Diste garantías a su liga', 12, 6);
            }
          return 'Aceptan tu palabra. De momento.';
        },
      },
    ],
  },
  rend: {
    art: 'dip',
    t: c => `Rendición de ${emp(c.o)}`,
    d: c =>
      `${RC(c.o).lead}: «Hemos perdido casi todos nuestros mundos y ya no podemos defender los que quedan. Decidid qué será de nuestro pueblo.»`,
    o: [
      {
        l: 'Convertirlos en vasallos',
        h: c => `Conservas lo que ocupas · te pagarán el ${Math.round(VAS_TRIB * 100)} % de sus ingresos y lucharán en tus guerras`,
        ok: c => rendOk(c.o),
        f: c => {
          for (const p of occBy(0, c.o)) p.occ = null;
          makeVassal(c.o, 'peace');
          expelBorder(0, c.o);
          return 'Su líder jura lealtad ante tus almirantes.';
        },
      },
      {
        l: 'Anexionar sus mundos',
        h: c =>
          `Planetas que ganas: ${G.planets.filter(p => p.owner === c.o).length} · −12 de estabilidad en ellos durante 15 turnos · −12 de opinión con los demás imperios`,
        ok: c => rendOk(c.o),
        f: c => {
          annexEmp(c.o, 0);
          G.dip[c.o].state = 'paz';
          for (const i of rivals()) if (i !== c.o && G.f[i].alive && G.dip[i].met) addMem(i, 'Te anexionaste un imperio entero', -12, -4);
          moment(`${EmpA(c.o)} se ${vb(c.o, 'rinde', 'rinden')} y anexionas todos sus mundos.`, 'g');
          return 'Sus últimos mundos pasan a ser tuyos.';
        },
      },
      { l: 'Rechazar la rendición', h: 'La guerra continúa', f: () => 'La guerra continúa.' },
    ],
  },
  scioffer: {
    art: 'dip',
    t: c => `Propuesta de ${emp(c.o)}`,
    d: c => `${RC(c.o).lead} propone intercambiar datos científicos: ambos imperios ganaríais 80 de investigación.`,
    o: [
      {
        l: 'Aceptar',
        h: '+80 de investigación para ambos',
        f: c => {
          G.f[0].rp += 80;
          G.f[c.o].rp += 80;
          G.dip[c.o].op += 5;
          return 'Intercambio completado. +80 de investigación.';
        },
      },
      { l: 'Rechazar', h: 'Ellos no ganan nada', f: () => 'Rechazas la oferta.' },
    ],
  },
  eleccion: {
    art: 'dip',
    t: 'Elecciones generales',
    d: c =>
      `Tus ciudadanos eligen gobernante para los próximos 20 turnos. Cada candidato representa a una facción y, si gana, su prioridad recibe un bono mientras gobierne. Si cumples su demanda, su partido tendrá más fácil la reelección.`,
    o: [
      ...[0, 1, 2].map(i => ({
        l: c => (c.e.c[i] ? `Apoyar a ${c.e.c[i].n}` : 'Sin candidato'),
        h: c => (c.e.c[i] ? `${ETHICS[c.e.c[i].k].n} · ${c.e.c[i].v} % en las encuestas · campaña de 100 cr, +20 puntos en las urnas` : ''),
        ok: c => !!c.e.c[i] && G.f[0].cr >= 100,
        f: c => {
          G.f[0].cr -= 100;
          return electTxt(electRuler(0, c.e.c, i));
        },
      })),
      { l: 'Dejar que el pueblo decida', h: 'Sin coste', f: c => electTxt(electRuler(0, c.e.c, -1)) },
      {
        l: 'Suspender las elecciones',
        h: 'Pasas a Dictadura con 30 de opresión: sin facciones ni elecciones, pero con disturbios si la opresión crece',
        f: () => {
          setAuthority(0, 'dic');
          moment('Suspendes las elecciones y gobiernas por decreto.', 'r');
          return 'Las urnas se cierran. Ahora gobiernas por decreto.';
        },
      },
    ],
  },
  golpe: {
    art: 'dip',
    t: 'Golpe de Estado',
    d: 'La inestabilidad se ha prolongado demasiado. Un grupo de almirantes rodea la sede del gobierno y exige el poder.',
    o: [
      {
        l: 'Aceptar la Junta militar',
        h: 'Gobierna una Junta militar: +8 % ataque y +3 % defensas, −5 % impuestos y sin elecciones durante al menos 30 turnos',
        f: () => {
          setAuthority(0, 'jun');
          moment('Una Junta militar toma el poder.', 'r');
          return 'Los almirantes asumen el gobierno.';
        },
      },
      {
        l: 'Resistir',
        h: 'Cuesta 100 de cohesión y −10 de estabilidad durante 10 turnos',
        ok: () => G.f[0].coh >= 100,
        f: () => {
          G.f[0].coh -= 100;
          G.f[0].gov.resist = G.turn + 10;
          G.f[0].gov.unrest = 0;
          return 'Las tropas leales sofocan el golpe, pero el país queda herido.';
        },
      },
    ],
  },
  war: {
    art: 'dip',
    t: c => `${EmpA(c.o)} te ${vb(c.o, 'declara', 'declaran')} la guerra`,
    d: c => `${RC(c.o).lead}: «${RC(c.o).wq}» Sus naves de guerra atacarán tus planetas. Motivo: ${CB[c.e.cb || 'sin'].n}.`,
    o: [
      {
        l: 'Preparar las defensas',
        h: 'Refuerza tus planetas fronterizos y busca aliados en el panel de diplomacia',
        f: () => 'Tu imperio entra en guerra.',
      },
    ],
  },
  peaceoffer: {
    art: 'dip',
    t: c => `${EmpA(c.o)} ${vb(c.o, 'pide', 'piden')} la paz`,
    d: c => `${RC(c.o).lead}: «Esta guerra no nos conviene a ninguno. Propongo un alto el fuego.»`,
    o: [
      {
        l: 'Aceptar la paz',
        h: 'Tregua de 15 turnos. Cada uno conserva lo que ocupa.',
        f: c => {
          makePeace(c.o);
          return 'Las armas callan.';
        },
      },
      {
        l: 'Rechazar',
        h: 'La guerra continúa',
        f: c => {
          G.dip[c.o].op -= 10;
          return 'La guerra continúa.';
        },
      },
    ],
  },
  agot: {
    art: 'dip',
    t: 'Tu pueblo está agotado',
    d: c => `La guerra ha durado demasiado: tu desgaste ha llegado al máximo y las calles piden la paz con ${emp(c.o)}.`,
    o: [
      {
        l: 'Firmar un alto el fuego',
        h: 'Paz inmediata. Cada uno conserva lo que ocupa.',
        f: c => {
          if (G.dip[c.o].state === 'war') makePeace(c.o);
          G.f[0].wx = Math.min(G.f[0].wx || 0, 60);
          return 'Las armas callan y la gente sale a celebrarlo.';
        },
      },
      {
        l: 'Pedir un último esfuerzo',
        h: 'Cuesta 40 de cohesión · el desgaste baja a 75',
        ok: () => (G.f[0].coh || 0) >= 40,
        f: () => {
          G.f[0].coh -= 40;
          G.f[0].wx = 75;
          return 'Tu discurso convence, por ahora.';
        },
      },
      {
        l: 'Ignorar las protestas',
        h: 'Disturbios en hasta 3 planetas · el desgaste baja a 85',
        f: () => {
          G.f[0].wx = 85;
          for (const p of G.planets
            .filter(p => p.owner === 0 && p !== capitalOf(0))
            .sort((a, b) => stab(a) - stab(b))
            .slice(0, 3))
            p.riot = G.turn + 5;
          return 'Las protestas se convierten en disturbios.';
        },
      },
    ],
  },
  tri_trade: {
    art: 'dip',
    t: c => `Presión comercial de ${emp(c.o)}`,
    d: c =>
      `${RC(c.o).lead} protesta por tu comercio con su enemigo ${emp(c.e.foe)}: «No puedes financiar a quienes combaten contra nosotros y seguir llamándote socio.»`,
    o: [
      {
        l: 'Mantener neutralidad comercial',
        h: c => `−15 opinión con ${RC(c.o).n} · +8 opinión con ${RC(c.e.foe).n}`,
        f: c => {
          const f = c.e.foe;
          addMem(c.o, `Mantuviste comercio con su enemigo ${RC(f).n}`, -15, -4);
          addMem(f, 'Respetaste el comercio en guerra', 8, 4);
          return 'Mantienes ambos acuerdos. La tensión diplomática aumenta.';
        },
      },
      {
        l: c => `Romper comercio con ${RC(c.e.foe).n}`,
        h: c => `+18 opinión y +8 confianza con ${RC(c.o).n} · −25 opinión y −10 confianza con ${RC(c.e.foe).n}`,
        f: c => {
          const f = c.e.foe;
          G.dip[f].trade = false;
          addMem(c.o, `Cortaste comercio con ${RC(f).n}`, 18, 8);
          addMem(f, `Rompiste comercio por presión de ${RC(c.o).n}`, -25, -10);
          return `Cortas el comercio con ${emp(f)}. ${EmpA(c.o)} lo ${vb(c.o, 'celebra', 'celebran')}.`;
        },
      },
      {
        l: c => `Imponer embargo a ${RC(c.o).n}`,
        h: c => `Embargo contra ${RC(c.o).n} · +20 opinión con ${RC(c.e.foe).n}`,
        f: c => {
          toggleEmb(c.o);
          addMem(c.e.foe, `Embargaste a su enemigo ${RC(c.o).n}`, 20, 8);
          return `Impones un embargo comercial a ${emp(c.o)} en apoyo a ${emp(c.e.foe)}.`;
        },
      },
    ],
  },
  def_call: {
    art: 'dip',
    t: c => `Llamada defensiva de ${emp(c.o)}`,
    d: c =>
      `${NameOf(c.e.foe)} ${vb(c.e.foe, 'ha', 'han')} atacado a ${empA(c.o)}. ${RC(c.o).lead} invoca vuestro pacto y pide que entres en guerra a su lado.`,
    o: [
      {
        l: c => `Cumplir el pacto y declarar guerra a ${RC(c.e.foe).n}`,
        h: c => `Entras en guerra contra ${RC(c.e.foe).n} · +25 opinión y +15 confianza con ${RC(c.o).n}`,
        f: c => {
          const f = c.e.foe;
          G.dip[f].state = 'war';
          G.dip[f].trade = false;
          G.dip[f].open = false;
          G.dip[f].def = false;
          G.dip[f].ally = false;
          G.dip[f].since = G.turn;
          addMem(f, `Entraste en guerra por ${RC(c.o).n}`, -30, -5);
          addMem(c.o, 'Cumpliste el pacto defensivo', 25, 15);
          FH.join(c.o, f);
          moment(`Cumples tu pacto con ${empA(c.o)} y entras en guerra contra ${empA(f)}.`, 'g');
          return `Honras tu palabra y entras en guerra contra ${emp(f)}.`;
        },
      },
      {
        l: 'Abandonar el pacto',
        h: 'Rompes el acuerdo · −35 opinión, −20 confianza y −10 confianza global',
        f: c => {
          const d = G.dip[c.o];
          if (sameFed(0, c.o)) fedLeave(0);
          d.def = false;
          d.guar = false;
          d.ally = false;
          expelBorder(0, c.o);
          addMem(c.o, 'Nos abandonaste ante una invasión', -35, -20);
          globalTrust(-10, `Abandonaste a ${RC(c.o).n}`);
          return `Te niegas a intervenir. Tu reputación diplomática se resiente en toda la galaxia.`;
        },
      },
    ],
  },
  /* piratas */
  piratas: {
    t: 'Piratas en la frontera',
    d: c => `Corsarios sin bandera han levantado una base armada en ${c.p.name}. Asaltan rutas comerciales y colonias poco defendidas.`,
    o: [
      {
        l: 'Pagar peaje pirata',
        h: '120 créditos · 15 turnos de tregua con los piratas',
        ok: () => G.f[0].cr >= 120,
        f: () => {
          G.f[0].cr -= 120;
          G.pirates.truce = G.turn + 15;
          return 'Los corsarios aceptan el soborno y dejarán en paz tus mundos durante 15 turnos.';
        },
      },
      {
        l: 'Declarar caza libre',
        h: 'Destruye su base para cobrar un botín de 400 cr y 100 ciencia',
        f: c => `Localizas su guarida en ${c.p.name}. Envía una flota de guerra para arrasar la base pirata.`,
      },
    ],
  },
  /* cadenas de sucesos (3 pasos cada una) */
  ch_prec_1: {
    t: 'Señal precursora (I/III)',
    d: c => `Los sensores de ${c.p.name} captan un pulso armónico en tres frecuencias idénticas a las ruinas más antiguas de la galaxia.`,
    o: [
      {
        l: 'Decodificar la señal',
        h: 'La investigación tardará unos turnos (continúa la cadena)',
        f: () => {
          advChain(2, 5);
          return 'Tus criptógrafos aíslan la frecuencia portadora. Esperan triangular el origen en unos turnos.';
        },
      },
      {
        l: 'Vender la grabación',
        h: '+100 créditos · cierra la investigación',
        f: () => {
          G.f[0].cr += 100;
          endChain('prec');
          return 'Un consorcio académico paga 100 créditos por los datos.';
        },
      },
    ],
  },
  ch_prec_2: {
    t: 'Señal precursora (II/III)',
    d: c => `La triangulación apunta a una bóveda cuántica sellada en ${c.p.name}. Todavía emite energía.`,
    o: [
      {
        l: 'Financiar una expedición',
        h: 'Cuesta 80 créditos · abre la bóveda en unos turnos',
        ok: () => G.f[0].cr >= 80,
        f: c => {
          G.f[0].cr -= 80;
          seen(c.p);
          advChain(3, 5, c.p.id);
          return `El equipo zarpa hacia ${c.p.name}. En pocos turnos intentarán abrir la bóveda.`;
        },
      },
      {
        l: 'Recoger solo datos orbitales',
        h: '+90 de investigación · cierra la cadena',
        f: () => {
          G.f[0].rp += 90;
          endChain('prec');
          return 'Obtienes 90 de investigación sin arriesgar recursos.';
        },
      },
    ],
  },
  ch_prec_3: {
    t: 'La bóveda precursora (III/III)',
    d: c =>
      `Las puertas cuánticas de ${c.p.name} ceden al fin. Dentro aguardan tres reliquias intactas, pero el núcleo solo mantendrá energía para recuperar una.`,
    o: [
      {
        l: 'Archivo tecnológico',
        h: '+2 niveles de ciencia al azar',
        f: () => {
          endChain('prec');
          moment('Abres la bóveda precursora y recuperas su archivo científico.', 'g');
          return randTech('Primer hallazgo:') + ' ' + randTech('Segundo hallazgo:');
        },
      },
      {
        l: 'Astillero oculto',
        h: 'Ganas un Crucero precursor en tu mundo natal',
        f: () => {
          endChain('prec');
          const h = homeP();
          if (h) {
            const lv = { fis: Math.min(MAXL, TL(0, 'fis') + 2), ing: Math.min(MAXL, TL(0, 'ing') + 2) },
              m = st('cru', 0, lv).hp;
            const s = {
              id: G.nid++,
              owner: 0,
              type: 'cru',
              lv,
              x: h.x,
              y: h.y,
              at: h.id,
              dest: null,
              hp: m,
              mhp: m,
              cargo: { pop: 0, ore: 0 },
              name: 'Crucero precursor',
            };
            G.ships.push(s);
          }
          moment('Reactivas un Crucero precursor de la bóveda.', 'g');
          return 'Un Crucero de tecnología avanzada se incorpora a tu flota en tu mundo natal.';
        },
      },
      {
        l: 'Núcleo de riqueza',
        h: '+500 créditos y +500 mineral en tu mundo natal',
        f: () => {
          endChain('prec');
          G.f[0].cr += 500;
          const h = homeP();
          if (h) h.ore += 500;
          moment('Recuperas el tesoro mineral de la bóveda precursora.', 'g');
          return '+500 créditos y +500 de mineral almacenados en tu mundo natal.';
        },
      },
    ],
  },
  ch_merc_1: {
    t: 'Flotilla errante (I/III)',
    d: c => `Mercaderes nómadas sin bandera piden permiso para atracar en ${c.p.name} y abrir un mercado temporal.`,
    o: [
      {
        l: 'Conceder puerto franco',
        h: 'Podría abrir una gran ruta comercial (continúa la cadena)',
        f: () => {
          advChain(2, 6);
          return 'La flotilla atraca y promete regresar con una propuesta mayor.';
        },
      },
      {
        l: 'Cobrar arancel de paso',
        h: '+110 créditos · cierra la cadena',
        f: () => {
          G.f[0].cr += 110;
          endChain('merc');
          return 'Recaudas 110 créditos y los mercaderes siguen su viaje.';
        },
      },
    ],
  },
  ch_merc_2: {
    t: 'El mercado oculto (II/III)',
    d: c => `Los mercaderes regresan a ${c.p.name}: proponen financiar un convoy hacia un enclave libre de impuestos.`,
    o: [
      {
        l: 'Invertir en el convoy',
        h: 'Cuesta 120 créditos · gran recompensa en unos turnos',
        ok: () => G.f[0].cr >= 120,
        f: () => {
          G.f[0].cr -= 120;
          advChain(3, 6);
          return 'El convoy parte cargado de manufacturas. Pronto llegarán noticias.';
        },
      },
      {
        l: 'Comprar sus cartas estelares',
        h: 'Revela planetas cercanos y +60 créditos · cierra la cadena',
        f: () => {
          let n = 0;
          for (const q of G.planets)
            if (!G.known[q.id] && n < 10) {
              seen(q);
              n++;
            }
          G.f[0].cr += 60;
          endChain('merc');
          return `Recibes 60 créditos y cartas de ${n} planeta(s).`;
        },
      },
    ],
  },
  ch_merc_3: {
    t: 'Éxito del convoy (III/III)',
    d: c => `El convoy comercial vuelve triunfante a ${c.p.name} con las bodegas llenas y escolta armada.`,
    o: [
      {
        l: 'Cobrar dividendos e industria',
        h: '+480 créditos y +5 fábricas en tu mundo natal',
        f: () => {
          endChain('merc');
          G.f[0].cr += 480;
          const h = homeP();
          if (h) h.fac += 5;
          moment('Tu ruta comercial secreta genera una fortuna galáctica.', 'g');
          return '+480 créditos y +5 fábricas en tu mundo natal.';
        },
      },
      {
        l: 'Contratar su escolta',
        h: '+2 fragatas modernizadas en tu mundo natal',
        f: () => {
          endChain('merc');
          const h = homeP();
          if (h) {
            addShip(0, 'fra', h);
            addShip(0, 'fra', h);
          }
          moment('Contratas a la escolta veterana de la flotilla mercante.', 'g');
          return 'Dos fragatas con tu tecnología actual se unen a tu flota.';
        },
      },
    ],
  },
  ch_eco_1: {
    t: 'Ecos de la colmena (I/III)',
    d: c => `Una sonda biológica dormida aparece en órbita de ${c.p.name} con embriones de ecosistemas extintos.`,
    o: [
      {
        l: 'Despertar el archivo en cuarentena',
        h: 'Avance biológico en preparación (continúa la cadena)',
        f: () => {
          advChain(2, 6);
          return 'Tus biólogos inician el cultivo controlado en órbita.';
        },
      },
      {
        l: 'Desmantelarla por seguridad',
        h: '+70 de investigación · cierra la cadena',
        f: () => {
          G.f[0].rp += 70;
          endChain('eco');
          return 'Analizas su estructura sin riesgos. +70 de investigación.';
        },
      },
    ],
  },
  ch_eco_2: {
    t: 'Mutación adaptativa (II/III)',
    d: c => `Los ecosistemas de la sonda de ${c.p.name} sintetizan simbiontes capaces de adaptar colonias a climas hostiles.`,
    o: [
      {
        l: 'Completar el ensayo clínico',
        h: 'Cuesta 60 créditos · gran avance biológico',
        ok: () => G.f[0].cr >= 60,
        f: () => {
          G.f[0].cr -= 60;
          advChain(3, 5);
          return 'Los ensayos avanzan a gran ritmo en tus laboratorios.';
        },
      },
      {
        l: 'Compartir el hallazgo con un rival',
        h: '+20 de opinión con un imperio conocido · cierra la cadena',
        f: () => {
          endChain('eco');
          const m = metAI();
          if (m.length) {
            const i = m[(Math.random() * m.length) | 0];
            G.dip[i].op = Math.min(100, G.dip[i].op + 20);
            return `${EmpA(i)} ${vb(i, 'agradece', 'agradecen')} el gesto: su opinión sobre ti mejora mucho.`;
          }
          G.f[0].rp += 80;
          return 'Sin rivales conocidos, guardas el avance: +80 de investigación.';
        },
      },
    ],
  },
  ch_eco_3: {
    t: 'Salto bioingeniero (III/III)',
    d: c => `Los simbiontes de ${c.p.name} son totalmente estables. Tus científicos pueden aplicar el descubrimiento de dos formas.`,
    o: [
      {
        l: 'Salto evolutivo',
        h: '+1 nivel de Biología y +40k de población en tu mundo natal',
        f: () => {
          endChain('eco');
          if (TL(0, 'bio') < MAXL) grantScienceLevel(0, 'bio');
          else G.f[0].rp += 180;
          const h = homeP();
          if (h) h.pop += 40;
          moment('Culminas el salto bioingeniero de los ecos perdidos.', 'g');
          return `Biología alcanza el nivel ${TL(0, 'bio')} y tu mundo natal gana 40k habitantes.`;
        },
      },
      {
        l: 'Terraformación instantánea',
        h: 'Un planeta tuyo pasa a tu clima ideal y se purifica',
        f: () => {
          endChain('eco');
          const tg = G.planets
            .filter(p => p.owner === 0 && needsTerra(p, 0))
            .sort((a, b) => Math.abs(b.temp - RC(0).temp) - Math.abs(a.temp - RC(0).temp))[0];
          if (tg) {
            tg.temp = RC(0).temp;
            syncType(tg);
            tg.feats = (tg.feats || []).filter(k => k !== 'toxica');
            tg.terra = false;
            moment(`Terraformación bioingeniera instantánea en ${tg.name}.`, 'g');
            return `${tg.name} alcanza tu clima ideal (${tg.temp}°) al instante.`;
          }
          G.f[0].rp += 160;
          return 'Todas tus colonias ya son ideales: obtienes +160 de investigación.';
        },
      },
    ],
  },
  crisis: {
    t: () => `¡Crisis Galáctica: ${(CRISIS_TYPES[G.crisis && G.crisis.k] || CRISIS_TYPES.enjambre).n}!`,
    d: c => {
      const ct = CRISIS_TYPES[G.crisis && G.crisis.k] || CRISIS_TYPES.enjambre;
      return `Una fuerza apocalíptica —${ct.n}— ha irrumpido en ${c.p.name} y purgará cualquier mundo a su paso hasta que caiga su Nexo. ${ct.tip} Todos los imperios aparcan sus rencillas (+25 opinión).`;
    },
    o: [
      {
        l: 'Llamamiento a la unión galáctica',
        h: '+100 cohesión y +15 opinión adicional con imperios conocidos',
        f: () => {
          G.f[0].coh = (G.f[0].coh || 0) + 100;
          for (const i of metAI()) G.dip[i].op = Math.min(100, G.dip[i].op + 15);
          return 'La galaxia cierra filas ante la amenaza. +100 cohesión y +15 opinión.';
        },
      },
      {
        l: 'Protocolo de defensa de emergencia',
        h: '+200 créditos y +3 defensas en tu mundo natal',
        f: () => {
          G.f[0].cr += 200;
          const h = homeP();
          if (h) h.def += 3;
          return 'Refuerzas tu capital y liberas fondos bélicos: +200 créditos y +3 defensas.';
        },
      },
    ],
  },
  crisis_after: {
    art: 'cristales',
    t: 'Secuelas de la Crisis Galáctica',
    d: 'Con la destrucción del Nexo, la galaxia respira aliviada, pero el vacío de poder y los restos tecnológicos marcarán la nueva era. ¿Cómo liderará tu imperio el futuro?',
    o: [
      {
        l: 'Era de Reconstrucción',
        h: 'Secuela permanente: +15 % ingresos y +15 opinión con todos los imperios',
        f: () => {
          G.crisis.after = 'paz';
          for (const i of rivals()) if (G.f[i].alive && G.dip[i]) G.dip[i].op = Math.min(100, G.dip[i].op + 15);
          moment('Inauguras la Era de Reconstrucción tras la Crisis.', 'g');
          return 'Impulsas tratados de reconstrucción galáctica: +15 % ingresos permanentes y +15 opinión con todos.';
        },
      },
      {
        l: 'Hegemonía Bélica',
        h: 'Secuela permanente: +12 % ataque naval y −10 % coste de naves',
        f: () => {
          G.crisis.after = 'guerra';
          moment('Instauras una Hegemonía Bélica con la tecnología de la Crisis.', 'g');
          return 'Militarizas los restos del Nexo: +12 % ataque naval y −10 % coste de naves para el resto de la partida.';
        },
      },
    ],
  },
  /* mundos legendarios: anomalías únicas */
  arrakis: {
    t: 'Arrakis: el mundo de la Especia',
    d: c =>
      `Los sensores en ${c.p.name} detectan un desierto infinito recorrido por gusanos colosales y vetas de una especia que potencia la navegación y el comercio.`,
    o: [
      {
        l: 'Reclamar Arrakis',
        h: 'Añade «Dunas de Especia» (+35 % ingresos, +20 % minería), +30 cristal y fauna peligrosa',
        f: c => {
          addFeat(c.p, 'arrakis');
          addFeat(c.p, 'fauna');
          renameLeg(c.p, 'Arrakis');
          G.f[0].cry = (G.f[0].cry || 0) + 30;
          moment(`Descubres las Dunas de Especia en ${c.p.name}.`, 'g');
          return `${c.p.name} queda marcado como mundo de Especia (+30 cristal). Los gusanos protegen el desierto.`;
        },
      },
      {
        l: 'Comerciar con los Fremen',
        h: '+280 créditos y +120 de investigación',
        f: () => {
          G.f[0].cr += 280;
          G.f[0].rp += 120;
          return 'Los habitantes del desierto intercambian especia y cartas estelares: +280 créditos y +120 ciencia.';
        },
      },
    ],
  },
  vegeta: {
    t: 'Planeta Vegeta: gravedad ×10',
    d: c =>
      `En ${c.p.name} la gravedad multiplica por diez la estándar. Una casta de guerreros de élite entrena entre cráteres y ofrece unirse al imperio más fuerte.`,
    o: [
      {
        l: 'Reclutar una Cápsula Saiyajin',
        h: 'Nave única «Cápsula Saiyajin» con Vegeta (Ofensivo) y rasgo «Gravedad ×10»',
        f: c => {
          addFeat(c.p, 'vegeta');
          renameLeg(c.p, 'Vegeta');
          addLegendShip('sai', homeP(), 'Cápsula Saiyajin', 'Vegeta', 'ofe', 4);
          moment(`Reclutas una Cápsula Saiyajin liderada por Vegeta en ${c.p.name}.`, 'g');
          return 'Una Cápsula Saiyajin ultrarrápida bajo el mando de Vegeta se incorpora en tu mundo natal.';
        },
      },
      {
        l: 'Destruir su arsenal orbital',
        h: '+500 mineral en tu mundo natal y +220 créditos',
        f: () => {
          G.f[0].cr += 220;
          const h = homeP();
          if (h) h.ore += 500;
          return 'Desmantelas sus plataformas antes de que se vuelvan una amenaza: +500 mineral y +220 créditos.';
        },
      },
    ],
  },
  cadia: {
    t: 'Bastión de Cadia',
    d: c =>
      `Una fortaleza planetaria milenaria resiste en ${c.p.name} frente a las tormentas del vacío. Sus regimientos buscan un estandarte al que jurar lealtad.`,
    o: [
      {
        l: 'Mantener la línea en Cadia',
        h: 'Rasgo «Bastión de Cadia» (+60 % defensas); si está libre, se une con 30k pob. y +8 defensas',
        f: c => {
          addFeat(c.p, 'cadia');
          renameLeg(c.p, 'Cadia');
          if (c.p.owner < 0 && !isGas(c.p)) {
            Object.assign(c.p, { owner: 0, pop: 30, def: 8, tax: 10, spec: null, terra: false });
            moment('Cadia jura lealtad a tu imperio.', 'g');
            return `El planeta se rompió antes que la Guardia: ${c.p.name} se une a tu imperio con 8 defensas.`;
          }
          const h = homeP();
          if (h) h.def += 6;
          return `Fortificas el sector con doctrina cadiana: +6 defensas en ${h ? h.name : 'tu capital'}.`;
        },
      },
      {
        l: 'Evacuar a la Guardia',
        h: '+2 fragatas veteranas con Lord Castellan Creed en tu mundo natal',
        f: () => {
          const h = homeP();
          if (h) {
            addLegendShip('fra', h, 'Guardia de Cadia I', 'Castellan Creed', 'ten', 4);
            addLegendShip('fra', h, 'Guardia de Cadia II', null, null, 3);
          }
          return 'Dos fragatas veteranas al mando de Castellan Creed refuerzan tu capital.';
        },
      },
    ],
  },
  pandora: {
    t: 'Pandora: la red de Eywa',
    d: c => `La selva bioluminiscente de ${c.p.name} forma una red neuronal planetaria sobre un yacimiento colosal de cristal puro.`,
    o: [
      {
        l: 'Integrarse con Eywa',
        h: 'Rasgo «Red de Eywa» (+25 % ciencia, +20 % crecimiento), +140 ciencia y +40 cohesión',
        f: c => {
          addFeat(c.p, 'pandora');
          renameLeg(c.p, 'Pandora');
          G.f[0].rp += 140;
          G.f[0].coh = (G.f[0].coh || 0) + 40;
          moment(`Estableces vínculo con Eywa en ${c.p.name}.`, 'g');
          return `${c.p.name} florece en simbiosis con tu imperio: +140 ciencia y +40 cohesión.`;
        },
      },
      {
        l: 'Explotación minera total',
        h: '+75 cristal y +450 mineral en tu mundo natal',
        f: () => {
          G.f[0].cry = (G.f[0].cry || 0) + 75;
          const h = homeP();
          if (h) h.ore += 450;
          return 'Arrasas el subsuelo y extraes un botín inmenso: +75 cristal y +450 mineral.';
        },
      },
    ],
  },
  ciudadela: {
    t: 'La Ciudadela',
    d: c => `En órbita de ${c.p.name} flota una estación ancestral diseñada para reunir a las grandes especies de la galaxia.`,
    o: [
      {
        l: 'Establecer la sede diplomática',
        h: 'Rasgo «Enclave de la Ciudadela», +25 opinión con todos los rivales y +60 cohesión',
        f: c => {
          addFeat(c.p, 'ciudadela');
          renameLeg(c.p, 'La Ciudadela');
          G.f[0].coh = (G.f[0].coh || 0) + 60;
          for (const i of metAI()) G.dip[i].op = Math.min(100, G.dip[i].op + 25);
          moment('Reabres la Ciudadela para toda la galaxia.', 'g');
          return 'La galaxia reconoce tu liderazgo diplomático: +25 opinión general y +60 cohesión.';
        },
      },
      {
        l: 'Saquear las bóvedas protheanas',
        h: '+1 nivel de ciencia al azar y +300 créditos',
        f: () => {
          G.f[0].cr += 300;
          return randTech('Extraes archivos secretos y +300 créditos.');
        },
      },
    ],
  },
  /* cadenas legendarias de 3 pasos */
  ch_viltrum_1: {
    t: 'Ecos de Viltrum (I/III)',
    d: c =>
      `Las comunicaciones de ${c.p.name} captan a guerreros capaces de surcar el vacío sin nave espacial. Dicen pertenecer al Imperio Viltrumita.`,
    o: [
      {
        l: 'Enviar una delegación oficial',
        h: 'Inicia el contacto con Viltrum (continúa la cadena)',
        f: () => {
          advChain(2, 5);
          return 'Tus enviados acuerdan un encuentro orbital con el emisario viltrumita.';
        },
      },
      {
        l: 'Mantener silencio de radio',
        h: '+90 de investigación · cierra la cadena',
        f: () => {
          G.f[0].rp += 90;
          endChain('viltrum');
          return 'Estudias sus lecturas desde la distancia sin llamar su atención: +90 ciencia.';
        },
      },
    ],
  },
  ch_viltrum_2: {
    t: 'El emisario viltrumita (II/III)',
    d: c =>
      `Un único guerrero viltrumita desciende sobre ${c.p.name} sin escolta. Exige demostrar si tu imperio merece su alianza… o su conquista.`,
    o: [
      {
        l: 'Aceptar la prueba de fuerza',
        h: 'Cuesta 100 créditos · continúa hacia la alianza militar',
        ok: () => G.f[0].cr >= 100,
        f: () => {
          G.f[0].cr -= 100;
          advChain(3, 5);
          return 'Despliegas maniobras navales de fuego real. El emisario sonríe: volverá con los suyos.';
        },
      },
      {
        l: 'Recoger muestras biológicas en secreto',
        h: '+130 ciencia · cierra la cadena',
        f: () => {
          G.f[0].rp += 130;
          endChain('viltrum');
          return 'Tus médicos analizan su fisiología antes de que parta: +130 de investigación.';
        },
      },
    ],
  },
  ch_viltrum_3: {
    t: 'Legado de Viltrum (III/III)',
    d: c => `La vanguardia viltrumita llega a ${c.p.name}. Reconocen el poder de tu imperio y te ofrecen un pacto definitivo.`,
    o: [
      {
        l: 'Incorporar la Escuadra Viltrumita',
        h: 'Nave única «Escuadra Viltrumita» con Omni-Man (Ofensivo) y rasgo «Legado Viltrumita»',
        f: c => {
          endChain('viltrum');
          addFeat(c.p, 'viltrum');
          renameLeg(c.p, 'Viltrum');
          addLegendShip('vil', c.p, 'Escuadra Viltrumita', 'Omni-Man', 'ofe', 5);
          moment(`La Escuadra Viltrumita de Omni-Man se une a tu flota en ${c.p.name}.`, 'g');
          return `Omni-Man y la Escuadra Viltrumita entran en servicio en ${c.p.name}.`;
        },
      },
      {
        l: 'Secuenciar su genoma',
        h: '+2 niveles de ciencia al azar y +40k población',
        f: c => {
          endChain('viltrum');
          if (c.p) c.p.pop += 40;
          return randTech('Primer avance:') + ' ' + randTech('Segundo avance:');
        },
      },
      {
        l: 'Sellar el pacto comercial',
        h: '+420 créditos y +80 cohesión',
        f: () => {
          endChain('viltrum');
          G.f[0].cr += 420;
          G.f[0].coh = (G.f[0].coh || 0) + 80;
          return 'Aseguras la frontera sin ceder mando militar: +420 créditos y +80 cohesión.';
        },
      },
    ],
  },
  ch_cyber_1: {
    t: 'Luces de Night City (I/III)',
    d: c =>
      `Megacorporaciones tecnológicas han levantado torres de neón y clínicas de ciberimplantes en ${c.p.name}. La productividad se dispara, pero las calles arden.`,
    o: [
      {
        l: 'Permitir la zona franca corporativa',
        h: 'Rasgo «Metrópoli Cyberpunk» en el planeta (continúa la cadena)',
        f: c => {
          addFeat(c.p, 'nightcity');
          renameLeg(c.p, 'Night City');
          advChain(2, 5);
          return `${c.p.name} se transforma en una metrópoli cyberpunk de neón y cromo.`;
        },
      },
      {
        l: 'Imponer control estatal inmediato',
        h: '+120 créditos · cierra la cadena',
        f: () => {
          G.f[0].cr += 120;
          endChain('cyber');
          return 'Frenas la expansión corporativa y recaudas 120 créditos en sanciones.';
        },
      },
    ],
  },
  ch_cyber_2: {
    t: 'Guerra en la Red (II/III)',
    d: c =>
      `Las megacorporaciones de ${c.p.name} chocan con bandas de netrunners y mercenarios aumentados. Te ofrecen acceso a su proyecto militar más letal.`,
    o: [
      {
        l: 'Financiar el programa de mercenarios de élite',
        h: 'Cuesta 140 créditos · desbloquea a Adam Smasher o Weak Kingsley',
        ok: () => G.f[0].cr >= 140,
        f: () => {
          G.f[0].cr -= 140;
          advChain(3, 5);
          return 'Los laboratorios cibernéticos ensamblan implantes militares de grado orbital.';
        },
      },
      {
        l: 'Comprar los datos de los netrunners',
        h: '+150 ciencia · cierra la cadena',
        f: () => {
          G.f[0].rp += 150;
          endChain('cyber');
          return 'Obtienes algoritmos robados de las megacorps: +150 ciencia.';
        },
      },
    ],
  },
  ch_cyber_3: {
    t: 'Leyendas de Night City (III/III)',
    d: c =>
      `El escuadrón de asalto ciberpunk de ${c.p.name} está listo para desplegarse como tropa armada capaz de combatir y tomar planetas. Elige quién lo lidera.`,
    o: [
      {
        l: 'Contratar a Adam Smasher',
        h: '«Escuadrón Ciberpunk» (tropa armada) liderado por Adam Smasher (Ofensivo, Élite)',
        f: c => {
          endChain('cyber');
          addLegendShip('cyb', c.p, 'Escuadrón Adam Smasher', 'Adam Smasher', 'ofe', 8);
          moment(`Adam Smasher lidera tu Escuadrón Ciberpunk desde ${c.p.name}.`, 'g');
          return `Adam Smasher entra en servicio en ${c.p.name}: combate en órbita y asalta planetas.`;
        },
      },
      {
        l: 'Reclutar a Weak Kingsley',
        h: '«Escuadrón Ciberpunk» (tropa armada) con Weak Kingsley (Tenaz) y +150 ciencia',
        f: c => {
          endChain('cyber');
          G.f[0].rp += 150;
          addLegendShip('cyb', c.p, 'Escuadrón Weak Kingsley', 'Weak Kingsley', 'ten', 8);
          moment(`Weak Kingsley se une a tu flota ciberpunk en ${c.p.name}.`, 'g');
          return `Weak Kingsley toma el mando del escuadrón en ${c.p.name} y aporta +150 ciencia.`;
        },
      },
      {
        l: 'Nacionalizar las megacorps',
        h: '+650 créditos y +8 fábricas en el planeta',
        f: c => {
          endChain('cyber');
          G.f[0].cr += 650;
          if (c.p) c.p.fac += 8;
          return `Incautas las corporaciones de ${c.p.name}: +650 créditos y +8 fábricas.`;
        },
      },
    ],
  },
  ch_aot_1: {
    t: 'Las Murallas de Paradis (I/III)',
    d: c =>
      `En ${c.p.name} conviven una isla rodeada de murallas colosales y el imperio militar de Marley. Ambos bandos observan tus naves en el cielo.`,
    o: [
      {
        l: 'Establecer contacto con la isla y Marley',
        h: 'Rasgo «Murallas de Paradis» (+50 % defensas) · continúa la cadena',
        f: c => {
          addFeat(c.p, 'paradis');
          renameLeg(c.p, 'Paradis');
          advChain(2, 5);
          return `Las murallas de ${c.p.name} refuerzan el planeta mientras negocian contigo.`;
        },
      },
      {
        l: 'Mantener solo una base de observación',
        h: '+100 ciencia · cierra la cadena',
        f: () => {
          G.f[0].rp += 100;
          endChain('aot');
          return 'Catalogas su historia desde órbita sin intervenir: +100 ciencia.';
        },
      },
    ],
  },
  ch_aot_2: {
    t: 'El dilema de Marley (II/III)',
    d: c =>
      `Los generales marleyanos de ${c.p.name} ofrecen sus divisiones de choque si les entregas armamento orbital, mientras bajo las murallas despierta un poder titánico.`,
    o: [
      {
        l: 'Intervenir en el conflicto',
        h: 'Cuesta 120 créditos · decide el destino de Paradis y Marley',
        ok: () => G.f[0].cr >= 120,
        f: () => {
          G.f[0].cr -= 120;
          advChain(3, 5);
          return 'Tus asesores bajan a la superficie. El equilibrio del planeta está en tus manos.';
        },
      },
      {
        l: 'Vender suministros a ambos bandos',
        h: '+240 créditos · cierra la cadena',
        f: () => {
          G.f[0].cr += 240;
          endChain('aot');
          return 'Sacas beneficio comercial de la tregua armada: +240 créditos.';
        },
      },
    ],
  },
  ch_aot_3: {
    t: 'El Retumbar (III/III)',
    d: c =>
      `Llega la hora decisiva en ${c.p.name}. Puedes liberar la fuerza de los Titanes hacia las estrellas, aliarte con la élite táctica o sellar la paz.`,
    o: [
      {
        l: 'Despertar el Retumbar',
        h: '«Flota de Titanes» (tropa armada colosal) con Eren Jaeger · −15 opinión con rivales',
        f: c => {
          endChain('aot');
          addLegendShip('tit', c.p, 'Flota de Titanes', 'Eren Jaeger', 'ofe', 8);
          for (const i of metAI()) G.dip[i].op = Math.max(-100, G.dip[i].op - 15);
          moment(`Despiertas la Flota de Titanes en ${c.p.name}.`, 'g');
          return `La Flota de Titanes marcha bajo tus órdenes desde ${c.p.name}. La galaxia tiembla (−15 opinión).`;
        },
      },
      {
        l: 'Alianza táctica con Marley y la Legión',
        h: 'Crucero de élite con Capitán Levi, +2 transportes de tropas y +250 mineral',
        f: c => {
          endChain('aot');
          addLegendShip('cru', c.p, 'Cuerpo de Exploración', 'Capitán Levi', 'ofe', 8);
          addShip(0, 'tro', c.p);
          addShip(0, 'tro', c.p);
          c.p.ore += 250;
          moment(`El Capitán Levi y las tropas de Marley se suman a tu armada en ${c.p.name}.`, 'g');
          return `El Capitán Levi lidera tu nuevo crucero junto a 2 transportes de tropas y +250 mineral.`;
        },
      },
      {
        l: 'Pacto de paz tras las murallas',
        h: '+140 cohesión y +180 ciencia',
        f: () => {
          endChain('aot');
          G.f[0].coh = (G.f[0].coh || 0) + 140;
          G.f[0].rp += 180;
          return 'Pones fin a siglos de guerra en el planeta: +140 cohesión y +180 ciencia.';
        },
      },
    ],
  },
  ch_kyber_1: {
    t: 'Proyecto Estrella Kyber (I/III)',
    d: c =>
      `Tus ingenieros en ${c.p.name} hallan planos antiguos de una superarma esférica alimentada por una matriz de cristales resonantes.`,
    o: [
      {
        l: 'Autorizar el proyecto secreto',
        h: 'Inicia el desarrollo del reactor Kyber (continúa la cadena)',
        f: () => {
          advChain(2, 6);
          return 'Un astillero oculto comienza a calibrar las lentes de cristal.';
        },
      },
      {
        l: 'Destruir los planos',
        h: '+120 cohesión · cierra la cadena',
        f: () => {
          G.f[0].coh = (G.f[0].coh || 0) + 120;
          endChain('kyber');
          return 'Descartas un arma demasiado peligrosa y refuerzas la unidad imperial: +120 cohesión.';
        },
      },
    ],
  },
  ch_kyber_2: {
    t: 'Núcleo de Cristal (II/III)',
    d: c => `La lente de cristal en ${c.p.name} supera las pruebas de potencia. Falta ensamblar el casco orbital definitivo.`,
    o: [
      {
        l: 'Aprobar la fase final',
        h: 'Cuesta 150 créditos y 20 cristal · prepara la botadura',
        ok: () => G.f[0].cr >= 150 && (G.f[0].cry || 0) >= 20,
        f: () => {
          G.f[0].cr -= 150;
          G.f[0].cry -= 20;
          advChain(3, 6);
          return 'El casco esférico toma forma sobre el planeta.';
        },
      },
      {
        l: 'Aprovechar la investigación civil',
        h: '+180 ciencia · cierra la cadena',
        f: () => {
          G.f[0].rp += 180;
          endChain('kyber');
          return 'Conviertes las lentes en telescopios y reactores: +180 ciencia.';
        },
      },
    ],
  },
  ch_kyber_3: {
    t: 'La Estrella Kyber está operativa (III/III)',
    d: c => `La estación de combate más colosal jamás construida orbita ${c.p.name}. Solo falta la orden de activación.`,
    o: [
      {
        l: 'Botar la Estrella Kyber',
        h: 'Cuesta 400 cr y 35 cristal · nave colosal «Estrella Kyber» (850 casco, 125 ataque)',
        ok: () => G.f[0].cr >= 400 && (G.f[0].cry || 0) >= 35,
        f: c => {
          endChain('kyber');
          G.f[0].cr -= 400;
          G.f[0].cry -= 35;
          addLegendShip('kyb', c.p, 'Estrella Kyber', 'Gran Moff Tarkin', 'ofe', 8);
          moment(`Botas la Estrella Kyber en ${c.p.name}.`, 'g');
          return `La Estrella Kyber entra en servicio en ${c.p.name}. Ninguna defensa planetaria está a salvo.`;
        },
      },
      {
        l: 'Reconvertirla en generador estelar',
        h: '+600 créditos, +8 fábricas y +60 cristal',
        f: c => {
          endChain('kyber');
          G.f[0].cr += 600;
          G.f[0].cry = (G.f[0].cry || 0) + 60;
          if (c.p) c.p.fac += 8;
          return 'Desmontas el superláser y multiplicas tu industria: +600 cr, +8 fábricas y +60 cristal.';
        },
      },
    ],
  },
  ch_halo_1: {
    t: 'El Anillo Sagrado (I/III)',
    d: c =>
      `Un anillo artificial de miles de kilómetros gira en silencio junto a ${c.p.name}, con atmósfera propia y torres de contención.`,
    o: [
      {
        l: 'Enviar equipo de reconocimiento',
        h: 'Explora la sala de control del Anillo (continúa la cadena)',
        f: () => {
          advChain(2, 5);
          return 'Tus sondas aterrizan en la cara interior del Anillo.';
        },
      },
      {
        l: 'Declararlo zona prohibida',
        h: '+90 ciencia y +40 cohesión · cierra la cadena',
        f: () => {
          G.f[0].rp += 90;
          G.f[0].coh = (G.f[0].coh || 0) + 40;
          endChain('halo');
          return 'Analizas el Anillo desde fuera sin correr riesgos: +90 ciencia y +40 cohesión.';
        },
      },
    ],
  },
  ch_halo_2: {
    t: 'Contención del Anillo (II/III)',
    d: c => `El monitor del Anillo en ${c.p.name} advierte de una brecha en una cámara biológica sellada hace milenios.`,
    o: [
      {
        l: 'Reforzar el sellado y tomar el control',
        h: 'Cuesta 110 créditos · accede a la armería del Anillo',
        ok: () => G.f[0].cr >= 110,
        f: () => {
          G.f[0].cr -= 110;
          advChain(3, 5);
          return 'Tus tropas contienen la brecha y obtienen credenciales del Monitor.';
        },
      },
      {
        l: 'Volar la cámara desde órbita',
        h: '+140 ciencia · cierra la cadena',
        f: () => {
          G.f[0].rp += 140;
          endChain('halo');
          return 'Aseguras la zona y recuperas registros parciales: +140 ciencia.';
        },
      },
    ],
  },
  ch_halo_3: {
    t: 'Herencia del Anillo (III/III)',
    d: c => `La sala de control del Anillo sobre ${c.p.name} responde por fin a tus comandos.`,
    o: [
      {
        l: 'Activar al Centinela del Anillo',
        h: 'Nave única «Centinela del Anillo» con Jefe Maestro (Ofensivo) y +150 ciencia',
        f: c => {
          endChain('halo');
          G.f[0].rp += 150;
          addLegendShip('halo', c.p, 'Centinela del Anillo', 'Jefe Maestro', 'ofe', 8);
          moment(`Activas al Centinela del Anillo en ${c.p.name}.`, 'g');
          return `El Centinela del Anillo al mando del Jefe Maestro se une a tu flota en ${c.p.name} (+150 ciencia).`;
        },
      },
      {
        l: 'Descargar el Archivo Forerunner',
        h: '+2 niveles de ciencia al azar',
        f: () => {
          endChain('halo');
          return randTech('Archivo I:') + ' ' + randTech('Archivo II:');
        },
      },
      {
        l: 'Desmantelar sus reactores',
        h: '+450 créditos y +40 cristal',
        f: () => {
          endChain('halo');
          G.f[0].cr += 450;
          G.f[0].cry = (G.f[0].cry || 0) + 40;
          return 'Recuperas materiales exóticos del Anillo: +450 créditos y +40 cristal.';
        },
      },
    ],
  },
};
const ANOMK = ['ruinas', 'pecio', 'veta', 'deuterio', 'biosfera', 'baliza', 'cristales', 'criatura', 'colonia', 'jardin', 'socorro'];
const LEG_ANOMK = ['arrakis', 'vegeta', 'cadia', 'pandora', 'ciudadela'];
const EMPK = ['huelga', 'academia', 'refugiados', 'meteorito', 'boom', 'contrabando'];
function arrive(p, s) {
  if (G.visited[p.id]) return;
  const rev = (p.feats || []).filter(k => PFEATS[k] && PFEATS[k].hid);
  G.visited[p.id] = 1;
  if (s.owner === 0 && rev.length)
    log(`Rasgo descubierto en ${p.name}: ${rev.map(k => PFEATS[k].n).join(', ')}.`, rev.every(k => PFEATS[k].bad) ? 'r' : 'g', p.id);
  if (s.owner === 0 && typeof precArrive === 'function' && precArrive(p)) return;
  if (p.owner >= 0 || Math.random() > (RU(s.owner) === 'saq' ? 0.75 : 0.45) || isTuto()) return;
  const legOn = G.opt.legend !== 'off',
    done = (G.chains && G.chains.done) || {};
  const legPool = legOn && !isGas(p) ? LEG_ANOMK.filter(k => !done[k]) : [];
  const basePool = isGas(p) ? ANOMK.filter(k => k !== 'colonia' && k !== 'jardin' && k !== 'veta') : ANOMK;
  const k =
    legPool.length && Math.random() < 0.35
      ? legPool[(Math.random() * legPool.length) | 0]
      : basePool[(Math.random() * basePool.length) | 0];
  if (LEG_ANOMK.includes(k)) {
    if (!G.chains) G.chains = { active: null, done: {} };
    G.chains.done[k] = 1;
  }
  G.events.push({ k, p: p.id, s: s.id });
  log(`Anomalía en ${p.name}: ${EV[k].t}.`, 'g', p.id);
}
const CHAINS = [
  ['prec', 8],
  ['merc', 12],
  ['eco', 18],
];
const LEG_CHAINS = [
  ['viltrum', 10],
  ['cyber', 14],
  ['aot', 18],
  ['halo', 24],
  ['kyber', 30],
];
function advChain(step, delay, pId) {
  if (!G.chains.active) return;
  G.chains.active.step = step;
  G.chains.active.nextTurn = G.turn + delay;
  G.chains.active.queued = false;
  if (pId != null) G.chains.active.p = pId;
}
function endChain(k) {
  if (!G.chains) G.chains = { active: null, done: {} };
  G.chains.done[k] = 1;
  G.chains.active = null;
}
function stepChains() {
  const ch = G.chains && G.chains.active;
  if (!ch || ch.queued || G.turn < ch.nextTurn) return;
  const mp = G.planets.filter(p => p.owner === 0);
  if (!mp.length) return;
  let pid = ch.p;
  if (ch.k === 'prec' && ch.step === 2) {
    const un = G.planets.filter(p => p.owner < 0 && !isGas(p));
    pid = un.length ? un[(Math.random() * un.length) | 0].id : mp[0].id;
    ch.p = pid;
  } else if (pid == null || P(pid) == null) pid = mp[0].id;
  ch.queued = true;
  G.events.push({ k: `ch_${ch.k}_${ch.step}`, p: pid });
}
function empireEvent() {
  if (typeof stepSucesos === 'function') stepSucesos();
  if (G.turn < 6) return;
  const mp = G.planets.filter(p => p.owner === 0);
  if (!mp.length) return;
  const rev = mp.find(p => stab(p) < 25 && p.pop > 20 && (p.revT || 0) <= G.turn);
  if (rev && !(typeof sitOn === 'function' && sitOn()) && Math.random() < 0.35) {
    rev.revT = G.turn + 10;
    G.events.push({ k: 'revuelta', p: rev.id });
    return;
  }
  const warFoes = metAI().filter(i => G.dip[i].state === 'war');
  if (warFoes.length && (G.stats.desTurn || 0) <= G.turn && Math.random() < 0.1) {
    G.stats.desTurn = G.turn + 14;
    G.events.push({ k: 'desertores', o: warFoes[(Math.random() * warFoes.length) | 0] });
    return;
  }
  if (G.chains && !G.chains.active && Math.random() < 0.16) {
    // la antigua «Señal precursora» solo queda para las pruebas sin precursores.js y las partidas que ya la tenían a medias
    const base = typeof precOf === 'function' ? CHAINS.filter(c => c[0] !== 'prec') : CHAINS,
      allCh = G.opt.legend === 'off' ? base : [...base, ...LEG_CHAINS];
    const avail = allCh.filter(([k, t]) => G.turn >= t && !G.chains.done[k]);
    if (avail.length) {
      const [k] = avail[(Math.random() * avail.length) | 0];
      G.chains.active = { k, step: 1, nextTurn: G.turn, p: mp[(Math.random() * mp.length) | 0].id, queued: false };
      stepChains();
      return;
    }
  }
  if (typeof pickSuceso === 'function') {
    pickSuceso(mp);
    return;
  }
  if (Math.random() > 0.08) return;
  const ev = { k: EMPK[(Math.random() * EMPK.length) | 0], p: mp[(Math.random() * mp.length) | 0].id };
  if (ev.k === 'refugiados') {
    const l = metAI().map(spKey);
    ev.sp = l.length ? l[(Math.random() * l.length) | 0] : String((Math.random() * RACES.length) | 0);
  }
  G.events.push(ev);
}
