function sensors(o) {
  const m = (hasDoc(o, 'dis1') ? 1.25 : 1) * (hasAsc(o, 'energetica') ? 1.3 : 1) * (hasRelic(o, 'baliza') ? 1.35 : 1);
  return [
    ...G.planets.filter(p => p.owner === o).map(p => [p.x, p.y, 140 * B(o, 'scan') * pm(p, 'scan') * m]),
    ...G.ships.filter(s => s.owner === o).map(s => [s.x, s.y, shSt(s).scan]),
  ];
}
function seen(p) {
  const first = !G.known[p.id];
  G.known[p.id] = { o: p.owner, pop: Math.round(p.pop), def: Math.ceil(p.def), yard: p.yard, t: G.turn };
  if (p.mix) G.known[p.id].mix = { ...p.mix };
  if (first && G.turn > 1 && inR.has(p.id) && p.owner < 0 && !isGas(p) && hab(p, 0) >= 0.6) {
    log(
      `Escáneres descubren un mundo habitable en ${p.name} (${PTYPES[p.ptype].n.toLowerCase()}, ${Math.round(hab(p, 0) * 100)} %).`,
      'g',
      p.id,
    );
    pushNotif('col', 'pl', 'Mundo habitable: ' + p.name, `${PTYPES[p.ptype].n} · ${Math.round(hab(p, 0) * 100)} %`, { p: p.id });
    if (typeof addFx === 'function') addFx('pulse', p.x, p.y, '#7be08f');
  }
}
function updVis() {
  const src = sensors(0),
    allVis = G.planets.some(p => p.owner === 0 && p.megaDone === 'matriz' && p.mv !== 'b');
  inR = new Set();
  visS = new Set();
  const intel = o => o > 0 && G.dip && G.dip[o] && (G.dip[o].ally || (G.dip[o].spy || 0) > G.turn);
  const see = (x, y) => {
    if (allVis) return true;
    return src.some(([a, b, r]) => (a - x) ** 2 + (b - y) ** 2 <= r * r);
  };
  for (const p of G.planets)
    if (p.owner === 0 || intel(p.owner) || see(p.x, p.y)) {
      inR.add(p.id);
      seen(p);
    }
  const tel = RU(0) === 'tel',
    see2 = (x, y) => tel && src.some(([a, b, r]) => (a - x) ** 2 + (b - y) ** 2 <= 4 * r * r);
  for (const s of G.ships) if (s.owner === 0 || intel(s.owner) || see(s.x, s.y) || see2(s.x, s.y)) visS.add(s.id);
  if (G.dip)
    for (let i = 1; i < G.f.length; i++) {
      const d = G.dip[i];
      if (
        !d.met &&
        G.f[i].alive &&
        (G.ships.some(s => s.owner === i && visS.has(s.id)) || G.planets.some(p => p.owner === i && inR.has(p.id))) &&
        !(typeof ctSee === 'function' && ctSee(i))
      )
        meetEmp(i);
    }
}
// primer contacto cerrado: ya se puede hablar con el imperio i
function meetEmp(i) {
  const d = G.dip[i];
  d.met = true;
  d.since = G.turn;
  if (RU(0) === 'dipl' || RU(i) === 'dipl') d.op = Math.min(100, d.op + 20);
  G.events.push({ k: 'contact', o: i });
  log(`Primer contacto con ${emp(i)}.`, 'g');
  moment(`Primer contacto con ${empA(i)}.`);
}
