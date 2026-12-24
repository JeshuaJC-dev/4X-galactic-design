// animación ambiental (destellos, rutas, selección) a ~20 fps cuando los efectos están en alto
let ambT = 0;
(function amb(t) {
  requestAnimationFrame(amb);
  if (UOPT.fx !== 'alta' || !G || document.hidden || t - ambT < 50 || performance.now() - lastDraw < 45) return;
  ambT = t;
  if (document.querySelector('.ov:not([hidden])')) return;
  draw();
})(0);
function hit(sx, sy) {
  let b = null,
    bd = 15;
  for (const t of stacks) {
    const d = Math.hypot(t.x - sx, t.y - sy);
    if (d < bd) {
      bd = d;
      b = { k: 'st', t };
    }
  }
  if (b) return b;
  if (!sysV()) {
    bd = 20;
    for (const S of G.sys) {
      const [x, y] = w2s(S.x, S.y),
        d = Math.hypot(x - sx, y - sy);
      if (d < bd) {
        bd = d;
        b = { k: 'sys', id: S.id };
      }
    }
    return b;
  }
  bd = 20;
  for (const id of SY(SYSM).pl) {
    const p = P(id),
      [x, y] = w2s(p.x, p.y),
      d = Math.hypot(x - sx, y - sy) - pr(p);
    if (d < bd) {
      bd = d;
      b = { k: 'p', id: p.id };
    }
  }
  if (b) return b;
  {
    const S = SY(SYSM),
      u = obU();
    if (S.ob && sysKnown(S.id)) {
      bd = u * 2 + 8;
      S.ob.forEach((ob, i) => {
        const q = obPos(S, ob),
          [x, y] = w2s(q.x, q.y),
          d = Math.hypot(x - sx, y - sy);
        if (d < bd) {
          bd = d;
          b = { k: 'ob', id: obKey(S.id, i) };
        }
      });
      if (b) return b;
    }
  }
  bd = 13;
  for (const S of [SY(SYSM)]) {
    const [cx, cy] = w2s(S.x, S.y);
    if (Math.hypot(cx - sx, cy - sy) < Math.max(9, sunR(S))) return { k: 'sys', id: S.id };
    for (const j of jumpList(S.id)) {
      const [x, y] = w2s(j.pt.x, j.pt.y),
        d = Math.hypot(x - sx, y - sy);
      if (d < bd) {
        bd = d;
        b = { k: 'jp', from: S.id, id: j.id };
      }
    }
  }
  if (!b) {
    const q = corpHit(sx, sy);
    if (q) return q;
  }
  if (!b && ruinHit(sx, sy)) return { k: 'ruin', id: SYSM };
  return b;
}
const hKey = h => (!h ? '' : h.k === 'st' ? 'st' + h.t.ids.join() : h.k + (h.from ?? '') + '|' + h.id);
function selectHit(h) {
  view = 'sel';
  if (h.k === 'p') {
    sel = { k: 'p', id: h.id };
    return;
  }
  if (h.k === 'ob') {
    sel = { k: 'o', id: h.id };
    return;
  }
  const ids = h.t.ids,
    cur = selIds(),
    same = cur.length === ids.length && ids.every(i => cur.includes(i));
  if (ids.length > 1 && same && sel.k === 'g') sel = { k: 's', id: ids[0] };
  else if (ids.length > 1 && sel && sel.k === 's' && ids.includes(sel.id)) {
    const n = ids.indexOf(sel.id) + 1;
    sel = n < ids.length ? { k: 's', id: ids[n] } : { k: 'g', ids };
  } else sel = ids.length === 1 ? { k: 's', id: ids[0] } : { k: 'g', ids };
}
function tap(x, y, btn) {
  closeCtx();
  const h = hit(x, y),
    mv = movers();
  if (h && h.k === 'sys') {
    const S = SY(h.id),
      pb = primaryBody(h.id),
      sk = sysKnown(S.id);
    if (mv.length && !mv.every(s => s.at === pb)) {
      if (btn === 2) {
        orderMove(mv, pb);
        render();
      } else openCtxSys(x, y, h.id);
      return;
    }
    if (btn === 2) return;
    if (sk && !sysV()) openSys(S.id);
    sel = { k: 'p', id: pb };
    view = 'sel';
    render();
    return;
  }
  if (h && h.k === 'jp') {
    if (btn === 2 && mv.length) {
      orderMove(mv, primaryBody(h.id));
      render();
      return;
    }
    openSys(h.id, true);
    return;
  }
  if (h && h.k === 'corp') {
    if (btn === 2) return;
    corpShow(h.id);
    return;
  }
  if (h && h.k === 'ruin') {
    if (btn === 2) return;
    view = 'log';
    logTab = 'pre';
    render();
    return;
  }
  if (h && h.k === 'ob') {
    if (btn === 2) return;
    selectHit(h);
    render();
    return;
  }
  if (h && h.k === 'p' && mv.length && !mv.every(s => s.at === h.id)) {
    if (btn === 2) {
      orderMove(mv, h.id);
      render();
    } else openCtx(x, y, h.id);
    return;
  }
  if (btn === 2) return;
  if (!h) {
    sel = null;
    if (view === 'sel') view = null;
    render();
    return;
  }
  selectHit(h);
  if (mobile()) outl = false;
  render();
}
function tipFor(h) {
  if (!h) return '';
  if (h.k === 'corp') return corpTip(h);
  if (h.k === 'ruin')
    return `<b>La ruina precursora</b><br><span style="color:${precC().col}">${precC().n}</span><br><span style="color:var(--dim)">Clic: abrir su historia</span>`;
  if (h.k === 'ob') {
    const S = SY(Math.floor(h.id / 10)),
      ob = S.ob[h.id % 10];
    return `<b>${SOBJ[ob.k].n}</b><br><span style="color:var(--dim)">${ob.o >= 0 ? (ob.o === 0 ? 'Tu estación de extracción' : 'Estación de ' + emp(ob.o)) : 'Sin explotar'} · ${yTxt(obYield(ob.o >= 0 ? ob.o : 0, ob.k))}/t</span>`;
  }
  if (h.k === 'sys') {
    const S = SY(h.id),
      v = sysSum(S),
      mv = movers();
    if (!v.known)
      return `<b>Sistema sin explorar (?)</b><br><span style="color:var(--dim)">Fuera del alcance de tus sensores.<br>${mv.length ? 'Clic: elegir destino · clic derecho: mover' : 'Envía un explorador para cartografiarlo.'}</span>`;
    return `<b>${S.name}</b>${svOf(S) ? `<br><span style="color:#ffc65a">${svOf(S).n} · ${svOf(S).d}</span>` : ''}<br><span style="color:var(--dim)">${STARS[S.cls].n} · ${S.pl.length} cuerpo${S.pl.length > 1 ? 's' : ''}</span><br>${S.pl
      .map(id => {
        const p = P(id),
          k = G.known[id],
          o = p.owner === 0 ? 0 : k ? k.o : -1;
        return dot(o) + p.name + (isGas(p) ? ' · gas' : '');
      })
      .join(
        '<br>',
      )}<br><span class="${mv.length ? 'good' : ''}" style="${mv.length ? '' : 'color:var(--dim)'}">${mv.length ? 'Clic: elegir destino · clic derecho: mover' : sysV() ? 'Clic: seleccionar' : 'Clic: abrir el sistema'}</span>`;
  }
  if (h.k === 'jp') {
    const w = wormOf(h.from) === h.id;
    return `<b>${w ? 'Agujero de gusano' : 'Punto de salto'}</b><br>Hacia ${sysKnown(h.id) ? SY(h.id).name : 'un sistema sin explorar'}<br><span style="color:var(--dim)">Clic: ir a ese sistema${movers().length ? ' · clic derecho: enviar' : ''}</span>`;
  }
  if (h.k === 'st') {
    const ss = h.t.ids.map(id => G.ships.find(s => s.id === id)).filter(Boolean),
      o = h.t.owner;
    return `<b>${ss.length > 1 ? 'Flota de ' + ss.length + ' naves' : o === 0 ? ss[0].name : T[ss[0].type].n}</b><br>${dot(o)}${o === 0 ? 'Tuya' : emp(o)}<br><span style="color:var(--dim)">${[...new Set(ss.map(s => T[s.type].n))].join(', ')}</span>`;
  }
  const p = P(h.id),
    k = G.known[p.id];
  if (p.owner !== 0 && !k) {
    let t = `<b>${p.name}</b> <span style="color:var(--dim)">· Sin explorar</span><br><span style="color:var(--dim)">Envía un explorador o nave cerca para descubrir si es habitable y sus recursos.</span>`;
    const mv = movers();
    if (mv.length && !mv.every(s => s.at === p.id)) {
      const tr = trip(mv, p);
      t += `<br><span class="${tr.ok ? 'good' : 'bad'}">Clic derecho: mover · ${tripTxt(tr)}</span>`;
    }
    return t;
  }
  const o = p.owner === 0 ? 0 : k.o,
    hb = Math.round(hab(p, 0) * 100),
    pt = PTYPES[p.ptype],
    kf = knownFeats(p);
  let t = `<b>${p.name}</b> <span style="color:var(--dim)">· ${pt.n}</span>${p.wc ? `<br><span style="color:${WCLS[p.wc].col}">${WCLS[p.wc].n}</span>` : ''}<br>${dot(o)}${isGas(p) ? 'No habitable' : o < 0 ? 'Libre' : emp(o)}`;
  if (!isGas(p)) t += `<br>${p.temp}° · habitable para ti <span class="${hb >= 60 ? 'good' : hb < 25 ? 'bad' : 'warn'}">${hb} %</span>`;
  if (p.owner === 0 && p.spec) t += `<br><span style="color:${SPECS[p.spec].col}">Enfoque: ${SPECS[p.spec].n}</span>`;
  if (kf.length) t += `<br><span style="color:var(--dim)">${kf.map(x => PFEATS[x].n).join(' · ')}</span>`;
  if (k && k.o >= 0) t += `<br>${k.pop}k habitantes · defensas ${k.def}`;
  const mv = movers();
  if (mv.length && !mv.every(s => s.at === p.id)) {
    const tr = trip(mv, p);
    t += `<br><span class="${tr.ok ? 'good' : 'bad'}">Clic derecho: mover · ${tripTxt(tr)}</span>`;
  }
  return t;
}
function showTip(x, y) {
  const t = $('#tip');
  const html = tipFor(hov);
  if (!html || !$('#ctx').hidden) {
    t.hidden = true;
    return;
  }
  t.innerHTML = html;
  t.hidden = false;
  const w = t.offsetWidth,
    h = t.offsetHeight;
  t.style.left = Math.min(cw - w - 8, x + 16) + 'px';
  t.style.top = Math.min(ch - h - 8, y + 16) + 'px';
}
let zAcc = 1;
function zoomAt(sx, sy, f) {
  if (SYSM != null) {
    const nz = sysZ * f;
    if (nz < 0.8 && sysZ <= 0.8) return;
    sysZ = Math.max(0.8, Math.min(3.2, nz));
    const fit = sysFit();
    const [wx, wy] = s2w(sx, sy);
    cam.z = fit * sysZ;
    cam.x = wx - (sx - cw / 2) / cam.z;
    cam.y = wy - (sy - ch / 2) / (cam.z * tlt());
    clampSys();
    closeCtx();
    qDraw();
    return;
  }
  // en la galaxia, seguir acercando sobre una estrella abre su sistema
  if (f > 1 && cam.z >= ZGAL * 0.999) return;
  zAcc = 1;
  const [wx, wy] = s2w(sx, sy);
  cam.z = Math.min(ZGAL, Math.max(0.3, cam.z * f));
  cam.x = wx - (sx - cw / 2) / cam.z;
  cam.y = wy - (sy - ch / 2) / (cam.z * tlt());
  closeCtx();
  qDraw();
}
// dentro de un sistema la cámara no se aleja de la estrella
function clampSys() {
  if (SYSM == null) return;
  const S = SY(SYSM),
    m = RJ * 0.9;
  cam.x = Math.max(S.x - m, Math.min(S.x + m, cam.x));
  cam.y = Math.max(S.y - m, Math.min(S.y + m, cam.y));
}
const ptr = new Map();
let drag = null,
  pinch = null;
const pos = e => {
  const r = cv.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
};
const pd = () => {
  const [a, b] = [...ptr.values()];
  return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
};
cv.addEventListener('pointerdown', e => {
  if (!G) return;
  cv.setPointerCapture(e.pointerId);
  const q = pos(e);
  ptr.set(e.pointerId, q);
  $('#tip').hidden = true;
  if (ptr.size === 1) drag = { x: q.x, y: q.y, cx: cam.x, cy: cam.y, moved: false, btn: e.button };
  else {
    drag = null;
    pinch = pd();
  }
});
cv.addEventListener('pointermove', e => {
  if (!G) return;
  const q = pos(e);
  if (!ptr.has(e.pointerId)) {
    if (e.pointerType === 'mouse') {
      const h = hit(q.x, q.y),
        ch_ = hKey(h) !== hKey(hov);
      hov = h;
      if (ch_) qDraw();
      showTip(q.x, q.y);
    }
    return;
  }
  ptr.set(e.pointerId, q);
  if (ptr.size === 2 && pinch) {
    const n = pd();
    zoomAt(n.x, n.y, n.d / pinch.d);
    pinch = n;
    return;
  }
  if (drag && drag.btn === 0) {
    const dx = q.x - drag.x,
      dy = q.y - drag.y;
    if (Math.hypot(dx, dy) > 6 && !drag.moved) {
      drag.moved = true;
      closeCtx();
      cv.style.cursor = 'grabbing';
    }
    if (drag.moved) {
      cam.x = drag.cx - dx / cam.z;
      cam.y = drag.cy - dy / (cam.z * tlt());
      clampSys();
      qDraw();
    }
  }
});
const up = e => {
  if (!ptr.has(e.pointerId)) return;
  const q = pos(e);
  if (e.type === 'pointerup' && drag && !drag.moved && ptr.size === 1) tap(q.x, q.y, e.button);
  ptr.delete(e.pointerId);
  if (ptr.size < 2) pinch = null;
  drag = null;
  cv.style.cursor = '';
};
cv.addEventListener('pointerup', up);
cv.addEventListener('pointercancel', up);
cv.addEventListener('pointerleave', () => {
  if (hov) {
    hov = null;
    draw();
  }
  $('#tip').hidden = true;
});
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    const q = pos(e);
    zoomAt(q.x, q.y, Math.exp(-e.deltaY * 0.0015));
  },
  { passive: false },
);
const ro = new ResizeObserver(() => {
  const r = wrap.getBoundingClientRect();
  cw = r.width;
  ch = r.height;
  dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(cw * dpr);
  cv.height = Math.round(ch * dpr);
  draw();
  drawMini();
});
ro.observe(wrap);
