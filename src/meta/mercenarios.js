/* ---------- mercado galáctico y mercenarios ---------- */
function stepMarket() {
  const m = mktEnsure();
  m.oreP = +(m.oreP + (ORE_P - m.oreP) * 0.08).toFixed(3);
  m.cryP = +(m.cryP + (CRY_P - m.cryP) * 0.08).toFixed(3);
  m.gasP = +(m.gasP + (GAS_P - m.gasP) * 0.08).toFixed(3);
  m.moP = +(m.moP + (MO_P - m.moP) * 0.08).toFixed(3);
  if (!m.h) m.h = { o: [], c: [], g: [], m: [] };
  m.h.o.push(m.oreP);
  m.h.c.push(m.cryP);
  (m.h.g = m.h.g || []).push(m.gasP);
  (m.h.m = m.h.m || []).push(m.moP);
  if (m.h.o.length > 40) {
    m.h.o.shift();
    m.h.c.shift();
    if (m.h.g.length > 40) m.h.g.shift();
    if (m.h.m.length > 40) m.h.m.shift();
  }
  if (m.offer) {
    if (--m.offer.left <= 0) {
      m.offer = null;
      m.next = G.turn + 18;
    }
    return;
  }
  if (G.turn < m.next) return;
  const pool = ['merc', 'cry', 'adm'];
  if (['orbe', 'forja', 'corazon', 'baliza', 'corona'].some(k => !(G.f[0].relics || []).includes(k))) pool.push('rel');
  const k = pool[(Math.random() * pool.length) | 0];
  const defs = {
    merc: {
      k: 'merc',
      n: 'Flota mercenaria',
      cr: 480,
      left: 6,
      d: 'Contrata 2 cruceros veteranos y 1 destructor en tu mundo natal al instante.',
    },
    cry: {
      k: 'cry',
      n: 'Subasta de cristal exótico',
      cr: 480,
      left: 6,
      d: 'Compra 80 unidades de cristal a precio reducido (6 cr/u en lugar de 10).',
    },
    rel: { k: 'rel', n: 'Reliquia en subasta', cr: 650, left: 6, d: 'Adquiere una Reliquia ancestral que aún no posees.' },
    adm: {
      k: 'adm',
      n: 'Comandante mercenario',
      cr: 420,
      left: 6,
      d: 'Contrata un Destructor de élite capitaneado por un almirante veterano.',
    },
  };
  m.offer = Object.assign({}, defs[k]);
  const h0 = homeP();
  if (h0 && typeof addFx === 'function') addFx('pulse', h0.x, h0.y, '#f4c14e');
  pushNotif('mkt', 'mkt', 'Subasta: ' + m.offer.n, `${m.offer.cr} cr · ${m.offer.left} t`, { v: 'mkt' });
  log(`Mercado galáctico: nueva oferta disponible — ${m.offer.n} (${m.offer.cr} cr · ${m.offer.left} t).`, 'g');
}
function buyMarket() {
  const o = G.market && G.market.offer;
  if (!o || G.f[0].cr < o.cr) return false;
  const h = homeP();
  if (!h) return false;
  G.f[0].cr -= o.cr;
  G.market.offer = null;
  G.market.next = G.turn + 20;
  if (o.k === 'merc') {
    addLegendShip('cru', h, 'Corsario Mercenario I', null, null, 4);
    addLegendShip('cru', h, 'Corsario Mercenario II', null, null, 4);
    addLegendShip('des', h, 'Destructor Mercenario', null, null, 4);
    log(`Flota mercenaria desplegada en ${h.name} (2 cruceros y 1 destructor).`, 'g', h.id);
  } else if (o.k === 'cry') {
    G.f[0].cry = (G.f[0].cry || 0) + 80;
    log('Subasta ganada: +80 de cristal añadidos a tu reserva.', 'g');
  } else if (o.k === 'rel') {
    const rk = grantRelic(0);
    if (rk) {
      log(`Subasta ganada: obtienes la Reliquia «${RELICS[rk].n}».`, 'g');
      moment(`Adquieres la reliquia ${RELICS[rk].n} en el mercado galáctico.`, 'g');
    } else {
      G.f[0].rp += 250;
      log('Ya tenías todas las reliquias: obtienes +250 ciencia.', 'g');
    }
  } else if (o.k === 'adm') {
    const ns = ['Vex Korr', 'Sable Norn', 'Jarek Voss', 'Lyra Thane'];
    const nm = ns[(Math.random() * ns.length) | 0];
    addLegendShip('des', h, 'Buque de ' + nm, nm, Math.random() < 0.5 ? 'ofe' : 'ten', 8);
    log(`${nm} se incorpora con su Destructor de élite en ${h.name}.`, 'g', h.id);
  }
  return true;
}
