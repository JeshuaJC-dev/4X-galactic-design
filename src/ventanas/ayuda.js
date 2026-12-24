/* ---------- ayuda del juego y botones del menú ---------- */
function helpKeys() {
  $('#helpk').innerHTML = KACT.filter(k => k.length > 2)
    .map(([a, l]) => `<span><kbd>${kn(a)}</kbd><i>${l}</i></span>`)
    .join('');
}
const HELP = [
  [
    'find',
    'Explorar',
    'Los sistemas lejanos empiezan sin explorar. Envía exploradores, o ponlos en automático, para descubrir planetas, rasgos y anomalías. Pulsa una estrella para abrir su mapa y Esc para volver a la galaxia.',
  ],
  [
    'pl',
    'Colonizar',
    'Un colonizador con colonos funda una colonia donde el clima lo permita. Cada mundo tiene su tipo, sus rasgos y su especialización. Más adelante puedes terraformarlo o convertirlo en un mundo especial.',
  ],
  [
    'cr',
    'Economía',
    'Los impuestos, las fábricas y el comercio dan créditos; las minas, mineral y cristal. Las naves que superan tu capacidad naval cuestan mantenimiento cada turno. Si no puedes pagarlo, la flota se deteriora.',
  ],
  [
    'mkt',
    'Compañías',
    'Empresas independientes abren filiales en los sistemas de todos. Compra sus acciones en Mercado para cobrar dividendos. Con 51 de las 100 mandas en ella, y puedes cortar el suministro a un rival.',
  ],
  [
    'mkt',
    'Préstamos',
    'Los rivales también se mueven por dinero. En Mercado › Préstamos prestas y pides. Si alguien no te paga, te quedas con sus acciones o sus minas. También puedes nacionalizar una filial, pero otras se marcharán.',
  ],
  [
    'sci',
    'Ciencia',
    'Las tres ramas investigan a la vez. Elige en el árbol cualquier tecnología abierta o marca una lejana como meta. Algunas son peligrosas: avisan de su riesgo antes de empezar.',
  ],
  [
    'doc',
    'Gobierno',
    'La cohesión sirve para adoptar doctrinas, activar edictos y elegir una senda de ascensión. Tu identidad política decide qué te piden las facciones, y cada especie de tus mundos tiene sus propios derechos.',
  ],
  [
    'star',
    'Megaproyectos',
    'Junta créditos, mineral y materia oscura. Se levantan en cuatro fases, y entre una y otra decides quién ayuda, para qué servirán y cómo se inauguran. Hay tres obras únicas en la galaxia: puedes asociarte con un rival, sabotearle o quitarle el planeta con la obra dentro.',
  ],
  [
    'turn',
    'Situaciones',
    'Lo que puede salir mal tiene una barra en el Diario: una rebelión, la falta de dinero o una gran amenaza. Allí ves cuánto avanza cada turno, por qué, y qué puedes hacer para frenarla.',
  ],
  [
    'flag',
    'Diplomacia',
    'Cuando encuentras a otro imperio, primero hay que entenderse. Después puedes comerciar, aliarte, fundar una federación, exigir vasallaje, reclamar planetas o votar leyes en el Consejo Galáctico. Cada líder recuerda lo que le haces: se le ve en la cara y cambia lo que opina de ti.',
  ],
  [
    'ship',
    'Guerra',
    'Para conquistar un mundo poblado, destruye sus defensas, echa a sus naves y desembarca transportes de tropas. Puedes dirigir tú el combate en la superficie o dejarlo en automático. La postura de cada flota decide si ataca, defiende, se retira o asedia.',
  ],
  [
    'flt',
    'Flotas',
    'Crea tus modelos en el Diseñador y agrupa las naves en el gestor de flotas, que repone las bajas. Cada arma es buena contra una defensa y mala contra otra. Las batallas se pueden ver en 3D.',
  ],
  [
    'warn',
    'Amenazas',
    'Hay piratas y leviatanes desde el principio. A media partida despierta una amenaza distinta en cada galaxia, y más tarde puede llegar la Crisis Galáctica. No tienes por qué vencerlas en solitario.',
  ],
  [
    'star',
    'Victoria',
    'Ganas por conquista si eliminas o conviertes en vasallos a todos los rivales, o por puntos si tienes la mejor puntuación en el último turno. Si reúnes más de la mitad del poder de la galaxia, los demás se unirán contra ti.',
  ],
  [
    'play',
    'Avisos y turnos',
    'Abajo a la derecha aparece lo que necesita tu atención. El botón Auto pasa los turnos solo y se detiene cuando ocurre algo importante.',
  ],
];
function openHelp() {
  helpKeys();
  $('#helpg').innerHTML = HELP.map(([i, t, d]) => `<section><h3>${ico(i)}<span>${t}</span></h3><p>${d}</p></section>`).join('');
  $('#helpi').textContent = G
    ? G.f.length > 2
      ? `${G.f.length - 1} imperios rivales compiten contigo por ${G.planets.length} planetas.`
      : `Un imperio rival compite contigo por ${G.planets.length} planetas.`
    : 'Varios imperios rivales compiten contigo por los planetas de la galaxia.';
  $('#help').hidden = false;
}
$('#tcont').onclick = () => {
  $('#titlec').hidden = true;
  render();
  if (G.over) showEnd();
  else showEvent();
};
$('#tnew').onclick = () => p3Enter(openSetup);
$('#tweek').onclick = startWeekly;
$('#tach').onclick = openAch;
$('#tsaves').onclick = () => openSaves();
$('#thelp').onclick = openHelp;
$('#tcred').onclick = () => {
  $('#cred').hidden = false;
};
$('#bsave').onclick = () => openSaves();
