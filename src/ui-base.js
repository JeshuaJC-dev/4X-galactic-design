/* ---------- UI helpers ---------- */
const ICON = {
  flt: '<path d="M8 1.8l2.3 5.4H5.7z"/><path d="M3.6 8.6l1.9 4.6H1.7zM12.4 8.6l1.9 4.6h-3.8z"/>',
  lpol: '<path d="M8 1.8l5.4 3.1v6.2L8 14.2l-5.4-3.1V4.9z"/><path d="M8 8l5.4-3.1M8 8v6.2M8 8L2.6 4.9"/>',
  lhab: '<path d="M6.5 9.2V3.5a1.5 1.5 0 0 1 3 0v5.7a3 3 0 1 1-3 0z"/><path d="M8 6v5"/>',
  lres: '<path d="M4.5 3h7L14 6.5 8 13.5 2 6.5z"/><path d="M2 6.5h12M6 6.5l2 6.5 2-6.5"/>',
  ldip: '<path d="M4 14V2.5M4 3h8.5l-2 2.8 2 2.8H4"/>',
  lfeat: '<path d="M1.5 8S4 3.8 8 3.8 14.5 8 14.5 8 12 12.2 8 12.2 1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/>',
  ltrade: '<circle cx="3.5" cy="12" r="1.7"/><circle cx="12.5" cy="4" r="1.7"/><path d="M4.8 10.8C6 7 10 9 11.3 5.3"/>',
  mkt: '<path d="M2.5 6h11l-1.2 7.5H3.7z"/><path d="M5.5 6V4.5a2.5 2.5 0 0 1 5 0V6"/>',
  fis: '<ellipse cx="8" cy="8" rx="6.5" ry="2.5"/><ellipse cx="8" cy="8" rx="6.5" ry="2.5" transform="rotate(60 8 8)"/><circle cx="8" cy="8" r="1.6"/>',
  ing: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6L5 5M11 11l1.4 1.4M12.4 3.6L11 5M5 11l-1.4 1.4"/>',
  bio: '<path d="M3 13C3 7 7 3 13 3c0 6-4 10-10 10z"/><path d="M3 13l6-6"/>',
  cry: '<path d="M8 1.6l4 4.4-4 8.4L4 6z"/><path d="M4 6h8"/>',
  gas: '<circle cx="6.2" cy="9" r="3.4"/><circle cx="10.4" cy="6.6" r="2.8"/><circle cx="8.6" cy="10.6" r="2.4"/>',
  mo: '<circle cx="8" cy="8" r="2.5" fill="currentColor"/><circle cx="8" cy="8" r="5.5" stroke-dasharray="2.5 2"/>',
  play: '<path d="M5 3.2v9.6L12.6 8z"/>',
  pause: '<path d="M5.5 3.5v9M10.5 3.5v9"/>',
  tune: '<path d="M2.5 5h11M2.5 11h11"/><circle cx="6" cy="5" r="1.8" fill="#0c1222"/><circle cx="10.5" cy="11" r="1.8" fill="#0c1222"/>',
  volOn: '<path d="M2.5 6.2H5l3.3-3v9.6L5 9.8H2.5z"/><path d="M11 5.4a3.8 3.8 0 0 1 0 5.2M12.8 3.6a6.4 6.4 0 0 1 0 8.8"/>',
  volOff: '<path d="M2.5 6.2H5l3.3-3v9.6L5 9.8H2.5z"/><path d="M11 6l3.2 4M14.2 6L11 10"/>',
  mus: '<path d="M6 12.2V4.5l7-1.5v7.7"/><circle cx="4.5" cy="12.2" r="1.7"/><circle cx="11.5" cy="10.7" r="1.7"/>',
  doc: '<path d="M3 4.5h10M3 8h10M3 11.5h6M11 10l1.5 1.5L15 9"/>',
  cr: '<circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.4"/>',
  sci: '<ellipse cx="8" cy="8" rx="7" ry="2.6"/><ellipse cx="8" cy="8" rx="7" ry="2.6" transform="rotate(60 8 8)"/><ellipse cx="8" cy="8" rx="7" ry="2.6" transform="rotate(-60 8 8)"/>',
  pop: '<circle cx="8" cy="5" r="2.6"/><path d="M3 14c0-3 2.2-5 5-5s5 2 5 5"/>',
  ore: '<path d="M8 1.5l5.5 3.2v6.6L8 14.5l-5.5-3.2V4.7z"/>',
  fuel: '<path d="M8 1.8C5.5 5.5 4 7.7 4 10a4 4 0 0 0 8 0c0-2.3-1.5-4.5-4-8.2z"/>',
  pl: '<circle cx="8" cy="8" r="4.3"/><ellipse cx="8" cy="8" rx="7.3" ry="2.3" transform="rotate(-20 8 8)"/>',
  ship: '<path d="M14 8L3 13l2.5-5L3 3z"/>',
  warn: '<path d="M8 2l6.5 11.5h-13zM8 6.5v3.2M8 11.6v.3"/>',
  flag: '<path d="M4 14V2M4 3h8l-2 3 2 3H4"/>',
  star: '<path d="M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/>',
  gate: '<circle cx="8" cy="8" r="5.8"/><circle cx="8" cy="8" r="2.6"/>',
  turn: '<path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.8h-2.8"/>',
  find: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/>',
};
const RESART = {
  cr: 'recurso-creditos',
  sci: 'recurso-ciencia',
  pop: 'recurso-poblacion',
  ore: 'recurso-mineral',
  fuel: 'recurso-combustible',
};
const SHIPART = {
  exp: 'nave-explorador',
  col: 'nave-colonizador',
  car: 'nave-carguero',
  tro: 'nave-transporte',
  fra: 'nave-fragata',
  cru: 'nave-crucero',
  des: 'nave-destructor',
  aco: 'nave-acorazado',
  vil: 'nave-caelita',
  cyb: 'nave-cromo',
  tit: 'nave-coloso',
  sai: 'nave-kharun',
  kyb: 'nave-luna-prisma',
  halo: 'nave-centinela',
};
const RACEART = [
  'especie-humanos',
  'especie-kessari',
  'especie-vey',
  'especie-solanos',
  'especie-lumini',
  'especie-tharn',
  'especie-jesuitas',
  'especie-ondari',
  'especie-grakk',
  'especie-syllar',
  'especie-varuun',
  'especie-myrr',
];
const EVART = {
  ruinas: 'evento-ruinas',
  pecio: 'evento-pecio',
  veta: 'evento-veta-colosal',
  deuterio: 'evento-oceano-deuterio',
  biosfera: 'evento-biosfera',
  baliza: 'evento-baliza',
  cristales: 'evento-cristales',
  criatura: 'evento-criatura',
  colonia: 'evento-colonia',
  jardin: 'evento-jardin',
  socorro: 'evento-socorro',
  ch_prec_1: 'evento-baliza',
  ch_prec_2: 'evento-ruinas',
  ch_prec_3: 'evento-ruinas',
  ch_eco_1: 'evento-biosfera',
  ch_eco_2: 'evento-biosfera',
  ch_eco_3: 'evento-jardin',
  piratas: 'evento-pecio',
  crisis: 'evento-cristales',
  arrakis: 'evento-dunas',
  vegeta: 'evento-gravedad',
  cadia: 'evento-bastion',
  pandora: 'evento-red-viva',
  ciudadela: 'evento-agora',
  ch_viltrum_1: 'evento-caelis',
  ch_viltrum_2: 'evento-caelis',
  ch_viltrum_3: 'evento-caelis',
  ch_cyber_1: 'evento-neon',
  ch_cyber_2: 'evento-neon',
  ch_cyber_3: 'evento-neon',
  ch_aot_1: 'evento-murallas',
  ch_aot_2: 'evento-murallas',
  ch_aot_3: 'evento-murallas',
  ch_kyber_1: 'evento-luna-prisma',
  ch_kyber_2: 'evento-luna-prisma',
  ch_kyber_3: 'evento-luna-prisma',
  ch_halo_1: 'evento-anillo',
  ch_halo_2: 'evento-anillo',
  ch_halo_3: 'evento-anillo',
};
/* una ilustración para varios sucesos parecidos; mientras falte el archivo se dibuja el planeta, como siempre */
for (const [a, l] of Object.entries({
  protesta: 'revuelta s_marcha s_promesa s_autonomia s_madres',
  refugiados: 'refugiados refug s_fuga s_red',
  desfile: 'heroe s_veteranos s_maniobras s_objetores s_guer',
  parlamento: 's_cumbre s_cisma s_dipl s_chistes',
  mina: 'huelga s_lito',
  astillero: 's_astillero s_flota',
  mercado: 'ch_merc_1 ch_merc_2 ch_merc_3 s_grem s_feria s_lonja s_saq',
  banco: 's_bonos s_vence sit_deu',
  contrabando: 'contrabando s_escandalo',
  academia: 'academia s_patente s_mis',
  hospital: 's_medicina',
  ocupacion: 's_resist',
  explosion: 's_atentado',
  marea: 's_flo',
  meteorito: 'meteorito',
  floracion: 's_mic s_enj',
  festival: 'boom s_festival',
  aurora: 's_peregrinos s_tel s_cri',
  'crisis-secuela': 'crisis_after',
}))
  for (const k of l.split(' ')) EVART[k] = 'evento-' + a;
const SHIPSZ = {
  exp: 25,
  col: 29,
  car: 29,
  tro: 29,
  fra: 27,
  cru: 33,
  des: 37,
  aco: 43,
  vil: 35,
  cyb: 33,
  tit: 41,
  sai: 31,
  kyb: 48,
  halo: 37,
};
const IMG = {},
  SHIPC = {};
if (typeof ART !== 'undefined')
  for (const [k, u] of Object.entries(ART)) {
    const im = new Image();
    im.onload = () => {
      for (const ck in SHIPC) delete SHIPC[ck];
      if (G) draw();
    };
    im.src = u;
    IMG[k] = im;
  }
const hasArt = k => typeof ART !== 'undefined' && !!ART[k];
const sico = k =>
  `<svg class="i" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const ico = k => (RESART[k] && hasArt(RESART[k]) ? `<img class="i ri" src="${ART[RESART[k]]}" alt="" aria-hidden="true">` : sico(k));
// coste con icono: «ok===false» lo pinta en rojo (no te llega)
const rc = (k, n, ok) => `<span class="rcost rcost-${k}${ok === false ? ' bad' : ''}">${ico(k)}${n}</span>`;
function costH(c, p, o = 0) {
  const f = G && G.f[o],
    oa = p ? oreAvail(p) : 0;
  return [
    c.cr ? rc('cr', fmt(c.cr), f ? f.cr >= c.cr : undefined) : '',
    c.ore ? rc('ore', fmt(c.ore), p ? oa >= c.ore : undefined) : '',
    c.cry ? rc('cry', c.cry, f ? (f.cry || 0) >= c.cry : undefined) : '',
    c.gas ? rc('gas', c.gas, f ? (f.gas || 0) >= c.gas : undefined) : '',
    c.mo ? rc('mo', c.mo, f ? (f.mo || 0) >= c.mo : undefined) : '',
  ]
    .filter(Boolean)
    .join('');
}
function portrait(i, sz = 64, cls = '') {
  const ak = RACEART[i],
    c = (RACES[i] && RACES[i].col) || '#56607a';
  if (ak && hasArt(ak))
    return `<div class="port${cls ? ' ' + cls : ''}" style="width:${sz}px;height:${sz}px;--c:${c}"><img src="${ART[ak]}" alt=""><span class="pemb">${emblem(i, Math.max(14, Math.min(20, Math.round(sz * 0.26))))}</span></div>`;
  return `<div class="port${cls ? ' ' + cls : ''}" style="width:${sz}px;height:${sz}px;--c:${c};display:grid;place-items:center">${emblem(i, Math.round(sz * 0.78))}</div>`;
}
const SHIP = {
  exp: 'M10 0L-6 4-3 0-6-4Z',
  col: 'M9 0C9 5-5 6-8 3L-6 0-8-3C-5-6 9-5 9 0Z',
  car: 'M10 0L7 5H-8V-5H7Z',
  tro: 'M9 0L6 4H-3L-5 6H-9V-6H-5L-3-4H6Z',
  est: 'M8 0L4 7H-4L-8 0-4-7H4Z',
  fra: 'M10 0L-7 6-4 0-7-6Z',
  cru: 'M11 0L2 3-2 8H-8L-6 0-8-8H-2L2-3Z',
  des: 'M12 0L4 2 0 7H-9L-6 2-10 0-6-2-9-7H0L4-2Z',
  aco: 'M12-3V3L5 5 2 10H-10L-8 4-12 0-8-4-10-10H2L5-5Z',
  vil: 'M12 0L-2 4-10 9-5 0-10-9-2-4Z',
  cyb: 'M11 0L5 6H-4L-10 4-7 0-10-4-4-6H5Z',
  tit: 'M11-5V5L4 9H-8L-11 4V-4L-8-9H4Z',
  sai: 'M9 0C9 6 2 8-5 6L-9 0-5-6C2-8 9-6 9 0Z',
  kyb: 'M0-11A11 11 0 1 0 0 11A11 11 0 1 0 0-11ZM4-3A3 3 0 1 0 4 3A3 3 0 1 0 4-3Z',
  halo: 'M0-11A11 11 0 1 0 0 11A11 11 0 1 0 0-11ZM0-6A6 6 0 1 1 0 6A6 6 0 1 1 0-6Z',
  pir: 'M11 0L-4 8-1 2-9 5-5 0-9-5-1-2-4-8Z',
  cau: 'M13 0L7 3 5 9-2 6-9 10-7 3-11 0-7-3-9-10-2-6 5-9 7-3Z',
  rel: 'M9 0L5 4 3 8-2 6-8 6-6 0-8-6-2-6 3-8 5-4Z',
  rel_n:
    'M11-2V2L8 3 9 6 6 9 3 8 2 11H-2L-3 8-6 9-9 6-8 3-11 2V-2L-8-3-9-6-6-9-3-8-2-11H2L3-8 6-9 9-6 8-3ZM4 0A4 4 0 1 0-4 0A4 4 0 1 0 4 0Z',
  pbase: 'M10 0L6 4 8 9 2 7 0 11-2 7-8 9-6 4-10 0-6-4-8-9-2-7 0-11 2-7 8-9 6-4Z',
  mon: 'M11 0C8 5 2 6-1 3L-10 8-6 2-11 0-6-2-10-8-1-3C2-6 8-5 11 0Z',
  cri_s: 'M12 0L2 5-3 9-6 3-11 0-6-3-3-9 2-5Z',
  cri_q: 'M0-12L3-4 11-6 5 0 11 6 3 4 0 12-3 4-11 6-5 0-11-6-3-4Z',
};
// las naves de guerra tienen dibujo propio por especie: o es el imperio o la clave de un estilo de SHIPK
const WARART = { fra: 'fragata', cru: 'crucero', des: 'destructor', aco: 'acorazado' };
function shipArt(t, o = 0) {
  const k = WARART[t] && `flota-${typeof o === 'string' ? o : shipSty(o)}-${WARART[t]}`;
  return k && hasArt(k) ? k : SHIPART[t];
}
const fleetHTML = (k, c) =>
  `<span class="flt" aria-hidden="true">${Object.keys(WARART)
    .map((t, i) => shipSvg(t, c, 34 + i * 8, k))
    .join('')}</span>`;
function shipSvg(t, c, s = 30, o = 0) {
  const ak = shipArt(t, o);
  if (ak && hasArt(ak)) {
    const lock = c === '#56607a',
      sz = Math.round(s * 1.25),
      fl = lock ? 'grayscale(1) brightness(.5) opacity(.75)' : `drop-shadow(0 0 ${s > 28 ? 4 : 2}px ${c})`;
    return `<span class="shipi" style="width:${sz}px;height:${sz}px"><img src="${ART[ak]}" alt="" aria-hidden="true" style="filter:${fl}"></span>`;
  }
  return `<svg width="${s}" height="${s}" viewBox="-13 -13 26 26" aria-hidden="true" style="flex:none"><path d="${SHIP[t]}" fill="${c}" stroke="#04060e" stroke-width="1"/></svg>`;
}
function tintedShip(type, c, o = 0) {
  const ak = shipArt(type, o),
    im = ak && IMG[ak];
  if (!im || !im.complete || !im.naturalWidth) return null;
  const key = ak + '|' + c;
  if (SHIPC[key]) return SHIPC[key];
  const cv_ = document.createElement('canvas');
  cv_.width = im.naturalWidth;
  cv_.height = im.naturalHeight;
  const g = cv_.getContext('2d');
  g.drawImage(im, 0, 0);
  g.globalCompositeOperation = 'source-atop';
  g.fillStyle = rgba(c, 0.34);
  g.fillRect(0, 0, cv_.width, cv_.height);
  g.globalCompositeOperation = 'source-over';
  return (SHIPC[key] = cv_);
}
// la nave ya reducida a su tamaño en pantalla y con su resplandor: difuminar la sombra en cada fotograma es muy caro
function shipSprite(type, c, o, d) {
  d = Math.max(8, Math.round(d / 2) * 2);
  const key = shipArt(type, o) + '|' + c + '|' + d + '|' + dpr;
  let q = SHIPC[key];
  if (q) return q;
  const im = tintedShip(type, c, o),
    s = d + 20,
    cv_ = document.createElement('canvas');
  cv_.width = cv_.height = Math.ceil(s * dpr);
  const g = cv_.getContext('2d');
  g.scale(dpr, dpr);
  g.imageSmoothingQuality = 'high';
  g.shadowColor = c;
  g.shadowBlur = 6 * dpr;
  g.drawImage(im, 10, 10, d, d);
  return (SHIPC[key] = { c: cv_, s });
}
const PL_VARS = {};
function planetArt(p) {
  const pt = PTYPES[p.ptype];
  if (!pt) return null;
  let vs = PL_VARS[p.ptype];
  if (!vs) {
    const b = pt.art,
      st = b.replace(/-\d+$/, '');
    vs = PL_VARS[p.ptype] = [b, st + '-2', st + '-3'].filter((k, i, a) => a.indexOf(k) === i && hasArt(k));
  }
  return vs.length ? vs[(Math.imul(p.id + 1, 2654435761) >>> 0) % vs.length] : pt.art;
}
function planetSvg(p, s) {
  const k = G.known[p.id];
  if (p.owner !== 0 && !k)
    return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true" style="flex:none"><defs><radialGradient id="pgu" cx=".35" cy=".35"><stop offset="0" stop-color="#2b3754"/><stop offset="1" stop-color="#0b1020"/></radialGradient></defs><circle cx="32" cy="32" r="24" fill="url(#pgu)" stroke="rgba(145,168,215,.5)" stroke-width="2" stroke-dasharray="4 4"/><text x="32" y="39" text-anchor="middle" fill="#8fa3cc" font-family="Oxanium,sans-serif" font-weight="700" font-size="22">?</text></svg>`;
  const hue = 215 - p.temp * 1.9,
    o = p.owner === 0 ? 0 : k ? k.o : -1,
    ak = planetArt(p),
    rings = (p.feats || []).includes('anillos');
  const body =
    ak && hasArt(ak)
      ? `<image href="${ART[ak]}" x="4.2" y="4.2" width="55.6" height="55.6"/>`
      : `<defs><radialGradient id="pg${p.id}" cx=".35" cy=".35"><stop offset="0" stop-color="hsl(${hue} 70% 76%)"/><stop offset="1" stop-color="hsl(${hue} 45% 20%)"/></radialGradient></defs><circle cx="32" cy="32" r="25" fill="url(#pg${p.id})"/>`;
  const rBack = rings
    ? '<path d="M2 32a30 8.5 0 0 1 60 0" fill="none" stroke="rgba(215,225,245,.38)" stroke-width="2.5" transform="rotate(-18 32 32)"/>'
    : '';
  const rFront = rings
    ? '<path d="M2 32a30 8.5 0 0 0 60 0" fill="none" stroke="rgba(215,225,245,.55)" stroke-width="2.5" transform="rotate(-18 32 32)"/>'
    : '';
  return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true" style="flex:none">${rBack}${body}${rFront}${p.wc === 'habitat' ? '<ellipse cx="32" cy="32" rx="30" ry="9" fill="none" stroke="#4fd8ef" stroke-width="2.5" transform="rotate(-18 32 32)"/>' : p.wc ? `<circle cx="32" cy="32" r="26" fill="${p.wc === 'ciudad' ? 'rgba(28,30,48,.5)' : 'none'}" stroke="${WCLS[p.wc].col}" stroke-width="2"/>` : ''}${o >= 0 ? `<circle cx="32" cy="32" r="29.5" fill="none" stroke="${col(o)}" stroke-width="3"/>` : ''}</svg>`;
}
const dot = o => `<span class="dot" style="background:${o !== -1 ? col(o) : '#56607a'}"></span>`;
const myP = () => G.planets.filter(p => p.owner === 0),
  myS = () => G.ships.filter(s => s.owner === 0 && !isSta(s));
const home = () => myP()[0] || G.planets[0];
const selIds = () => (!sel ? [] : sel.k === 's' ? [sel.id] : sel.k === 'g' ? sel.ids : []);
const selShips = () =>
  selIds()
    .map(id => G.ships.find(s => s.id === id))
    .filter(s => s && visS.has(s.id));
const movers = () => selShips().filter(s => s.owner === 0 && !isSta(s));
function pruneSel() {
  if (sel && sel.k !== 'p') {
    const ids = selShips().map(s => s.id);
    if (!ids.length) {
      sel = null;
      if (view === 'sel') view = null;
    } else sel = ids.length === 1 ? { k: 's', id: ids[0] } : { k: 'g', ids };
  }
}
// las naves de guerra que esperan en un planeta propio están de guardia y no cuentan como «sin órdenes»
const onGuard = s => s.hold || (T[s.type].atk > 0 && s.dest == null && s.at != null && (P(s.at).owner === 0 || s.post === 'ase'));
const idleList = () => myS().filter(s => s.dest == null && !onGuard(s) && !s.auto && !s.route);
const groupCap = ss => (ss.length > 1 ? Math.min(...ss.map(s => shSt(s).spd)) : 1e9);
function trip(ss, p) {
  if (!canEnter(0, p)) return { n: 0, ok: false, border: true };
  const cap = ss.length > 1 ? groupCap(ss) : null;
  let n = 0,
    ok = true;
  for (const s of ss) {
    if (s.at === p.id) continue;
    const r = routeOf(s, p.id, cap);
    if (!r.ok) {
      ok = false;
      continue;
    }
    n = Math.max(n, r.n);
  }
  return { n, ok, border: false };
}
// trayecto simulado (se guarda mientras no cambien la nave, su destino ni el turno)
let rMemo = new Map(),
  rTurn = -1;
function routeOf(s, pid, cap) {
  if (pid === undefined) pid = s.dest;
  const c = cap === undefined ? s.cap : cap,
    k = [s.id, pid, s.x.toFixed(2), s.y.toFixed(2), c, s.at, s.sys, s.hop, OWNV].join('|');
  if (rTurn !== G.turn) {
    rMemo.clear();
    rTurn = G.turn;
  }
  let r = rMemo.get(k);
  if (!r) {
    if (rMemo.size > 500) rMemo.clear();
    r = simTrip(s, pid, c);
    rMemo.set(k, r);
  }
  return r;
}
// texto del viaje para avisos y menús
const tripTxt = tr => (tr.border ? 'frontera cerrada' : `${tr.n} turno${tr.n > 1 ? 's' : ''}${!tr.ok ? ' · sin ruta' : ''}`);
const etaS = s => (s.dest == null ? 0 : Math.max(1, routeOf(s).n));
let UNDO = [];
function clearUndo() {
  UNDO = [];
}
const canUndoMove = () => !!(G && !isIron() && UNDO.length && UNDO[UNDO.length - 1].turn === G.turn);
function pushUndo(ss) {
  if (!G || !ss.length) return;
  if (UNDO.length && UNDO[UNDO.length - 1].turn !== G.turn) UNDO = [];
  UNDO.push({
    turn: G.turn,
    items: ss.map(s => ({
      id: s.id,
      dest: s.dest,
      goal: s.goal,
      cap: s.cap,
      hold: s.hold,
      auto: s.auto,
      grp: s.grp,
      jn: s.jn,
      route: s.route ? Object.assign({}, s.route) : null,
    })),
  });
  if (UNDO.length > 15) UNDO.shift();
}
function undoMove() {
  if (!canUndoMove()) return false;
  const st = UNDO.pop();
  let n = 0;
  for (const it of st.items) {
    const s = G.ships.find(x => x.id === it.id && x.owner === 0);
    if (!s) continue;
    s.dest = it.dest;
    s.goal = it.goal;
    s.cap = it.cap;
    s.hold = it.hold;
    s.auto = it.auto;
    s.grp = it.grp;
    if (it.jn) s.jn = true;
    s.route = it.route;
    n++;
  }
  if (!n) return false;
  rMemo.clear();
  save();
  render();
  playSfx('click');
  return true;
}
function orderMove(ss, pid) {
  const cap = ss.length > 1 ? groupCap(ss) : null,
    tp = P(pid);
  if (!canEnter(0, tp)) {
    const so = sysOwner(tp);
    log(`Frontera cerrada: no puedes entrar en ${tp.name} (${empA(so)}) sin alianza o guerra.`, 'r', pid);
    return;
  }
  const snap = ss.filter(s => s.at === pid || canReach(s, pid));
  if (snap.length) pushUndo(snap);
  let moved = 0;
  const gid = (G.gid = (G.gid || 0) + 1);
  for (const s of ss) {
    s.hold = false;
    s.auto = false;
    s.route = null;
    s.grp = gid;
    delete s.jn;
    if (s.at === pid) {
      s.dest = null;
      s.goal = null;
      s.cap = null;
      moved++;
      continue;
    }
    if (canReach(s, pid)) {
      s.dest = pid;
      s.goal = pid;
      s.cap = cap;
      moved++;
    }
  }
  if (!moved && ss.length) log(`Sin ruta accesible hacia ${tp.name}: el paso está bloqueado por fronteras cerradas.`, 'r', pid);
  if (G.flts && G.flts.length) fltJoin();
  save();
}
// centra un planeta o nave; dentro de un sistema abre el sistema donde está
const center = o => {
  if (SYSM != null) {
    const sid = o.sys !== undefined && o.orb !== undefined ? o.sys : shSys(o);
    if (sid != null) {
      if (sid !== SYSM) openSys(sid, true);
      return;
    }
    SYSM = null;
    cam.z = ZGAL;
  }
  cam.x = o.x;
  cam.y = o.y;
};
// dos mapas: la galaxia (estrellas y rutas) y el mapa propio de un sistema (SYSM = id de la estrella abierta)
let SYSM = null,
  sysZ = 1,
  lastSys = null;
const ZSYS = 2.6,
  ZGAL = 2.4,
  sysV = () => SYSM != null;
const sysFit = () => Math.max(2, Math.min(cw * (cw < 760 ? 1 : 0.84), (ch * 0.8) / tlt()) / (2 * (RJ + 12)));
let flyA = 0;
function flyTo(x, y, z, cb) {
  cancelAnimationFrame(flyA);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cam.x = x;
    cam.y = y;
    cam.z = z;
    closeCtx();
    if (cb) cb();
    draw();
    drawMini();
    return;
  }
  const a = { x: cam.x, y: cam.y, z: cam.z },
    t0 = performance.now(),
    D = 430;
  closeCtx();
  const st = () => {
    const u = Math.min(1, (performance.now() - t0) / D),
      e = u * u * (3 - 2 * u);
    cam.x = a.x + (x - a.x) * e;
    cam.y = a.y + (y - a.y) * e;
    cam.z = Math.exp(Math.log(a.z) + (Math.log(z) - Math.log(a.z)) * e);
    if (u >= 1 && cb) cb();
    draw();
    drawMini();
    if (u < 1) flyA = requestAnimationFrame(st);
  };
  flyA = requestAnimationFrame(st);
}
const camSys = () => (SYSM != null ? SY(SYSM) : null);
// abre el mapa de un sistema (now: sin animación de acercamiento)
function openSys(sid, now) {
  const S = SY(sid);
  if (!S) return;
  cancelAnimationFrame(flyA);
  closeCtx();
  hov = null;
  $('#tip').hidden = true;
  const go = () => {
    SYSM = sid;
    sysZ = 1;
    cam.x = S.x;
    cam.y = S.y;
    cam.z = sysFit();
    if (typeof render === 'function' && !now) render();
    else {
      draw();
      drawMini();
    }
  };
  if (now || SYSM != null) go();
  else flyTo(S.x, S.y, ZGAL, go);
}
function leaveSys() {
  if (SYSM == null) return;
  const S = SY(SYSM);
  lastSys = SYSM;
  SYSM = null;
  closeCtx();
  hov = null;
  $('#tip').hidden = true;
  cam.x = S.x;
  cam.y = S.y;
  cam.z = ZGAL;
  if (typeof render === 'function') render();
  flyTo(S.x, S.y, 1.1);
}
function startCam(p) {
  SYSM = null;
  PZ = {};
  openSys(p.sys, true);
}
const primaryBody = sid => {
  const ps = SY(sid).pl.map(P);
  return (ps.filter(p => p.owner === 0).sort((a, b) => b.pop - a.pop)[0] || ps.find(p => !isGas(p)) || ps[0]).id;
};
const mobile = () => innerWidth <= 760;
let outl = !mobile(),
  alIdx = {};
const fold = { mis: false, pl: false, fl: false };

/* ---------- opciones y controles reasignables ---------- */
const OPTKEY2 = 'imperios-vacio-opciones',
  KEYKEY = 'imperios-vacio-teclas';
const UOPT = Object.assign(
  {
    anim: 'normal',
    fx: 'alta',
    incl: false,
    labels: 'todas',
    sfxV: 0.8,
    musV: 0.7,
    edge: false,
    mini: false,
    alens: true,
    txt: 'normal',
    hc: false,
    cb: false,
  },
  (() => {
    try {
      return JSON.parse(localStorage.getItem(OPTKEY2)) || {};
    } catch (e) {
      return {};
    }
  })(),
);
const saveOpts = () => {
  try {
    localStorage.setItem(OPTKEY2, JSON.stringify(UOPT));
  } catch (e) {}
};
const ANIMT = { rapida: 550, normal: 1100, lenta: 1800, off: 0 };
const KACT = [
  ['g', 'Turno y mapa'],
  ['end', 'Fin del turno', ' '],
  ['auto', 'Avance automático', 'enter'],
  ['map', 'Abrir o cerrar el mapa galáctico', 'm'],
  ['idle', 'Siguiente nave sin órdenes', 'tab'],
  ['home', 'Ir al mundo natal', 'h'],
  ['hold', 'Mantener posición', 'g'],
  ['find', 'Buscar planeta o flota', '/'],
  ['g', 'Paneles'],
  ['emp', 'Imperio y colonias', 'i'],
  ['sci', 'Ciencia', 'c'],
  ['doc', 'Doctrinas y edictos', 't'],
  ['dip', 'Diplomacia y consejo', 'p'],
  ['mkt', 'Mercado', 'k'],
  ['flt', 'Gestor de flotas', 'f'],
  ['dsg', 'Diseñador de naves', 'b'],
  ['log', 'Diario', 'l'],
  ['vic', 'Victoria y gráficas', 'v'],
  ['opt', 'Opciones', 'o'],
  ['g', 'Cámara'],
  ['up', 'Mover hacia arriba', 'w'],
  ['down', 'Mover hacia abajo', 's'],
  ['left', 'Mover a la izquierda', 'a'],
  ['right', 'Mover a la derecha', 'd'],
  ['zin', 'Acercar', '+'],
  ['zout', 'Alejar', '-'],
  ['g', 'Vistas del mapa'],
  ['l1', 'Vista política', '1'],
  ['l2', 'Vista de clima', '2'],
  ['l3', 'Vista de recursos', '3'],
  ['l4', 'Vista diplomática', '4'],
  ['l5', 'Vista de rasgos', '5'],
  ['l6', 'Vista de comercio', '6'],
];
const KDEF = {};
for (const [a, , k] of KACT) if (k !== undefined) KDEF[a] = k;
let KEYS = Object.assign(
  {},
  KDEF,
  (() => {
    try {
      return JSON.parse(localStorage.getItem(KEYKEY)) || {};
    } catch (e) {
      return {};
    }
  })(),
);
const saveKeys = () => {
  try {
    localStorage.setItem(KEYKEY, JSON.stringify(KEYS));
  } catch (e) {}
};
const KNAMES = {
  ' ': 'Espacio',
  enter: 'Intro',
  tab: 'Tab',
  escape: 'Esc',
  arrowup: '↑',
  arrowdown: '↓',
  arrowleft: '←',
  arrowright: '→',
  backspace: 'Retroceso',
  delete: 'Supr',
  home: 'Inicio',
  end: 'Fin',
  pageup: 'RePág',
  pagedown: 'AvPág',
  insert: 'Insert',
};
const keyLabel = k => (k == null || k === '' ? '—' : KNAMES[k] || (k.length === 1 ? k.toUpperCase() : k[0].toUpperCase() + k.slice(1)));
const kn = a => keyLabel(KEYS[a]);
const keyAct = k => {
  for (const a in KEYS) if (KEYS[a] === k) return a;
  return null;
};
let keyCap = null;

const SFXKEY = 'imperios-vacio-sfx';
let sfxOn = (() => {
  try {
    const d = JSON.parse(localStorage.getItem(SFXKEY));
    return d && typeof d.on === 'boolean' ? d.on : true;
  } catch (e) {
    return true;
  }
})();
let actx = null;
function playSfx(k) {
  if (!sfxOn) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!actx) actx = new AC();
    if (actx.state === 'suspended') actx.resume().catch(() => {});
    const t = actx.currentTime;
    const tone = (f1, f2, dur, type = 'triangle', vol = 0.09, delay = 0) => {
      const o = actx.createOscillator(),
        g = actx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, t + delay);
      if (f2 && f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + delay + dur);
      vol *= UOPT.sfxV;
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.linearRampToValueAtTime(vol, t + delay + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      o.connect(g);
      g.connect(actx.destination);
      o.start(t + delay);
      o.stop(t + delay + dur + 0.02);
    };
    if (k === 'click') tone(520, 660, 0.04, 'sine', 0.05);
    else if (k === 'turn') {
      tone(330, 392, 0.14, 'triangle', 0.07, 0);
      tone(495, 587, 0.16, 'sine', 0.05, 0.04);
    } else if (k === 'build') {
      tone(440, 520, 0.055, 'triangle', 0.07, 0);
      tone(660, 740, 0.07, 'triangle', 0.06, 0.055);
    } else if (k === 'col') {
      tone(440, 440, 0.11, 'triangle', 0.08, 0);
      tone(554, 554, 0.11, 'triangle', 0.08, 0.075);
      tone(659, 680, 0.18, 'sine', 0.09, 0.15);
    } else if (k === 'bat') {
      tone(170, 48, 0.22, 'sawtooth', 0.08, 0);
      tone(780, 260, 0.11, 'triangle', 0.05, 0.04);
    } else if (k === 'alert') {
      tone(740, 740, 0.08, 'sine', 0.07, 0);
      tone(587, 587, 0.11, 'sine', 0.07, 0.09);
    }
  } catch (e) {}
}
function renderSfx() {
  const b = $('#bsfx');
  if (!b) return;
  b.innerHTML = ico(sfxOn ? 'volOn' : 'volOff');
  b.setAttribute('aria-pressed', sfxOn);
  b.title = sfxOn ? 'Silenciar sonidos' : 'Activar sonidos';
}
$('#bsfx').onclick = () => {
  sfxOn = !sfxOn;
  try {
    localStorage.setItem(SFXKEY, JSON.stringify({ on: sfxOn }));
  } catch (e) {}
  renderSfx();
  if (sfxOn) playSfx('click');
};
renderSfx();
let musOn = false,
  musNodes = null,
  musTimer = 0;
function stopMusic() {
  clearInterval(musTimer);
  musTimer = 0;
  if (musNodes) {
    try {
      const t = actx.currentTime;
      musNodes.g.gain.cancelScheduledValues(t);
      musNodes.g.gain.linearRampToValueAtTime(0.0001, t + 0.5);
      const n = musNodes;
      setTimeout(() => {
        try {
          n.o1.stop();
          n.o2.stop();
          n.lfo.stop();
        } catch (e) {}
      }, 600);
    } catch (e) {}
    musNodes = null;
  }
}
function startMusic() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!actx) actx = new AC();
    if (actx.state === 'suspended') actx.resume().catch(() => {});
    stopMusic();
    const t = actx.currentTime,
      g = actx.createGain(),
      flt = actx.createBiquadFilter(),
      o1 = actx.createOscillator(),
      o2 = actx.createOscillator(),
      lfo = actx.createOscillator(),
      lg = actx.createGain();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(340, t);
    lfo.frequency.setValueAtTime(0.07, t);
    lg.gain.setValueAtTime(140, t);
    lfo.connect(lg);
    lg.connect(flt.frequency);
    o1.type = 'sine';
    o1.frequency.setValueAtTime(65.41, t);
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(98.0, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.045 * UOPT.musV + 0.0001, t + 1.4);
    o1.connect(flt);
    o2.connect(flt);
    flt.connect(g);
    g.connect(actx.destination);
    o1.start(t);
    o2.start(t);
    lfo.start(t);
    musNodes = { o1, o2, lfo, g };
    const notes = [261.63, 293.66, 329.63, 392, 440, 523.25];
    musTimer = setInterval(() => {
      if (!musOn || !actx || document.hidden) return;
      try {
        const nt = actx.currentTime,
          o = actx.createOscillator(),
          ng = actx.createGain(),
          f = notes[(Math.random() * notes.length) | 0];
        o.type = 'sine';
        o.frequency.setValueAtTime(f, nt);
        ng.gain.setValueAtTime(0.0001, nt);
        ng.gain.linearRampToValueAtTime(0.022 * UOPT.musV + 0.0001, nt + 0.6);
        ng.gain.exponentialRampToValueAtTime(0.0001, nt + 3.6);
        o.connect(ng);
        ng.connect(actx.destination);
        o.start(nt);
        o.stop(nt + 3.7);
      } catch (e) {}
    }, 4800);
  } catch (e) {}
}
function renderMus() {
  const b = $('#bmus');
  if (!b) return;
  b.innerHTML = ico('mus');
  b.setAttribute('aria-pressed', musOn);
  b.title = musOn ? 'Pausar música ambiental' : 'Activar música ambiental espacial';
}
$('#bmus').onclick = () => {
  musOn = !musOn;
  renderMus();
  if (musOn) startMusic();
  else stopMusic();
};
renderMus();
