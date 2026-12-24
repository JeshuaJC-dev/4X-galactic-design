/* ---------- avance automático ---------- */
const AUTOKEY = 'imperios-vacio-auto',
  ASPD = [
    [2000, '1×'],
    [1000, '2×'],
    [500, '4×'],
  ];
const APAUSE = {
  comb: ['Combates en los que participas', 1],
  thr: ['Naves enemigas cerca de tus planetas', 1],
  idle: ['Naves que se quedan sin órdenes', 1],
  col: ['Un planeta listo para colonizar', 1],
  res: ['Hay que elegir investigación', 1],
  yard: ['Astilleros libres', 0],
};
const auto = { on: false, spd: 0, p: {} };
try {
  const d = JSON.parse(localStorage.getItem(AUTOKEY));
  if (d) {
    auto.spd = d.spd | 0;
    auto.p = d.p || {};
  }
} catch (e) {}
auto.spd = Math.min(ASPD.length - 1, Math.max(0, auto.spd));
for (const k in APAUSE) if (typeof auto.p[k] !== 'boolean') auto.p[k] = !!APAUSE[k][1];
const saveAuto = () => {
  try {
    localStorage.setItem(AUTOKEY, JSON.stringify({ spd: auto.spd, p: auto.p }));
  } catch (e) {}
};
let autoT = null,
  autoSnap = null,
  autoHot = null,
  autoWhy = '',
  autoSes = null,
  digestInfo = null;
function clearDigest() {
  digestInfo = null;
  renderDigest();
}
function renderDigest() {
  const box = $('#digest');
  if (!box) return;
  if (!digestInfo || auto.on || !G || G.over) {
    box.hidden = true;
    return;
  }
  const d = digestInfo,
    sg = v => (v >= 0 ? '+' : '−') + fmt(Math.abs(v));
  box.hidden = false;
  box.innerHTML = `<h4><span>Informe de mando · T${d.t0} → T${d.t1}</span><button class="nx" data-a="digclose" aria-label="Cerrar">×</button></h4>
  <p class="dsub">${escH(d.why)}</p>
  <div class="kv"><div><small>Tesoro</small><b class="${d.dCr >= 0 ? 'good' : 'bad'}">${sg(d.dCr)} cr</b></div><div><small>Población</small><b class="${d.dPop >= 0 ? 'good' : ''}">${sg(d.dPop)}k</b></div><div><small>Colonias</small><b>${d.dPl >= 0 ? '+' + d.dPl : d.dPl}</b></div><div><small>Ciencia</small><b>+${d.dSci} nv.</b></div></div>
  <p class="note" style="margin:7px 0 8px">Gobernadores: <b>${d.govBld}</b> edificio(s)${d.govPrj ? ` y <b>${d.govPrj}</b> proyecto(s)` : ''} · Mercado auto: <b>${sg(d.mktCr)} cr</b>.</p>
  <div class="btns"><button class="pri" data-a="digclose">Entendido</button><button data-a="digemp">Sectores</button><button data-a="diglog">Diario</button></div>`;
}
// avisos activos con los elementos de cada uno, para detectar los nuevos
const alertSnap = () => {
  const m = {};
  for (const a of getAlerts()) m[a.k] = new Set((a.list || ['*']).map(o => (o && o.id != null ? o.id : o)));
  return m;
};
function renderAuto() {
  const b = $('#autob');
  if (!b) return;
  const off = !G || !!G.over;
  b.innerHTML = ico(auto.on ? 'pause' : 'play') + `<span>${auto.on ? 'Pausa' : 'Auto'}</span>`;
  b.setAttribute('aria-pressed', auto.on);
  b.setAttribute('aria-label', auto.on ? 'Pausar el avance automático' : 'Avance automático');
  b.title = auto.on ? 'Pausar el avance automático (Intro)' : (autoWhy ? `Detenido: ${autoWhy}. ` : '') + 'Avanzar turnos solo (Intro)';
  const sp = $('#autos');
  sp.textContent = ASPD[auto.spd][1];
  sp.title = `Velocidad: un turno cada ${String(ASPD[auto.spd][0] / 1000).replace('.', ',')} s`;
  sp.setAttribute('aria-label', sp.title);
  b.disabled = sp.disabled = off;
  $('#endw').classList.toggle('run', auto.on);
}
function setAuto(on, why, hot) {
  const was = auto.on;
  auto.on = !!on && !!G && !G.over;
  clearTimeout(autoT);
  autoT = null;
  if (auto.on) {
    autoWhy = '';
    autoHot = null;
    digestInfo = null;
    autoSnap = alertSnap();
    autoSes = {
      t0: G.turn,
      cr0: G.f[0].cr,
      pop0: myP().reduce((a, p) => a + p.pop, 0),
      pl0: myP().length,
      sci0: techSum(0),
      govBld: 0,
      govPrj: 0,
      mktCr: 0,
    };
    schedule();
  } else {
    autoWhy = why || '';
    if (hot) autoHot = hot;
    if (was && autoSes && G && !G.over && G.turn - autoSes.t0 >= 4) {
      digestInfo = {
        t0: autoSes.t0,
        t1: G.turn,
        why: why || 'Pausa manual',
        dCr: Math.round(G.f[0].cr - autoSes.cr0),
        dPop: Math.round(myP().reduce((a, p) => a + p.pop, 0) - autoSes.pop0),
        dPl: myP().length - autoSes.pl0,
        dSci: techSum(0) - autoSes.sci0,
        govBld: autoSes.govBld,
        govPrj: autoSes.govPrj,
        mktCr: Math.round(autoSes.mktCr),
      };
    }
    autoSes = null;
  }
  if (G) {
    renderAlerts();
    renderDigest();
  }
  renderAuto();
}
const schedule = () => {
  clearTimeout(autoT);
  autoT = setTimeout(autoTick, ASPD[auto.spd][0]);
};
function autoTick() {
  if (!auto.on) return;
  if (!G || G.over || !$('#titlec').hidden || !$('#racec').hidden || !$('#endc').hidden) {
    setAuto(false);
    return;
  }
  if (evActive) {
    setAuto(false, 'un suceso espera tu decisión');
    return;
  }
  // con otra ventana abierta o el menú contextual espera sin avanzar (en segunda pantalla sigue aunque cambies de pestaña)
  if ([...document.querySelectorAll('.ov')].some(o => !o.hidden) || !$('#ctx').hidden) {
    schedule();
    return;
  }
  nextTurn();
}
function nextTurn() {
  if (!G || G.over) return;
  if (evActive) {
    setEvFold(false);
    return;
  }
  const from = new Map(lastPos),
    mark = G.log[0];
  playSfx('turn');
  fxHold = performance.now() + (auto.on ? Math.min(480, ASPD[auto.spd][0] * 0.45) : GLIDE_T * 0.85);
  endTurn();
  fxHold = 0;
  if (autoSes) {
    if (G.govTurn) {
      autoSes.govBld += G.govTurn.bld || 0;
      autoSes.govPrj += G.govTurn.prj || 0;
    }
    autoSes.mktCr += G.f[0].mktAutoCr || 0;
  }
  startGlide(from);
  if (!auto.on) return;
  if (G.over) {
    setAuto(false);
    return;
  }
  if (evActive || !$('#evc').hidden) {
    setAuto(false, 'un suceso espera tu decisión');
    return;
  }
  const mi = mark ? G.log.indexOf(mark) : -1,
    fresh = mi < 0 ? G.log : G.log.slice(0, mi);
  const fight = auto.p.comb && fresh.find(l => /^Batalla en /.test(l.m));
  if (fight) {
    setAuto(false, fight.m.replace(/\.$/, ''));
    return;
  }
  const now = alertSnap(),
    al = getAlerts();
  for (const k in now) {
    const pk = k;
    if (!auto.p[pk]) continue;
    const old = autoSnap[k];
    if (!old || [...now[k]].some(x => !old.has(x))) {
      setAuto(false, al.find(a => a.k === k).t, k);
      return;
    }
  }
  autoSnap = now;
  schedule();
}
$('#autob').onclick = () => setAuto(!auto.on);
$('#autos').onclick = () => {
  auto.spd = (auto.spd + 1) % ASPD.length;
  saveAuto();
  renderAuto();
  if (auto.on) schedule();
};
function renderAutoOpts() {
  const isWork = !auto.p.idle && !auto.p.col && !auto.p.yard && auto.p.res && auto.p.comb;
  $('#autol').innerHTML =
    `<div class="seg" style="margin-bottom:8px"><button data-apreset="work" aria-pressed="${isWork}">Modo segunda pantalla<small>solo decisiones clave y amenazas</small></button><button data-apreset="all" aria-pressed="${!isWork && auto.p.idle && auto.p.col}">Atención completa<small>pausa también en naves libres</small></button></div>` +
    Object.entries(APAUSE)
      .map(([k, [n]]) => `<button class="vt" data-ap="${k}" aria-pressed="${auto.p[k]}"><b>${n}</b></button>`)
      .join('');
  $('#autov').innerHTML = ASPD.map(
    ([ms, n], i) =>
      `<button data-as="${i}" aria-pressed="${auto.spd === i}">${n} <small>${String(ms / 1000).replace('.', ',')} s</small></button>`,
  ).join('');
}
$('#autoo').onclick = () => {
  renderAutoOpts();
  $('#autoc').hidden = false;
};
$('#autoc').addEventListener('click', e => {
  const pr = e.target.closest('[data-apreset]');
  if (pr) {
    const w = pr.dataset.apreset === 'work';
    Object.assign(auto.p, { comb: true, thr: true, res: true, idle: !w, col: !w, yard: false });
    saveAuto();
    renderAutoOpts();
    return;
  }
  const b = e.target.closest('[data-ap]');
  if (b) {
    auto.p[b.dataset.ap] = !auto.p[b.dataset.ap];
    saveAuto();
    renderAutoOpts();
    return;
  }
  const s = e.target.closest('[data-as]');
  if (s) {
    auto.spd = +s.dataset.as;
    saveAuto();
    renderAutoOpts();
    renderAuto();
    if (auto.on) schedule();
  }
});
// las naves se deslizan desde donde estaban hasta su nueva posición
const lastPos = new Map();
let GLIDE_T = 1100;
let glide = null;
const glideK = () => {
  if (!glide) return 1;
  const t = Math.min(1, (performance.now() - glide.t0) / glide.dur);
  return t * t * (3 - 2 * t);
};
function gw(s) {
  const k = glideK(),
    f = k < 1 && glide.from.get(s.id);
  return f ? [f[0] + (s.x - f[0]) * k, f[1] + (s.y - f[1]) * k] : [s.x, s.y];
}
function startGlide(from) {
  if (!from.size || !GLIDE_T || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  glide = { t0: performance.now(), dur: auto.on ? Math.min(600, ASPD[auto.spd][0] * 0.55) : GLIDE_T, from };
  const step = () => {
    if (!glide) return;
    if (performance.now() - glide.t0 >= glide.dur) glide = null;
    draw();
    if (glide) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
