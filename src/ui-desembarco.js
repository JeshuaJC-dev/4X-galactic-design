/* ---------- desembarco jugable: pantalla ---------- carga desembarco3d.js al dirigir una invasión y pinta fuerzas, órdenes y previsiones sobre la escena */
let DV = null,
  dvLoad = null;
// color del rival en la batalla: el de su imperio, salvo que se confunda con el tuyo
function desRival(a, b) {
  const h = c => {
      const [r, g, l] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255),
        x = Math.max(r, g, l),
        d = x - Math.min(r, g, l);
      return d < 0.12 ? -1 : ((x === r ? (g - l) / d : x === g ? 2 + (l - r) / d : 4 + (r - g) / d) * 60 + 360) % 360;
    },
    i = h(a),
    j = h(b);
  if (!/^#[0-9a-f]{6}$/i.test(a + '') || !/^#[0-9a-f]{6}$/i.test(b + '')) return b;
  const d = Math.abs(i - j),
    k = Math.min(d, 360 - d);
  return i >= 0 && j >= 0 && k > 55 ? b : i >= 0 && (i < 45 || i > 320) ? '#4fb8ff' : '#ff5f42';
}
// hace falta WebGL2 con una gráfica de verdad: dibujado por el procesador va a 1–2 imágenes por segundo, así que ahí solo queda el automático
let desGpu = null;
const canDes = () => {
  if (desGpu === null) {
    desGpu = false;
    try {
      const g = typeof DecompressionStream !== 'undefined' && document.createElement('canvas').getContext('webgl2');
      if (g) {
        const e = g.getExtension('WEBGL_debug_renderer_info');
        desGpu = !/SwiftShader|llvmpipe|softpipe|Basic Render/i.test(e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '');
        g.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch (e) {}
  }
  return desGpu;
};
function loadDes() {
  return (
    dvLoad ||
    (dvLoad = new Promise((ok, no) => {
      if (window.DES3D) return ok();
      const s = document.createElement('script');
      s.src = 'desembarco3d.js?v=' + PATCHES[0].v;
      s.onload = () => (window.DES3D ? ok() : no(Error('visor')));
      s.onerror = () => {
        s.remove();
        no(Error('red'));
      };
      document.head.append(s);
    }).catch(e => {
      dvLoad = null;
      throw e;
    }))
  );
}
const DIC = {
  inf: '<circle cx="12" cy="6" r="3.4"/><path d="M6 21v-7l3-3.6h6L18 14v7h-4v-5h-4v5z"/>',
  bli: '<path d="M2 13h20l-2.5 6h-15zM6 12V8h8v1h8v2h-8v1z"/>',
  art: '<path d="M3 20h18v-2h-5l-3-4 8-9-2-2-9 9-3-1-4 7z"/>',
  col: '<path d="M9 2h6v4H9zM4 7h16v5h-3v3l1 7h-5l-1-6-1 6H6l1-7v-3H4zM3 13h3v6H3zM18 13h3v6h-3z"/>',
  cae: '<path d="M12 2a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM9.500 8h5l1 6-2 8h-3l-2-8zM8 9 1 6l2 6 5 3zM16 9l7-3-2 6-5 3z"/>',
  man: '<path d="M5 21V9l2 1V7h2v2h2V3l6 2-5 2v2h3V7h2v3l2-1v12h-5v-4h-4v4z"/>',
  esc: '<path d="M12 2l8 3v6c0 5-3.4 8.7-8 11-4.6-2.3-8-6-8-11V5z"/>',
  bat: '<path d="M3 20h13l-2-6H6zM7 13l1-4 13-5 1 2.6L12 13z"/>',
};
const dIco = (k, s = 16) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor" aria-hidden="true">${DIC[k]}</svg>`,
  dN = x => (x > 0 && x < 1 ? 1 : Math.round(x));
const DOBD = {
  man: 'Tómalo y el planeta se rinde.',
  esc: 'Mientras funcione, protege el mando y su entorno: −20 % de daño y sin bombardeos.',
  bat: 'Disparan cada turno a la casilla marcada. Si los tomas, disparan para ti.',
};
async function openDes(pid) {
  const p = P(pid);
  if (DV || !p) return;
  const why = desWhy(p);
  if (why) return;
  if (!desNew(p)) return;
  const w = $('#d3d'),
    me = (DV = {
      ctl: null,
      sel: null,
      bomb: false,
      busy: true,
      hov: -1,
      sp: 1,
      foc: document.activeElement,
      pn: p.name,
      foe: p.owner,
      cm: col(0),
      ce: desRival(col(0), col(p.owner)),
    }),
    D = DES.D;
  w.style.setProperty('--ca', me.cm);
  w.style.setProperty('--cb', me.ce);
  w.innerHTML = `<canvas aria-label="${tr('Desembarco')}"></canvas><div class="dlb" data-notr></div>
 <div class="b3top" data-notr><div><div class="b3s" style="--c:${me.cm}"><p><b>${tr('Tus tropas')}</b><span><i data-fa></i></span></p><u><s></s></u></div></div><div class="b3c"><b>${p.name}</b><span data-dt></span></div><div class="r"><div class="b3s" style="--c:${me.ce}"><p><b>${tr('Guarnición')}</b><span><i data-fb></i></span></p><u><s></s></u><small>${trf('{0} de guarnición, +25 % por defender en casa', garOf(p))}</small></div></div></div>
 <div class="dob" data-notr></div><div class="dtip" hidden data-notr></div><div class="dmsg" role="status" data-notr></div>
 <div class="b3load"><i></i><p>${tr('Preparando el desembarco…')}</p></div><div class="b3end" hidden data-notr></div><div class="dcard" hidden data-notr></div>
 <div class="b3bar" data-notr></div>`;
  w.hidden = false;
  w.className = '';
  try {
    await loadDes();
    if (DV !== me) return;
    const c = await window.DES3D.open(
      w.querySelector('canvas'),
      {
        D,
        DW,
        DH,
        type: D.type,
        col: [me.cm, me.ce],
        low: UOPT.fx !== 'alta',
        calm: matchMedia('(prefers-reduced-motion: reduce)').matches,
      },
      { hover: desHover, click: desClick, frame: desFrame, hp: () => desBars(), cap: () => desObs(), snd: boomSfx, stop: () => DV !== me },
    );
    if (!c) return;
    if (DV !== me) {
      c.stop();
      return;
    }
    me.ctl = c;
    c.zona();
    w.classList.add('on');
    me.busy = false;
    desUI();
    desFrame();
  } catch (e) {
    if (DV !== me) return;
    closeDes();
    toast3D(
      e.message === 'red'
        ? 'No se ha podido descargar el desembarco. Comprueba la conexión.'
        : 'Este navegador no puede mostrar el desembarco en 3D: usa el combate automático.',
    );
  }
}
function closeDes() {
  const v = DV;
  if (!v) return;
  DV = null;
  desClose();
  if (v.ctl) v.ctl.stop();
  const w = $('#d3d');
  w.hidden = true;
  w.innerHTML = '';
  w.className = '';
  v.foc?.focus?.();
  render();
}
const desU = id => DES.D.u.find(u => u.id === id && u.hp > 0),
  desFree = u => !u.at && (!u.mv || dTargets(DES.D, u).length > 0);
// enemigos a tiro ahora o moviéndose: {id enemigo: casilla desde la que atacar}
function desAim(u) {
  const D = DES.D,
    A = {};
  if (u.at) return A;
  const hs = [u.h, ...Object.keys(dReach(D, u)).map(Number)];
  for (const x of dLive(D, 1)) {
    let b = -1,
      bv = -1e9;
    for (const h of hs)
      if (dIn(u.k, h, x.h)) {
        const p = dPrev(D, u, x, h),
          v =
            p.d -
            p.b * 1.2 +
            (DCOV[D.c[h]] ? u.mx * 0.04 : 0) -
            (h === u.h ? 0 : u.mx * 0.01) -
            (D.tg != null && D.ob.bat.o && ddist(D.tg, h) <= 1 ? u.mx * 0.12 : 0);
        if (v > bv) {
          bv = v;
          b = h;
        }
      }
    if (b >= 0) A[x.id] = b;
  }
  return A;
}
function desMarks() {
  const v = DV,
    D = DES.D,
    c = v.ctl,
    m = {},
    C = h => c.color(h),
    own = C(v.cm),
    foe = C(v.ce),
    cy = C('#7fe8ff'),
    am = C('#ffb347'),
    rd = C('#ff3b2f'),
    wh = C('#ffffff');
  if (D.fase === 'fin') {
    c.casillas(m);
    return;
  }
  if (D.fase === 'zona') {
    for (let h = 0; h < D.c.length; h++) {
      const z = dZone(h);
      if (z && D.c[h] !== 3) m[h] = [z === 2 ? am : cy, 0.45];
    }
    for (const u of dLive(D, 1)) m[u.h] = [foe, 0.4];
    for (const u of dLive(D, 0)) m[u.h] = [own, 0.9];
    const s = v.sel && desU(v.sel);
    if (s) m[s.h] = [wh, -1.1];
    c.casillas(m);
    return;
  }
  for (const u of dLive(D, 1)) m[u.h] = [foe, 0.38];
  for (const u of dLive(D, 0)) m[u.h] = [own, !v.busy && desFree(u) ? 0.75 : 0.22];
  if (D.tg != null) {
    const k = D.ob.bat.o ? am : own;
    for (const i of DNB[D.tg]) if (!m[i]) m[i] = [k, 0.35];
    m[D.tg] = [k, -1.15];
  }
  if (!v.busy) {
    if (v.bomb) {
      if (v.hov >= 0) {
        const ok = !dBombWhy(D, v.hov),
          k = ok ? am : C('#667');
        for (const i of DNB[v.hov]) m[i] = [k, 0.6];
        m[v.hov] = [k, -1.3];
      }
    } else {
      const s = v.sel && desU(v.sel);
      if (s) {
        for (const h in dReach(D, s)) m[h] = [D.tg != null && D.ob.bat.o && ddist(D.tg, +h) <= 1 ? am : cy, +h === v.hov ? 0.95 : 0.42];
        const A = desAim(s);
        for (const id in A) m[desU(+id).h] = [rd, -1.1];
        m[s.h] = [wh, 1];
      }
    }
  }
  c.casillas(m);
}
const desSay = t => {
  const e = $('#d3d .dmsg');
  if (e && e.textContent !== t) e.textContent = t;
};
function desBars() {
  const v = DV,
    w = $('#d3d');
  if (!v || !v.ctl) return;
  const D = DES.D,
    s = [0, 0];
  for (const id of v.ctl.ids()) {
    const u = D.u.find(x => x.id === id);
    if (u) s[u.o] += v.ctl.hp(id);
  }
  if (v.res !== 0) s[1] += v.res ?? (v.res = D.res);
  [
    ['fa', s[0], D.A0],
    ['fb', s[1], D.D0],
  ].forEach(([k, n, t]) => {
    const e = w.querySelector(`[data-${k}]`);
    e.textContent = dN(n);
    e.closest('.b3s').querySelector('u s').style.width = ((n / t) * 100).toFixed(1) + '%';
  });
}
function desObs() {
  const D = DES.D;
  $('#d3d .dob').innerHTML = ['man', 'esc', 'bat']
    .map(
      k =>
        `<div class="${D.ob[k].o ? '' : 'g'}" title="${tr(DOBD[k])}">${dIco(k, 20)}<p><b>${tr(DOBJ[k])}</b><small>${tr(D.ob[k].o ? (k === 'man' ? 'Tómalo y el planeta se rinde' : k === 'esc' ? 'Protege el mando' : 'Disparan cada turno') : 'En tu poder')}</small></p></div>`,
    )
    .join('');
}
function desUI() {
  const v = DV,
    w = $('#d3d');
  if (!v || !v.ctl) return;
  const D = DES.D,
    s = v.sel && desU(v.sel);
  desMarks();
  desBars();
  desObs();
  w.querySelector('[data-dt]').textContent = D.fase === 'zona' ? tr('Elige dónde aterrizar') : trf('Turno {0}', D.t) + ' / ' + DTURN;
  w.classList.toggle('busy', v.busy);
  const bw = dBombWhy(D),
    libres = dLive(D, 0).filter(desFree).length;
  w.querySelector('.b3bar').innerHTML =
    D.fase === 'zona'
      ? `<button data-des="close">${tr('Cancelar')}</button><button class="pri" data-des="go">${tr('Aterrizar')}</button>`
      : `<button data-des="close" title="${tr('El combate sigue solo, turno a turno, con las tropas que quedan.')}">${tr('Dejar en automático')}</button><button data-des="speed" title="${tr('Velocidad')}">${v.sp}×</button><button data-des="bomb" aria-pressed="${v.bomb}" ${bw || v.busy ? 'disabled' : ''} title="${tr(bw || 'Tu flota dispara a una casilla y a sus vecinas. Uno por turno. Tecla B')}">${tr('Bombardeo orbital')} <small>${D.orb}</small></button><button class="${libres ? '' : 'pri'}" data-des="turn" ${v.busy ? 'disabled' : ''} title="${tr('Tecla Intro')}">${tr('Terminar turno')}</button>`;
  const c = w.querySelector('.dcard');
  c.hidden = !s || v.busy;
  if (s && !v.busy) {
    const t = DUN[s.k];
    c.innerHTML = `<div class="dci">${dIco(s.k, 30)}</div><div><p><b>${tr(t.n)}</b><span>${dN(s.hp)} / ${dN(s.mx)}</span></p><u><s style="width:${((s.hp / s.mx) * 100).toFixed(0)}%"></s></u><small>${D.fase === 'zona' ? tr(dZone(s.h) === 2 ? 'Zona peligrosa: pierde un 15 % al bajar' : 'Zona segura') : trf('Mueve {0}', t.mv) + ' · ' + trf('alcance {0}', t.m > 1 ? t.m + '–' + t.r : t.r)}${D.fase !== 'zona' && s.at ? ' · ' + tr('ya ha atacado') : ''}</small>${t.d ? `<small class="dle">${tr(t.d)}</small>` : ''}</div>`;
  }
  desSay(
    v.busy
      ? v.msg || ''
      : D.fase === 'zona'
        ? tr('Elige una unidad y una casilla. En las ámbar estás más cerca, pero la defensa antiaérea te quita un 15 %.')
        : v.bomb
          ? tr('Elige la casilla que va a bombardear tu flota.')
          : s
            ? tr(s.at ? 'Esta unidad ya no puede hacer nada más este turno.' : 'Azul: adónde puede ir. Rojo: a quién puede atacar.')
            : libres
              ? tr('Elige una de tus unidades.')
              : tr('Ya no quedan órdenes: termina el turno.'),
  );
}
/* ---------- etiquetas que siguen a cada unidad ---------- */
function desFrame() {
  const v = DV;
  if (!v || !v.ctl) return;
  const L = $('#d3d .dlb'),
    D = DES.D;
  v.lb ??= {};
  const ids = new Set(v.ctl.ids());
  for (const id in v.lb)
    if (!ids.has(+id)) {
      v.lb[id].remove();
      delete v.lb[id];
    }
  for (const id of ids) {
    const u = D.u.find(x => x.id === id);
    if (!u) continue;
    let e = v.lb[id];
    if (!e) {
      e = v.lb[id] = document.createElement('div');
      e.className = 'dun ' + (u.o ? 'e' : 'm') + (DUN[u.k].x ? ' leg' : '');
      e.innerHTML = `${dIco(u.k, 14)}<b></b><u><s></s></u>`;
      L.append(e);
    }
    const q = v.ctl.punto(id),
      h = v.ctl.hp(id),
      t = String(dN(h)),
      b = e.querySelector('b');
    e.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) translate(-50%,-100%)`;
    if (b.textContent !== t) {
      b.textContent = t;
      e.querySelector('s').style.width = ((h / u.mx) * 100).toFixed(0) + '%';
    }
    const off = !u.o && D.fase === 'juego' && !v.busy && !desFree(u);
    if (e.off !== off) {
      e.off = off;
      e.classList.toggle('off', off);
    }
    if (e.on !== (v.sel === id)) {
      e.on = v.sel === id;
      e.classList.toggle('on', e.on);
    }
  }
  if (v.tipH != null) {
    const q = v.ctl.casa(v.tipH, 2.6),
      t = $('#d3d .dtip');
    t.style.transform = `translate(${q.x.toFixed(0)}px,${(q.y - 34).toFixed(0)}px) translate(-50%,-100%)`;
  }
}
function desTip(h) {
  const v = DV,
    D = DES.D,
    t = $('#d3d .dtip');
  if (!t) return;
  let s = '';
  const x = h >= 0 && !v.busy ? dAt(D, h) : null,
    u = v.sel && desU(v.sel);
  if (h >= 0 && !v.busy) {
    if (v.bomb) {
      const y = dBombWhy(D, h);
      s = y
        ? `<b class="r">${tr(y)}</b>`
        : `<b>${tr('Bombardeo orbital')}</b><span>${trf('Hasta {0} de daño, también a los tuyos', dN(D.D0 * 0.11))}</span>`;
    } else if (x && x.o) {
      const A = u && D.fase === 'juego' ? desAim(u) : {};
      if (x.id in A) {
        const p = dPrev(D, u, x, A[x.id]);
        s = `<b>${p.kill ? tr('La eliminas') : trf('Le quitas {0} de {1}', dN(p.d), dN(x.hp))}</b><span class="${p.b > 0.5 ? 'r' : ''}">${p.b > 0.5 ? trf('Pierdes {0} al atacar', dN(p.b)) : tr('No puede responder')}</span>`;
      } else
        s = `<b>${tr(DUN[x.k].n)}</b>${DUN[x.k].d ? `<span>${tr(DUN[x.k].d)}</span>` : ''}<span>${tr(x.g ? 'Atrincherada en el mando' : dShield(D, x.h) ? 'Protegida por el escudo' : u ? 'Fuera de alcance' : 'Guarnición')}</span>`;
    } else {
      const o = Object.keys(D.ob).find(k => D.ob[k].h === h),
        c = D.c[h];
      if (o) s = `<b>${tr(DOBJ[o])}</b><span>${tr(D.ob[o].o ? DOBD[o] : 'En tu poder')}</span>`;
      else if (c)
        s = `<b>${tr(['', 'Cobertura', 'Altura', 'Paso cortado', 'Edificios'][c])}</b><span>${tr(['', 'Quien esté aquí recibe un 32 % menos', 'Quien dispare desde aquí hace un 20 % más', 'No se puede cruzar', 'Quien esté aquí recibe un 40 % menos'][c])}</span>`;
      if (D.tg != null && D.ob.bat.o && ddist(h, D.tg) <= 1)
        s += `<span class="r">${tr('Los cañones dispararán aquí al terminar el turno')}</span>`;
    }
  }
  t.innerHTML = s;
  t.hidden = !s;
  v.tipH = s ? h : null;
  if (s) desFrame();
}
function desHover(h) {
  const v = DV;
  if (!v || !v.ctl || h === v.hov) return;
  v.hov = h;
  desMarks();
  desTip(h);
}
/* ---------- órdenes ---------- */
async function desPlay(ev, f) {
  const v = DV;
  if (!ev.length) return;
  v.busy = true;
  v.msg = f || '';
  desSync();
  desTip(-1);
  desUI();
  const D = DES.D,
    r = ev.find(e => e.k === 'ref');
  v.ctl.vel(v.sp);
  await v.ctl.play(ev, r && { ...D.u.find(u => u.id === r.u) });
  if (DV !== v) return;
  if (r) v.res = 0;
  v.busy = false;
  if (D.fase === 'fin') return desFin();
  if (v.sel && !desU(v.sel)) v.sel = null;
  desUI();
  desTip(v.hov);
}
async function desClick(h, b) {
  const v = DV;
  if (!v || !v.ctl || v.busy || h < 0) return;
  const D = DES.D;
  if (b === 2) {
    v.sel = null;
    v.bomb = false;
    desUI();
    return;
  }
  const x = dAt(D, h);
  if (D.fase === 'zona') {
    const s = v.sel && desU(v.sel);
    if (s && dZone(h) && s.h !== h && !(x && x.o)) {
      const o = x && !x.o ? x : null;
      if (dPlace(D, s.id, h)) {
        v.ctl.coloca(s.id, s.h);
        if (o) v.ctl.coloca(o.id, o.h);
        v.sel = null;
        playSfx('click');
      }
    } else v.sel = x && !x.o && x.id !== v.sel ? x.id : null;
    return desUI();
  }
  if (D.fase !== 'juego') return;
  if (v.bomb) {
    const ev = dBomb(D, h);
    if (!ev.length) return;
    v.bomb = false;
    return desPlay(ev, tr('Bombardeo en camino…'));
  }
  const s = v.sel && desU(v.sel);
  if (x && !x.o) {
    v.sel = x.id === v.sel ? null : x.id;
    playSfx('click');
    return desUI();
  }
  if (!s) return;
  if (x) {
    const A = desAim(s);
    if (!(x.id in A)) return;
    const ev = [];
    if (A[x.id] !== s.h) ev.push(...dMove(D, s.id, A[x.id]));
    if (D.fase === 'juego') ev.push(...dAttack(D, s.id, x.id));
    return desPlay(ev);
  }
  const ev = dMove(D, s.id, h);
  if (ev.length) return desPlay(ev);
  v.sel = null;
  desUI();
}
async function desAct(k) {
  const v = DV;
  if (!v) return;
  if (k === 'close') {
    if (v.fin || !v.ctl || DES.D.fase === 'zona') return closeDes();
    v.sure
      ? closeDes()
      : ((v.sure = 1),
        desSay(tr('Pulsa otra vez para salir: el combate seguirá en automático.')),
        setTimeout(() => {
          if (DV === v) v.sure = 0;
        }, 4000));
    return;
  }
  if (!v.ctl) return;
  const D = DES.D;
  if (k === 'speed') {
    v.sp = v.sp === 1 ? 2 : v.sp === 2 ? 3 : 1;
    v.ctl.vel(v.sp);
    $('#d3d [data-des=speed]').textContent = v.sp + '×';
    return;
  }
  if (v.busy) return;
  if (k === 'go') {
    v.sel = null;
    const ev = desGo();
    if (!ev) {
      closeDes();
      return;
    }
    v.busy = true;
    v.msg = tr('Las naves bajan…');
    desUI();
    playSfx('bat');
    await v.ctl.aterriza(ev);
    if (DV !== v) return;
    v.busy = false;
    desUI();
  } else if (k === 'bomb') {
    if (!dBombWhy(D)) {
      v.bomb = !v.bomb;
      v.sel = null;
      desUI();
    }
  } else if (k === 'turn') {
    v.sel = null;
    v.bomb = false;
    desPlay(dTurn(D), tr('Turno de la guarnición…'));
  } else if (k === 'next') {
    const l = dLive(D, 0).filter(desFree);
    if (l.length) {
      const i = l.findIndex(u => u.id === v.sel);
      v.sel = l[(i + 1) % l.length].id;
      v.bomb = false;
      desUI();
    }
  }
}
function desFin() {
  const v = DV,
    D = DES.D,
    w = $('#d3d'),
    a = dSum(D, 0),
    b = dSum(D, 1),
    e = w.querySelector('.b3end');
  v.fin = 1;
  desUI();
  const t = D.win === true ? 'Planeta conquistado' : D.win === false ? 'Invasión rechazada' : 'Se acaba el tiempo';
  e.innerHTML = `<h2 class="${D.win === true ? 'g' : D.win === false ? 'r' : ''}">${tr(t)}</h2><p>${D.win === true ? trf('{0} es tuyo. Tus tropas forman su nueva guarnición.', v.pn) : tr(D.win === false ? 'No queda nadie en pie. La guarnición conserva las bajas que le has causado.' : 'Ninguno de los dos se rinde. Tus tropas siguen combatiendo solas en los próximos turnos.')}</p><ul><li style="--c:${v.cm}"><b>${tr('Tus tropas')}</b><span>${dN(a)} / ${dN(D.A0)}</span></li><li style="--c:${v.ce}"><b>${tr('Guarnición')}</b><span>${dN(b)} / ${dN(D.D0)}</span></li></ul><div><button class="pri" data-des="close">${tr('Volver al mapa')}</button></div>`;
  e.hidden = false;
  w.classList.add('fin');
  playSfx(D.win === true ? 'col' : 'alert');
  e.querySelector('.pri').focus();
}
$('#d3d').addEventListener('click', e => {
  const b = e.target.closest('[data-des]');
  if (b) {
    e.stopPropagation();
    desAct(b.dataset.des);
  }
});
// durante el desembarco el teclado es suyo
window.addEventListener(
  'keydown',
  e => {
    const v = DV;
    if (!v) return;
    const k = e.key,
      en = e.target.tagName === 'BUTTON';
    if (k === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (v.sel || v.bomb) {
        v.sel = null;
        v.bomb = false;
        desUI();
      } else desAct('close');
    } else if (k === 'Tab' && v.ctl && !v.fin && !v.busy && !en) {
      e.preventDefault();
      e.stopPropagation();
      desAct('next');
    } else if (k === 'Enter' && !en) {
      e.preventDefault();
      e.stopPropagation();
      desAct(v.fin ? 'close' : DES.D.fase === 'zona' ? 'go' : 'turn');
    } else if (k.toLowerCase() === 'b') {
      e.stopPropagation();
      desAct('bomb');
    } else if (!en || (k !== ' ' && k !== 'Enter' && k !== 'Tab')) e.stopPropagation();
  },
  true,
);
