const hasDoc = (o, k) => o >= 0 && G && G.f[o] && Array.isArray(G.f[o].doc) && G.f[o].doc.includes(k);
const hasAsc = (o, k) => o >= 0 && G && G.f[o] && G.f[o].asc === k;
// federaciones (G.feds, ver federaciones.js): tipos, con la ventaja por nivel de cada uno, y consulta rápida
const FEDT = {
  uni: { n: 'Unión Galáctica', d: 'Un bloque estable en el que todos opinan.', col: '#4fd8ef', b: { coh: 0.03, stab: 1 } },
  mar: { n: 'Alianza Marcial', d: 'Ejércitos que entrenan y luchan juntos.', col: '#ff6b5b', b: { atk: 0.02, ship: 0.02 } },
  com: { n: 'Liga Comercial', d: 'Mercados comunes y aduanas abiertas.', col: '#f4c14e', b: { cr: 0.025 } },
  sci: { n: 'Red Científica', d: 'Laboratorios que comparten todo lo que descubren.', col: '#b48cff', b: { sci: 0.03 } },
};
const fedOf = o => (G && G.feds && G.feds.length && G.feds.find(f => f.m.includes(o))) || null,
  sameFed = (a, b) => {
    const f = fedOf(a);
    return !!f && a !== b && f.m.includes(b);
  },
  fedB = (o, k) => {
    const f = fedOf(o);
    return f ? (FEDT[f.t].b[k] || 0) * f.lv : 0;
  };
const hasLaw = k => !!(G && G.council && Array.isArray(G.council.laws) && G.council.laws.includes(k));
const hasEdict = (o, k) => o >= 0 && G && G.f[o] && Array.isArray(G.f[o].edicts) && G.f[o].edicts.includes(k);
const hasRelic = (o, k) => o >= 0 && G && G.f[o] && Array.isArray(G.f[o].relics) && G.f[o].relics.includes(k);
// bonos b de las reliquias de los precursores (las añade precursores.js)
const relB = (o, k) => {
  const f = o >= 0 && G && G.f[o],
    l = f && f.relics;
  let v = (f && f.mg && f.mg[k]) || 0;
  if (!l || !l.length) return v;
  for (const r of l) v += RELICS[r]?.b?.[k] || 0;
  return v;
};
const hasMega = (o, k) => o >= 0 && G && G.planets.some(p => p.owner === o && p.megaDone === k);
const buildLim = p => 1 + (p.megaDone === 'megaast' && p.mv !== 'b' ? 1 : 0) + (hasSci(p.owner, 'ing_18') ? 1 : 0);
const canBuildHere = p => p.yard && (p.built | 0) < buildLim(p);
function loadoutOf(o) {
  if (o === CRI) {
    const k = G && G.crisis && G.crisis.k;
    return k === 'maquinas' ? { w: 'laser', d: 'escudo' } : { w: 'misil', d: 'blindaje' };
  }
  if (o === MAQ) return { w: 'laser', d: 'blindaje' };
  if (o < 0) return { w: 'cinetica', d: 'blindaje' };
  return (G && G.f[o] && G.f[o].loadout) || { w: 'laser', d: 'escudo' };
}
function matchupMult(ao, do_) {
  const w = loadoutOf(ao).w,
    d = loadoutOf(do_).d;
  if (w === 'laser') return d === 'blindaje' ? 1.25 : d === 'escudo' ? 0.85 : 1;
  if (w === 'cinetica') return d === 'escudo' ? 1.25 : d === 'blindaje' ? 0.85 : 1;
  if (w === 'misil') return d === 'punto' ? 0.7 : 1.2;
  return 1;
}
