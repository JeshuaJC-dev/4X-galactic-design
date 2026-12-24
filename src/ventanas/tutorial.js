/* ---------- tutorial guiado ---------- */
const TUTOKEY = 'imperios-vacio-tutorial';
let tuto = null;

const myType = k => myS().find(s => s.type === k);
// cada paso: texto, elementos a resaltar (el primero visible) y condición para avanzar solo (sin ella, botón Siguiente)
const tgP = () => (G && G.tuto ? P(G.tuto.target) : null);
const TUTO = [
  {
    t: 'Bienvenida',
    d: () =>
      `Esta es una galaxia de práctica: pequeña, sin piratas ni sorpresas. Diriges ${empA(0)} desde ${homeP() ? homeP().name : 'tu mundo natal'}. Empiezas viendo el interior de tu sistema estelar: tu planeta, sus vecinos y los objetos que lo rodean. Tu partida real queda guardada aparte y no se toca.`,
    hl: [],
  },
  {
    t: 'Tu mundo natal',
    d: () => `Selecciona ${homeP().name} en la lista o tocándolo en el mapa.`,
    hl: () => [`#ol [data-sp="${homeP().id}"]`, '#mtog'],
    ok: () => sel && sel.k === 'p' && sel.id === homeP().id,
  },
  {
    t: 'El panel del planeta',
    d: () =>
      'Se divide en pestañas: Resumen (población, impuestos, mineral), Edificios, Astillero y Más (superficie y proyectos). Pasa el ratón por cualquier cifra o botón para ver su detalle y su coste.',
    hl: ['#pane .ptabs'],
    tab: 'res',
  },
  {
    t: 'Construye',
    d: () =>
      'Las minas dan mineral, las fábricas créditos y los laboratorios ciencia. Cada tarjeta muestra cuánto gana la siguiente y su coste con el icono de cada recurso (en rojo, lo que te falta). Construye dos edificios cualesquiera.',
    hl: ['#pane .tiles'],
    tab: 'edi',
    start: () => ({ n: homeP().mines + homeP().fac + homeP().labs }),
    ok: s => homeP().mines + homeP().fac + homeP().labs >= s.n + 2,
  },
  {
    t: 'Astillero',
    d: () =>
      `En la pestaña Astillero cada nave indica para qué sirve, su daño, casco, velocidad, coste y mantenimiento. Más adelante podrás crear tus propias naves de guerra con el Diseñador (tecla ${kn('dsg')}). Construye un Explorador.`,
    hl: ['#pane .shl'],
    tab: 'ast',
    start: () => ({ n: myS().length }),
    ok: s => myS().length > s.n,
  },
  {
    t: 'La barra superior',
    d: () =>
      'Pasa el ratón sobre tus créditos: verás de dónde vienen y en qué se gastan. Lo mismo con ciencia, mineral, población y flota.',
    hl: ['#res [data-tt="cr"]', '#res'],
  },
  {
    t: 'Investiga',
    d: () =>
      'Abre la ciencia en la barra superior y elige una tecnología abierta en cada rama. Las tres investigan a la vez. Si quieres llegar a una lejana, púlsala y elige «Investigar hasta aquí».',
    hl: ['#res [data-v="sci"]'],
    ok: () => view === 'sci',
  },
  {
    t: 'Coloniza',
    d: () =>
      `Selecciona el colonizador (ya lleva colonos) y haz clic derecho sobre ${tgP() ? tgP().name : 'el planeta marcado'}, el mundo templado de tu sistema, para enviarlo (en el móvil, tócalo y elige «Mover nave aquí»). La vista Clima del mapa muestra la habitabilidad.`,
    hl: () => {
      const c = myType('col');
      return c ? [`#ol [data-ss="${c.id}"]`, '#mtog', '#lens [data-lens="hab"]'] : [];
    },
    ok: () => {
      const c = myType('col');
      return !c || c.dest != null || myP().length > 1;
    },
  },
  {
    t: 'Fin del turno',
    d: () =>
      `Cuando hayas dado tus órdenes, pasa el turno (también con la tecla ${kn('end')}). Tus naves se mueven y verás cuántos turnos les faltan.`,
    hl: ['#endb'],
    start: () => ({ t: G.turn }),
    ok: s => G.turn > s.t,
  },
  {
    t: 'Funda la colonia',
    d: () =>
      `Pasa turnos hasta que el colonizador llegue a ${tgP() ? tgP().name : 'su destino'}. Entonces selecciónalo y usa «Colonizar»: tú eliges cuántos colonos dejas; el resto sigue a bordo para otra colonia.`,
    hl: ['#pane .xfer', '#pane [data-a="un"]', '#endb'],
    ok: () => myP().length > 1,
  },
  {
    t: 'Explora',
    d: () => 'Selecciona el explorador y activa su exploración automática: descubrirá planetas y anomalías por su cuenta.',
    hl: () => {
      const e = myType('exp');
      return e ? [`#pane [data-a="autoexp"]`, `#ol [data-ss="${e.id}"]`, '#mtog'] : [];
    },
    ok: () => {
      const e = myType('exp');
      return !e || e.auto || e.dest != null;
    },
  },
  {
    t: 'La galaxia',
    d: () =>
      `Pulsa «Vista galáctica» (o la tecla ${kn('map')}) para ver la galaxia entera. Allí, haz clic en una estrella para entrar en su sistema; ${kn('map')} o Esc te devuelven fuera. Tu explorador irá revelando los sistemas cercanos.`,
    hl: ['#sysbar [data-a="galaxy"]'],
    ok: () => SYSM == null,
  },
  {
    t: 'Avisos',
    d: () =>
      'Aquí aparece lo que necesita tu atención: naves sin órdenes, enemigos cerca, astilleros libres… Tócalos para ir directamente.',
    hl: ['#al'],
  },
  {
    t: 'Avance automático',
    d: () =>
      'Con Auto los turnos pasan solos hasta que ocurre algo importante. Con el botón de ajustes eliges la velocidad y qué lo detiene.',
    hl: ['#autow'],
  },
  {
    t: 'Diplomacia y victoria',
    d: () =>
      'En Diplomacia tratas con los imperios que conozcas; en la puntuación ves tu puesto y cómo ganar. En Opciones puedes cambiar el idioma y las teclas, y en Ayuda tienes el resumen de todas las reglas. ¡Suerte, comandante!',
    hl: ['#res [data-v="dip"]', '#res [data-v="vic"]'],
  },
];
function startTuto() {
  tuto = { i: 0, s: null };
  document.querySelectorAll('.ov').forEach(o => {
    if (o.id === 'help') o.hidden = true;
  });
  enterTuto();
  render();
}
function enterTuto() {
  const st = TUTO[tuto.i];
  tuto.s = st.start ? st.start() : null;
  tuto.sc = false;
  if (st.tab && view === 'sel' && sel && sel.k === 'p' && plTab !== st.tab) {
    plTab = st.tab;
    setTimeout(render, 0);
  }
}
function endTuto(done) {
  tuto = null;
  if (done) unlockAch('tuto');
  try {
    localStorage.setItem(TUTOKEY, '1');
  } catch (e) {}
  $('#tuto').hidden = true;
  $('#tuhl').hidden = true;
  if (done) playSfx('col');
}
function finTuto() {
  unlockAch('tuto');
  try {
    localStorage.setItem(TUTOKEY, '1');
  } catch (e) {}
  playSfx('col');
  if (isTuto()) {
    tuto.fin = true;
    tutoTick();
  } else endTuto(true);
}
function tutoTick() {
  const box = $('#tuto'),
    hl = $('#tuhl');
  if (!box) return;
  if (!tuto || !G || G.over) {
    box.hidden = true;
    hl.hidden = true;
    return;
  }
  if (tuto.fin) {
    box.hidden = false;
    hl.hidden = true;
    box.innerHTML = `<b>¡Tutorial completado!</b><p>Ya sabes construir, investigar, colonizar y moverte por la galaxia. Puedes seguir jugando aquí para practicar o volver al menú y empezar tu partida.</p><div class="btns"><button data-tu="stay">Seguir practicando</button><button class="pri" data-tu="exit">Volver al menú</button></div>`;
    return;
  }
  let st = TUTO[tuto.i];
  while (st.ok && st.ok(tuto.s || {})) {
    if (++tuto.i >= TUTO.length) {
      finTuto();
      return;
    }
    enterTuto();
    st = TUTO[tuto.i];
  }
  box.hidden = false;
  box.innerHTML = `<div class="tuh"><small>Tutorial · ${tuto.i + 1}/${TUTO.length}</small><button data-tu="skip">${isTuto() ? 'Salir' : 'Saltar'}</button></div><b>${st.t}</b><p>${st.d()}</p>${st.ok ? '<p class="note">Se avanza solo cuando lo hagas.</p>' : ''}<div class="btns">${tuto.i ? '<button data-tu="prev">Atrás</button>' : ''}${st.ok ? '' : `<button class="pri" data-tu="next">${tuto.i === TUTO.length - 1 ? 'Terminar' : 'Siguiente'}</button>`}</div>`;
  placeTuto();
}
function placeTuto() {
  const hl = $('#tuhl');
  if (!tuto) {
    hl.hidden = true;
    return;
  }
  const st = TUTO[tuto.i],
    sels = typeof st.hl === 'function' ? st.hl() : st.hl;
  // el primer elemento visible y no tapado por otro (en el móvil el panel cubre la lista)
  const box = $('#tuto'),
    seen = e => {
      if (!e || e.offsetParent === null || !e.getClientRects().length) return false;
      if (!tuto.sc && e.closest('#side,#cmd,#ol')) {
        e.scrollIntoView({ block: 'nearest' });
      }
      const r = e.getBoundingClientRect(),
        x = Math.min(innerWidth - 2, Math.max(1, r.left + r.width / 2)),
        y = Math.min(innerHeight - 2, Math.max(1, r.top + Math.min(r.height / 2, 20)));
      box.style.pointerEvents = 'none';
      const t = document.elementFromPoint(x, y);
      box.style.pointerEvents = '';
      return !!t && (e.contains(t) || t.contains(e));
    };
  const el = sels.map(s => document.querySelector(s)).find(seen);
  tuto.sc = true;
  if (!el) {
    hl.hidden = true;
    return;
  }
  const r = el.getBoundingClientRect(),
    cl = el.closest('#side,#cmd,#outl'),
    c = cl ? cl.getBoundingClientRect() : { top: 0, bottom: innerHeight, left: 0, right: innerWidth };
  const t = Math.max(r.top, c.top) - 5,
    b = Math.min(r.bottom, c.bottom) + 5,
    l = Math.max(r.left, c.left) - 5,
    rt = Math.min(r.right, c.right) + 5;
  if (b - t < 12) {
    hl.hidden = true;
    return;
  }
  Object.assign(hl.style, { left: l + 'px', top: t + 'px', width: rt - l + 'px', height: b - t + 'px' });
  hl.hidden = false;
}
$('#tuto').addEventListener('click', e => {
  const b = e.target.closest('[data-tu]');
  if (!b || !tuto) return;
  const k = b.dataset.tu;
  if (k === 'exit') {
    endTuto(false);
    leaveTutorial();
    return;
  }
  if (k === 'stay') {
    endTuto(false);
    render();
    return;
  }
  if (k === 'skip') {
    if (isTuto()) {
      endTuto(false);
      leaveTutorial();
    } else endTuto(false);
  } else if (k === 'prev') {
    tuto.i = Math.max(0, tuto.i - 1);
    enterTuto();
  } else if (k === 'next') {
    if (++tuto.i >= TUTO.length) {
      finTuto();
      return;
    }
    enterTuto();
  }
  playSfx('click');
  tutoTick();
});
addEventListener('resize', () => tuto && placeTuto());
document.addEventListener('scroll', () => tuto && placeTuto(), true);
// el tutorial usa su propia partida: la tuya queda intacta en su ranura
function startTutorial() {
  if (G && !isTuto()) save();
  setAuto(false);
  tuto = null;
  newTutorial();
  startCam(home());
  plTab = 'res';
  genBg();
  document.querySelectorAll('.ov').forEach(o => (o.hidden = true));
  outl = !mobile();
  $('#toasts').innerHTML = '';
  startTuto();
}
function leaveTutorial() {
  tuto = null;
  $('#tuto').hidden = true;
  $('#tuhl').hidden = true;
  G = loadGame();
  if (G) {
    initMeta();
    for (const x of G.ships) {
      if (x.cap === undefined) x.cap = null;
    }
    genBg();
    startCam(home());
    updVis();
    render();
  }
  showTitle();
}
$('#ttut').onclick = startTutorial;
$('#ttuto').onclick = () => {
  $('#help').hidden = true;
  startTutorial();
};
