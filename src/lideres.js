/* ---------- líderes rivales: ánimo, memoria y voz ----------
 Solo para la relación con el jugador. d es G.dip[i].
 d.rem {clave:{n,t,p}} guarda lo importante que le has hecho (veces, último turno y, en «mundo», el nombre del planeta): addMem lo rellena con remNote() a partir
 del texto y conquerPlanet con remWorld(). A diferencia de d.mem (los últimos seis apuntes), no se pierde por hacer otras cosas: se va borrando solo en DEED[k].f turnos.
 grudge(i) es lo que pesa todo junto y mueve la opinión a la que tiende (diplo y stepVassal). leadMood(i) da el gesto (claves de FPOSE en ui-caras.js),
 leadSay(i) la frase y LVOZ[raza] las voces de cada líder. */
const DEED = {
  guerra: { n: 'Le declaraste la guerra', v: -10, f: 60, re: /^Les declaraste la guerra|^Entraste en gu/ },
  traicion: {
    n: 'No cumpliste tu palabra',
    v: -12,
    f: 80,
    re: /^(Traicionaste|Rompiste la tregua|Rompiste el pacto|Abandonaste|Nos abandonaste|Retiraste la garantía)/,
  },
  sabotaje: { n: 'Pilló a tus espías', v: -10, f: 60, re: /^(Sabotea|Pillaron a tus espías)/ },
  deuda: { n: 'No le pagaste lo que debías', v: -10, f: 60, re: /^(No pagaste|Dejaste una deuda)/ },
  mundo: { n: 'Le quitaste {0}', v: -7, f: 80 },
  presion: {
    n: 'Le apretaste las tuercas',
    v: -6,
    f: 40,
    re: /^(Tributo exigido|Intento de extorsión|Exigiste su vasallaje|Impuesto embargo|Le cortaste los suministros|Te quedaste con sus acciones|Explotas sus minas)/,
  },
  ayuda: {
    n: 'Estuviste cuando te necesitaba',
    v: 10,
    f: 80,
    re: /^(Cumpliste el pacto|Acogiste|Diste un hogar|Les ayudaste|Les perdonaste|Les concediste|Vencisteis juntos|Liberas|Das la ciudadanía)/,
  },
  trato: {
    n: 'Cumples lo que firmas',
    v: 5,
    f: 50,
    re: /^(Devolviste|Saldaste|Negocios que|Alianza militar firmada|Pacto defensivo firmado|Fundasteis|Construís|Compartisteis|Intercambio científico|Garantizaste|Acuerdo comercial firmado|Compra bilateral|Venta bilateral|Les prestaste|Regalo)/,
  },
};
const GRUDGE_MAX = [-20, 15];
function remNote(i, m) {
  const d = G.dip && G.dip[i];
  if (!d) return;
  for (const k in DEED)
    if (DEED[k].re && DEED[k].re.test(m)) {
      remAdd(d, k);
      return;
    }
}
function remAdd(d, k, p) {
  const r = d.rem || (d.rem = {}),
    x = r[k] && remLeft(r, k) > 0 ? r[k] : (r[k] = { n: 0 });
  x.n++;
  x.t = G.turn;
  if (p) x.p = p;
}
function remWorld(i, p) {
  const d = G.dip && G.dip[i];
  if (d) remAdd(d, 'mundo', p.name);
}
const remLeft = (r, k) => (r[k] ? Math.max(0, DEED[k].f - (G.turn - r[k].t)) : 0);
// repetir pesa más (hasta el doble) y el tiempo lo va borrando
const remVal = (r, k) => (DEED[k].v * Math.min(2, 1 + 0.25 * (r[k].n - 1)) * remLeft(r, k)) / DEED[k].f;
const remList = i => {
  const r = G.dip[i]?.rem || {};
  return Object.keys(r)
    .filter(k => DEED[k] && remLeft(r, k) > 0)
    .map(k => ({ k, v: remVal(r, k), left: remLeft(r, k), n: r[k].n, p: r[k].p }))
    .sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
};
const grudge = i =>
  Math.max(
    GRUDGE_MAX[0],
    Math.min(
      GRUDGE_MAX[1],
      remList(i).reduce((a, x) => a + x.v, 0),
    ),
  );
const MOODS = {
  sereno: 'En calma',
  feliz: 'De buen humor',
  frio: 'Distante',
  furia: 'En cólera',
  altivo: 'Arrogante',
  hundido: 'Sin esperanza',
};
// ha perdido más de la mitad de lo que llegó a tener, o se arrastra al final de una guerra que va perdiendo
const leadSunk = i => {
  const f = G.f[i],
    pk = f.pk || 0;
  return (pk >= 110 && empVal(i) < pk * 0.5) || ((f.wx || 0) >= 85 && G.dip[i].state === 'war' && ratio(i) < 0.8);
};
function leadMood(i) {
  const d = G.dip[i];
  if (leadSunk(i) || (d.vas && d.op < 0)) return 'hundido';
  const r = ratio(i);
  if (d.state === 'war') return r > 1.4 && warScore(i) < 5 ? 'altivo' : 'furia';
  if (d.op <= -50) return 'furia';
  if (d.op <= -15) return r > 1.5 ? 'altivo' : 'frio';
  if (d.op >= 30) return 'feliz';
  return r > 1.7 && d.op < 10 && !d.ally && !d.def ? 'altivo' : 'sereno';
}
// qué dice: lo que más le pesa y encaja con su ánimo, alternado con su frase de estado
function leadSay(i, mood = leadMood(i)) {
  const V = LVOZ[G.f[i].race] || LVOZ[0];
  if (mood === 'hundido') return { k: 'hundido', t: V.hundido };
  const L = remList(i).filter(x => Math.abs(x.v) >= 2 && (mood === 'sereno' || x.v > 0 === (mood === 'feliz')));
  if (L.length && (G.turn + i) % 3) {
    const x = L[(G.turn + i) % 3 === 2 && L[1] ? 1 : 0];
    return { k: x.k, t: V[x.k], p: x.p };
  }
  return { k: mood, t: V[mood] };
}
const LVOZ = [
  {
    feliz: 'Da gusto encontrar a alguien con quien se puede hablar. Contad con nosotros.',
    sereno: 'Mi despacho está abierto. ¿De qué queréis hablar?',
    frio: 'Os escucho, pero no esperéis un brindis.',
    furia: 'Intenté evitar esta guerra. Ahora pienso ganarla.',
    altivo: 'Mis asesores dicen que ya no necesitamos ser tan amables. Empiezo a creerles.',
    hundido: 'He firmado demasiadas cartas de pésame esta semana. Decid qué queréis.',
    guerra: 'Vosotros disparasteis primero. En la Tierra se estudia en las escuelas.',
    traicion: 'Vuestra firma ya no vale ni la tinta. Lo sabe toda la galaxia.',
    sabotaje: 'Encontramos a vuestros agentes. Uno todavía llevaba el billete de vuelta.',
    deuda: 'Mi Parlamento pregunta cada semana por ese dinero. Yo ya no sé qué decirles.',
    mundo: 'En {0} vivía gente que me votó. No he olvidado ni un nombre.',
    presion: 'Presionar a un vecino es fácil. Volver a cenar con él, no tanto.',
    ayuda: 'Cuando todo ardía, aparecisteis vosotros. Eso no se olvida.',
    trato: 'Cumplís lo que firmáis. Ojalá pudiera decir lo mismo de todos.',
    si: 'Me parece justo. Lo firmo ahora mismo.',
    no: 'No puedo llevar eso ante mi pueblo. Y no quiero.',
  },
  {
    feliz: 'Lucháis bien y habláis poco. Así me gustan los vecinos.',
    sereno: 'Habla. Mis garras están quietas, por ahora.',
    frio: 'Cada palabra vuestra huele a trampa.',
    furia: '¡Colgaré vuestra bandera junto a los cráneos!',
    altivo: 'Una presa que pide audiencia. Qué novedad.',
    hundido: 'Mi trono está frío y mis nidos, vacíos. No os riais.',
    guerra: 'Vosotros abristeis la caza. No lloréis cuando os muerda.',
    traicion: 'Hasta las serpientes avisan antes de morder. Vosotros, no.',
    sabotaje: 'Vuestros espías gritaron vuestro nombre. Tardaron poco.',
    deuda: 'Me debéis botín. Un kessari cobra siempre, en créditos o en huesos.',
    mundo: '{0} era mi coto de caza. Volveré a por él con toda la manada.',
    presion: '¿Exigir? ¿A mí? He matado por menos antes del desayuno.',
    ayuda: 'Sangrasteis a mi lado. Mi nido lleva vuestra marca.',
    trato: 'Pagáis y cumplís. Aburrido, pero lo respeto.',
    si: 'Hecho. Y que nadie diga que Sszar no sabe negociar.',
    no: 'Repetidlo y os arranco la lengua.',
  },
  {
    feliz: 'La Colmena canta vuestro nombre. Es un honor poco común.',
    sereno: 'Mil oídos os escuchan a través de mí.',
    frio: 'La Colmena ha cerrado las celdas que dan a vuestro lado.',
    furia: 'Por cada obrera caída nacerán cien soldados. Contadlos.',
    altivo: 'Sois pocos y hacéis mucho ruido. La Colmena es lo contrario.',
    hundido: 'Hay silencio en las galerías. Nunca había oído el silencio.',
    guerra: 'Rompisteis la cera del nido. Todas lo sentimos a la vez.',
    traicion: 'En la Colmena no existe la palabra «traición». Nos la habéis enseñado.',
    sabotaje: 'Un parásito entró en nuestras cámaras. Olía a vosotros.',
    deuda: 'Prestamos néctar y devolvisteis cáscaras. La Colmena lleva la cuenta.',
    mundo: 'Las larvas de {0} ya no responden. Las sigo llamando.',
    presion: 'Apretar un panal no da más miel. Da aguijones.',
    ayuda: 'Protegisteis nuestras crías. Ahora también sois nido.',
    trato: 'Traéis lo que prometéis. La Colmena os deja una celda abierta.',
    si: 'La Colmena acepta. Todas a la vez.',
    no: 'Un millón de voces dicen que no.',
  },
  {
    feliz: '¡Mi cliente favorito! Sentaos, invita la casa. Solo hoy.',
    sereno: 'El tiempo es dinero, y hoy os regalo un poco.',
    frio: 'A vosotros os cobro por adelantado.',
    furia: 'Habéis arruinado mi trimestre. Os voy a pasar la factura.',
    altivo: 'He mirado vuestras cuentas. Podría compraros, pero os falta mantenimiento.',
    hundido: 'Lo he vendido casi todo. Me queda el sombrero, y no llevo sombrero.',
    guerra: 'Declararme la guerra a mí, con lo bien que os hacía precio…',
    traicion: 'Romper un contrato tiene una penalización. La letra pequeña soy yo.',
    sabotaje: 'He incluido vuestro sabotaje en la partida de «deudas pendientes».',
    deuda: 'No pagar a un solano. Hay que tener valor, o muy mala memoria.',
    mundo: '{0} daba un doce por ciento anual. ¡Un doce!',
    presion: 'Eso no es negociar, es atracar. Y yo sé distinguirlos: he hecho las dos cosas.',
    ayuda: 'Nos salvasteis el negocio. Tenéis crédito aquí, y yo no digo eso nunca.',
    trato: 'Cuentas claras y sonrisa en la puerta. Volved cuando queráis.',
    si: '¡Trato hecho! Antes de que me arrepienta.',
    no: 'A ese precio, ni la hora.',
  },
  {
    feliz: 'Vuestra frecuencia y la nuestra forman un acorde. Es hermoso.',
    sereno: 'Resonamos. Emitid vuestra pregunta.',
    frio: 'Detectamos ruido en vuestras intenciones.',
    furia: 'Un cristal roto corta mejor que uno entero.',
    altivo: 'Hemos simulado vuestro futuro nueve mil veces. En ocho mil novecientas, os arrodilláis.',
    hundido: 'El Coro ha perdido voces. La canción ya no se sostiene.',
    guerra: 'Registramos el instante exacto en que atacasteis. Lo reproducimos cada día.',
    traicion: 'Vuestra palabra tiene una vida media de pocos turnos.',
    sabotaje: 'Una nota falsa entró en el Coro. La seguimos hasta vosotros.',
    deuda: 'La ecuación era sencilla: recibisteis, debíais devolver. Falta un término.',
    mundo: '{0} era una nota grave en nuestro canto. Ahora hay un hueco.',
    presion: 'La presión forma cristales. También los hace estallar.',
    ayuda: 'No había ninguna ventaja en ayudarnos, y lo hicisteis. Seguimos estudiándolo.',
    trato: 'Vuestros datos coinciden con vuestras promesas. Es estadísticamente raro.',
    si: 'Armonía alcanzada. Aceptamos.',
    no: 'Disonancia. Rechazado.',
  },
  {
    feliz: '¡Sacad la bebida buena! Han venido los únicos que nos aguantan el ritmo.',
    sereno: 'El fuego está encendido. Hablad mientras dure la leña.',
    frio: 'Mis jinetes duermen con las botas puestas. Por vosotros.',
    furia: '¡Los siete clanes cabalgan contra vosotros! ¡Escuchad los cuernos!',
    altivo: 'Mis exploradores vieron vuestra flota y pensaron que era un mercadillo.',
    hundido: 'Quedan tres hogueras donde hubo siete. Sentaos lejos de los niños.',
    guerra: 'Vinisteis de noche y con acero. Los abuelos ya lo cantan.',
    traicion: 'Compartisteis nuestro pan y escupisteis en él. Entre los Tharn eso se paga.',
    sabotaje: 'Cogimos a vuestra rata en la forja. Ahora barre los establos.',
    deuda: 'Una deuda con los clanes se hereda. Avisad a vuestros nietos.',
    mundo: 'En {0} está enterrado mi padre. Quitad vuestras botas de su tumba.',
    presion: 'Un Tharn no paga por respirar. Probad otra vez, y traed vendas.',
    ayuda: 'Los clanes no olvidan. Tenéis un sitio junto al fuego, siempre.',
    trato: 'Trueque limpio, mano firme. Así se hacían las cosas antes.',
    si: '¡Por el acero y por la sal, de acuerdo!',
    no: 'Eso no lo aceptaría ni mi montura.',
  },
  {
    feliz: 'Sois buenos vecinos y mejores alumnos. Pasad, hay café.',
    sereno: 'Contadme. Escuchar es la mitad de mi oficio.',
    frio: 'Rezo por vosotros. Y también cierro la puerta con llave.',
    furia: 'He dado la absolución a mis soldados. A vosotros, todavía no.',
    altivo: 'La soberbia es pecado, así que diré solo que nos va muy bien.',
    hundido: 'Hoy he enterrado a novicios. Hablad bajo, por favor.',
    guerra: 'Atacasteis un colegio con las luces encendidas. Lo tengo en mis oraciones, y en mis informes.',
    traicion: 'Perdonar es mi deber. Volver a fiarme, no.',
    sabotaje: 'Vuestro agente pidió confesión. Fue muy instructivo.',
    deuda: 'Aquel dinero era para un hospital. Pensadlo cuando durmáis.',
    mundo: 'En {0} dejamos una biblioteca. Decidme al menos que sigue en pie.',
    presion: 'La fuerza convence a los cobardes. Os habéis equivocado de orden.',
    ayuda: 'Abristeis la puerta a quien huía. No hace falta que os explique lo que eso vale.',
    trato: 'Hacéis lo que decís. Es una virtud más rara que los milagros.',
    si: 'Bendito sea el sentido común. Aceptamos.',
    no: 'Mi conciencia dice que no, y mi consejo también.',
  },
  {
    feliz: 'Marea alta y aguas tibias: así nos sentimos con vosotros.',
    sereno: 'El agua está en calma. Decid lo que traéis.',
    frio: 'Entre vosotros y nosotros hay hielo. No lo piséis.',
    furia: 'El mar no odia a los barcos que hunde. Yo sí.',
    altivo: 'Las olas pequeñas siempre creen que son el mar.',
    hundido: 'El mar se retira y no sabemos si volverá.',
    guerra: 'Enturbiasteis nuestras aguas con sangre. Tardan años en aclararse.',
    traicion: 'Vuestras promesas son espuma: brillan y desaparecen.',
    sabotaje: 'Hallamos vuestro anzuelo en nuestras redes. Qué torpeza.',
    deuda: 'Os prestamos agua y nos devolvisteis sal.',
    mundo: 'Los arrecifes de {0} eran más viejos que vuestra especie. Cuidadlos, al menos.',
    presion: 'Quien empuja el agua acaba mojado.',
    ayuda: 'Fuisteis puerto en plena tormenta. Nuestros mapas ya os llaman así.',
    trato: 'Lo que va con vosotros, vuelve. Como la marea.',
    si: 'Que fluya. Estamos de acuerdo.',
    no: 'Esa corriente no la seguimos.',
  },
  {
    feliz: 'Sois piedra buena. No se lo digo a cualquiera.',
    sereno: 'Hablad despacio. Yo pienso despacio.',
    frio: 'Sois grava en el engranaje.',
    furia: 'Montaña despierta. Montaña cae encima.',
    altivo: 'He tenido piedras en el zapato más grandes que vuestro imperio.',
    hundido: 'Me quedan grietas donde tenía mundos.',
    guerra: 'Golpeasteis primero. La roca recuerda cada golpe.',
    traicion: 'Vuestra palabra es arena. Yo no construyo sobre arena.',
    sabotaje: 'Gusanos en mi cantera. Con vuestro uniforme.',
    deuda: 'Falta mineral. Lo he contado tres veces, y tardo mucho en contar.',
    mundo: '{0} tenía el mejor granito. Me lo devolveréis, o me comeré vuestra luna.',
    presion: 'Podéis empujar. Yo no me muevo.',
    ayuda: 'Sostuvisteis el techo cuando caía. Hermanos de roca.',
    trato: 'Buen peso, buena medida. Seguid así.',
    si: 'Bien. Sellado en piedra.',
    no: 'No. Y tardaré un siglo en cambiar de idea.',
  },
  {
    feliz: 'Vuestra mente es cálida. Nos gusta descansar cerca.',
    sereno: 'No hace falta que habléis. Pero nos gusta el sonido.',
    frio: 'Pensáis una cosa y decís otra. Se nota el eco.',
    furia: 'Os oiremos gritar por dentro mucho antes de que gritéis.',
    altivo: 'Ya sabemos qué vais a pedir. Y ya sabéis la respuesta.',
    hundido: 'Éramos una sola voz. Ahora somos un susurro.',
    guerra: 'Oímos la orden de ataque en vuestra cabeza un instante antes que los cañones.',
    traicion: 'Supimos que mentíais al firmar. Quisimos equivocarnos.',
    sabotaje: 'Enviar espías a un pueblo que lee mentes. De verdad.',
    deuda: 'Pensáis en esa deuda más de lo que admitís.',
    mundo: 'Aún oímos soñar a los de {0}. Sueñan con nosotros.',
    presion: 'Bajo vuestra amenaza hay miedo. Lo oímos muy bien.',
    ayuda: 'Lo hicisteis sin esperar nada. Lo sabemos: miramos.',
    trato: 'Decís lo que pensáis. Qué descanso.',
    si: 'Sí. Lo decidimos antes de que preguntarais.',
    no: 'No. Y ya lo sabíais.',
  },
  {
    feliz: 'Hay cubierta libre a mi lado. No la ofrezco a menudo.',
    sereno: 'Puente a la escucha. Sed breves.',
    frio: 'Mantened la distancia y las escotillas a la vista.',
    furia: 'Todas las baterías cargadas. No habrá segundo aviso.',
    altivo: 'Mis cadetes usan vuestras formaciones como ejemplo de lo que no se hace.',
    hundido: 'Doce naves con las luces apagadas. Conocía a cada tripulación.',
    guerra: 'Abristeis fuego sin bandera de aviso. Consta en el cuaderno de bitácora.',
    traicion: 'En la Armada, a quien abandona su puesto se le deja en el muelle. Vosotros ya estáis en él.',
    sabotaje: 'Vuestro saboteador dejó la llave inglesa. Os la devolveré a gran velocidad.',
    deuda: 'Con ese dinero se pagaba el oxígeno. Haced la cuenta.',
    mundo: '{0} era lo más parecido a un puerto que hemos tenido.',
    presion: 'He visto amenazas mejores dibujadas en un hangar.',
    ayuda: 'Respondisteis a nuestra llamada de socorro. Una tripulación no olvida eso.',
    trato: 'Rumbo estable y palabra firme. Bien por vosotros.',
    si: 'Recibido y conforme. Cambio.',
    no: 'Negativo. Despejad el canal.',
  },
  {
    feliz: 'Donde pisáis, brota algo bueno. Quedaos.',
    sereno: 'La red os oye. Tenemos todo el tiempo del suelo.',
    frio: 'Notamos algo amargo en la tierra que compartimos.',
    furia: 'Todo lo que levantáis acabará siendo abono.',
    altivo: 'Los árboles altos se ríen del moho. Luego caen.',
    hundido: 'Nos hemos secado hasta la raíz. Queda una espora. Quizá baste.',
    guerra: 'Quemasteis el bosque. Del fuego también se crece.',
    traicion: 'Arrancasteis el injerto cuando ya había prendido.',
    sabotaje: 'Algo vuestro se pudrió en nuestras raíces. Lo digerimos.',
    deuda: 'Tomasteis savia y no devolvisteis nada. Eso es un parásito.',
    mundo: 'Seguimos vivos bajo el suelo de {0}. Dormid tranquilos.',
    presion: 'Podad cuanto queráis. Rebrotamos.',
    ayuda: 'Nos disteis sombra cuando el sol mataba. Sois parte del bosque.',
    trato: 'Intercambio justo. Así viven los hongos y los árboles.',
    si: 'Que eche raíces. Aceptamos.',
    no: 'Esa semilla no la plantamos.',
  },
];
