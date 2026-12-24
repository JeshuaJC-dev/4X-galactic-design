// acciones de los botones (data-a): ventanas, mapa y resumen del turno
// varias acciones que hacen lo mismo
const sameAct = (names, f) => Object.fromEntries(names.split(' ').map(k => [k, f]));
const ACTS_GENERAL = {
  entersys(d) {
    openSys(+d.id);
    return false;
  },
  galaxy() {
    leaveSys();
    return false;
  },
  close() {
    view = null;
  },
  cmdwide() {
    UOPT.wide = { ...UOPT.wide, [view]: !cmdWide(view) };
    saveOpts();
    playSfx('click');
  },
  zin() {
    zoomAt(cw / 2, ch / 2, 1.3);
    return false;
  },
  zout() {
    zoomAt(cw / 2, ch / 2, 1 / 1.3);
    return false;
  },
  home() {
    center(home());
    draw();
    drawMini();
    return false;
  },
  find() {
    openFind();
    return false;
  },
  stats() {
    openStats();
    return false;
  },
  digclose() {
    if (typeof clearDigest === 'function') clearDigest();
    return false;
  },
  digemp() {
    if (typeof clearDigest === 'function') clearDigest();
    view = 'emp';
  },
  diglog() {
    if (typeof clearDigest === 'function') clearDigest();
    view = 'log';
  },
};
