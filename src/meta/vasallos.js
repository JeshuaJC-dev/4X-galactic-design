/* ---------- vasallaje: imperios súbditos del jugador ---------- */
// un vasallo paga tributo, entra en tus guerras, comparte sensores y fronteras y no puede atacarte; si deja de temerte y te guarda rencor, se independiza
const VAS_TRIB = 0.2,
  VAS_COH = 40,
  VAS_SC = 0.25;
const isVas = i => !!(i > 0 && G.dip && G.dip[i] && G.dip[i].vas);
const vassals = () => rivals().filter(i => G.f[i].alive && isVas(i));
// cada vasallo que ya tienes hace que los demás se resistan más a someterse
const vasHard = () => 1 + 0.35 * vassals().length,
  vasCoh = () => VAS_COH + 25 * vassals().length;
const vasAccept = i => {
  const d = G.dip[i],
    r = ratio(i) * vasHard();
  return r <= 0.2 || (r <= 0.35 && d.op + (d.trust || 0) * 0.5 >= -10);
};
const vasDemandOk = i => {
  const d = G.dip[i];
  return !!(d && d.met && G.f[i].alive && d.state === 'paz' && !d.vas && !d.emb && !sameFed(0, i) && (G.f[0].coh || 0) >= vasCoh());
};
const vasTrib = i => Math.max(0, Math.round(G.planets.filter(p => p.owner === i).reduce((a, p) => a + income(p), 0) * VAS_TRIB));
// el vasallo acompaña tus guerras y firma la paz cuando tú la firmas
function vasWars(i) {
  for (const j of rivals()) {
    if (j === i || !G.f[j].alive) continue;
    const ad = getAid(i, j);
    if (!ad) continue;
    if (G.dip[j].state === 'war' && !isVas(j)) {
      if (ad.state !== 'war') {
        ad.state = 'war';
        ad.since = G.turn;
        ad.vw = 1;
        ad.op = Math.min(ad.op, -30);
      }
    } else if (ad.vw && ad.state === 'war') {
      ad.state = 'paz';
      ad.vw = 0;
      ad.since = G.turn;
      ad.truce = G.turn + 10;
      expelBorder(i, j);
    }
  }
}
function makeVassal(i, how) {
  const d = G.dip[i];
  Object.assign(d, {
    vas: true,
    state: 'paz',
    trade: true,
    open: true,
    def: false,
    ally: false,
    guar: false,
    emb: false,
    claim: null,
    clms: [],
    war: null,
  });
  d.since = G.turn;
  d.truce = G.turn + 15;
  vasWars(i);
  OWNV++;
  addMem(
    i,
    how === 'peace' ? 'Vasallaje impuesto en la paz' : how === 'offer' ? 'Se ofrecieron como vasallos' : 'Juraron vasallaje',
    how === 'offer' ? 8 : -10,
    0,
  );
  log(
    `${EmpA(i)} ${vb(i, 'pasa', 'pasan')} a ser tu estado vasallo: te ${vb(i, 'pagará', 'pagarán')} el ${Math.round(VAS_TRIB * 100)} % de sus ingresos y ${vb(i, 'luchará', 'lucharán')} en tus guerras.`,
    'g',
  );
  moment(`${EmpA(i)} ${vb(i, 'jura', 'juran')} vasallaje a tu imperio.`, 'g');
  G.stats.vas = (G.stats.vas || 0) + 1;
}
function demandVassal(i) {
  if (!vasDemandOk(i)) return false;
  const d = G.dip[i];
  G.f[0].coh -= vasCoh();
  d.ask = G.turn + 5;
  if (vasAccept(i)) {
    makeVassal(i, 'demand');
    return true;
  }
  addMem(i, 'Exigiste su vasallaje', -20, -8);
  log(`${EmpA(i)} ${vb(i, 'rechaza', 'rechazan')} someterse a tu imperio.`, 'r');
  return false;
}
function releaseVassal(i) {
  const d = G.dip[i];
  if (!d || !d.vas) return false;
  d.vas = false;
  d.truce = G.turn + 20;
  addMem(i, 'Les concediste la independencia', 25, 12);
  OWNV++;
  for (const j of rivals()) {
    const ad = getAid(i, j);
    if (ad && ad.vw) {
      ad.vw = 0;
      if (ad.state === 'war') {
        ad.state = 'paz';
        ad.since = G.turn;
        ad.truce = G.turn + 10;
      }
    }
  }
  log(`Concedes la independencia a ${emp(i)}.`, 'g');
  moment(`${EmpA(i)} ${vb(i, 'recupera', 'recuperan')} su independencia por tu decisión.`, 'g');
  return true;
}
function stepVassal(i) {
  const d = G.dip[i],
    f = G.f[i],
    pe = PERS[RC(i).pers];
  d.state = 'paz';
  d.trade = true;
  d.open = true;
  d.emb = false;
  d.op = Math.max(-100, Math.min(100, d.op + (pe.base + gr(i) - d.op) * 0.03 + (d.trust || 0) * 0.02 - 0.25));
  const t = Math.min(vasTrib(i), Math.floor(f.cr));
  d.vtr = t;
  if (t > 0) {
    f.cr -= t;
    G.f[0].cr += t;
  }
  vasWars(i);
  // independencia: si ya no te teme y te guarda rencor, rompe el vínculo
  const r = ratio(i);
  if (r > 0.75 && d.op < 0 && Math.random() < 0.12) {
    d.vas = false;
    d.truce = G.turn + 5;
    OWNV++;
    addMem(i, 'Rompieron el vasallaje', -15, -10);
    for (const j of rivals()) {
      const ad = getAid(i, j);
      if (ad && ad.vw) {
        ad.vw = 0;
        if (ad.state === 'war') {
          ad.state = 'paz';
          ad.since = G.turn;
          ad.truce = G.turn + 10;
        }
      }
    }
    log(`${EmpA(i)} ${vb(i, 'rompe', 'rompen')} el vasallaje y ${vb(i, 'recupera', 'recuperan')} su independencia.`, 'r');
    moment(`${EmpA(i)} se ${vb(i, 'independiza', 'independizan')} de tu imperio.`, 'r');
    if (d.op < -40 && r > 1) declare(i);
  }
}
