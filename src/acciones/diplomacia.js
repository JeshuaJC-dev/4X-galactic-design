// acciones de los botones (data-a): tratos, guerra y paz, vasallos, espías, federaciones y piratas
const ACTS_DIPLOMACIA = {
  lead(d) {
    dipSel = +d.id;
    confirmWar = 0;
    playSfx('click');
  },
  dgift(d) {
    const i = +d.id;
    if (G.f[0].cr >= 100) {
      G.f[0].cr -= 100;
      G.f[i].cr += 100;
      addMem(i, 'Regalo diplomático', 12, 3);
      log(`Regalas 100 créditos a ${emp(i)}.`);
    }
  },
  dtrade(d) {
    const i = +d.id;
    if (tradeOk(i)) {
      G.dip[i].trade = true;
      addMem(i, 'Acuerdo comercial firmado', 5, 4);
      G.stats.trades = (G.stats.trades || 0) + 1;
      log(`Acuerdo comercial con ${emp(i)}: +15 cr por turno.`, 'g');
    } else {
      G.dip[i].ask = G.turn + 3;
      log(`${EmpA(i)} ${vb(i, 'rechaza', 'rechazan')} el acuerdo comercial.`, 'r');
    }
  },
  dcancel(d) {
    const i = +d.id;
    G.dip[i].trade = false;
    addMem(i, 'Cancelaste el comercio', -12, -6);
    log(`Cancelas el comercio con ${emp(i)}.`);
  },
  doreb(d) {
    if (tradeOreBuy(+d.id)) playSfx('build');
  },
  dores(d) {
    if (tradeOreSell(+d.id)) playSfx('build');
  },
  dscib(d) {
    if (tradeSciBuy(+d.id)) playSfx('col');
  },
  dopen(d) {
    if (toggleOpen(+d.id)) playSfx('click');
  },
  ddef(d) {
    if (toggleDef(+d.id)) playSfx('col');
  },
  dguar(d) {
    if (toggleGuar(+d.id)) playSfx('click');
  },
  demb(d) {
    if (toggleEmb(+d.id)) playSfx('alert');
  },
  dclaim(d) {
    if (claimEnemy(+d.id, d.k != null ? +d.k : null)) playSfx('click');
  },
  dtrib(d) {
    const i = +d.id,
      dd = G.dip[i];
    dd.ask = G.turn + 5;
    if (tribOk(i)) {
      const n = 100 + G.turn * 2,
        pay = Math.min(n, Math.floor(G.f[i].cr));
      G.f[i].cr -= pay;
      G.f[0].cr += pay;
      addMem(i, 'Tributo exigido', -20, -6);
      log(`${EmpA(i)} ${vb(i, 'paga', 'pagan')} un tributo de ${pay} créditos.`, 'g');
    } else {
      addMem(i, 'Intento de extorsión', -15, -4);
      log(`${EmpA(i)} se ${vb(i, 'niega', 'niegan')} a pagar tributo.`, 'r');
    }
  },
  dwar(d) {
    const i = +d.id;
    confirmWar = confirmWar === i ? 0 : i;
    render();
    return false;
  },
  dwarcb(d) {
    const i = +d.id;
    if (!canCB(i, d.k)) return;
    const fw = fedOf(0),
      ok = playerDeclareWar(i, d.k);
    if (!ok && fw && fw.laws.guerra !== 'lib') {
      dipTab = 'fed';
      playSfx('alert');
    }
    confirmWar = 0;
    delete PZ[i];
    fillMissions();
  },
  pz(d) {
    const i = +d.id,
      t = pzOf(i),
      k = d.k;
    if (k === 'quo' || k === 'bla') {
      t.base = k;
      t.vas = false;
    } else if (k === 'vas') t.vas = !t.vas;
    else if (k === 'win' || k === 'pay') t.rep = t.rep === k ? '' : k;
    else {
      const p = +k.slice(1);
      t.ask = t.ask.includes(p) ? t.ask.filter(x => x !== p) : [...t.ask, p];
    }
    playSfx('click');
    render();
    return false;
  },
  pzsign(d) {
    const i = +d.id;
    if (offerPeace(i, pzOf(i))) {
      delete PZ[i];
      playSfx('col');
    }
  },
  dvas(d) {
    if (demandVassal(+d.id)) playSfx('col');
  },
  dfree(d) {
    if (releaseVassal(+d.id)) playSfx('click');
  },
  dally(d) {
    const i = +d.id;
    if (makeAlly(i)) playSfx('col');
  },
  dcall(d) {
    if (callAlly(+d.id, +d.k)) playSfx('alert');
  },
  spy(d) {
    if (runSpyOp(+d.id, d.k)) playSfx('click');
  },
  fedtype(d) {
    FEDK = d.k;
  },
  fedfound(d) {
    if (fedFound(FEDK, +d.id)) playSfx('col');
  },
  fedask(d) {
    const fd = G.feds.find(f => f.id === +d.id);
    playSfx(fedAsk(fd) ? 'col' : 'alert');
  },
  fedopen(d) {
    fedOpen = fedOpen === d.k ? null : d.k;
  },
  ...sameAct('fedlaw fedadd fedkick', d => {
    fedOpen = null;
    playSfx(fedPropose(fedOf(0), d.a.slice(3), d.a === 'fedlaw' ? d.k : +d.k, 0) ? 'col' : 'alert');
  }),
  fedsup(d) {
    const fd = fedOf(0);
    if (fd) fd.end = +d.id;
  },
  fedgo() {
    const l = fedFleet(fedOf(0));
    if (l.length) {
      sel = l.length > 1 ? { k: 'g', ids: l.map(s => s.id) } : { k: 's', id: l[0].id };
      view = 'sel';
      center(l[0]);
    }
  },
  fedleave() {
    if (fedOut !== G.turn) fedOut = G.turn;
    else {
      fedOut = 0;
      fedLeave(0);
      playSfx('alert');
    }
  },
  ptruce() {
    if (G.f[0].cr >= 120 && G.pirates) {
      G.f[0].cr -= 120;
      G.pirates.truce = G.turn + 15;
      log('Pagas 120 créditos de peaje a los piratas: tregua de 15 turnos.', 'g');
    }
  },
};
