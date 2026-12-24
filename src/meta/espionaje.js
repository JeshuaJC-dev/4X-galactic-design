/* ---------- espionaje e inteligencia ---------- */
function tradeOreBuy(i) {
  const d = G.dip[i],
    hp = homeP();
  if (!d || d.state !== 'paz' || d.emb || d.op < 10 || (d.trdCd || 0) > G.turn || !hp || G.f[0].cr < 360) return false;
  G.f[0].cr -= 360;
  G.f[i].cr += 360;
  hp.ore += 150;
  d.trdCd = G.turn + 4;
  addMem(i, 'Compra bilateral de mineral', 4, 2);
  log(`Compras 150 de mineral a ${emp(i)} por 360 cr (entregado en ${hp.name}).`, 'g', hp.id);
  return true;
}
function tradeOreSell(i) {
  const d = G.dip[i],
    hp = G.planets.filter(p => p.owner === 0 && p.ore >= 150).sort((a, b) => b.ore - a.ore)[0];
  if (!d || d.state !== 'paz' || d.emb || d.op < 10 || (d.trdCd || 0) > G.turn || !hp || G.f[i].cr < 300) return false;
  hp.ore -= 150;
  G.f[0].cr += 300;
  G.f[i].cr -= 300;
  d.trdCd = G.turn + 4;
  addMem(i, 'Venta bilateral de mineral', 4, 2);
  log(`Vendes 150 de mineral de ${hp.name} a ${emp(i)} por 300 cr.`, 'g', hp.id);
  return true;
}
const canBuySci = i => {
  const d = G.dip[i];
  return !!(
    d &&
    d.state === 'paz' &&
    !d.emb &&
    d.op >= 25 &&
    (d.sciCd || 0) <= G.turn &&
    G.f[0].cr >= 260 &&
    (G.f[0].coh || 0) >= 20 &&
    Object.keys(TECH).some(k => TL(i, k) > TL(0, k))
  );
};
function tradeSciBuy(i) {
  if (!canBuySci(i)) return false;
  const d = G.dip[i];
  G.f[0].cr -= 260;
  G.f[0].coh -= 20;
  G.f[i].cr += 260;
  G.f[0].rp += 160;
  d.sciCd = G.turn + 8;
  addMem(i, 'Intercambio científico', 6, 3);
  log(`Acuerdo científico con ${emp(i)}: +160 de investigación.`, 'g');
  return true;
}
const SPY_OPS = {
  red: { n: 'Red de espías', cr: 120, coh: 25, d: 'Revela todos sus planetas y flotas durante 12 turnos.' },
  robo: {
    n: 'Robar ciencia',
    cr: 160,
    coh: 35,
    d: 'Obtiene 120–240 de investigación (más si va por delante). 25 % riesgo de ser descubierto.',
  },
  sabo: { n: 'Sabotear defensas', cr: 180, coh: 40, d: 'Destruye el 40 % de las defensas de su planeta más fortificado. 35 % riesgo.' },
  disc: {
    n: 'Sembrar discordia',
    cr: 150,
    coh: 35,
    d: 'Resta 35 de opinión entre este rival y otro imperio (puede romper alianzas o provocar guerras).',
  },
};
function canSpy(i, k) {
  const op = SPY_OPS[k],
    d = G.dip[i];
  return !!(op && d && d.met && G.f[i].alive && G.f[0].cr >= op.cr && (G.f[0].coh || 0) >= op.coh && (d.spyCd || 0) <= G.turn);
}
function runSpyOp(i, k) {
  if (!canSpy(i, k)) return null;
  const op = SPY_OPS[k],
    d = G.dip[i];
  G.f[0].cr -= op.cr;
  G.f[0].coh -= op.coh;
  d.spyCd = G.turn + 5;
  if (k === 'red') {
    d.spy = Math.max(d.spy || 0, G.turn + 12);
    updVis();
    const msg = `Red de espías activa sobre ${emp(i)} durante 12 turnos.`;
    log(msg, 'g');
    return msg;
  }
  if (k === 'robo') {
    const diff = Math.max(0, techSum(i) - techSum(0)),
      gain = 120 + Math.min(120, diff * 25);
    G.f[0].rp += gain;
    const caught = Math.random() < 0.25;
    if (caught) addMem(i, 'Pillaron a tus espías', -20);
    const msg = `Espías roban +${gain} de investigación a ${emp(i)}${caught ? ' (descubiertos: −20 opinión)' : ''}.`;
    log(msg, caught ? 'r' : 'g');
    return msg;
  }
  if (k === 'sabo') {
    const ps = G.planets.filter(p => p.owner === i);
    const tg = ps.sort((a, b) => b.def - a.def)[0];
    if (!tg) {
      const msg = `Sin objetivos que sabotear en ${emp(i)}.`;
      log(msg);
      return msg;
    }
    const lost = Math.max(1, Math.ceil(tg.def * 0.4));
    tg.def = Math.max(0, tg.def - lost);
    const caught = Math.random() < 0.35;
    if (caught) addMem(i, 'Pillaron a tus espías', -25);
    const msg = `Sabotaje en ${tg.name}: −${lost} defensas${caught ? ' (descubiertos: −25 opinión)' : ''}.`;
    log(msg, caught ? 'r' : 'g', tg.id);
    return msg;
  }
  if (k === 'disc') {
    const others = rivals().filter(j => j !== i && G.f[j].alive);
    if (!others.length) {
      const msg = 'No hay otros imperios rivales entre los que sembrar discordia.';
      log(msg);
      return msg;
    }
    const j = others.sort((a, b) => (getAid(i, b)?.op || 0) - (getAid(i, a)?.op || 0))[0],
      ad = getAid(i, j);
    if (ad) {
      ad.op = Math.max(-100, ad.op - 35);
      if (ad.state === 'ali' && ad.op < 20) {
        ad.state = 'paz';
        ad.since = G.turn;
      }
    }
    const msg = `Agentes siembran discordia entre ${emp(i)} y ${emp(j)} (−35 opinión).`;
    log(msg, 'g');
    return msg;
  }
  return null;
}
