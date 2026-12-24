function econ(p) {
  const f = G.f[p.owner],
    sg = besieged(p),
    m = mineRate(p) * (sg ? 0.5 : 1);
  if (sg && !p.sgOn && p.owner === 0)
    log(`¡${p.name} está bajo asedio! Su producción cae a la mitad y sus defensas se desgastan hasta que lo liberes.`, 'r', p.id);
  p.sgOn = sg;
  // el asedio desgasta las defensas: −10 % por turno (mitad con Escudo planetario)
  const sh = hasUb(p, 'escudo');
  if (sg) p.def = Math.max(0, p.def * (sh ? 0.95 : 0.9) - (sh ? 0.25 : 0.5));
  if (sg) {
    p.pop *= sh ? 0.985 : 0.97;
    if (Math.random() < (sh ? 0.15 : 0.3)) {
      const k = ['mines', 'fac', 'labs'].sort((a, b) => p[b] - p[a])[0];
      if (p[k] > 0) p[k]--;
    }
  }
  const raw = m * 0.6,
    fv = Math.min(p.dOre, raw),
    mo = fv + (raw - fv) * DEEP_MINE;
  p.ore += mo;
  p.dOre -= fv;
  if (p.dCry > 0) {
    const cc = Math.min(p.dCry, m * CRY_MINE);
    p.dCry -= cc;
    f.cry = (f.cry || 0) + cc * (RU(p.owner) === 'cri' ? 2 : 1);
  }
  if (p.dGas > 0) {
    const gg = Math.min(p.dGas, m * GAS_MINE);
    p.dGas -= gg;
    f.gas = (f.gas || 0) + gg;
  }
  if (p.dMo > 0) {
    const mm = Math.min(p.dMo, m * MO_MINE);
    p.dMo -= mm;
    f.mo = (f.mo || 0) + mm;
  }
  const inc = income(p) * (sg ? 0.5 : 1);
  f.cr += p.owner ? inc * DF().inc : inc;
  if (sg) {
    const sq = G.ships.find(s => s.at === p.id && s.owner >= 0 && T[s.type].atk > 0 && RU(s.owner) === 'saq' && hostile(s.owner, p.owner));
    if (sq) {
      const ro = Math.min(p.ore, 10);
      p.ore -= ro;
      G.f[sq.owner].cr += inc * 0.5 + ro;
    }
  }
  stepSurface(p);
  if (p.terra) {
    const trg = domR(p).temp,
      df = trg - p.temp,
      rate = hasAsc(p.owner, 'biologica') ? 10 : 5;
    if (df) p.temp += Math.sign(df) * Math.min(rate, Math.abs(df));
    syncType(p);
    if (p.temp === trg) {
      const tx = (p.feats || []).indexOf('toxica');
      if (tx >= 0) p.feats.splice(tx, 1);
      p.terra = false;
      if (p.owner === 0) {
        log(`Terraformación completada en ${p.name}: ${p.temp}° (${PTYPES[p.ptype].n.toLowerCase()}).`, 'g', p.id);
        if (typeof addFx === 'function') addFx('pulse', p.x, p.y, '#7be08f');
        if (typeof playSfx === 'function') playSfx('col');
      }
    }
  }
  if (p.exc && --p.exc.left <= 0) {
    p.exc = null;
    p.excDone = true;
    if (p.owner === 0 && typeof precDig === 'function') precDig(p);
    const rk = grantRelic(p.owner),
      rt = Math.random() < 0.55 || !rk ? grantRareTech(p.owner) : null;
    if (p.owner === 0) {
      if (rk) {
        log(`¡Excavación en ${p.name} descubre una Reliquia: ${RELICS[rk].n}!`, 'g', p.id);
        moment(`Hallazgo arqueológico en ${p.name}: ${RELICS[rk].n}.`, 'g');
      }
      if (rt) {
        log(`¡Tecnología rara descubierta en ${p.name}: ${RTECH[rt].n} (${RTECH[rt].d})!`, 'g', p.id);
        moment(`Tecnología rara en ${p.name}: ${RTECH[rt].n}.`, 'g');
      }
      if (!rk && !rt) {
        f.cr += 220;
        f.rp += 100;
        log(`Excavación en ${p.name} completada: +220 cr y +100 ciencia.`, 'g', p.id);
      }
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, '#f4c14e');
      if (typeof playSfx === 'function') playSfx('col');
    }
  }
  if (p.mega && typeof megaStep !== 'function' && --p.mega.left <= 0) {
    const mk = p.mega.k;
    p.mega = null;
    p.megaDone = mk;
    if (p.owner === 0) {
      log(`¡Megaproyecto completado en ${p.name}: ${MEGAS[mk].n}!`, 'g', p.id);
      moment(`Completas el megaproyecto ${MEGAS[mk].n} en ${p.name}.`, 'g');
      if (typeof addFx === 'function') addFx('pulse', p.x, p.y, MEGAS[mk].col);
      if (typeof playSfx === 'function') playSfx('col');
    }
  }
  if (stab(p) < 25 && p.pop > 20 && Math.random() < 0.25) {
    p.pop = Math.max(10, p.pop * 0.92);
    p.def = Math.max(0, p.def - 1);
    if (p.owner === 0) log(`Disturbios por baja estabilidad en ${p.name}: baja la población y las defensas.`, 'r', p.id);
  }
  let g = growth(p);
  const mp = maxPop(p);
  if (g > 0 && RU(p.owner) === 'lito' && p.ore > 30 && p.pop < mp) {
    p.ore -= Math.min(p.ore, p.pop * 0.03);
    g *= 1.2;
  }
  p.pop += g > 0 ? p.pop * g * Math.max(0, 1 - p.pop / mp) : p.pop * g;
  if (p.pop > mp) p.pop -= (p.pop - mp) * 0.1;
  stepMix(p);
  p.built = 0;
  if (p.pop < 1) {
    if (p.owner === 0) log(p.name + ' ha quedado deshabitado.', 'r', p.id);
    OWNV++;
    p.owner = -1;
    p.pop = 0;
    p.mix = null;
    p.emb = null;
    p.def = 0;
    p.spec = null;
    p.ub = [];
    p.terra = false;
    p.exc = null;
    p.mega = null;
    p.queue = [];
    p.lastShip = null;
  }
  return inc;
}
