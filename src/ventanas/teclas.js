// tecla normalizada: la reasignación usa e.key en minúsculas
const normK = e => (e.key === ' ' || e.key === 'Spacebar' ? ' ' : e.key.toLowerCase());
document.addEventListener('keydown', e => {
  if (keyCap) {
    e.preventDefault();
    e.stopPropagation();
    const k = normK(e);
    if (k === 'escape') {
      keyCap = null;
      renderOpts();
      return;
    }
    if (['shift', 'control', 'alt', 'meta', 'capslock', 'contextmenu'].includes(k)) return;
    const prev = keyAct(k);
    if (prev && prev !== keyCap) KEYS[prev] = KEYS[keyCap];
    KEYS[keyCap] = k;
    keyCap = null;
    saveKeys();
    renderOpts();
    if (G) render();
    return;
  }
  if (!G) return;
  const open = [...document.querySelectorAll('.ov')].filter(o => !o.hidden);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
    if (!open.length || open[0].id === 'findc') {
      e.preventDefault();
      openFind();
    }
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
    if (!open.length && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA' && canUndoMove()) {
      e.preventDefault();
      undoMove();
    }
    return;
  }
  if (e.key === 'Escape') {
    if (open.length) {
      if (open.some(o => o.id === 'evc')) {
        setEvFold(true);
        return;
      }
      open.forEach(o => {
        if (o.id !== 'racec' && o.id !== 'titlec') o.hidden = true;
      });
    } else {
      closeCtx();
      if (!sel && SYSM != null) {
        leaveSys();
        return;
      }
      sel = null;
      view = null;
      render();
    }
    return;
  }
  if (
    open.length ||
    e.target.tagName === 'INPUT' ||
    e.target.tagName === 'TEXTAREA' ||
    e.target.tagName === 'SELECT' ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
  const k = normK(e),
    step = 80 / cam.z,
    ae = document.activeElement,
    free = ae === document.body || ae === cv;
  const a =
    keyAct(k) ||
    { arrowleft: 'left', arrowright: 'right', arrowup: 'up', arrowdown: 'down' }[k] ||
    (k === '=' && KEYS.zin === '+' ? 'zin' : null);
  if (!a) return;
  const PAN = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[a];
  if (PAN) {
    e.preventDefault();
    cam.x += PAN[0] * step;
    cam.y += PAN[1] * step;
    clampSys();
    closeCtx();
    draw();
    drawMini();
    return;
  }
  if (a === 'end') {
    if (free || ae === $('#endb')) {
      e.preventDefault();
      nextTurn();
    }
    return;
  }
  if (a === 'auto') {
    if (free) {
      e.preventDefault();
      setAuto(!auto.on);
    }
    return;
  }
  if (k === 'tab' || k === ' ' || k === 'enter') {
    if (!free) return;
    e.preventDefault();
  }
  if (a === 'find') {
    e.preventDefault();
    openFind();
  } else if (a === 'idle') {
    e.preventDefault();
    alertAct('idle');
  } else if (a === 'map') toggleMap();
  else if (a === 'zin') zoomAt(cw / 2, ch / 2, 1.25);
  else if (a === 'zout') zoomAt(cw / 2, ch / 2, 0.8);
  else if (a === 'home') {
    center(home());
    draw();
    drawMini();
  } else if (a === 'hold') {
    if (movers().length) act({ a: 'hold' });
  } else if (a === 'opt') openOpts();
  else if (['sci', 'emp', 'log', 'dip', 'vic', 'doc', 'mkt', 'flt', 'dsg'].includes(a)) {
    view = view === a ? null : a;
    render();
  } else if (a[0] === 'l' && a.length === 2) pickLens(LENS[+a[1] - 1][0]);
});
// M: de un sistema a la galaxia y de la galaxia al sistema bajo el ratón, al seleccionado o al último abierto
function toggleMap() {
  if (SYSM != null) {
    leaveSys();
    return;
  }
  const sid =
    hov && hov.k === 'sys' && sysKnown(hov.id)
      ? hov.id
      : sel && sel.k === 'p' && sysKnown(P(sel.id).sys)
        ? P(sel.id).sys
        : lastSys != null
          ? lastSys
          : home().sys;
  openSys(sid);
}
