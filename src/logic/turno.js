function endTurn() {
  if (G.over) return;
  OWNV++;
  closeCtx();
  if (typeof clearUndo === 'function') clearUndo();
  const mark = G.log[0];
  for (const f of G.f) f.logUsed = 0;
  if (!isTuto()) {
    diplo();
    FH.step();
    stepWar();
    stepThreats();
  }
  {
    const taken = new Set(G.ships.filter(s => s.owner === 0 && s.auto && s.type === 'exp' && s.dest != null).map(s => s.dest));
    for (const s of G.ships) if (s.owner === 0 && s.auto && s.type === 'exp' && s.dest == null) autoExplore(s, taken);
  }
  {
    const takenC = new Set(
      G.ships.filter(s => s.owner === 0 && s.type === 'col' && (s.goal != null || s.dest != null)).map(s => s.goal ?? s.dest),
    );
    for (const s of G.ships) if (s.owner === 0 && s.auto && s.type === 'col') autoColonize(s, takenC);
  }
  for (const s of G.ships) if (s.owner === 0 && s.route) stepFreighter(s);
  for (const s of G.ships) if (s.type === 'car' && s.auto) autoFreighter(s);
  if (!isTuto()) for (let i = 1; i < G.f.length; i++) if (G.f[i].alive) ai(i);
  if (typeof fltPre === 'function') fltPre();
  move();
  for (const s of G.ships) if (s.owner === 0 && s.auto && s.type === 'col') autoColonize(s);
  for (const s of G.ships) if (s.owner === 0 && s.route) stepFreighter(s);
  for (const s of G.ships) if (s.type === 'car' && s.auto) autoFreighter(s);
  for (const p of G.planets) battle(p);
  if (!isTuto()) stepGround();
  let inc = 0;
  for (const p of G.planets)
    if (p.owner >= 0) {
      const r = econ(p);
      if (p.owner === 0) inc += r;
    }
  stepObs();
  stepWorlds();
  for (const f of G.f) {
    if (!f.alive) continue;
    const tn = tradeNet(f.id);
    f.trd = tn.tot;
    f.cr += f.id ? tn.tot * DF().inc : tn.tot;
    if (!f.id) inc += tn.tot;
    if (f.id === 0)
      for (const r of tn.routes) {
        if (r.cut && !r.src.tcut) log(`Ruta comercial de ${r.src.name} cortada: hay naves hostiles en el camino.`, 'r', r.src.id);
        r.src.tcut = r.cut;
      }
  }
  // mantenimiento de naves y estaciones: si no llega el dinero, las tripulaciones sin paga dañan las naves
  for (const f of G.f) {
    if (!f.alive) continue;
    const u = upkeep(f.id);
    if (!f.id) inc -= Math.min(u, f.cr);
    if (f.cr >= u) {
      f.cr -= u;
      if (f.id === 0 && typeof dbtPay === 'function' && sitOn()) dbtPay(true);
      continue;
    }
    f.cr = 0;
    if (f.id === 0 && typeof dbtPay === 'function' && sitOn() && !dbtPay(false)) {
      log(`No tienes créditos para pagar el mantenimiento de la flota (${Math.round(u)} cr).`, 'r');
      continue;
    }
    for (const s of G.ships) if (s.owner === f.id && !isSta(s)) s.hp = Math.max(s.mhp * 0.25, s.hp - s.mhp * 0.05);
    if (f.id === 0) log(`No tienes créditos para pagar el mantenimiento de la flota (${Math.round(u)} cr): tus naves se deterioran.`, 'r');
  }
  for (const p of G.planets)
    if (p.owner === 0 && p.yard && p.queue && p.queue.length) {
      while (canBuildHere(p) && p.queue.length) {
        const nt = p.queue[0];
        if (!unl(0, nt) || !canAfford(p, shipCost(p, nt))) break;
        p.queue.shift();
        const sh = buildShip(p, nt);
        if (sh) log(`${sh.name} sale del astillero de ${p.name} (cola).`, 'g', p.id);
      }
    }
  if (typeof fltPost === 'function') fltPost();
  if (!isTuto()) {
    if (typeof corpStep === 'function') inc += corpStep();
    if (typeof debStep === 'function') inc += debStep();
    if (typeof legStep === 'function') legStep();
    if (typeof megaStep === 'function') megaStep();
    inc += stepAutoMarket(0);
    stepGovernors();
  }
  inc += stepGovernment();
  stepRaces();
  for (const f of G.f) {
    if (!f.alive) continue;
    f.coh = (f.coh || 0) + cohRate(f.id);
    if (f.coh < 0) {
      f.coh = 0;
      if (f.edicts && f.edicts.length) {
        f.edicts = [];
        if (f.id === 0) log('Cohesión agotada: tus edictos activos se han suspendido.', 'r');
      }
    }
    stepScience(f);
  }

  for (const s of G.ships) {
    if (s.owner < 0 || isSta(s)) continue;
    const p = s.at != null ? P(s.at) : null;
    if (p && p.owner === s.owner) {
      s.hp = Math.min(s.mhp, s.hp + s.mhp * (p.yard ? 0.25 : 0.1) * pm(p, 'rep'));
      continue;
    }
    if (s.ds && (s.ds.a || []).includes('nano')) s.hp = Math.min(s.mhp, s.hp + s.mhp * 0.1);
    if (s.ds && (s.ds.d || []).includes('regen')) s.hp = Math.min(s.mhp, s.hp + s.mhp * 0.06);
    if (hasRTech(s.owner, 'nanorep')) s.hp = Math.min(s.mhp, s.hp + s.mhp * 0.08);
    if (RU(s.owner) === 'flota') s.hp = Math.min(s.mhp, s.hp + s.mhp * 0.1);
  }
  // estaciones: se reparan solas y el Muelle repara a las naves propias en órbita
  for (const a of G.ships.filter(s => isSta(s) && (s.mods || []).includes('col'))) {
    const gp = P(a.at);
    if (gp) {
      if (gp.dCry > 0) {
        const cc = Math.min(gp.dCry, CRY_COL);
        gp.dCry -= cc;
        G.f[a.owner].cry = (G.f[a.owner].cry || 0) + cc;
      }
      if (gp.dGas > 0) {
        const gg = Math.min(gp.dGas, GAS_COL);
        gp.dGas -= gg;
        G.f[a.owner].gas = (G.f[a.owner].gas || 0) + gg;
      }
    }
  }
  for (const a of G.ships.filter(isSta)) {
    a.hp = Math.min(a.mhp, a.hp + a.mhp * 0.1);
    if (a.mods.includes('mue'))
      for (const s of G.ships)
        if (s.owner === a.owner && s.at === a.at && !isSta(s)) {
          s.hp = Math.min(s.mhp, s.hp + s.mhp * 0.25);
        }
  }
  for (const a of G.ships.filter(s => s.adm && s.adm.t === 'log'))
    for (const s of G.ships)
      if (s.owner === a.owner && (a.at != null ? s.at === a.at : s.at == null && Math.abs(s.x - a.x) < 1 && Math.abs(s.y - a.y) < 1))
        s.hp = Math.min(s.mhp, s.hp + s.mhp * 0.1);
  const was = G.f.map(f => f.alive);
  // un imperio sin planetas cae, salvo que aún lleve colonos para refundarse; sus naves restantes se dispersan
  for (const f of G.f)
    f.alive = G.planets.some(p => p.owner === f.id) || G.ships.some(s => s.owner === f.id && s.cargo && s.cargo.pop >= COL_MIN);
  if (G.f.some((f, i) => was[i] && !f.alive)) {
    const dead = new Set(G.f.filter((f, i) => was[i] && !f.alive).map(f => f.id));
    G.ships = G.ships.filter(s => !dead.has(s.owner));
  }
  G.f.forEach((f, i) => {
    if (i && was[i] && !f.alive) {
      log(`${EmpA(i)} ${vb(i, 'ha', 'han', 1)} sido eliminad${ag(i)} de la galaxia.`, 'g');
      moment(`${NameOf(i)} ${vb(i, 'desaparece', 'desaparecen')} de la galaxia.`);
    }
  });
  {
    const np = G.planets.filter(p => p.owner === 0).length,
      mx = G.stats.maxPl || 1;
    if (np > mx) {
      for (const m of [2, 5, 10, 20, 30, 50, 75])
        if (mx < m && np >= m) moment(m === 2 ? 'Fundas tu primera colonia.' : `Tu imperio alcanza ${m} planetas.`, 'g');
      G.stats.maxPl = np;
    }
  }
  G.turn++;
  if (Array.isArray(G.notifs)) G.notifs = G.notifs.filter(n => G.turn < n.exp);
  if (!isTuto()) {
    stepCouncil();
    stepChains();
    if (typeof precStep === 'function') precStep();
    if (typeof sitStep === 'function') sitStep();
    stepCrisis();
    stepMarket();
    empireEvent();
  }
  checkMissions();
  log(`Turno ${G.turn}: ${inc < 0 ? '−' : '+'}${fmt(Math.abs(inc))} créditos (tras el mantenimiento) y +${fmt(rpOf(0))} de investigación.`);
  checkVictory();
  record();
  updVis();
  save();
  pruneSel();
  render();
  toasts(mark ? G.log.slice(0, G.log.indexOf(mark)) : G.log.slice());
  if (G.over) showEnd();
  else showEvent();
}
function showEnd() {
  const w = G.over === 'win',
    k = endKind();
  $('#endt').textContent = w ? (VIC[k] ? VIC[k].v : 'Victoria') : 'Derrota';
  $('#endt').className = w ? 'good' : 'bad';
  $('#endp').textContent = endText();
  stFin = true;
  $('#ends').innerHTML = statsHTML();
  $('#bcont2').hidden = !(w && k !== 'conq');
  $('#endc').hidden = false;
  drawStat();
}
