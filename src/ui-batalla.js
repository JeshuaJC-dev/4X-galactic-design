/* ---------- batallas en 3D: carga batalla3d.js cuando se pide y pinta el marcador sobre el visor ---------- */
// El visor (src/batalla3d/) solo representa el informe: el resultado ya lo decidió battle().
let B3 = null,
  b3Load = null;
const can3D = rep =>
  !!(rep && rep.rounds && rep.rounds.length && typeof WebGL2RenderingContext !== 'undefined' && typeof DecompressionStream !== 'undefined');
function load3D() {
  return (
    b3Load ||
    (b3Load = new Promise((ok, no) => {
      if (window.BAT3D) return ok();
      const s = document.createElement('script');
      s.src = 'batalla3d.js?v=' + PATCHES[0].v;
      s.onload = () => (window.BAT3D ? ok() : no(Error('visor')));
      s.onerror = () => {
        s.remove();
        no(Error('red'));
      };
      document.head.append(s);
    }).catch(e => {
      b3Load = null;
      throw e;
    }))
  );
}
// datos para el visor; los informes de partidas anteriores a la 0.9.12 no traen `view`, `kt` ni `hf` y se completan a partir de las bajas totales
const inB3 = (rep, s) => !rep.view || rep.view.team[s.o] >= 0;
// el visor conoce cuatro armas y cuatro defensas: las piezas del árbol de ciencia usan el efecto más parecido
const B3EQ = { foton: 'laser', singular: 'laser', lanza: 'laser', fase: 'escudo', regen: 'blindaje' },
  b3mix = m => {
    const r = {};
    for (const k in m) r[B3EQ[k] || k] = (r[B3EQ[k] || k] || 0) + m[k];
    return r;
  };
function battleData(rep) {
  const v = rep.view || {},
    lead = rep.sides.some(s => s.o === 0) ? 0 : rep.sides[0].o,
    pl = G.planets[rep.p] && P(rep.p),
    po = v.po != null ? v.po : ((rep.sides.find(s => s.start.def > 0) || {}).o ?? -1);
  const pend = {};
  if (!rep.view)
    for (const s of rep.sides)
      pend[s.o] = Object.keys(s.lost.ships)
        .sort((a, b) => T[a].hp - T[b].hp)
        .flatMap(k => Array(s.lost.ships[k]).fill(k));
  const lose = (a, n) => {
    const m = {};
    for (const k of a.splice(0, n)) m[k] = (m[k] || 0) + 1;
    return m;
  };
  return {
    seed: rep.id * 31 + rep.t,
    planet: {
      type: v.pt || (pl && pl.ptype) || 'continental',
      owner: rep.sides.some(s => s.o === po) ? po : -1,
      pop: v.pp != null ? v.pp : po >= 0 ? 1 : 0,
    },
    sides: rep.sides
      .filter(s => inB3(rep, s))
      .map(s => ({
        o: s.o,
        sp: s.o < 0 ? undefined : shipSty(s.o),
        team: v.team ? v.team[s.o] : s.o === lead ? 0 : 1,
        color: col(s.o),
        ships: s.start.ships,
        def: s.start.def || 0,
        wm: v.wm ? b3mix(v.wm[s.o]) : { [(s.start.lo || {}).w || 'laser']: 1 },
        dm: v.dm ? b3mix(v.dm[s.o]) : { [(s.start.lo || {}).d || 'escudo']: 1 },
      })),
    rounds: rep.rounds.map(r =>
      r.kt ? r : { ...r, kt: Object.fromEntries(rep.sides.map(s => [s.o, lose(pend[s.o] || [], r.lost[s.o] || 0)])) },
    ),
    v: PATCHES[0].v,
    low: UOPT.fx !== 'alta',
    calm: matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
}
// explosión sintetizada, con volumen según el tamaño de la nave
let boomBuf = null,
  boomT = 0;
function boomSfx(k) {
  if (!sfxOn || !UOPT.sfxV || !(B3 || DV) || performance.now() - boomT < 90) return;
  boomT = performance.now();
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!actx) actx = new AC();
    if (!boomBuf) {
      boomBuf = actx.createBuffer(1, actx.sampleRate * 1.6, actx.sampleRate);
      const d = boomBuf.getChannelData(0);
      for (let i = 0, l = 0; i < d.length; i++) {
        l += (Math.random() * 2 - 1 - l) * 0.16;
        d[i] = l * 2.2 * Math.pow(1 - i / d.length, 2.6);
      }
    }
    const s = actx.createBufferSource(),
      f = actx.createBiquadFilter(),
      g = actx.createGain();
    s.buffer = boomBuf;
    s.playbackRate.value = 1.5 - k * 0.75 + Math.random() * 0.15;
    f.type = 'lowpass';
    f.frequency.value = 260 + 900 * (1 - k);
    g.gain.value = 0.34 * k * UOPT.sfxV;
    s.connect(f);
    f.connect(g);
    g.connect(actx.destination);
    s.start();
  } catch (e) {}
}
async function open3D(id) {
  const rep = (G.battles || []).find(b => b.id === id);
  if (!can3D(rep) || B3) return;
  const w = $('#b3d'),
    me = (B3 = { rep, ctl: null, speed: 1, pause: false, foc: document.activeElement });
  const d = battleData(rep),
    teams = [0, 1].map(t => rep.sides.filter(s => d.sides.some(x => x.o === s.o && x.team === t))),
    nm = s => (s.o === 0 ? tr('Tu flota') : tr(NEUT[s.o] ? NEUT[s.o].emp : emp(s.o)));
  const row = s =>
    `<div class="b3s" data-b3s="${s.o}" style="--c:${col(s.o)}"><p><b>${nm(s)}</b><span${s.start.tot ? '' : ' hidden'}><i data-n>${s.start.tot}</i> / ${s.start.tot}</span></p><u><s></s></u>${s.start.def ? `<small>${tr('Defensas planetarias')} <i data-d>${s.start.def}</i></small>` : ''}</div>`;
  w.innerHTML = `<canvas aria-label="${tr('Batalla en 3D')}"></canvas><div class="b3top" data-notr><div>${teams[0].map(row).join('')}</div><div class="b3c"><b>${rep.pn}</b><span></span></div><div class="r">${teams[1].map(row).join('')}</div></div><div class="b3tag" hidden data-notr></div>
 <div class="b3load"><i></i><p>${tr('Preparando la batalla…')}</p></div><div class="b3end" hidden data-notr></div>
 <div class="b3bar" data-notr><button data-b3="pause">${tr('Pausa')}</button><button data-b3="speed" title="${tr('Velocidad')}">1×</button><button data-b3="cams" aria-expanded="false">${tr('Elegir nave')}</button><button data-b3="close">${tr('Volver al informe')}</button></div><div class="b3pick" hidden data-notr></div><div class="b3fol" hidden data-notr></div><p class="b3n" data-notr></p>`;
  w.hidden = false;
  w.classList.remove('on');
  w.querySelector('[data-b3=close]').focus();
  const cv = w.querySelector('canvas'),
    span = w.querySelector('.b3c span'),
    tag = w.querySelector('.b3tag'),
    els = {};
  w.querySelectorAll('[data-b3s]').forEach(
    e =>
      (els[e.dataset.b3s] = {
        n: e.querySelector('[data-n]'),
        b: e.querySelector('u s'),
        d: e.querySelector('[data-d]'),
        only: (z => (z.start.tot ? 0 : z.start.def))(rep.sides.find(z => z.o == e.dataset.b3s)),
        e,
      }),
  );
  const put = (e, v) => {
    if (e && e.textContent !== String(v)) e.textContent = v;
  };
  let pn = -1;
  const state = s => {
    const na = Object.values(s.alive).reduce((a, b) => a + b, 0);
    if (na !== pn) {
      pn = na;
      if (me.ctl && !w.querySelector('.b3pick').hidden && !w.querySelector('.b3pick:hover,.b3pick :focus')) pick3D();
    }
    put(span, s.r ? trf('Ronda {0} de {1}', s.r, s.R) : tr('Las flotas toman posiciones'));
    for (const o in els) {
      const x = els[o];
      if (+x.n.textContent > s.alive[o] && s.t > 0.1) {
        x.e.classList.remove('hit');
        void x.e.offsetWidth;
        x.e.classList.add('hit');
      }
      put(x.n, s.alive[o]);
      x.b.style.width = ((x.only ? s.def / x.only : s.hf[o]) * 100).toFixed(1) + '%';
      if (x.d) put(x.d, s.def);
    }
    if (s.shown < s.total) put(w.querySelector('.b3n'), trf('Se dibujan {0} de las {1} naves', s.shown, s.total));
  };
  const done = () => {
    const e = w.querySelector('.b3end'),
      t = rep.win === true ? 'Victoria' : rep.win === false ? 'Derrota' : 'Fin de la batalla',
      L = rep.sides
        .filter(s => inB3(rep, s))
        .map(
          s =>
            `<li style="--c:${col(s.o)}"><b>${nm(s)}</b><span>${!s.start.tot ? tr('Solo defensas planetarias.') : s.lost.tot ? trf(s.lost.tot === 1 ? '{0} nave perdida' : '{0} naves perdidas', s.lost.tot) : tr('Sin bajas')}</span></li>`,
        )
        .join('');
    e.innerHTML = `<h2 class="${rep.win === true ? 'g' : rep.win === false ? 'r' : ''}">${tr(t)}</h2><ul>${L}</ul><div><button data-b3="replay">${tr('Repetir')}</button><button class="pri" data-b3="close">${tr('Volver al informe')}</button></div>`;
    e.hidden = false;
    w.classList.add('fin');
    e.querySelector('.pri').focus();
  };
  const hover = q => {
    tag.hidden = !q;
    if (!q) return;
    put(tag, `${tr(T[q.type].n)} · ${q.o === 0 ? tr('Tu flota') : tr(NEUT[q.o] ? NEUT[q.o].n : RC(q.o).n)}`);
    tag.style.cssText = `left:${q.x | 0}px;top:${(q.y - Math.min(120, q.r) - 16) | 0}px;--c:${col(q.o)}`;
  };
  // ficha de la nave que sigue la cámara
  const nom = t => (t === 'vil' ? tr('Guerrero') : tr(T[t].n)),
    fb = w.querySelector('.b3fol');
  let fk = '';
  const follow = q => {
    fb.hidden = !q;
    w.classList.toggle('sigue', !!q);
    if (!q) {
      fk = '';
      if (!w.querySelector('.b3pick').hidden) pick3D();
      return;
    }
    const k = q.o + '|' + q.type;
    if (k !== fk) {
      fk = k;
      fb.style.setProperty('--c', col(q.o));
      fb.innerHTML = `<button data-b3="prev" title="${tr('Anterior (←)')}" aria-label="${tr('Anterior (←)')}">‹</button><div class="b3fi">${shipSvg(q.type, col(q.o), 44, q.o)}</div><div class="b3ft"><p><b>${nom(q.type)}</b> <span></span></p><u ${q.w ? 'hidden' : ''}><s></s></u><small></small></div><button data-b3="next" title="${tr('Siguiente (→)')}" aria-label="${tr('Siguiente (→)')}">›</button><button data-b3="auto" title="${tr('Tecla C')}">${tr('Cámara automática')}</button>`;
      if (!w.querySelector('.b3pick').hidden) pick3D();
    }
    put(fb.querySelector('p span'), q.n ? q.n + ' / ' + q.of : tr('Destruida'));
    fb.querySelector('u s').style.width = (q.hull * 100).toFixed(0) + '%';
    put(
      fb.querySelector('small'),
      q.tg ? trf('Ataca: {0}', nom(q.tg.type)) : q.n ? nm({ o: q.o }) : q.of ? tr('Pasando a la siguiente…') : '',
    );
  };
  try {
    await load3D();
    if (B3 !== me) return;
    const c = await window.BAT3D.open(cv, d, { state, done, hover, follow, snd: boomSfx, stop: () => B3 !== me });
    if (!c) return;
    if (B3 !== me) {
      c.close();
      return;
    }
    me.ctl = c;
    w.classList.add('on');
  } catch (e) {
    if (B3 !== me) return;
    close3D();
    toast3D(
      e.message === 'red'
        ? 'No se ha podido descargar el visor de batallas. Comprueba la conexión.'
        : 'Este navegador no puede mostrar la batalla en 3D.',
    );
  }
}
const trf = (s, ...a) => tr(s.replace(/\{(\d)\}/g, (_, i) => a[i]));
function toast3D(m) {
  const b = $('#batb'),
    o = b.querySelector('.b3err') || b.appendChild(document.createElement('p'));
  o.className = 'note b3err';
  o.setAttribute('role', 'alert');
  o.textContent = m;
}
function close3D() {
  const b = B3;
  if (!b) return;
  B3 = null;
  if (b.ctl) b.ctl.close();
  const w = $('#b3d');
  w.hidden = true;
  w.innerHTML = '';
  w.className = '';
  b.foc?.focus?.();
}
// lista de naves por bando y tipo para elegir a cuál sigue la cámara
function pick3D() {
  const w = $('#b3d'),
    f = B3.ctl.info().fol,
    g = B3.ctl.groups(),
    side = t => {
      let h = '',
        o = null;
      for (const x of g.filter(x => x.team === t)) {
        if (x.o !== o) {
          o = x.o;
          h += `<h4 style="--c:${col(o)}">${o === 0 ? tr('Tu flota') : tr(NEUT[o] ? NEUT[o].emp : emp(o))}</h4>`;
        }
        h += `<button data-b3="see:${x.o}:${x.type}" style="--c:${col(x.o)}" aria-pressed="${!!f && f.s.o === x.o && f.s.type === x.type}" ${x.n ? '' : 'disabled'}>${shipSvg(x.type, col(x.o), 34, x.o)}<span>${tr(T[x.type].n)}</span><i>${x.n}</i></button>`;
      }
      return h;
    };
  w.querySelector('.b3pick').innerHTML =
    `<div>${side(0)}</div><div>${side(1)}</div><p>${tr('También puedes hacer clic en una nave. Arrastra para girar a su alrededor y usa la rueda para acercarte.')}</p>`;
}
function act3D(k) {
  const b = B3,
    w = $('#b3d');
  if (!b) return;
  if (k === 'close') return close3D();
  if (!b.ctl) return;
  const sp = () => b.ctl.speed(b.pause ? 0 : b.speed);

  if (k === 'cams') {
    const p = w.querySelector('.b3pick');
    p.hidden = !p.hidden;
    w.querySelector('[data-b3=cams]').setAttribute('aria-expanded', String(!p.hidden));
    if (!p.hidden) pick3D();
  } else if (k === 'prev' || k === 'next') b.ctl.cycle(k === 'next' ? 1 : -1);
  else if (k === 'auto') b.ctl.free();
  else if (k.startsWith('see:')) {
    const [, o, t] = k.split(':');
    b.ctl.byType(+o, t);
  } else if (k === 'pause') {
    b.pause = !b.pause;
    w.querySelector('[data-b3=pause]').textContent = tr(b.pause ? 'Seguir' : 'Pausa');
    sp();
  } else if (k === 'speed') {
    b.speed = b.speed === 1 ? 2 : b.speed === 2 ? 0.5 : 1;
    w.querySelector('[data-b3=speed]').textContent = b.speed === 0.5 ? '½×' : b.speed + '×';
    sp();
  } else if (k === 'replay') {
    w.querySelector('.b3end').hidden = true;
    w.classList.remove('fin');
    b.pause = false;
    w.querySelector('[data-b3=pause]').textContent = tr('Pausa');
    sp();
    b.ctl.replay();
  }
}
$('#b3d').addEventListener('click', e => {
  const b = e.target.closest('[data-b3]');
  if (b) {
    e.stopPropagation();
    act3D(b.dataset.b3);
  }
});
// mientras se ve la batalla, el teclado es del visor
window.addEventListener(
  'keydown',
  e => {
    if (!B3) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (B3.ctl && !$('#b3d .b3pick').hidden) act3D('cams');
      else close3D();
    } else if (B3.ctl && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      e.stopPropagation();
      act3D(e.key === 'ArrowRight' ? 'next' : 'prev');
    } else if (B3.ctl && e.key.toLowerCase() === 'c') {
      e.stopPropagation();
      act3D('auto');
    } else if (e.key === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      e.stopPropagation();
      act3D('pause');
    } else if (e.key !== 'Tab' && e.key !== 'Enter' && e.key !== ' ') e.stopPropagation();
  },
  true,
);
