// acciones de los botones (data-a): construcción, colas, superficie, gobernadores y estaciones
const ACTS_PLANETA = {
  b(d, { p }) {
    if (p && p.owner === 0 && buildStr(p, d.k, +d.n)) playSfx('build');
  },
  ship(d, { p }) {
    if (p && p.owner === 0) {
      const q = p.queue || [];
      if (canBuildHere(p) && !q.length && canAfford(p, shipCost(p, d.id))) {
        const sh = buildShip(p, d.id);
        if (sh) {
          playSfx('build');
          log(`${sh.name} sale del astillero de ${p.name}.`, 'g', p.id);
        }
      } else if (queueShip(p, d.id)) {
        playSfx('click');
        log(`${kName(0, d.id)} añadida a la cola de ${p.name}.`, '', p.id);
      }
    }
  },
  qrep(d, { p }) {
    if (p && p.owner === 0 && p.lastShip) {
      const id = p.lastShip,
        q = p.queue || [];
      if (canBuildHere(p) && !q.length && canAfford(p, shipCost(p, id))) {
        const sh = buildShip(p, id);
        if (sh) {
          playSfx('build');
          log(`${sh.name} sale del astillero de ${p.name}.`, 'g', p.id);
        }
      } else if (queueShip(p, id)) {
        playSfx('click');
        log(`${kName(0, id)} añadida a la cola de ${p.name}.`, '', p.id);
      }
    }
  },
  reinf(d, { mv }) {
    const k = d.k,
      ref = mv[0] || home(),
      ys = myP().filter(q => q.yard && ((q.queue || []).length < 8 || canBuildHere(q)));
    const y = nearest(ref, ys);
    if (!y || !unl(0, k)) return;
    if (canBuildHere(y) && !(y.queue && y.queue.length) && canAfford(y, shipCost(y, k))) {
      const sh = buildShip(y, k);
      if (sh) {
        playSfx('build');
        log(`Refuerzo inmediato: ${sh.name} sale de ${y.name}.`, 'g', y.id);
      }
    } else if (queueShip(y, k)) {
      playSfx('click');
      log(`Refuerzo en cola: +1 ${kName(0, k)} en el astillero de ${y.name}.`, 'g', y.id);
    }
  },
  qdel(d, { p }) {
    if (p && p.owner === 0 && p.queue) p.queue.splice(+d.i, 1);
  },
  qclr(d, { p }) {
    if (p && p.owner === 0) p.queue = [];
  },
  yard(d, { p }) {
    if (p && p.owner === 0 && buildYard(p)) {
      playSfx('build');
      log('Nuevo astillero en ' + p.name + '.', 'g', p.id);
    }
  },
  buyore(d, { p }) {
    if (p && p.owner === 0 && buyOre(p, ORE_LOT)) {
      playSfx('build');
      log(`Importas ${ORE_LOT} de mineral a ${p.name}.`, 'g', p.id);
    }
  },
  spec(d, { p }) {
    if (p && p.owner === 0) {
      p.spec = d.k || null;
      playSfx('click');
    }
  },
  terra(d, { p }) {
    if (p && p.owner === 0 && buildTerra(p)) {
      playSfx('build');
      log('Comienza la terraformación en ' + p.name + '.', 'g', p.id);
    }
  },
  exc(d, { p }) {
    if (p && p.owner === 0 && startExc(p)) {
      playSfx('build');
      log(`Excavación arqueológica iniciada en ${p.name} (${EXC_TURNS} turnos).`, 'g', p.id);
    }
  },
  wcls(d, { p }) {
    if (p && startWorld(p, d.k, 0)) {
      playSfx('col');
      log(`Empieza la obra de ${p.name}: ${WCLS[d.k].n} (${WCLS[d.k].t} t).`, 'g', p.id);
    }
  },
  mega(d, { p }) {
    if (p && p.owner === 0 && startMega(p, d.k)) {
      playSfx('col');
      log(`Comienza el megaproyecto ${MEGAS[d.k].n} en ${p.name} (${MEGAS[d.k].t} t).`, 'g', p.id);
      moment(`Inicias el megaproyecto ${MEGAS[d.k].n} en ${p.name}.`, 'g');
    }
  },
  ub(d, { p }) {
    if (p && p.owner === 0 && buildUb(p, d.k)) {
      playSfx('build');
      log(`${UBLD[d.k].n} construido en ${p.name}.`, 'g', p.id);
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, UBLD[d.k].col);
    }
  },
  ubdel(d, { p }) {
    if (p && p.owner === 0 && demolishUb(p, d.k)) {
      playSfx('click');
      log(`${UBLD[d.k].n} demolido en ${p.name}.`, '', p.id);
    }
  },
  clr(d, { p }) {
    if (p && p.owner === 0 && startClear(p, d.k)) {
      playSfx('build');
      log(`Empiezas a despejar ${OBST[d.k].n.toLowerCase()} en ${p.name}.`, '', p.id);
    }
  },
  prim(d, { p }) {
    if (p && p.owner === 0 && primAct(p, d.k)) {
      playSfx('col');
      log(`Decisión con los ${p.prim.n} en ${p.name}: ${PRIM_ST[p.prim.st]}.`, d.k === 'exp' ? 'r' : 'g', p.id);
    }
  },
  bio(d, { p }) {
    if (p && p.owner === 0) {
      const n = BIOS[p.bio] && BIOS[p.bio].n;
      if (bioAct(p, d.k)) {
        playSfx('build');
        if (d.k === 'est') log(`Empieza el estudio de ${n.toLowerCase()} en ${p.name}.`, '', p.id);
        else if (d.k === 'apr') log(`Aprovechas ${n.toLowerCase()} en ${p.name}: sus ventajas se duplican.`, 'g', p.id);
      }
    }
  },
  gov(d, { p }) {
    const pl = d.id != null ? P(+d.id) : p;
    if (pl && pl.owner === 0) {
      pl.gov = !pl.gov;
      pl.govLast = pl.gov ? 'Gobernador al mando' : '';
      playSfx('click');
    }
  },
  govres(d) {
    const v = +d.val;
    if (GOV_RES.includes(v)) {
      G.f[0].govRes = v;
      playSfx('click');
    }
  },
  govnew() {
    G.f[0].govNew = !G.f[0].govNew;
    playSfx('click');
  },
  govall(d) {
    const on = !!+d.val;
    for (const q of myP()) {
      q.gov = on;
      q.govLast = on ? q.govLast || 'Gobernador al mando' : '';
    }
    playSfx('click');
  },
  renp(d) {
    const pl = P(+d.id);
    if (pl && pl.owner === 0) {
      const n = prompt('Nuevo nombre del planeta:', pl.name);
      if (n && n.trim()) pl.name = n.trim().slice(0, 24);
    }
  },
  stahere(d) {
    const q = P(+d.id);
    if (q && buildSta(q, 0)) {
      playSfx('build');
      log(`Puesto avanzado establecido en ${q.name}: el sistema es tuyo.`, 'g', q.id);
      if (typeof addFx === 'function') addFx('pulse', q.x, q.y, col(0));
    }
  },
  sta(d, { p }) {
    if (p && buildSta(p, 0)) {
      playSfx('build');
      log(`Estación orbital construida en ${p.name}.`, 'g', p.id);
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, col(0));
    }
  },
  staup(d, { p }) {
    const sa = p && staAt(p);
    if (sa && sa.owner === 0 && upSta(sa)) {
      playSfx('build');
      log(`Estación de ${p.name} mejorada a nivel ${sa.slv}.`, 'g', p.id);
    }
  },
  stamod(d, { p }) {
    const sa = p && staAt(p);
    if (sa && sa.owner === 0 && addMod(sa, d.k)) {
      playSfx('build');
      log(`Módulo ${STAMOD[d.k].n} instalado en la estación de ${p.name}.`, 'g', p.id);
    }
  },
  obuild(d) {
    const id = +d.id,
      S = SY(Math.floor(id / 10));
    if (buildOb(0, S.id, id % 10)) {
      playSfx('build');
      log(
        `Estación de extracción construida en el ${SOBJ[S.ob[id % 10].k].n.toLowerCase()} de ${S.name}: ${yTxt(obYield(0, S.ob[id % 10].k))} por turno.`,
        'g',
      );
    }
  },
};
