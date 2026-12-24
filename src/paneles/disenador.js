// clase y función de cada nave: etiqueta corta y color por función (guerra, tropas, civil)
const SHAB = { exp: 'EXP', col: 'COL', car: 'CAR', tro: 'TRO', fra: 'FRA', cru: 'CRU', des: 'DES', aco: 'ACO', est: 'EST' };
const roleOf = t => (T[t].troop && !T[t].atk ? 'tro' : T[t].atk ? 'war' : 'civ');
const ROLEN = { war: 'Nave de guerra', tro: 'Tropas de invasión', civ: 'Nave civil' },
  ROLEC = { war: '#ff8a70', tro: '#ffb347', civ: '#8fb8dc' };
const shAb = t => SHAB[t] || (T[t].special ? 'ESP' : '···');
const ctag = (t, n) =>
  `<span class="ctag r-${roleOf(t)}" title="${T[t].n} · ${ROLEN[roleOf(t)].toLowerCase()}">${n > 1 ? n + ' ' : ''}${shAb(t)}</span>`;
function compTags(arr, max = 3) {
  const m = {};
  for (const s of arr) m[s.type] = (m[s.type] || 0) + 1;
  const e = Object.entries(m).sort((a, b) => T[b[0]].hp - T[a[0]].hp);
  return (
    e
      .slice(0, max)
      .map(([k, n]) => ctag(k, n))
      .join('') + (e.length > max ? '<span class="ctag">+' + (e.length - max) + '</span>' : '')
  );
}
function compTxt(arr, max = 2) {
  const m = {};
  for (const s of arr) m[s.type] = (m[s.type] || 0) + 1;
  const e = Object.entries(m).sort((a, b) => T[b[0]].hp - T[a[0]].hp);
  return {
    t:
      e
        .slice(0, max)
        .map(([k, n]) => (n > 1 ? n + ' ' : '') + shAb(k))
        .join(' · ') + (e.length > max ? ' +' : ''),
    r: roleOf(e[0][0]),
  };
}
// resumen de los componentes de un diseño
function dsTxt(ds) {
  if (!ds) return '';
  const cnt = a => {
    const m = {};
    for (const k of a) if (k) m[k] = (m[k] || 0) + 1;
    return Object.entries(m).map(([k, n]) => COMP[k].n + (n > 1 ? ' ×' + n : ''));
  };
  return [...cnt(ds.w), ...cnt(ds.d), ...cnt(ds.a || [])].join(' · ');
}
const reqC = k =>
  COMP[k].tec
    ? SCI_CARDS[COMP[k].tec].n
    : Object.entries(COMP[k].req || {})
        .map(([b, l]) => TECH[b].n + ' ' + l)
        .join(' y ');
/* ---------- diseñador de naves ---------- */
let DSG = null;
function dsgEdit(t) {
  DSG = JSON.parse(JSON.stringify(t));
}
function dsgHull(h) {
  const H = HULLS[h],
    lo = loadoutOf(0),
    old = DSG || {};
  const keep = (arr, n, def) => Array.from({ length: n }, (_, i) => (arr && arr[i] !== undefined ? arr[i] : def));
  const nm = !old.n || Object.values(T).some(t => old.n === t.n || old.n === t.n + ' estándar') ? T[h].n : old.n;
  DSG = { id: old.id, n: nm, h, w: keep(old.w, H.w, lo.w), d: keep(old.d, H.d, lo.d), a: keep(old.a, H.a, null) };
}
// iconos de componentes (trazo, caja de 16)
const CICO = {
  foton: '<path d="M2 8h10M9 4.500 13 8 9 11.500M3 5.500h4M3 10.500h4"/>',
  singular: '<circle cx="8" cy="8" r="1.500"/><path d="M8 4.500A3.500 3.500 0 1 1 4.500 8M8 2a6 6 0 1 1-6 6"/>',
  fase: '<path d="M8 1.500l5 2v4.500c0 3-2.500 5-5 6.500-2.500-1.500-5-3.500-5-6.500V3.500z" stroke-dasharray="2.500 1.800"/><circle cx="8" cy="7.500" r="2"/>',
  regen: '<path d="M8 1.500l5 2v4.500c0 3-2.500 5-5 6.500-2.500-1.500-5-3.500-5-6.500V3.500z"/><path d="M8 5v5M5.500 7.500h5"/>',
  reactor: '<circle cx="8" cy="8" r="2"/><path d="M8 2v3M8 11v3M2 8h3M11 8h3M3.800 3.800 6 6M10 10l2.200 2.200"/>',
  curva: '<path d="M2 3.500 6 8l-4 4.500M6 3.500 10 8l-4 4.500M10 3.500 14 8l-4 4.500"/>',
  celdas: '<path d="M8 2l3 1.700v3.500L8 9 5 7.200V3.700zM4.500 8.500 7.500 10v3.500L4.500 15M11.500 8.500 8.500 10v3.500l3 1.500"/>',
  laser: '<path d="M2 8h9"/><path d="M11 5.5 14 8l-3 2.5"/><circle cx="2.5" cy="8" r="1.2"/>',
  cinetica: '<rect x="2" y="6" width="8" height="4" rx="1"/><path d="M10 6.5c3 0 4 1.5 4 1.5s-1 1.5-4 1.5"/><path d="M4 4v1.5M4 10.5V12"/>',
  misil: '<path d="M3 11 10 4l2 0 0 2-7 7z"/><path d="M3 11l-1 3 3-1M6 6 4 5.5M10 10l.5 2"/>',
  lanza: '<path d="M9 1.5 4 9h4l-1 5.5L12 7H8z"/>',
  escudo: '<path d="M8 1.8 13.5 4v3.6c0 3.3-2.4 5.4-5.5 6.6C4.9 13 2.5 10.9 2.5 7.6V4z"/>',
  blindaje: '<rect x="2.5" y="2.5" width="11" height="11" rx="1"/><path d="M2.5 6.2h11M2.5 9.8h11M6.2 2.5v3.7M9.8 6.2v3.6M6.2 9.8v3.7"/>',
  punto: '<circle cx="8" cy="8" r="4.5"/><path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3"/><circle cx="8" cy="8" r=".9"/>',
  placas: '<path d="M2 5.5 8 3l6 2.5-6 2.5z"/><path d="M2 8.2 8 10.7l6-2.5"/><path d="M2 10.9 8 13.4l6-2.5"/>',
  motor: '<path d="M5 3h6v6l-3 2-3-2z"/><path d="M6.5 12.5 8 15l1.5-2.5"/>',
  sensor: '<path d="M3 13a7 7 0 0 1 0-10"/><path d="M5.5 10.5a3.5 3.5 0 0 1 0-5"/><circle cx="9" cy="8" r="1.4"/><path d="M9 8l5-4"/>',
  tiro: '<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2.2"/><path d="M8 1v3M8 12v3M1 8h3M12 8h3"/>',
  nano: '<path d="M10.5 2.5a3 3 0 0 0-3.6 3.9L2.5 10.8l2.7 2.7 4.4-4.4a3 3 0 0 0 3.9-3.6l-1.9 1.9-1.6-.4-.4-1.6z"/>',
};
const cico = (k, s = 16) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CICO[k] || '<circle cx="8" cy="8" r="2" />'}</svg>`;
const SLOTN = { w: 'Arma', d: 'Defensa', a: 'Auxiliar' },
  SHORTC = {
    laser: 'Láser',
    cinetica: 'Cinético',
    misil: 'Misiles',
    lanza: 'Lanza',
    escudo: 'Escudos',
    blindaje: 'Blindaje',
    punto: 'P. defensa',
    placas: 'Placas',
    motor: 'Motor',
    sensor: 'Sensores',
    tiro: 'Tiro',
    nano: 'Nanorrep.',
    foton: 'Fotones',
    singular: 'Singular.',
    fase: 'Fase',
    regen: 'Regener.',
    reactor: 'Reactor',
    curva: 'Curvatura',
    celdas: 'Celdas',
  };
let DSGS = 'w:0';
const cCost = k => {
  const c = COMP[k].c;
  if (!c) return 'sin coste extra';
  return (
    ['cr', 'ore', 'cry', 'gas', 'mo']
      .filter(x => c[x])
      .map(x => '+' + c[x] + ' ' + { cr: 'cr', ore: 'min', cry: 'cristal', gas: 'gas', mo: 'm. oscura' }[x])
      .join(' · ') + ' por ranura'
  );
};
// barra de estadística con marca del diseño estándar
function sBar(lbl, v, b, mx, ic) {
  const pct = Math.min(100, (v / mx) * 100),
    bp = Math.min(100, (b / mx) * 100),
    dv = v - b;
  return `<div class="sbar"><div class="sl"><span>${ic} ${lbl}</span><b>${v}${dv ? ` <small class="${dv > 0 ? 'good' : 'bad'}">${dv > 0 ? '+' : ''}${dv}</small>` : ''}</b></div><div class="st"><i style="width:${pct}%"></i><em style="left:${bp}%" title="Estándar: ${b}"></em></div></div>`;
}
function dsgHTML() {
  const f = G.f[0],
    tp = f.tpls || [],
    hp = homeP() || myP()[0],
    hulls = Object.keys(HULLS);
  let h = `<div class="dsgh"><div><h2>Diseñador de naves</h2><p class="sub">Plantillas de naves de guerra · ${tp.length}/${DSG_MAX}</p></div></div>`;
  if (!DSG) {
    h += `<p class="note" style="margin:0 0 12px">Elige un casco y equipa sus ranuras: las <b class="kw">armas</b> deciden el daño y su tipo, las <b class="kd">defensas</b> el casco y qué armas resisten, y los <b class="ka">auxiliares</b> dan ventajas especiales. Tus plantillas aparecen en el Astillero de cada planeta.</p>`;
    h += `<div class="cmd3">${tp
      .map(t => {
        const s = st(t.h, 0, null, t),
          ok = unl(0, t.h + '@' + t.id);
        return `<div class="tplc${ok ? '' : ' lock'}"><div class="tpa">${shipSvg(t.h, ok ? col(0) : '#56607a', 62)}</div><b>${escH(t.n)}</b><span class="tps">${ctag(t.h)}${T[t.h].n}</span>
    <div class="tpl3">${[...t.w, ...t.d, ...t.a.filter(Boolean)].map(k => `<span class="cpi k${COMP[k].s}" title="${COMP[k].n}">${cico(k, 12)}</span>`).join('')}</div>
    <small>⚔ ${s.atk} · ♥ ${s.hp} · ➤ ${s.spd}</small>${ok ? '' : `<small class="bad">${unl(0, t.h) ? 'Componente sin investigar' : 'Requiere ' + reqTxt(t.h)}</small>`}
    <div class="tpb"><button data-a="dsgedit" data-id="${t.id}">Editar</button><button data-a="dsgdup" data-id="${t.id}" title="Duplicar" ${tp.length >= DSG_MAX ? 'disabled' : ''}>⧉</button><button data-a="dsgdel" data-id="${t.id}" title="Borrar plantilla" aria-label="Borrar">×</button></div></div>`;
      })
      .join('')}
   ${hulls
     .map(k => {
       const u = unl(0, k),
         H = HULLS[k];
       return `<button class="tplc tnew${u ? '' : ' lock'}" data-a="dsgnew" data-k="${k}" ${u && tp.length < DSG_MAX ? '' : 'disabled'}><div class="tpa">${shipSvg(k, u ? col(0) : '#56607a', 54)}</div><b>+ Nuevo ${T[k].n.toLowerCase()}</b><small>${u ? `${H.w} armas · ${H.d} defensas · ${H.a} aux.` : 'Requiere ' + reqTxt(k)}</small></button>`;
     })
     .join('')}</div>`;
    if (tp.length >= DSG_MAX) h += `<p class="note">Has llegado al máximo de ${DSG_MAX} plantillas: borra alguna para crear otra.</p>`;
    return h;
  }
  const d = DSG,
    H = HULLS[d.h],
    s = st(d.h, 0, null, d),
    s0 = st(d.h, 0),
    c = hp ? shipCostD(hp, d.h, d) : { cr: 0, ore: 0, cry: 0 },
    c0 = hp ? shipCostD(hp, d.h, null) : c;
  if (!/^[wda]:\d+$/.test(DSGS) || !d[DSGS[0]] || +DSGS.slice(2) >= d[DSGS[0]].length) DSGS = 'w:0';
  const [sk, si] = [DSGS[0], +DSGS.slice(2)],
    cur = d[sk][si];
  const sock = (k, i) => {
    const v = d[k][i],
      on = DSGS === k + ':' + i;
    return `<button class="sock k${k}${on ? ' on' : ''}${v ? '' : ' empty'}" data-a="dsgslot" data-k="${k}:${i}" title="${SLOTN[k]} ${i + 1}: ${v ? COMP[v].n : 'vacía'}">${v ? cico(v, 18) : '<span>+</span>'}<small>${v ? SHORTC[v] : 'Vacía'}</small></button>`;
  };
  const mxS = {
    atk: st('aco', 0).atk * 1.6,
    hp: st('aco', 0).hp * 1.5,
    spd: Math.max(...hulls.map(k => st(k, 0).spd)) * 1.25,
    scan: st('aco', 0).scan * 1.6,
  };
  const wm = mixOf([{ type: d.h, owner: 0, lv: null, ds: d, hp: 1 }], 0, 'w');
  h += `<div class="cmd2w">
  <div class="dsge">
   <input class="dsgn" type="text" maxlength="28" value="${escH(d.n)}" data-dsn="1" aria-label="Nombre de la plantilla" placeholder="Nombre de la plantilla">
   <div class="hullt">${hulls.map(k => `<button data-a="dsghull" data-k="${k}" aria-pressed="${d.h === k}" ${unl(0, k) ? '' : 'disabled'} title="${unl(0, k) ? T[k].n : 'Requiere ' + reqTxt(k)}">${shipSvg(k, d.h === k ? col(0) : unl(0, k) ? '#8fb0c4' : '#56607a', 26)}<small>${T[k].n}</small></button>`).join('')}</div>
   <div class="bp"><div class="bpr"><span class="bpl kw">Armas</span>${d.w.map((_, i) => sock('w', i)).join('')}</div>
    <div class="bps">${shipSvg(d.h, col(0), d.h === 'aco' ? 150 : d.h === 'des' ? 138 : d.h === 'cru' ? 126 : 104)}<div class="bpa"><span class="bpl ka">Aux.</span>${d.a.map((_, i) => sock('a', i)).join('')}</div></div>
    <div class="bpr"><span class="bpl kd">Defensas</span>${d.d.map((_, i) => sock('d', i)).join('')}</div></div>
   <div class="dstat">${sBar('Daño', s.atk, s0.atk, mxS.atk, '⚔')}${sBar('Casco', s.hp, s0.hp, mxS.hp, '♥')}${sBar('Velocidad', s.spd, s0.spd, mxS.spd, '➤')}${sBar('Sensores', s.scan, s0.scan, mxS.scan, '◎')}</div>
   <div class="affr"><small>Contra</small>${['escudo', 'blindaje', 'punto', 'placas']
     .map(x => {
       const m = mixMult(wm, { [x]: 1 }),
         p = Math.round((m - 1) * 100);
       return `<span class="aff ${p > 3 ? 'good' : p < -3 ? 'bad' : ''}">${cico(x, 13)}${COMP[x].n.split(' ')[0]} <b>${p > 0 ? '+' : ''}${p} %</b></span>`;
     })
     .join('')}</div>
  </div>
  <div class="dsge">
   <div class="cpk"><div class="cph"><b>${SLOTN[sk]} ${si + 1}</b><small>elige un componente</small></div><div class="cpg">
    ${sk === 'a' ? `<button class="cpc${!cur ? ' on' : ''}" data-a="dsgpick" data-k=""><span class="cpi ka">∅</span><b>Vacía</b><small>Sin efecto ni coste.</small></button>` : ''}
    ${Object.entries(COMP)
      .filter(([k, x]) => x.s === sk && (!x.tec || compOk(0, k) || cur === k))
      .map(([k, x]) => {
        const ok = compOk(0, k);
        return `<button class="cpc${cur === k ? ' on' : ''}" data-a="dsgpick" data-k="${k}" ${ok ? '' : 'disabled'}><span class="cpi k${sk}">${cico(k, 18)}</span><b>${x.n}</b><small>${ok ? x.d : 'Requiere ' + reqC(k)}</small><em>${cCost(k)}</em></button>`;
      })
      .join('')}</div></div>
   <div class="dcost"><span><small>Coste</small><b>${rc('cr', c.cr)}${rc('ore', c.ore)}${c.cry ? rc('cry', c.cry) : ''}</b></span><span><small>Frente al estándar</small><b class="${c.cr > c0.cr ? 'warn' : ''}">${c.cr - c0.cr > 0 ? rc('cr', '+' + (c.cr - c0.cr)) : 'igual'}${c.ore - c0.ore > 0 ? rc('ore', '+' + (c.ore - c0.ore)) : ''}${c.cry - c0.cry > 0 ? rc('cry', '+' + (c.cry - c0.cry)) : ''}</b></span>${(d.a || []).includes('nano') ? '<span><small>Especial</small><b class="good">Se repara sola</b></span>' : ''}</div>
   <div class="acts"><button class="pri" data-a="dsgsave">${d.id != null ? 'Guardar cambios' : 'Crear plantilla'}</button><button data-a="dsgcancel">Cancelar</button></div>
  </div></div>`;
  return h;
}
function shipHead(type, c, title, sub, tags, o = 0) {
  return `<div class="hd"><div style="width:56px;height:56px;display:grid;place-items:center;background:var(--pan2);border-radius:12px;flex:none">${shipSvg(type, c, 44, o)}</div><div><h2>${title}</h2><p class="sub">${sub}</p><p class="rolel">${tags != null ? tags : `${ctag(type)}<span style="color:${ROLEC[roleOf(type)]}">${ROLEN[roleOf(type)]} · ${T[type].n}</span>`}</p></div></div>`;
}
function upgGains(s) {
  const x = shSt(s),
    nd = dsOld(s) ? tplOf(s.owner, s.ds.tid) : s.ds,
    nx = st(s.type, s.owner, null, nd),
    g = [];
  if (dsOld(s)) g.push('nuevo diseño «' + escH(nd.n) + '»');
  if (nx.hp > s.mhp) g.push(`casco ${s.mhp}→${nx.hp}`);
  if (T[s.type].atk && nx.atk > x.atk) g.push(`ataque ${x.atk}→${nx.atk}`);
  if (nx.spd > x.spd) g.push(`vel. ${x.spd}→${nx.spd}`);
  return g.join(' · ') || 'motores más eficientes';
}
