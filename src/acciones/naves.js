// acciones de los botones (data-a): órdenes, rutas, posturas, carga, desembarcos y modernización
const ACTS_NAVES = {
  ctxmove(d, { mv }) {
    closeCtx();
    if (mv.length) {
      orderMove(mv, +d.id);
      playSfx('click');
    }
  },
  cancel(d, { mv }) {
    for (const x of mv) {
      x.auto = false;
      x.route = null;
      x.goal = null;
      x.dest = null;
      x.cap = null;
    }
  },
  undomove() {
    undoMove();
    return false;
  },
  hold(d, { mv }) {
    const on = !mv.every(x => x.hold);
    for (const x of mv) {
      x.hold = on;
      x.auto = false;
      if (on) {
        x.route = null;
        x.goal = null;
        x.dest = null;
        x.cap = null;
      }
    }
  },
  autoexp(d, { s }) {
    if (s && s.type === 'exp') {
      s.auto = !s.auto;
      if (s.auto) {
        s.hold = false;
        if (s.at != null) {
          s.dest = null;
          s.cap = null;
        }
        autoExplore(s);
      }
    }
  },
  autocol(d, { s }) {
    if (s && s.type === 'col') {
      s.auto = !s.auto;
      if (s.auto) {
        s.hold = false;
        if (s.at != null) {
          s.dest = null;
          s.cap = null;
        }
        autoColonize(s);
      }
    }
  },
  autocar(d, { s }) {
    if (s && s.type === 'car') {
      s.auto = !s.auto;
      if (s.auto) {
        s.route = null;
        s.hold = false;
        if (s.at != null) {
          s.dest = null;
          s.cap = null;
        }
        autoFreighter(s);
      }
    }
  },
  froute(d, { s }) {
    if (s && s.type === 'car') {
      const a = +$('#fra')?.value,
        b = +$('#frb')?.value;
      if (a === b) {
        log('El origen y el destino de la ruta deben ser planetas distintos.', 'r');
        return;
      }
      if (setFreightRoute(s, a, b)) {
        playSfx('build');
        log(`Ruta de mineral activada para ${s.name}: ${P(a).name} → ${P(b).name}.`, 'g', a);
      }
    }
  },
  fswap(d, { s }) {
    if (s && s.route) {
      setFreightRoute(s, s.route.b, s.route.a);
      playSfx('click');
    }
  },
  fstop(d, { s }) {
    if (s && s.route) {
      s.route = null;
      s.dest = null;
      s.goal = null;
      s.cap = null;
      playSfx('click');
    }
  },
  post(d, { mv }) {
    if (POSTS[d.k]) {
      for (const x of mv)
        if (T[x.type].atk > 0) {
          if (d.k === 'agr') delete x.post;
          else x.post = d.k;
        }
      playSfx('click');
    }
  },
  adm(d, { mv }) {
    const w = mv.filter(x => T[x.type].atk > 0 && !x.adm).sort((a, b) => T[b.type].hp - T[a.type].hp)[0];
    if (w && !mv.some(x => x.adm) && recruitAdm(w, d.k)) {
      playSfx('col');
      log(`${w.adm.n} toma el mando a bordo de ${w.name} (almirante ${ADMT[d.k].n.toLowerCase()}).`, 'g');
      moment(`Nombras al almirante ${w.adm.n}.`, 'g');
    }
  },
  mergeorb(d) {
    const g = (G.gid = (G.gid || 0) + 1),
      ss = G.ships.filter(x => x.at === +d.id && x.owner === 0 && !isSta(x) && x.fl == null);
    for (const x of ss) x.grp = g;
    if (ss.length) sel = { k: 'g', ids: ss.map(x => x.id) };
    view = 'sel';
    playSfx('click');
  },
  selall(d) {
    const ids = G.ships.filter(x => x.at === +d.id && x.owner === 0).map(x => x.id);
    if (ids.length) sel = ids.length === 1 ? { k: 's', id: ids[0] } : { k: 'g', ids };
    view = 'sel';
  },
  war(d, { mv }) {
    const ids = mv.filter(x => T[x.type].atk > 0).map(x => x.id);
    if (ids.length) sel = ids.length === 1 ? { k: 's', id: ids[0] } : { k: 'g', ids };
  },
  lp(d, { s }) {
    if (s && s.at != null) take(s, P(s.at), 'pop', +d.n);
  },
  lo(d, { s }) {
    if (s && s.at != null) take(s, P(s.at), 'ore', +d.n);
  },
  un(d, { s }) {
    if (s && s.at != null) {
      const x = xf(s);
      if (unload(s, P(s.at), x.col, x.coo)) delete XF[s.id];
    }
  },
  emb(d, { s }) {
    if (s && s.at != null) {
      P(s.at).emb = d.k || null;
      delete xf(s).pop;
    }
  },
  xset(d, { s }) {
    if (s && s.at != null) {
      const pl = P(s.at),
        x = xf(s),
        f = +d.f;
      if (d.k === 'col') {
        const [mn, mx] = xfCol(s);
        x.col = mn + Math.round((mx - mn) * f);
      } else if (d.k === 'coo') x.coo = Math.round(s.cargo.ore * f);
      else x[d.k] = Math.round(xfMax(s, pl, d.k) * f);
    }
  },
  xfer(d, { s }) {
    if (s && s.at != null) {
      const pl = P(s.at),
        x = xf(s);
      for (const k of ['pop', 'ore']) if (x[k] != null) setCargo(s, pl, k, x[k]);
      delete XF[s.id];
      playSfx('click');
    }
  },
  upg(d, { s }) {
    if (s && s.at != null && upgradeShip(s, P(s.at))) {
      playSfx('build');
      log(`${s.name} modernizada en ${P(s.at).name}.`, 'g', s.at);
    }
  },
  upgall(d, { mv }) {
    const pl = d.id != null ? P(+d.id) : mv.length && mv[0].at != null ? P(mv[0].at) : null;
    if (!pl || pl.owner !== 0 || !pl.yard) return;
    const list = (d.id != null ? G.ships.filter(x => x.at === pl.id && x.owner === 0) : mv).filter(
      x => x.at === pl.id && upgradeDiff(x) > 0,
    );
    let n = 0;
    for (const x of list) if (upgradeShip(x, pl)) n++;
    if (n) {
      playSfx('build');
      log(`${n} nave${n > 1 ? 's' : ''} modernizada${n > 1 ? 's' : ''} en ${pl.name}.`, 'g', pl.id);
    }
  },
  rens(d) {
    const sh = G.ships.find(x => x.id === +d.id);
    if (sh && sh.owner === 0) {
      const n = prompt('Nuevo nombre de la nave:', sh.name);
      if (n && n.trim()) sh.name = n.trim().slice(0, 24);
    }
  },
  land(d) {
    const pl = P(+d.id);
    if (pl && landTroops(pl, 0)) {
      playSfx('bat');
      if (typeof addFx === 'function') addFx('bat', pl.x, pl.y, col(0), col(pl.owner));
    }
  },
  landgo(d) {
    openDes(+d.id);
  },
  legdown(d) {
    const s = G.ships.find(x => x.id === +d.id);
    if (s && s.owner === 0) {
      s.noland = s.noland ? 0 : 1;
      playSfx('click');
    }
  },
  garinf(d) {
    const pl = P(+d.id);
    if (pl && reinforce(pl)) playSfx('build');
  },
};
