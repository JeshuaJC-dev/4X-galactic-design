// acciones de los botones (data-a): diseñador de naves
const ACTS_DISENO = {
  dsgslot(d) {
    const n = $('[data-dsn]');
    if (DSG && n) DSG.n = n.value;
    DSGS = d.k;
  },
  dsgpick(d) {
    if (DSG) {
      const n = $('[data-dsn]');
      if (n) DSG.n = n.value;
      const k = DSGS[0],
        i = +DSGS.slice(2);
      if (d.k === '' || (COMP[d.k] && COMP[d.k].s === k && compOk(0, d.k))) {
        DSG[k][i] = d.k || null;
        const L = DSG[k].length;
        if (i + 1 < L) DSGS = k + ':' + (i + 1);
      }
    }
  },
  dsgnew(d) {
    if (unl(0, d.k)) {
      DSG = null;
      DSGS = 'w:0';
      dsgHull(d.k);
      DSG.n = T[d.k].n + ' ' + ((G.f[0].tplN || 0) + 1);
    }
  },
  dsghull(d) {
    if (DSG && unl(0, d.k)) {
      const n = $('[data-dsn]');
      if (n) DSG.n = n.value;
      dsgHull(d.k);
    }
  },
  dsgedit(d) {
    const t = tplOf(0, +d.id);
    if (t) {
      dsgEdit(t);
      DSGS = 'w:0';
    }
  },
  dsgdup(d) {
    const t = tplOf(0, +d.id);
    if (t) {
      dsgEdit(t);
      DSG.id = undefined;
      DSG.n = (t.n + ' (copia)').slice(0, 28);
    }
  },
  dsgdel(d) {
    const t = tplOf(0, +d.id);
    if (t && confirm(`¿Borrar la plantilla «${t.n}»? Las naves ya construidas la conservan; se quitará de las colas de los astilleros.`)) {
      delTpl(0, t.id);
      if (DSG && DSG.id === t.id) DSG = null;
      log(`Plantilla «${t.n}» borrada.`);
    }
  },
  dsgsave() {
    if (DSG) {
      const n = $('[data-dsn]');
      if (n) DSG.n = n.value;
      const t = saveTpl(0, DSG);
      if (t) {
        playSfx('build');
        log(
          `Plantilla «${t.n}» guardada.` +
            (G.ships.some(s => s.owner === 0 && s.ds && s.ds.tid === t.id && dsOld(s))
              ? ' Moderniza sus naves en un astillero para aplicar los cambios.'
              : ''),
          'g',
        );
        DSG = null;
      }
    }
  },
  dsgcancel() {
    DSG = null;
  },
};
