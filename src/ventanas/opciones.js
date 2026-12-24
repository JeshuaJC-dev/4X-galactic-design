/* ---------- panel de opciones ---------- */
let optTab = 'juego';
function openOpts() {
  keyCap = null;
  optTab = optTab || 'juego';
  renderOpts();
  $('#optc').hidden = false;
}
function renderOpts() {
  const b = $('#optb');
  if (!b) return;
  $('#optt').innerHTML = [
    ['juego', 'Juego'],
    ['graf', 'Gráficos'],
    ['acc', 'Accesibilidad'],
    ['son', 'Sonido'],
    ['ctl', 'Controles'],
  ]
    .map(([k, n]) => `<button data-otab="${k}" aria-pressed="${optTab === k}">${n}</button>`)
    .join('');
  const seg = (key, list) =>
    `<div class="seg">${list.map(([v, n, d]) => `<button data-oset="${key}" data-v="${v}" aria-pressed="${UOPT[key] === v}">${n}${d ? `<small>${d}</small>` : ''}</button>`).join('')}</div>`;
  const rng = (key, n) =>
    `<label class="orng"><span>${n}</span><input type="range" min="0" max="100" step="5" value="${Math.round(UOPT[key] * 100)}" data-orng="${key}"><b>${Math.round(UOPT[key] * 100)} %</b></label>`;
  let h = '';
  if (optTab === 'juego')
    h = `<h3 class="sub">Idioma del juego</h3><div class="seg langs" data-notr>${Object.entries(LANGS)
      .map(([k, n]) => `<button data-lang="${k}" aria-pressed="${LANG === k}">${n}</button>`)
      .join(
        '',
      )}</div>${LANG !== 'es' ? `<p class="note">La interfaz está traducida; algunos sucesos y textos largos siguen en español por ahora.</p>` : ''}
  <h3 class="sub">Animación del fin del turno</h3>${seg('anim', [
    ['rapida', 'Rápida', '0,5 s'],
    ['normal', 'Normal', '1 s'],
    ['lenta', 'Lenta', '1,8 s'],
    ['off', 'Sin animación', ''],
  ])}
  <h3 class="sub">Desplazar el mapa con el borde de la pantalla</h3>${seg('edge', [
    [false, 'No', ''],
    [true, 'Sí', 'al llevar el ratón al borde'],
  ])}
  <p class="note">El avance automático tiene su propia velocidad en el botón de ajustes junto a «Auto».</p>`;
  else if (optTab === 'graf')
    h = `<h3 class="sub">Efectos visuales</h3>${seg('fx', [
      ['alta', 'Altos', 'galaxia pintada, brillos y rutas animadas'],
      ['baja', 'Bajos', 'más rápido en equipos modestos'],
    ])}
  <h3 class="sub">Modo del mapa automático</h3>${seg('alens', [
    [true, 'Sí', 'cambia según lo que haces'],
    [false, 'No', ''],
  ])}
  <h3 class="sub">Minimapa</h3>${seg('mini', [
    [false, 'No', ''],
    [true, 'Sí', 'la galaxia en pequeño, a la derecha'],
  ])}
  <h3 class="sub">Perspectiva del mapa</h3>${seg('incl', [
    [false, 'Cenital', 'vista desde arriba'],
    [true, 'Inclinada', 'la galaxia y los sistemas se ven en ángulo'],
  ])}
  <h3 class="sub">Nombres en el mapa galáctico</h3>${seg('labels', [
    ['todas', 'Todos los sistemas explorados', ''],
    ['importantes', 'Solo los habitados', ''],
  ])}`;
  else if (optTab === 'acc')
    h = `<h3 class="sub">Tamaño del texto</h3>${seg('txt', [
      ['normal', 'Normal', 'predeterminado'],
      ['grande', 'Grande', '+15 % más legible'],
      ['xl', 'Muy grande', '+30 % en paneles y botones'],
    ])}
  <h3 class="sub">Modo de alto contraste</h3>${seg('hc', [
    [false, 'No', ''],
    [true, 'Sí', 'fondos más opacos, bordes y textos más claros'],
  ])}
  <h3 class="sub">Colores para daltónicos</h3>${seg('cb', [
    [false, 'No', 'colores originales de cada especie'],
    [true, 'Sí', 'paleta Okabe-Ito de alta distinción entre imperios'],
  ])}
  <p class="note">Los cambios se aplican al instante en el mapa, las gráficas y los paneles.</p>`;
  else if (optTab === 'son')
    h = `<h3 class="sub">Volumen</h3>${rng('sfxV', 'Efectos')}${rng('musV', 'Música')}<p class="note">Los botones de la barra superior activan o silencian la música y los efectos.</p>`;
  else {
    h = `<p class="note">Pulsa una tecla para cambiarla y luego la nueva. <kbd>Esc</kbd> cancela. Si la tecla ya estaba en uso, las dos se intercambian. Las flechas siempre mueven el mapa.</p><div class="klist">`;
    for (const [a, n] of KACT) {
      if (a === 'g') {
        h += `<h3 class="sub">${n}</h3>`;
        continue;
      }
      h += `<div class="krow"><span>${n}</span><button data-kb="${a}" class="${keyCap === a ? 'on' : ''}">${keyCap === a ? 'Pulsa una tecla…' : keyLabel(KEYS[a])}</button></div>`;
    }
    h += `</div><button data-kreset>Restablecer teclas</button>`;
  }
  b.innerHTML = h;
}
function applyOpts() {
  if (!(UOPT.anim in ANIMT)) UOPT.anim = 'normal';
  GLIDE_T = ANIMT[UOPT.anim];
  document.documentElement.dataset.txt = UOPT.txt || 'normal';
  document.documentElement.dataset.hc = UOPT.hc ? '1' : '';
  document.documentElement.dataset.mini = UOPT.mini ? '1' : '';
  for (const k in SHIPC) delete SHIPC[k];
  if (G) {
    tKey = '';
    render();
    draw();
    drawMini();
  }
}
$('#optc').addEventListener('click', e => {
  const t = e.target.closest('button,input');
  if (!t) return;
  if (t.dataset.otab) {
    optTab = t.dataset.otab;
    keyCap = null;
    renderOpts();
    return;
  }
  if (t.dataset.lang) {
    if (t.dataset.lang === LANG) return;
    UOPT.lang = t.dataset.lang;
    saveOpts();
    if (G) save();
    try {
      sessionStorage.setItem('imperios-vacio-reabrir', G && !$('#titlec').hidden ? '' : 'opt');
    } catch (e) {}
    location.reload();
    return;
  }
  if (t.dataset.oset) {
    const k = t.dataset.oset,
      v = t.dataset.v;
    UOPT[k] = v === 'true' ? true : v === 'false' ? false : v;
    saveOpts();
    applyOpts();
    renderOpts();
    playSfx('click');
    return;
  }
  if (t.dataset.kb) {
    keyCap = keyCap === t.dataset.kb ? null : t.dataset.kb;
    renderOpts();
    return;
  }
  if (t.hasAttribute('data-kreset')) {
    KEYS = Object.assign({}, KDEF);
    saveKeys();
    keyCap = null;
    renderOpts();
    if (G) render();
  }
});
$('#optc').addEventListener('input', e => {
  const k = e.target.dataset.orng;
  if (!k) return;
  UOPT[k] = +e.target.value / 100;
  e.target.nextElementSibling.textContent = e.target.value + ' %';
  saveOpts();
  if (k === 'musV' && musOn) startMusic();
});
$('#optc').addEventListener('change', e => {
  if (e.target.dataset.orng === 'sfxV') playSfx('click');
});
$('#bopt').innerHTML = ico('tune') + '<span>Opciones</span>';
$('#bopt').onclick = openOpts;
$('#bopt').title = 'Opciones (tecla ' + kn('opt') + ')';
$('#topt').onclick = openOpts;
applyOpts();
// desplazar con el borde de la pantalla
let edgeV = null,
  edgeRaf = 0;
cv.addEventListener('pointermove', e => {
  if (!UOPT.edge || e.pointerType !== 'mouse' || !G) return;
  const q = pos(e),
    m = 18,
    vx = q.x < m ? -1 : q.x > cw - m ? 1 : 0,
    vy = q.y < m ? -1 : q.y > ch - m ? 1 : 0;
  edgeV = vx || vy ? [vx, vy] : null;
  if (edgeV && !edgeRaf) {
    const st = () => {
      if (!edgeV || !UOPT.edge) {
        edgeRaf = 0;
        return;
      }
      cam.x += (edgeV[0] * 9) / cam.z;
      cam.y += (edgeV[1] * 9) / cam.z;
      clampSys();
      draw();
      drawMini();
      edgeRaf = requestAnimationFrame(st);
    };
    edgeRaf = requestAnimationFrame(st);
  }
});
cv.addEventListener('pointerleave', () => {
  edgeV = null;
});
addEventListener('resize', () => {
  if (G) {
    if (!mobile() && !outl) outl = true;
    render();
  }
});

G = loadGame();
if (G) {
  initMeta();
  for (const s of G.ships) {
    if (s.cap === undefined) s.cap = null;
  }
  genBg();
  startCam(home());
  updVis();
  render();
}
