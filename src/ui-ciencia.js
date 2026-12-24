/* ---------- árbol de ciencia: mapa que se arrastra y acerca, con las tres ramas, los cruces y la ficha de cada tecnología (reglas en logic/) ---------- */
// un símbolo por tecnología, en el orden de SCI_NAMES (caja de 16×16, solo trazo)
const SCG = {
  fis: [
    'M8 3a5 5 0 1 0 0 10A5 5 0 0 0 8 3zM8 6.500v3M6.500 8h3M8 1v2M8 13v2',
    'M2 8h8M10 5.500 13.500 8 10 10.500M2 5v6',
    'M8 2.500c3 2.500 3 4 1.500 6M8 13.500c-3-2.500-3-4-1.500-6M2.500 8c2.500-3 4-3 6-1.500M13.500 8c-2.500 3-4 3-6 1.500',
    'M8 1.500 12 13 8 10.500 4 13zM8 5v3',
    'M3 13a7 7 0 0 1 10 0M5 10.500a4 4 0 0 1 6 0M8 8V2.500M6 4.500 8 2.500l2 2',
    'M2 13h12M4 13V9l4-4 4 4v4M8 5V2M6.500 13v-3h3v3',
    'M8 5.200a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600M8 1.500v2M8 12.500v2M1.500 8h2M12.500 8h2M3.500 3.500 5 5M11 11l1.500 1.500M12.500 3.500 11 5M5 11l-1.500 1.500',
    'M8 1.500c1 3 4 4 4 7.500a4 4 0 0 1-8 0c0-2 1.500-2.500 2-4.500 1 .6 1.500 1.500 1.500 2.500',
    'M3 12.500 6 7l4 2.500 3-6M3 12.500h.01M6 7h.01M10 9.500h.01M13 3.500h.01M1.500 12.500a1.500 1.500 0 1 0 3 0 1.500 1.500 0 0 0-3 0',
    'M2.500 4a8 8 0 0 0 0 8M5 5.500a5 5 0 0 0 0 5M13.500 4a8 8 0 0 1 0 8M11 5.500a5 5 0 0 1 0 5M8 7.500v1',
    'M4 4h8v8H4zM6.500 6.500h3v3h-3zM6 4V2M10 4V2M6 14v-2M10 14v-2M4 6H2M4 10H2M14 6h-2M14 10h-2',
    'M1.500 6h9M1.500 10h9M10.500 4 14 8l-3.500 4M4 8h5',
    'M6 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M10 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6M6 8h.01M10 8h.01',
    'M2 3.500 6 8l-4 4.500M6 3.500 10 8l-4 4.500M10 3.500 14 8l-4 4.500',
    'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2M2 8h12M3.500 5h9M3.500 11h9',
    'M6 2h4M7 2v4l-4 7h10L9 6V2M5.500 10h5',
    'M8 1.500 5 8h3l-1.500 6.500L12 6.500H8.500L10 1.500z',
    'M8 1.500l5.500 3.200v6.600L8 14.500l-5.500-3.200V4.700zM8 5.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5',
    'M2 4c4 2 8 2 12 0M2 12c4-2 8-2 12 0M4 2c2 4 2 8 0 12M12 2c-2 4-2 8 0 12',
    'M8 6.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3M1.500 8C4 3.500 12 3.500 14.500 8 12 12.500 4 12.500 1.500 8',
    'M3 3h2v2H3zM11 3h2v2h-2zM3 11h2v2H3zM11 11h2v2h-2zM7 7h2v2H7zM5 5l2 2M11 5 9 7M5 11l2-2M11 11 9 9',
    'M8 7a1 1 0 1 1-1 1M8 4.500A3.500 3.500 0 1 1 4.500 8M8 2a6 6 0 1 1-6 6M10 8h4.500',
    'M8 4.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M1.500 9.500c2-3 11-6 13-3-1 3-11 6-13 3',
    'M1.500 8h4M10.500 8h4M5.500 4.500v7M10.500 4.500v7M7 8h2M3.500 6 5.500 8l-2 2M12.500 6l-2 2 2 2',
    'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M8 8h.01M8 .8v2M8 13.200v2M.8 8h2M13.200 8h2',
  ],
  ing: [
    'M3 13 9.500 6.500M7 3c3 0 5.500 2 6 6L10.500 6.500zM2 14h5',
    'M4 13V9l3-4 4 2M11 7v3M9.500 10h3M2 13h5M7 5V3',
    'M3 4h10l-1.500 4H4.500zM4.500 8 6 13h4l1.500-5',
    'M2 13V4h12v9M5 13V8h6v5M2 4l6-2.500L14 4',
    'M4 3v5a4 4 0 0 0 8 0V3h-2.500v5a1.500 1.500 0 0 1-3 0V3z',
    'M8 14 5 8h6zM5 8V4h6v4M4 4h8M6.500 1.500v1M9.500 1.500v1',
    'M1.500 11h13M3.500 11a1.500 1.500 0 1 0 .01 0M12.500 11a1.500 1.500 0 1 0 .01 0M3 7.500h3v-3H3zM9 7.500h3v-3H9z',
    'M8 1.500l5.500 2v4.500c0 3-2.500 5-5.500 6.500C5 13 2.500 11 2.500 8V3.500zM5.500 6l5 4M10.500 6l-5 4',
    'M2 3v10h3V8h6v5h3V3M5 3v2M11 3v2M8 2v3',
    'M8 1.500l5 2v4c0 3-2 5-5 6.500-3-1.500-5-3.500-5-6.500v-4zM8 4.500l2.500 1v2.500c0 1.500-1 2.500-2.500 3.300-1.500-.8-2.500-1.800-2.500-3.300V5.500z',
    'M1.500 8c1-4 2-4 3 0s2 4 3 0 2-4 3 0 2 4 4 0M2 13.500h12',
    'M8 3a1.500 1.500 0 1 0 .01 0M4 9.500a1.500 1.500 0 1 0 .01 0M12 9.500a1.500 1.500 0 1 0 .01 0M7.200 5.800 5 9.500M8.800 5.800 11 9.500M5.500 11h5',
    'M5 2l3 1.700v3.500L5 9 2 7.200V3.700zM11 2l3 1.700v3.500L11 9 8 7.200V3.700zM8 7.200l3 1.800v3.500L8 14.200 5 12.500V9z',
    'M8 2l1.500 3h-3zM3.500 7 5 10H2zM12.500 7 14 10h-3zM8 7l1.500 3h-3zM5.500 11.500l1.500 3H4zM10.500 11.500l1.500 3H9z',
    'M2.500 14V6h2v2h2V6h3v2h2V6h2v8zM8 14v-3M8 4V1.500l3 1.200z',
    'M8 1.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M8 1.500V5M12.600 12.600 10 10',
    'M2.500 6h7c0-2 2-2.500 4-2.500-.5 2.500-2 4-4 4.500V10l2 3h-8l2-3V8C3.500 8 2.500 7 2.500 6M12 11.500h.01M13.500 9.500h.01',
    'M8 1.500l5 2v4c0 3-2 5-5 6.500-3-1.500-5-3.500-5-6.500v-4zM5.500 8a2.500 2.500 0 0 1 4.500-1.500M10.500 8A2.500 2.500 0 0 1 6 9.500M10 4.800v1.700H8.300M6 11.200V9.500h1.700',
    'M2 2v12M14 2v12M2 5h3M2 11h3M14 5h-3M14 11h-3M8 4l2.500 6L8 9l-2.500 1z',
    'M3 13V7l5-4 5 4v6zM3 9.500h10M6 13v-3.500M10 13v-3.500M1 3l2 1M15 3l-2 1',
    'M8 1.500a6.500 6.500 0 0 0-2 12.600L8 11 6 8.500 9 6 7.500 3.500 8 1.500M10 1.800a6.500 6.500 0 0 1 0 12.400L11 11 9 8.500 12 6l-2-2z',
    'M8 2l5 3v6l-5 3-5-3V5zM8 8l5-3M8 8 3 5M8 8v6M5.500 3.500l5 3',
    'M8 1.500 13 9l-5 5.500L3 9zM8 1.500V9M3 9h10',
    'M8 2a6 6 0 1 0 .01 0M8 5.500 10 10l-2-1-2 1zM8 0v2M8 14v2M0 8h2M14 8h2',
    'M1.500 12c3-7 10-7 13 0M4 12c2-4 6-4 8 0M1 12h14M8 5.500V2M6.500 3 8 1.500 9.500 3',
  ],
  bio: [
    'M8 14V7M8 9c-4 0-5-2-5-5 3 0 5 1.500 5 5M8 7c0-3 1.500-4.500 5-4.500 0 3-1.500 4.500-5 4.500',
    'M2 12a6 6 0 0 1 12 0zM8 12V6M2 14h12',
    'M2 5h10M9.500 2.500 12 5 9.500 7.500M14 11H4M6.500 8.500 4 11l2.500 2.500',
    'M8 3.500C6 2.300 4 2.300 2 3v9.500c2-.7 4-.7 6 .5 2-1.200 4-1.200 6-.5V3c-2-.7-4-.7-6 .5zM8 3.500V13',
    'M2 14h12M3 6h10L8 2zM4.500 6v6M8 6v6M11.500 6v6M3 12h10',
    'M6 2h4v4h4v4h-4v4H6v-4H2V6h4z',
    'M1.500 13a6.500 6.500 0 0 1 13 0zM4 13V9.500h2V13M7 13V7.500h2V13M10 13V9h2v4',
    'M2 6l1.500-3.500h9L14 6zM3 6v7.500h10V6M6.500 13.500V9.500h3v4M2 6c0 1.500 2 1.500 2 0 0 1.500 2 1.500 2 0 0 1.500 2 1.500 2 0 0 1.500 2 1.500 2 0 0 1.500 2 1.500 2 0 0 1.500 2 1.500 2 0',
    'M1 6l7-3.500L15 6 8 9.500zM4 7.500V11c2.500 2 5.500 2 8 0V7.500M15 6v4.500',
    'M5.500 3a2 2 0 1 0 .01 0M11 4.500a1.500 1.500 0 1 0 .01 0M2 13c0-3 1.500-4.500 3.500-4.500S9 10 9 13M10.500 9c2 0 3.500 1 3.500 3.500',
    'M4.500 1.500c0 5 7 8 7 13M11.500 1.500c0 5-7 8-7 13M5.500 4h5M5.500 12h5M7 8h2',
    'M2 13c3-1 3-3 6-3s3 2 6 3M8 10V5M8 5c-2.500 0-3-1.500-3-3 2 0 3 1 3 3zM8 6.500c2 0 3-1 3-2.500-2 0-3 1-3 2.500',
    'M3 1.500h7l3 3v10H3zM10 1.500v3h3M5.500 7.500h5M5.500 10h5M5.500 12.500h2.500',
    'M8 2C5 2 3 4 3 6.500c0 2 1 3 2 4V14h5v-2h2V9l1.500-1C13 4.500 11 2 8 2M6 6.500h4M8 4.500v4',
    'M8 1.500a2 2 0 1 0 .01 0M3 10a2 2 0 1 0 .01 0M13 10a2 2 0 1 0 .01 0M7 5.200 4 10M9 5.200 12 10M5 12h6',
    'M8 8c-4-1-5-3-5-6 4 0 6 2 5 6c4 1 5 3 5 6-4 0-6-2-5-6M8 8h.01',
    'M3 8a5 5 0 0 1 9-3M13 8a5 5 0 0 1-9 3M12 2v3H9M4 14v-3h3',
    'M4 4a1.500 1.500 0 1 0 .01 0M12 4a1.500 1.500 0 1 0 .01 0M8 9.500a1.500 1.500 0 1 0 .01 0M5.500 5.500h5M5 7l2 2.800M11 7 9 9.800M8 12.500v2',
    'M8 6a2 2 0 1 0 .01 0M8 6V1.500M6.500 9l-4 3.500M9.500 9l4 3.500M6 7.200 1.500 6M10 7.200 14.500 6',
    'M8 2v12M3 4.500h10M3 4.500 1.500 9h3zM13 4.500 11.500 9h3zM5 14h6',
    'M2 13c2 0 2-3 4-3M6 10c2 0 2-3 4-3M10 7c2 0 2-4 4-4M11 2.500l3 .5-.5 3',
    'M8 2a6 6 0 1 0 .01 0M8 14c-3-2-3-10 0-12M3 6c3 2 7 2 10 0M3 10.500c3-1.500 7-1.500 10 0',
    'M4.500 5C1 5 1 11 4.500 11 7 11 9 5 11.500 5 15 5 15 11 11.500 11 9 11 7 5 4.500 5',
    'M8 5a3 3 0 1 0 .01 0M8 .8v2M8 13.200v2M1.500 8h2M12.500 8h2M3 3l1.500 1.500M13 3l-1.500 1.500M3 13l1.500-1.500M13 13l-1.500-1.500',
    'M2 12V5l3.500 3L8 3l2.500 5L14 5v7zM2 14h12',
  ],
};
const sciG = (c, s = 20) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${SCG[c.branch][+c.id.slice(4)]}"/></svg>`;
const ROM = ['', 'I', 'II', 'III', 'IV', 'V'];
const SCBN = { admin: 'capacidad administrativa', coh: 'cohesión', tol: 'tolerancia al clima' };
const sciBon = (k, v) =>
  `${LOWB.includes(k) ? '−' : '+'}${k === 'admin' || k === 'stab' ? v : k === 'tol' ? v + '°' : Math.round(v * 100) + ' %'} ${tr(SCBN[k] || BL[k])}`;
const scienceEffect = c =>
  Object.entries(c.b)
    .map(([k, v]) => sciBon(k, v))
    .join(' · ');
const sciUnl = c =>
  !c.u
    ? null
    : c.u.ru
      ? { t: 'Mejora', n: '', d: c.u.ru, i: 'M8 1.500l2 4.300 4.500.6-3.300 3.200.8 4.600L8 12l-4 2.200.8-4.600L1.500 6.400 6 5.800z' }
      : c.u.ub
        ? { t: 'Edificio', n: UBLD[c.u.ub].n, d: UBLD[c.u.ub].d, i: 'M3 14V5l5-3 5 3v9zM6.500 14v-4h3v4M6 7h.01M10 7h.01' }
        : c.u.cp
          ? {
              t: 'Pieza de nave',
              n: COMP[c.u.cp].n,
              d: COMP[c.u.cp].d,
              i: 'M8 1.500 11 9l2.500 3-3.500-.5L8 14.500 6 11.500 2.500 12 5 9z',
            }
          : c.u.mod
            ? {
                t: 'Módulo de estación',
                n: STAMOD[c.u.mod].n,
                d: STAMOD[c.u.mod].d,
                i: 'M5.500 5.500h5v5h-5zM1.500 6v4M14.500 6v4M1.500 8h4M10.500 8h4M8 1.500v4M8 10.500v4',
              }
            : { t: 'Edicto', n: EDICTS[c.u.ed].n, d: EDICTS[c.u.ed].d, i: 'M4 2h8v9l-4 3-4-3zM6 5h4M6 7.500h4' };
/* ---------- disposición: columnas = eras, una franja por rama ---------- */
const SCW = 168,
  SCH = 50,
  SCX = 204,
  SCY = 60,
  SCT = 34,
  SCB = SCT + 5 * SCY + 16,
  SC_W = 5 * SCX + 4,
  SC_H = 3 * SCB,
  SCBR = ['fis', 'ing', 'bio'];
const scPos = c => ({ x: 20 + (c.era - 1) * SCX, y: SCBR.indexOf(c.branch) * SCB + SCT + c.row * SCY });
let SCV = { x: 0, y: 0, z: 0, sel: null, tab: 'arbol' };
function sciHTML() {
  const f = G.f[0],
    s = f.science,
    rates = scienceProduction(0),
    sp = empireSprawl(0),
    pc = Math.round((sp.mult - 1) * 100);
  const h = `<div class="sctop"><div class="tabs"><button data-a="scitab" data-k="arbol" aria-pressed="${SCV.tab === 'arbol'}">${tr('Árbol')}</button><button data-a="scitab" data-k="flota" aria-pressed="${SCV.tab === 'flota'}">${tr('Doctrina naval y hallazgos')}</button></div>
 ${SCV.tab === 'arbol' ? `${s.goal ? `<button class="scgl" data-a="scisel" data-k="${s.goal}" title="${tr('Tu ciencia avanza sola hacia aquí.')}">${tr('Meta')}: <b>${tr(SCI_CARDS[s.goal].n)}</b></button>` : ''}<span class="scsp${pc > 0 ? ' w' : ''}" title="${tr('Cada colonia, sistema y población aumenta la dispersión. La administración amplía la capacidad.')}">${tr('Dispersión')} <b>${fmt(sp.size)} / ${fmt(sp.capacity)}</b>${pc > 0 ? ` · ${tr('coste')} +${pc} %` : ''}</span><button class="scau" data-a="sciauto" aria-pressed="${s.auto}" title="${tr('Investiga sola lo más útil. Los cruces y las tecnologías peligrosas los sigues eligiendo tú.')}">${tr('Automática')}</button>` : ''}</div>`;
  if (SCV.tab !== 'arbol') return h + sciFleetHTML();
  const strip = SCBR.map(k => {
    const id = s.active[k],
      c = SCI_CARDS[id],
      cost = c ? scienceCost(0, id) : 0,
      open = scienceOpen(0, k).length,
      t = c ? Math.max(1, Math.ceil((cost - s.bank[k]) / Math.max(0.001, rates[k]))) : 0;
    return `<button class="scst${c ? '' : open ? ' idle' : ' full'}" data-a="scibr" data-k="${k}" style="--tc:${TC[k]}"><span class="sci-n">${sico(k)}<b>${TECH[k].n}</b><em>${tr('Nivel')} ${f.tech[k]}</em><i>+${fmt(rates[k])}</i></span><span class="sca">${c ? `${sciG(c, 16)}<b>${tr(c.n)}</b><em>${t} ${tr(t === 1 ? 'turno' : 'turnos')}</em>` : `<b>${tr(open ? 'Elige una tecnología' : 'Rama completada')}</b>${s.bank[k] >= 1 ? `<em>${fmt(s.bank[k])} ${tr('en reserva')}</em>` : ''}`}</span><span class="scm"><i style="width:${c ? Math.min(100, (s.bank[k] / cost) * 100) : 0}%"></i></span></button>`;
  }).join('');
  return (
    h +
    `<div class="scstr">${strip}</div><div class="sctv" role="group" aria-label="${tr('Árbol de ciencia')}"><div class="sctw" style="width:${SC_W}px;height:${SC_H}px;transform:translate(${SCV.x}px,${SCV.y}px) scale(${SCV.z || 1})">${sciWorld(s)}</div>${sciCard(s)}</div><div class="scleg"><span><i class="o"></i>${tr('Abierta')}</span><span><i class="d"></i>${tr('Descubierta')}</span><span><i class="f"></i>${tr('Cruce')}</span><span><i class="g"></i>${tr('Peligrosa')}</span></div>`
  );
}
function sciWorld(s) {
  const st = {},
    goal = s.goal ? sciencePath(0, s.goal) : new Set(),
    nodes = [],
    lines = [],
    hl = SCV.sel;
  for (const c of Object.values(SCI_CARDS))
    st[c.id] = hasSci(0, c.id)
      ? 'done'
      : s.active[c.branch] === c.id
        ? 'act'
        : scienceClosed(0, c.id)
          ? 'shut'
          : scienceEligible(0, c)
            ? 'open'
            : 'lock';
  let bg = '';
  SCBR.forEach((k, b) => {
    const y = b * SCB,
      n = scienceCount(0, k);
    bg += `<div class="scband" style="top:${y}px;height:${SCB - 8}px;--tc:${TC[k]}"></div>`;
    for (let e = 1; e <= 5; e++) {
      const need = (e - 1) * SCI_GATE,
        ok = n >= need;
      bg += `<div class="scera${ok ? '' : ' no'}" style="left:${20 + (e - 1) * SCX}px;top:${y + 8}px;--tc:${TC[k]}">${e === 1 ? `<b>${TECH[k].n}</b> · ` : ''}${tr('Era')} ${ROM[e]}${ok ? '' : `<span title="${tr('Descubrimientos de esta rama que abren la era')}">${n}/${need}</span>`}</div>`;
    }
  });
  for (const c of Object.values(SCI_CARDS)) {
    const p = scPos(c),
      q = [...c.req, ...c.any];
    for (const id of q) {
      const a = SCI_CARDS[id],
        o = scPos(a),
        x1 = o.x + SCW,
        y1 = o.y + SCH / 2,
        x2 = p.x,
        y2 = p.y + SCH / 2,
        m = (x1 + x2) / 2,
        k = st[c.id],
        dn = st[id] === 'done',
        cls = k === 'shut' || st[id] === 'shut' ? 'shut' : dn && (k === 'done' || k === 'act') ? 'done' : dn && k === 'open' ? 'open' : '';
      lines.push(
        `<path class="scl ${cls}${goal.has(c.id) && (goal.has(id) || dn) ? ' goal' : ''}${hl && (hl === c.id || hl === id) ? ' hl' : ''}" style="--tc:${TC[c.branch]}" d="M${x1} ${y1}${y1 === y2 ? `H${x2}` : `C${m} ${y1} ${m} ${y2} ${x2} ${y2}`}"/>`,
      );
    }
    if (c.x && c.row < SCI_CARDS[c.x].row) {
      const x = p.x + SCW / 2,
        y = p.y + SCH,
        d = st[c.id] === 'shut' || st[c.x] === 'shut' || st[c.id] === 'done' || st[c.x] === 'done';
      lines.push(
        `<g class="scx${d ? ' off' : ''}"><path d="M${x} ${y}V${y + SCY - SCH}"/><path class="r" d="M${x} ${y - 4}l9 9-9 9-9-9z"/><path d="M${x - 3} ${y + 5}h6M${x - 1} ${y + 2.5}l-2.5 2.5 2.5 2.5M${x + 1} ${y + 2.5}l2.5 2.5-2.5 2.5"/></g>`,
      );
    }
    const u = sciUnl(c),
      k = st[c.id],
      gi = goal.has(c.id);
    nodes.push(
      `<button class="scn ${k} ${c.rarity}${SCV.sel === c.id ? ' sel' : ''}${gi ? ' goal' : ''}${s.goal === c.id ? ' end' : ''}" data-a="scisel" data-k="${c.id}" style="left:${p.x}px;top:${p.y}px;--tc:${TC[c.branch]}" aria-label="${escH(tr(c.n))}, ${tr(SCST[k])}">${sciG(c, 22)}<span><b>${tr(c.n)}</b><small>${u ? `<svg${u.n ? '' : ' class="st"'} viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="${u.i}"/></svg>${u.n ? tr(u.n) : scienceEffect(c)}` : scienceEffect(c)}</small></span>${k === 'act' ? `<i class="scp" style="width:${Math.min(100, (s.bank[c.branch] / scienceCost(0, c.id)) * 100)}%"></i>` : ''}${c.rarity === 'danger' && k !== 'done' ? '<em class="scd">!</em>' : k === 'done' ? '<em class="sck">✓</em>' : ''}</button>`,
    );
  }
  return bg + `<svg class="sclines" width="${SC_W}" height="${SC_H}" aria-hidden="true">${lines.join('')}</svg>` + nodes.join('');
}
const SCST = { done: 'Descubierta', act: 'Investigando', shut: 'Camino cerrado', open: 'Abierta', lock: 'Bloqueada' };
// ficha de la tecnología elegida
function sciCard(s) {
  const c = SCI_CARDS[SCV.sel];
  if (!c) return '';
  const k = c.branch,
    act = s.active[k],
    done = hasSci(0, c.id),
    shut = scienceClosed(0, c.id),
    el = scienceEligible(0, c),
    cost = scienceCost(0, c.id),
    rate = scienceProduction(0)[k],
    u = sciUnl(c),
    r = SCI_RARITY[c.rarity],
    tn = Math.max(1, Math.ceil((cost - s.bank[k]) / Math.max(0.001, rate)));
  const nm = id => `<button class="scgo" data-a="scisel" data-k="${id}" data-pan="1">${tr(SCI_CARDS[id].n)}</button>`,
    opens = SCI_LIST[k].filter(x => x.req.includes(c.id) || x.any.includes(c.id)),
    need = (c.era - 1) * SCI_GATE,
    n = scienceCount(0, k);
  const shuts =
    c.x && !done && !shut
      ? SCI_LIST[k].filter(x => x.id !== c.x && !hasSci(0, x.id) && !scienceClosed(0, x.id) && sciShutBy(x.id, c.x))
      : [];
  let b = '';
  if (done) b = `<p class="good">${tr('Descubierta')}</p>`;
  else if (shut) b = `<p class="bad">${tr('Camino cerrado: elegiste el otro lado del cruce.')}</p>`;
  else if (act === c.id) b = `<p class="good">${tr('Investigando')} · ${tn} ${tr(tn === 1 ? 'turno' : 'turnos')}</p>`;
  else if (el)
    b = `<button class="pri" data-a="res" data-k="${c.id}">${tr(c.x ? 'Elegir este camino' : act ? 'Cambiar a esta' : 'Investigar')}<small>${fmt(cost)} ${tr('puntos')} · ${tn} ${tr(tn === 1 ? 'turno' : 'turnos')}</small></button>`;
  else {
    const l = scienceRoute(0, c.id);
    b =
      s.goal === c.id
        ? `<button data-a="scigoal" data-k="">${tr('Quitar la meta')}</button><p class="note">${tr('Tu ciencia avanza sola hacia aquí.')}</p>`
        : `<button class="pri" data-a="scigoal" data-k="${c.id}">${tr('Investigar hasta aquí')}<small>${l.length} ${tr('tecnologías')} · ${fmt(l.reduce((a, x) => a + scienceCost(0, x.id), 0))} ${tr('puntos')}</small></button>${(() => {
            const x = l.filter(x => x.x && x.id !== c.id);
            return x.length ? `<p class="note warn">${tr('El camino decide por ti:')} ${x.map(x => tr(x.n)).join(', ')}</p>` : '';
          })()}`;
  }
  return `<aside class="sccard" style="--tc:${c.rarity === 'std' || c.rarity === 'key' ? TC[k] : r.col}"><button class="scxx" data-a="scisel" data-k="" aria-label="${tr('Cerrar')}">×</button><header>${sciG(c, 34)}<div><small>${TECH[k].n} · ${tr('Era')} ${ROM[c.era]}${c.rarity === 'danger' || c.rarity === 'fork' ? ` · <b>${tr(r.n)}</b>` : ''}</small><h3>${tr(c.n)}</h3></div></header>
 <ul class="scb">${Object.entries(c.b)
   .map(([k, v]) => `<li>${sciBon(k, v)}</li>`)
   .join('')}</ul>
 ${u ? `<div class="scu"><svg viewBox="0 0 16 16" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="${u.i}"/></svg><div><small>${tr(u.t)}</small>${u.n ? `<b>${tr(u.n)}</b>` : ''}<p>${tr(u.d)}</p></div></div>` : ''}
 ${SCI_RISK[c.id] ? `<div class="scr"><b>${tr('Riesgo')}</b><p>${tr('−2 de estabilidad y un 1,5 % por turno de accidente:')} ${tr(SCI_RISK[c.id].d)}</p></div>` : ''}
 ${c.x && !done && !shut ? `<div class="scr f"><b>${tr('Si la eliges, se cierra')}</b><p>${[c.x, ...shuts.map(x => x.id)].map(nm).join(', ')}</p></div>` : ''}
 ${!done && !shut && (c.req.length || c.any.length) ? `<p class="scq"><small>${tr('Requiere')}</small> ${c.req.map(id => `<span class="${hasSci(0, id) ? 'good' : ''}">${nm(id)}</span>`).join(', ')}${c.any.map(id => `<span class="${hasSci(0, id) ? 'good' : ''}">${nm(id)}</span>`).join(` ${tr('o bien')} `)}${n < need ? ` · <span class="warn">${tr('{0} descubrimientos en la rama').replace('{0}', `${n}/${need}`)}</span>` : ''}</p>` : ''}
 ${opens.length ? `<p class="scq"><small>${tr('Abre')}</small> ${opens.map(x => nm(x.id)).join(', ')}</p>` : ''}<footer>${b}</footer></aside>`;
}
// ¿se quedaría sin camino la tecnología id si se cerrase la tecnología x?
function sciShutBy(id, x) {
  if (id === x) return true;
  const c = SCI_CARDS[id];
  return c.req.some(q => sciShutBy(q, x)) || (c.any.length > 0 && c.any.every(q => sciShutBy(q, x) || scienceClosed(0, q)));
}
/* ---------- cámara del árbol ---------- */
function sciClamp(v) {
  const c = v.querySelector('.sccard'),
    w = v.clientWidth - (c && v.clientWidth > 620 ? c.offsetWidth + 14 : 0),
    h = v.clientHeight,
    W = SC_W * SCV.z,
    H = SC_H * SCV.z;
  SCV.x = W <= v.clientWidth + 1 && !c ? (v.clientWidth - W) / 2 : Math.min(24, Math.max(w - W, SCV.x));
  SCV.y = H <= h ? (h - H) / 2 : Math.min(6, Math.max(h - H - 6, SCV.y));
}
function sciApply() {
  const v = document.querySelector('.sctv');
  if (!v) return;
  sciClamp(v);
  v.firstElementChild.style.transform = `translate(${SCV.x}px,${SCV.y}px) scale(${SCV.z})`;
}
function sciFit() {
  const v = document.querySelector('.sctv');
  if (!v || !v.clientWidth) return;
  if (!SCV.z) {
    SCV.z = Math.max(0.72, Math.min(1.15, v.clientWidth / SC_W));
    const k = SCBR.find(k => !G.f[0].science.active[k] && scienceOpen(0, k).length);
    if (k) SCV.y = -SCBR.indexOf(k) * SCB * SCV.z;
  }
  sciApply();
}
function sciPan(x, y, anim) {
  const v = document.querySelector('.sctv');
  if (!v) return;
  const w = v.firstElementChild;
  if (anim && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    w.classList.add('gl');
    setTimeout(() => w.classList.remove('gl'), 320);
  }
  SCV.x = x;
  SCV.y = y;
  sciApply();
}
// lleva una tecnología a la vista si queda fuera o debajo de la ficha
function sciShow(id) {
  const v = document.querySelector('.sctv'),
    c = SCI_CARDS[id];
  if (!v || !c) return;
  const p = scPos(c),
    z = SCV.z,
    L = p.x * z + SCV.x,
    T = p.y * z + SCV.y,
    cw = v.querySelector('.sccard')?.offsetWidth || 0,
    W = v.clientWidth - (cw && v.clientWidth > 620 ? cw + 10 : 0);
  let x = SCV.x,
    y = SCV.y;
  if (L < 8) x += 8 - L;
  else if (L + SCW * z > W - 8) x -= L + SCW * z - W + 8;
  if (T < 8) y += 8 - T;
  else if (T + SCH * z > v.clientHeight - 8) y -= T + SCH * z - v.clientHeight + 8;
  if (x !== SCV.x || y !== SCV.y) sciPan(x, y, true);
}
function sciDo(d) {
  switch (d.a) {
    case 'scitab':
      SCV.tab = d.k;
      return true;
    case 'scisel': {
      const again = SCV.sel === d.k;
      SCV.sel = again ? null : d.k || null;
      if (SCV.sel) requestAnimationFrame(() => sciShow(d.k));
      playSfx('click');
      return true;
    }
    case 'scibr': {
      const c = G.f[0].science.active[d.k];
      SCV.sel = c || null;
      const y = -SCBR.indexOf(d.k) * SCB * SCV.z;
      requestAnimationFrame(() => {
        sciPan(SCV.x, y, true);
        if (c) sciShow(c);
      });
      return true;
    }
    case 'scigoal':
      if (setScienceGoal(0, d.k || null)) playSfx('click');
      return true;
    case 'res': {
      const c = SCI_CARDS[d.k];
      if (!c) return true;
      const s = G.f[0].science,
        was = s.active[c.branch];
      s.active[c.branch] = null;
      if (chooseScience(0, c.id)) playSfx('click');
      else s.active[c.branch] = was;
      return true;
    }
    case 'sciauto': {
      const s = G.f[0].science;
      s.auto = !s.auto;
      if (s.auto) autoScience(0);
      return true;
    }
  }
  return false;
}
/* arrastrar con el ratón o el dedo, rueda para acercar; al soltar tras arrastrar no se pulsa nada */
{
  let d = null,
    moved = false;
  const pts = new Map();
  document.addEventListener('pointerdown', e => {
    const v = e.target.closest && e.target.closest('.sctv');
    if (!v || e.target.closest('.sccard') || e.button > 0) return;
    pts.set(e.pointerId, e);
    d = { x: e.clientX, y: e.clientY, cx: SCV.x, cy: SCV.y };
    moved = false;
  });
  addEventListener('pointermove', e => {
    if (!d || !pts.has(e.pointerId)) return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    moved = true;
    const v = document.querySelector('.sctv');
    if (!v) {
      d = null;
      return;
    }
    v.classList.add('drag');
    SCV.x = d.cx + dx;
    SCV.y = d.cy + dy;
    sciApply();
  });
  const up = e => {
    pts.delete(e.pointerId);
    if (!d) return;
    d = null;
    document.querySelector('.sctv')?.classList.remove('drag');
    if (moved) setTimeout(() => (moved = false), 0);
  };
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  addEventListener(
    'click',
    e => {
      if (moved) {
        moved = false;
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true,
  );
  addEventListener(
    'wheel',
    e => {
      const v = e.target.closest && e.target.closest('.sctv');
      if (!v || e.target.closest('.sccard')) return;
      e.preventDefault();
      const r = v.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top,
        z = Math.max(0.45, Math.min(1.6, SCV.z * Math.exp(-e.deltaY * 0.0014))),
        k = z / SCV.z;
      SCV.x = x - (x - SCV.x) * k;
      SCV.y = y - (y - SCV.y) * k;
      SCV.z = z;
      sciApply();
    },
    { passive: false },
  );
  // con el teclado, la tecnología enfocada se trae a la vista
  document.addEventListener('focusin', e => {
    const n = e.target.closest && e.target.closest('.scn');
    if (!n) return;
    const v = n.closest('.sctv');
    v.scrollLeft = v.scrollTop = 0;
    if (n.matches(':focus-visible')) sciShow(n.dataset.k);
  });
}
