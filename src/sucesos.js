/* ---------- sucesos con condiciones y consecuencias ----------
 SUC es solo datos. q: cuándo puede salir (devuelve su contexto {p,o,sp} o null; sin q, solo sale como consecuencia de otro),
 w: frecuencia relativa, art:'dip' muestra al líder de c.o, img: imagen de assets, t/d: título y texto ({p} planeta, {sp} especie, {o} imperio),
 o: opciones {l rótulo, fx efectos, r resultado, th:[suceso,turnos mín,máx,probabilidad] consecuencia futura}. Los efectos están en FX. */
const pickOf = l => (l.length ? l[(Math.random() * l.length) | 0] : null);
const sucP = (f = () => true) => pickOf(G.planets.filter(p => p.owner === 0 && p.pop >= 10 && !p.gb && f(p)));
const ctxP = p => (p ? { p: p.id } : null);
const eth = k => (G.f[0].gov?.ethics || {})[k] > 0;
const myN = () => G.planets.filter(p => p.owner === 0).length;
const ownU = u => (RU(0) === u ? ctxP(sucP()) : null);
const spIn = (r, min, f = () => true) => {
  const l = [];
  for (const p of G.planets)
    if (p.owner === 0 && p.mix && !p.gb && !p.subj)
      for (const k in p.mix) if (rightOf(0, k) === r && p.mix[k] * p.pop >= min && f(k)) l.push({ p: p.id, sp: k });
  return pickOf(l);
};
const metCtx = (war, f) => {
  const i = pickOf(metAI().filter(i => (G.dip[i].state === 'war') === war && !isVas(i) && f(i))),
    c = capitalOf(0);
  return i != null && c ? { o: i, p: c.id } : null;
};
const foeCtx = f => metCtx(true, f),
  peaceCtx = f => metCtx(false, f);
const SUC = {
  s_fuga: {
    q: () => spIn('ser', 8),
    w: 3,
    t: 'Fuga de siervos',
    d: 'Decenas de {sp} han escapado de las minas de {p}. Alguien los está ayudando.',
    o: [
      {
        l: 'Perseguirlos',
        fx: { cr: -30, st: [-6, 10] },
        r: 'Capturas a la mayoría, pero los que quedan ya saben el camino.',
        th: ['s_red', 6, 12, 0.7],
      },
      { l: 'Dejarlos marchar', fx: { pop: -10, coh: 10 }, r: 'Las naves se pierden en la noche. Nadie dispara.' },
      { l: 'Abolir su servidumbre', fx: { right: 'res', coh: -20 }, r: 'Las cadenas se funden en la plaza mayor.' },
    ],
  },
  s_red: {
    t: 'La red de los faros apagados',
    d: 'La fuga de {p} no fue un caso aislado: una red secreta saca siervos del planeta cada semana.',
    o: [
      { l: 'Desmantelar la red', fx: { cr: -70, coh: 15 }, r: 'Los faros vuelven a encenderse, esta vez bajo vigilancia.' },
      { l: 'Mirar hacia otro lado', fx: { pop: -15, st: [6, 10] }, r: 'El planeta se vacía poco a poco, pero respira más tranquilo.' },
    ],
  },
  s_marcha: {
    q: () => spIn('res', 25, k => canRight(0, 'ciu')),
    w: 3,
    t: 'Marcha por la ciudadanía',
    d: 'Los {sp} de {p} llenan las avenidas. Trabajan y pagan como todos, y quieren voz.',
    o: [
      { l: 'Concederles la ciudadanía', fx: { right: 'ciu', coh: -10 }, r: 'Esa noche nadie duerme en el barrio alto.' },
      {
        l: 'Prometérsela para más adelante',
        fx: { st: [5, 12] },
        r: 'Las pancartas se guardan. No se tiran.',
        th: ['s_promesa', 10, 15, 1],
      },
      { l: 'Disolver la marcha', fx: { st: [-9, 12], coh: 10 }, r: 'La avenida queda vacía y en silencio.' },
    ],
  },
  s_promesa: {
    t: 'La promesa pendiente',
    d: 'Los {sp} de {p} han vuelto a la avenida con las mismas pancartas. Recuerdan tu promesa.',
    o: [
      { l: 'Cumplir la promesa', fx: { right: 'ciu', coh: 20 }, r: 'Tu palabra vale más que ayer.' },
      { l: 'Pedir más tiempo', fx: { st: [-12, 15], riot: 4 }, r: 'Esta vez las pancartas arden.' },
    ],
  },
  s_festival: {
    q: () => ctxP(sucP(p => p.mix && alienShare(p) >= 0.2 && !Object.keys(p.mix).some(k => rightOf(0, k) === 'ser'))),
    w: 2,
    t: 'El festival de los mil platos',
    d: 'Los barrios de {p} han empezado a cocinar juntos. Ya nadie recuerda de quién fue la idea.',
    o: [
      { l: 'Patrocinar el festival', fx: { cr: -50, st: [8, 20], coh: 20 }, r: 'Hay cola hasta el puerto espacial.' },
      { l: 'Cobrar entrada a los turistas', fx: { cr: 90 }, r: 'El año que viene habrá más puestos y menos vecinos.' },
    ],
  },
  s_medicina: {
    q: () => ctxP(sucP(p => p.mix && popsOf(p).filter(x => x.s > 0.1).length >= 2)),
    w: 2,
    t: 'Medicina cruzada',
    d: 'Un hospital de {p} ha descubierto que las defensas de una especie curan las fiebres de otra.',
    o: [
      { l: 'Financiar un estudio prudente', fx: { cr: -60, rp: 130 }, r: 'Los resultados llenan tres archivos.' },
      {
        l: 'Tratar a todo el planeta ya',
        fx: { rnd: [0.65, { popm: 0.1, st: [6, 10] }, { popm: -0.08, st: [-8, 10] }] },
        r: 'Millones hacen cola con el brazo descubierto.',
      },
    ],
  },
  s_presos: {
    q: () => foeCtx(i => warOf(i).k > 0),
    w: 3,
    art: 'dip',
    t: 'Prisioneros de guerra',
    d: 'Tus naves han recogido a cientos de tripulantes de {o} a la deriva. ¿Qué haces con ellos?',
    o: [
      { l: 'Devolverlos a casa', fx: { op: 15, wx: -4 }, r: 'Uno de ellos saluda antes de cruzar la esclusa.' },
      { l: 'Enviarlos a las minas', fx: { ore: 180, op: -15 }, r: 'Los informes no mencionan sus nombres.', th: ['s_juicio', 10, 18, 0.8] },
      { l: 'Interrogarlos', fx: { rp: 80, op: -5 }, r: 'Hablan de motores, no de rutas. Algo es algo.' },
    ],
  },
  s_juicio: {
    art: 'dip',
    t: 'Los nombres de las minas',
    d: 'Alguien ha publicado la lista de prisioneros de {o} que murieron en tus minas. La leen en toda la galaxia.',
    o: [
      { l: 'Indemnizar a las familias', fx: { cr: -130, op: 10 }, r: 'No basta, pero es un principio.' },
      { l: 'Negarlo todo', fx: { opall: -9 }, r: 'Nadie te contradice en público. Eso es lo peor.' },
    ],
  },
  s_madres: {
    q: () => (!G.f[0].gov?.gestalt && (G.f[0].wx || 0) >= 35 && warsOf(0).length ? ctxP(capitalOf(0)) : null),
    w: 4,
    t: 'Las sillas vacías',
    d: 'Frente a tu palacio de {p}, miles de familias han colocado una silla por cada tripulante que no volvió.',
    o: [
      { l: 'Salir a escucharlas', fx: { coh: -15, wx: -12 }, r: 'Te quedas hasta que se recoge la última silla.' },
      { l: 'Pagar pensiones de guerra', fx: { cr: -110, wx: -16 }, r: 'El dinero no llena las sillas, pero ayuda.' },
      { l: 'Despejar la plaza', fx: { wx: -6, em: [-6, 10] }, r: 'Las sillas siguen apareciendo cada mañana.' },
    ],
  },
  s_resist: {
    q: () => ctxP(sucP(p => p.occ)),
    w: 4,
    t: 'Resistencia en {p}',
    d: 'Los habitantes de {p} cortan cables, pintan muros y pierden tus pedidos. Nadie ha visto nada.',
    o: [
      { l: 'Imponer el toque de queda', fx: { st: [10, 10], pr: [-20, 10] }, r: 'De noche solo se oyen tus patrullas.' },
      { l: 'Comprar a los cabecillas', fx: { cr: -80, st: [7, 15] }, r: 'Resulta que todos tenían un precio, menos uno.' },
      { l: 'Tomar represalias', fx: { popm: -0.1, ore: 100 }, r: 'El planeta obedece. De momento.', th: ['s_atentado', 5, 10, 0.8] },
    ],
  },
  s_atentado: {
    t: 'Explosión en el puerto de {p}',
    d: 'Una bomba ha destruido los muelles de {p}. En los restos aparece pintada la fecha de tus represalias.',
    o: [
      { l: 'Reconstruir sin buscar culpables', fx: { cr: -90, st: [6, 15] }, r: 'Los muelles vuelven a abrir. La pintada se deja.' },
      { l: 'Cerrar el puerto y registrar casas', fx: { fac: -3, pr: [-25, 8], coh: 10 }, r: 'Encuentras explosivos en una escuela.' },
    ],
  },
  s_bonos: {
    q: () => (!G.f[0].gov?.gestalt && warsOf(0).length && G.f[0].cr < 900 ? ctxP(capitalOf(0)) : null),
    w: 2,
    t: 'Bonos de guerra',
    d: 'Los bancos de {p} proponen vender bonos para pagar la guerra. Habrá que devolverlos.',
    o: [
      { l: 'Emitir los bonos', fx: { cr: 220 }, r: 'Se agotan en una tarde.', th: ['s_vence', 14, 18, 1] },
      { l: 'No endeudarse', fx: { coh: 15 }, r: 'Tu prudencia sale en todas las portadas.' },
    ],
  },
  s_vence: {
    t: 'Vencen los bonos de guerra',
    d: 'Medio imperio hace cola en {p} con un papel firmado por ti en la mano.',
    o: [
      { l: 'Pagar lo prometido', fx: { cr: -270, coh: 20 }, r: 'Hasta el último crédito.' },
      { l: 'Declarar el impago', fx: { coh: -30, em: [-7, 12] }, r: 'Los papeles acaban en el suelo, pisoteados.' },
    ],
  },
  s_carta: {
    q: () => foeCtx(i => (G.f[i].wx || 0) >= 35),
    w: 3,
    art: 'dip',
    t: 'Una carta sin firma',
    d: 'Alguien del gobierno de {o} te escribe en secreto: allí también hay quien quiere acabar con esta guerra.',
    o: [
      { l: 'Responder con la misma discreción', fx: { op: 20, foewx: 10 }, r: 'Llega una segunda carta, esta vez con iniciales.' },
      { l: 'Publicarla', fx: { coh: 30, op: -15 }, r: 'No vuelves a recibir cartas de allí.' },
    ],
  },
  s_veteranos: {
    q: () => (!warsOf(0).length && (G.f[0].wx || 0) >= 8 ? ctxP(sucP()) : null),
    w: 4,
    t: 'La vuelta a casa',
    d: 'La guerra ha terminado y los veteranos llenan el puerto de {p} sin saber muy bien adónde ir.',
    o: [
      { l: 'Darles tierras', fx: { cr: -60, pop: 15, st: [6, 15] }, r: 'En un año hay huertos donde había cráteres.' },
      { l: 'Formar una guardia local', fx: { def: 4 }, r: 'Vuelven a madrugar. Les sienta bien.' },
      { l: 'Que cada uno se las arregle', fx: { em: [-5, 10] }, r: 'Algunos siguen en el puerto meses después.' },
    ],
  },
  s_objetores: {
    q: () => (eth('pac') && warsOf(0).length ? ctxP(sucP()) : null),
    w: 3,
    t: 'Los que no disparan',
    d: 'Una promoción entera de la academia de {p} se niega a embarcar. Invocan los principios de tu propio imperio.',
    o: [
      { l: 'Respetar su decisión', fx: { coh: 25, wx: 5 }, r: 'Se ofrecen para los hospitales de campaña.' },
      { l: 'Juzgarlos', fx: { wx: -6, em: [-6, 10] }, r: 'El tribunal tarda diez minutos.' },
    ],
  },
  s_maniobras: {
    q: () => (eth('mil') && !warsOf(0).length ? ctxP(sucP()) : null),
    w: 2,
    t: 'Cañones en silencio',
    d: 'Demasiada paz para tus almirantes. En {p} piden, al menos, algo que se parezca a una batalla.',
    o: [
      { l: 'Organizar grandes maniobras', fx: { cr: -50, def: 3, opall: -3 }, r: 'Los vecinos cuentan tus naves con prismáticos.' },
      { l: 'Celebrar un desfile', fx: { cr: -40, coh: 35 }, r: 'Los niños de {p} quieren ser almirantes.' },
    ],
  },
  s_peregrinos: {
    q: () => (eth('esp') ? ctxP(sucP()) : null),
    w: 2,
    t: 'La luz sobre {p}',
    d: 'Una aurora no se apaga desde hace nueve noches en {p}. Los peregrinos llegan en cualquier cosa que vuele.',
    o: [
      { l: 'Abrir refugios para todos', fx: { cr: -40, st: [9, 20], coh: 15 }, r: 'Al décimo día se apaga. Nadie se va.' },
      { l: 'Estudiar el fenómeno', fx: { rp: 110, coh: -15 }, r: 'Tiene explicación. Decides publicarla sin prisa.' },
    ],
  },
  s_patente: {
    q: () => (eth('mat') ? ctxP(sucP(p => p.labs >= 3)) : null),
    w: 2,
    t: '¿De quién es una idea?',
    d: 'Un laboratorio de {p} ha dado con un material revolucionario. Una empresa ya ha llamado a la puerta.',
    o: [
      { l: 'Publicarlo para toda la galaxia', fx: { rp: 90, opall: 4 }, r: 'Lo citan incluso quienes no te saludan.' },
      { l: 'Vender la patente', fx: { cr: 150 }, r: 'El cheque llega antes que la ovación.' },
    ],
  },
  s_chistes: {
    q: () => (G.f[0].gov?.authority === 'dic' ? ctxP(sucP()) : null),
    w: 3,
    t: 'El chiste prohibido',
    d: 'En {p} circula un chiste sobre ti. Tus ministros lo han oído. Tus ministros se han reído.',
    o: [
      { l: 'Contarlo tú en público', fx: { opp: -12, coh: -10 }, r: 'Lo cuentas mejor que ellos.' },
      { l: 'Buscar a quien lo inventó', fx: { opp: 8, coh: 25 }, r: 'Ahora hay dos chistes.' },
    ],
  },
  s_dipl: {
    q: () => ownU('dipl'),
    w: 2,
    t: 'La embajada ambulante',
    d: 'Un grupo de jóvenes de {p} quiere recorrer la galaxia en un carguero viejo, invitando a cenar a quien se cruce.',
    o: [
      { l: 'Darles bandera y provisiones', fx: { cr: -60, opall: 6 }, r: 'Vuelven con diecisiete recetas y ningún incidente.' },
      { l: 'Venderles el carguero', fx: { cr: 80 }, r: 'Pagan al contado y no guardan rencor.' },
    ],
  },
  s_guer: {
    q: () => ownU('guer'),
    w: 2,
    t: 'Duelo de linajes',
    d: 'Dos linajes guerreros de {p} se disputan el mando de la guardia. Solo aceptarán un veredicto: el de las garras.',
    o: [
      { l: 'Presidir el duelo', fx: { coh: 35, def: 2 }, r: 'La perdedora jura lealtad con un ojo menos.' },
      { l: 'Repartir el mando', fx: { fac: 3, st: [-5, 8] }, r: 'Compiten por ver quién forja más.' },
    ],
  },
  s_enj: {
    q: () => ownU('enj'),
    w: 2,
    t: 'El enjambre inquieto',
    d: 'Una nueva generación ha nacido de golpe en {p}. Las galerías vibran y no cabe nadie más.',
    o: [
      { l: 'Excavar nuevas galerías', fx: { popm: 0.12, st: [-6, 8] }, r: 'El zumbido no cesa ni de noche.' },
      { l: 'Fletar una nave colonia', fx: { cr: -30, ship: 'col' }, r: 'Embarcan cantando, todas a la vez.' },
    ],
  },
  s_grem: {
    q: () => ownU('grem'),
    w: 2,
    t: 'La Gran Feria',
    d: 'El Gremio propone celebrar en {p} la mayor feria comercial del siglo. Hace falta que alguien ponga el primer crédito.',
    o: [
      { l: 'Invertir en la feria', fx: { cr: -100 }, r: 'Los pabellones empiezan a crecer.', th: ['s_feria', 6, 9, 1] },
      { l: 'Alquilar el terreno y ya está', fx: { cr: 70 }, r: 'Cobras por adelantado, como manda la tradición.' },
    ],
  },
  s_feria: {
    t: 'Las cuentas de la feria',
    d: 'La feria de {p} ha cerrado sus puertas. Los contables sonríen, y eso no pasa casi nunca.',
    o: [
      { l: 'Recoger los beneficios', fx: { cr: 240 }, r: 'El primer crédito vuelve enmarcado.' },
      { l: 'Repartirlos entre los socios', fx: { cr: 110, opall: 6 }, r: 'Todos quieren volver el año que viene.' },
    ],
  },
  s_cri: {
    q: () => ownU('cri'),
    w: 2,
    t: 'El canto de los cristales',
    d: 'Las agujas de {p} han empezado a sonar en acorde. Los más viejos dicen que solo pasa una vez por vida.',
    o: [
      { l: 'Transcribir la melodía', fx: { rp: 120 }, r: 'La partitura resulta ser una demostración.' },
      { l: 'Tallar las agujas caídas', fx: { cry: 60 }, r: 'El acorde pierde una nota.' },
    ],
  },
  s_saq: {
    q: () => ownU('saq'),
    w: 2,
    t: 'La caravana perdida',
    d: 'Una caravana de los clanes reaparece en {p} tras treinta años de viaje. Nadie sabe bien de quién es la carga.',
    o: [
      { l: 'Repartir la carga', fx: { ore: 200, coh: 15 }, r: 'Tres días de fiesta y ningún inventario.' },
      { l: 'Escuchar su historia', fx: { rp: 100 }, r: 'Sus mapas llegan más lejos que los tuyos.' },
    ],
  },
  s_mis: {
    q: () => ownU('mis'),
    w: 2,
    t: 'Un colegio sin techo',
    d: 'En {p} dan clase al aire libre desde que una tormenta se llevó el tejado. La matrícula se ha triplicado.',
    o: [
      { l: 'Construir un colegio nuevo', fx: { cr: -70, labs: 4 }, r: 'Dejan un aula sin techo, por costumbre.' },
      { l: 'Dejarlo como está', fx: { coh: 35 }, r: 'La lección de hoy es sobre las estrellas.' },
    ],
  },
  s_flo: {
    q: () => ownU('flo'),
    w: 2,
    t: 'La gran marea',
    d: 'Las lunas de {p} se alinean y la marea subirá más que nunca. Los barrios bajos se preparan para nadar.',
    o: [
      { l: 'Dejar entrar el mar', fx: { popm: 0.1, fac: -2 }, r: 'Los nuevos criaderos se llenan en una noche.' },
      { l: 'Levantar diques', fx: { cr: -40, fac: 4 }, r: 'El mar golpea y las turbinas giran.' },
    ],
  },
  s_lito: {
    q: () => ownU('lito'),
    w: 2,
    t: 'Una veta deliciosa',
    d: 'Los mineros de {p} han dado con una veta tan rica que nadie quiere fundirla. Quieren comérsela.',
    o: [
      { l: 'Celebrar un banquete', fx: { popm: 0.12, st: [6, 10] }, r: 'No queda ni la guarnición.' },
      { l: 'Mandarla a las fundiciones', fx: { ore: 260 }, r: 'Se oyen suspiros en toda la mina.' },
    ],
  },
  s_tel: {
    q: () => ownU('tel'),
    w: 2,
    t: 'El mismo sueño',
    d: 'Todos en {p} han soñado lo mismo: una puerta en el vacío y alguien que llama desde el otro lado.',
    o: [
      {
        l: 'Soñar todos a la vez',
        fx: { rnd: [0.6, { rp: 220 }, { em: [-5, 8], rp: 40 }] },
        r: 'Esa noche no hay una sola luz encendida.',
      },
      { l: 'Despertar y olvidarlo', fx: { coh: 30 }, r: 'Nadie vuelve a mencionarlo. Todos lo recuerdan.' },
    ],
  },
  s_flota: {
    q: () => ownU('flota'),
    w: 2,
    t: 'El astillero de las abuelas',
    d: 'En {p}, unas veteranas llevan veinte años montando una nave con piezas sobrantes. Dicen que ya vuela.',
    o: [
      { l: 'Incorporarla a la Armada', fx: { cr: -40, ship: 'fra' }, r: 'Ponen una condición: pilotan ellas.' },
      { l: 'Abrir una escuela con ellas', fx: { fac: 4 }, r: 'La primera lección es barrer el taller.' },
    ],
  },
  s_mic: {
    q: () => ownU('mic'),
    w: 2,
    t: 'Floración',
    d: 'El micelio de {p} ha florecido de un polo a otro. El aire es dorado y huele a lluvia.',
    o: [
      { l: 'Esparcir las esporas', fx: { popm: 0.1, st: [6, 12] }, r: 'Cada claro amanece con brotes nuevos.' },
      { l: 'Cosechar el polen', fx: { rp: 90, cr: 40 }, r: 'Los laboratorios quedan cubiertos de oro.' },
    ],
  },
  s_boveda: {
    q: () => ctxP(sucP(p => p !== capitalOf(0))),
    w: 1,
    img: 'evento-ruinas',
    t: 'La bóveda bajo {p}',
    d: 'Al cavar unos cimientos en {p} ha aparecido una puerta sin cerradura. Está caliente al tacto.',
    o: [
      { l: 'Abrirla', fx: { rnd: [0.6, { rp: 200 }, { def: -3, riot: 4 }] }, r: 'La puerta cede con un suspiro.' },
      { l: 'Sellarla con hormigón', fx: { cr: -20, st: [7, 20] }, r: 'El hormigón tarda en enfriarse. Demasiado.' },
    ],
  },
  s_fiebre: {
    q: () => ctxP(sucP(p => p.dCry > 0 && p.mines >= 5)),
    w: 1,
    img: 'evento-cristales',
    t: 'Fiebre del cristal',
    d: 'Alguien ha encontrado cristal en un arroyo de {p}. Medio planeta ha dejado su trabajo para buscar más.',
    o: [
      { l: 'Dejar que busquen', fx: { cry: 70, st: [-7, 10] }, r: 'Aparecen más pistolas que cristales, pero aparecen cristales.' },
      { l: 'Repartir licencias', fx: { cry: 25, cr: 60 }, r: 'La cola de las licencias es más larga que la del arroyo.' },
    ],
  },
  s_autonomia: {
    q: () => (myN() >= 5 ? ctxP(sucP(p => p !== capitalOf(0) && p.pop >= 40)) : null),
    w: 2,
    t: 'Un acento propio',
    d: 'En {p} ya no se sienten colonia. Tienen bandera, himno y un acento que en la capital no entienden.',
    o: [
      { l: 'Darles un parlamento', fx: { tax: 5, st: [14, 25] }, r: 'La primera ley es sobre el himno.' },
      { l: 'Enviar funcionarios de la capital', fx: { coh: 20, st: [-8, 12] }, r: 'Los funcionarios vuelven con acento.' },
    ],
  },
  s_frontera: {
    q: () => peaceCtx(i => G.dip[i].op < 40),
    w: 2,
    art: 'dip',
    t: 'Incidente en la frontera',
    d: 'Una patrulla tuya y otra de {o} han chocado en la niebla. Las dos dicen que la otra iba sin luces.',
    o: [
      { l: 'Pedir disculpas y pagar', fx: { cr: -50, op: 14 }, r: 'Te devuelven el casco abollado, con un lazo.' },
      { l: 'Exigir una disculpa', fx: { coh: 25, op: -14 }, r: 'La respuesta llega en un solo renglón.' },
      {
        l: 'Investigarlo juntos',
        fx: { rnd: [0.6, { op: 20, rp: 40 }, { op: -8 }] },
        r: 'Las dos cajas negras se abren en la misma mesa.',
      },
    ],
  },
  s_cumbre: {
    q: () => (metAI().filter(i => G.dip[i].state !== 'war').length >= 2 ? ctxP(capitalOf(0)) : null),
    w: 2,
    t: 'Un congreso en {p}',
    d: 'Científicos de varios imperios buscan un lugar neutral para discutir. Has sido el único en no decir que no.',
    o: [
      { l: 'Ser el anfitrión', fx: { cr: -90, rp: 130, opall: 5 }, r: 'No se ponen de acuerdo en nada, salvo en repetir.' },
      { l: 'Enviar solo a los tuyos', fx: { rp: 50 }, r: 'Vuelven con apuntes y un catarro.' },
    ],
  },
  s_astillero: {
    q: () => ctxP(sucP(p => p.yard)),
    w: 2,
    t: 'Martillos en alto',
    d: 'El astillero de {p} lleva tres turnos seguidos sin relevo. Hoy nadie ha encendido los hornos.',
    o: [
      { l: 'Contratar un turno más', fx: { cr: -70, fac: 3 }, r: 'Los hornos se encienden con aplausos.' },
      { l: 'Exigir que cumplan', fx: { ore: 120, st: [-9, 10] }, r: 'Trabajan. En silencio, que es peor.' },
    ],
  },
  s_cisma: {
    q: () => ctxP(sucP(p => p.labs >= 5)),
    w: 2,
    t: 'El cisma de las tres mesas',
    d: 'La academia de {p} se ha dividido en tres. Cada mesa del comedor defiende que lo suyo es lo urgente.',
    o: [
      { l: 'Apoyar a la mesa de Física', fx: { sci: ['fis', 110] }, r: 'Las otras dos mesas dejan de pasarles la sal.' },
      { l: 'Apoyar a la mesa de Ingeniería', fx: { sci: ['ing', 110] }, r: 'Lo celebran arreglando la mesa, que cojeaba.' },
      { l: 'Apoyar a la mesa de Sociedad', fx: { sci: ['bio', 110] }, r: 'Ya habían previsto que ganarían.' },
    ],
  },
  s_lonja: {
    q: () => (G.dip.some(d => d && d.trade) ? ctxP(sucP()) : null),
    w: 2,
    t: 'Pesas trucadas',
    d: 'En la lonja de {p} las balanzas siempre pesan de más. Los inspectores lo saben, y cobran por ello.',
    o: [
      { l: 'Limpiar la lonja', fx: { cr: -60, coh: 30 }, r: 'Las balanzas nuevas pesan lo justo.' },
      { l: 'Pedir tu parte', fx: { cr: 170 }, r: 'El sobre es más grueso de lo que esperabas.', th: ['s_escandalo', 7, 14, 0.65] },
    ],
  },
  s_escandalo: {
    t: 'El sobre',
    d: 'Una periodista de {p} tiene fotos tuyas con un sobre en la mano. Se publican mañana.',
    o: [
      { l: 'Confesarlo todo', fx: { cr: -120, coh: -10 }, r: 'Devuelves el sobre delante de las cámaras.' },
      { l: 'Culpar a un ministro', fx: { coh: -25, em: [-5, 12] }, r: 'El ministro también tiene fotos.' },
    ],
  },
};
const SUC_GAP = 4,
  SUC_CD = 45,
  SUC_P = 0.13;
const sg = n => (n > 0 ? '+' : '−') + Math.abs(Math.round(n));
const opAdd = (i, n) => {
  const d = G.dip[i];
  if (d) d.op = Math.max(-100, Math.min(100, d.op + n));
};
// cada efecto: t(valor) da el texto de la opción y a(valor,contexto) lo aplica
const FX = {
  cr: {
    t: v => `${sg(v)} créditos`,
    a: v => {
      G.f[0].cr = Math.max(0, G.f[0].cr + v);
    },
  },
  rp: {
    t: v => `+${v} de investigación`,
    a: v => {
      G.f[0].rp += v;
    },
  },
  sci: {
    t: v => `+${v[1]} de investigación en ${{ fis: 'Física', ing: 'Ingeniería', bio: 'Sociedad' }[v[0]]}`,
    a: v => {
      G.f[0].science.bank[v[0]] += v[1];
    },
  },
  coh: {
    t: v => `${sg(v)} de cohesión`,
    a: v => {
      G.f[0].coh = Math.max(0, (G.f[0].coh || 0) + v);
    },
  },
  ore: {
    t: v => `+${v} de mineral`,
    a: (v, c) => {
      c.p.ore += v;
    },
  },
  cry: {
    t: v => `+${v} de cristal`,
    a: v => {
      G.f[0].cry = (G.f[0].cry || 0) + v;
    },
  },
  pop: {
    t: v => `${sg(v)}k de población`,
    a: (v, c) => {
      if (v > 0) addPop(c.p, { [spKey(0)]: 1 }, v);
      else dropPop(c.p, c.e?.sp, -v);
    },
  },
  popm: {
    t: v => `${sg(v * 100)} % de población`,
    a: (v, c) => {
      c.p.pop = Math.max(5, c.p.pop * (1 + v));
    },
  },
  st: {
    t: v => `${sg(v[0])} de estabilidad durante ${v[1]} turnos`,
    a: (v, c) => {
      (c.p.tm = c.p.tm || []).push({ s: v[0], t: G.turn + v[1] });
    },
  },
  pr: {
    t: v => `${sg(v[0])} % de producción durante ${v[1]} turnos`,
    a: (v, c) => {
      (c.p.tm = c.p.tm || []).push({ m: v[0] / 100, t: G.turn + v[1] });
    },
  },
  em: {
    t: v => `${sg(v[0])} de estabilidad en todo el imperio durante ${v[1]} turnos`,
    a: v => {
      (G.f[0].tm = G.f[0].tm || []).push({ s: v[0], t: G.turn + v[1] });
    },
  },
  op: {
    t: v => `${sg(v)} de su opinión`,
    a: (v, c) => {
      if (c.o != null) opAdd(c.o, v);
    },
  },
  opall: {
    t: v => `${sg(v)} de opinión con todos`,
    a: v => {
      for (const i of metAI()) opAdd(i, v);
    },
  },
  wx: { t: v => `${sg(v)} de tu desgaste`, a: v => addWx(0, v) },
  foewx: {
    t: v => `${sg(v)} de su desgaste`,
    a: (v, c) => {
      if (c.o != null) addWx(c.o, v);
    },
  },
  opp: {
    t: v => `${sg(v)} de opresión`,
    a: v => {
      const g = G.f[0].gov;
      g.opp = Math.max(0, Math.min(OPP_MAX, (g.opp || 0) + v));
    },
  },
  def: {
    t: v => `${sg(v)} defensas`,
    a: (v, c) => {
      c.p.def = Math.max(0, c.p.def + v);
    },
  },
  fac: {
    t: v => `${sg(v)} fábricas`,
    a: (v, c) => {
      c.p.fac = Math.max(0, c.p.fac + v);
    },
  },
  labs: {
    t: v => `${sg(v)} laboratorios`,
    a: (v, c) => {
      c.p.labs = Math.max(0, c.p.labs + v);
    },
  },
  tax: {
    t: v => `impuestos al ${v} %`,
    a: (v, c) => {
      c.p.tax = v;
    },
  },
  riot: {
    t: v => `disturbios durante ${v} turnos`,
    a: (v, c) => {
      c.p.riot = G.turn + v;
    },
  },
  right: {
    t: v => (v === 'ciu' ? 'reciben la ciudadanía' : 'pasan a ser residentes'),
    a: (v, c) => {
      if (c.e?.sp != null) setRight(0, c.e.sp, v, true);
    },
  },
  ship: {
    t: v => (v === 'col' ? 'un colonizador' : 'una fragata'),
    a: (v, c) => {
      addShip(0, v, c.p);
    },
  },
};
// se van n habitantes de la especie k (o de todas a partes)
function dropPop(p, k, n) {
  if (p.mix && k != null && p.mix[k]) {
    const have = p.mix[k] * p.pop,
      q = Math.min(n, have * 0.8, p.pop - 5);
    if (q <= 0) return;
    const a = {};
    for (const j in p.mix) a[j] = (p.mix[j] * p.pop - (j === k ? q : 0)) / (p.pop - q);
    p.pop -= q;
    p.mix = normMix(a, p.owner);
  } else p.pop = Math.max(5, p.pop - n);
}
const fxTxt = fx =>
  Object.entries(fx)
    .filter(([k]) => k !== 'rnd')
    .map(([k, v]) => FX[k].t(v))
    .concat(fx.rnd ? [`${Math.round(fx.rnd[0] * 100)} % de éxito`, fxTxt(fx.rnd[1]), 'si falla', fxTxt(fx.rnd[2])] : [])
    .join(' · ');
// si no puedes pagar ninguna opción, la última queda disponible y pagas lo que tengas
const fxOk = fx => !(fx.cr < 0 && G.f[0].cr < -fx.cr) && !(fx.coh < 0 && (G.f[0].coh || 0) < -fx.coh);
const applyFx = (fx, c) => {
  for (const k in fx) if (k !== 'rnd') FX[k].a(fx[k], c);
};
const sucTxt = (s, c) =>
  s
    .replace(/\{(p|sp|o)\}/g, (_, k) =>
      k === 'p'
        ? c?.p?.name || 'un planeta'
        : k === 'o'
          ? c?.o == null
            ? 'un imperio'
            : typeof LANG === 'string' && LANG === 'es'
              ? empA(c.o)
              : emp(c.o)
          : c?.e?.sp != null
            ? SPR(c.e.sp).n
            : 'otra especie',
    )
    .replace(/\bde el /g, 'del ');
for (const k in SUC) {
  const s = SUC[k];
  EV[k] = {
    art: s.art,
    t: c => sucTxt(s.t, c),
    d: c => sucTxt(s.d, c),
    o: s.o.map(o => ({
      l: o.l,
      h: fxTxt(o.fx) + (o.th ? ' · puede tener consecuencias' : ''),
      ok: () => fxOk(o.fx) || (o === s.o[s.o.length - 1] && !s.o.some(x => fxOk(x.fx))),
      f: c => {
        applyFx(o.fx, c);
        let r = sucTxt(o.r, c);
        if (o.fx.rnd) {
          const [q, a, b] = o.fx.rnd,
            win = Math.random() < q;
          applyFx(win ? a : b, c);
          r += ` · ${win ? 'Sale bien.' : 'Sale mal.'} · ${fxTxt(win ? a : b)}`;
        }
        if (o.th && Math.random() < o.th[3])
          (G.evq = G.evq || []).push({
            k: o.th[0],
            t: G.turn + o.th[1] + Math.floor(Math.random() * (o.th[2] - o.th[1] + 1)),
            p: c.p?.id,
            o: c.o,
            sp: c.e?.sp,
          });
        return r;
      },
    })),
  };
}
// un suceso sigue siendo posible si el planeta es tuyo, la especie vive allí y el otro imperio existe
const sucOk = e => {
  const p = e.p != null ? P(e.p) : null;
  return (
    !!SUC[e.k] &&
    (e.p == null || (p && p.owner === 0)) &&
    (e.sp == null || (p && p.mix && p.mix[e.sp] > 0)) &&
    (e.o == null || (G.f[e.o].alive && !isVas(e.o)))
  );
};
// caducan los efectos temporales y llegan las consecuencias de decisiones anteriores
function stepSucesos() {
  for (const x of [...G.planets, ...G.f])
    if (x.tm) {
      x.tm = x.tm.filter(m => m.t > G.turn);
      if (!x.tm.length) x.tm = null;
    }
  if (!G.evq || !G.evq.length) return;
  const due = G.evq.filter(e => e.t <= G.turn);
  if (!due.length) return;
  G.evq = G.evq.filter(e => e.t > G.turn);
  for (const e of due) {
    if (!sucOk(e) || (e.k === 's_promesa' && (rightOf(0, e.sp) !== 'res' || !canRight(0, 'ciu')))) continue;
    G.events.push({ k: e.k, p: e.p, o: e.o, sp: e.sp });
    G.evLast = G.turn;
  }
}
// elige un suceso entre los posibles ahora, sin repetir los recientes
function pickSuceso(mp) {
  if (G.turn - (G.evLast || 0) < SUC_GAP || Math.random() > SUC_P) return;
  const h = (G.evh = G.evh || {}),
    l = [];
  for (const k in SUC) {
    const s = SUC[k];
    if (!s.q || G.turn < (h[k] ?? -99) + SUC_CD) continue;
    const c = s.q();
    if (c) l.push([s.w || 1, { k, ...c }]);
  }
  for (const k of EMPK) if (G.turn >= (h[k] ?? -99) + SUC_CD / 2) l.push([0.8, { k, p: pickOf(mp).id }]);
  if (!l.length) return;
  let r = Math.random() * l.reduce((a, x) => a + x[0], 0),
    ev = l[l.length - 1][1];
  for (const [w, e] of l) {
    r -= w;
    if (r <= 0) {
      ev = e;
      break;
    }
  }
  if (ev.k === 'refugiados') {
    const m = metAI().map(spKey);
    ev.sp = m.length ? pickOf(m) : String((Math.random() * RACES.length) | 0);
  }
  h[ev.k] = G.evLast = G.turn;
  G.events.push(ev);
}
