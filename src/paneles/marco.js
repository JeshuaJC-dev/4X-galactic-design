/* ---------- render ---------- */
const CMD_VIEWS = new Set(['emp', 'sci', 'doc', 'dip', 'mkt', 'flt', 'dsg', 'log', 'vic']);
const NCAT = { sci: '#4fd8ef', col: '#4fe896', gov: '#2ec4a6', dip: '#f0b44c', mkt: '#ff9f43', war: '#ff645a' };
function render() {
  senDirty = true;
  galV++;
  syncLens();
  document.documentElement.style.setProperty('--ac', col(0));
  renderTop();
  renderRail();
  renderOutl();
  renderSide();
  renderNotifs();
  if (typeof renderDigest === 'function') renderDigest();
  renderAlerts();
  renderLens();
  draw();
  drawMini();
  renderAuto();
  tutoTick();
  checkAch();
  $('#endb').disabled = !!G.over;
  $('#endt2').textContent = 'Turno ' + G.turn + (G.over ? ' · partida terminada' : '');
  leadSync();
}
function navItems() {
  const f = G.f[0],
    noRes = scienceIdle(0);
  const docOk = canUnlockDoc(0) || canAscend(0);
  const wars = G.dip.filter(d => d && d.state === 'war').length,
    cv = G.council && G.council.vote && G.council.vote.votes[0] == null;
  const cri = (G.crisis && G.crisis.active) || midOn(),
    bat = (G.battles || []).some(b => b.t >= G.turn - 1 && !b.seen);
  return [
    ['emp', 'pl', 'Imperio y sectores', 'Imperio y colonias (tecla ' + kn('emp') + ')', ''],
    ['sci', 'sci', 'Ciencia', 'Ciencia y doctrina táctica (tecla ' + kn('sci') + ')', noRes ? 'r' : ''],
    ['doc', 'doc', 'Doctrinas', 'Doctrinas, Edictos y Reliquias (tecla ' + kn('doc') + ')', docOk ? 'c' : ''],
    ['dip', 'flag', 'Diplomacia', 'Diplomacia y Consejo Galáctico (tecla ' + kn('dip') + ')', wars ? 'r' : cv ? 'w' : ''],
    ['mkt', 'mkt', 'Mercado', 'Mercado galáctico y comercio mensual (tecla ' + kn('mkt') + ')', G.market && G.market.offer ? 'w' : ''],
    ['flt', 'flt', 'Flotas', 'Gestor de flotas (tecla ' + kn('flt') + ')', ''],
    ['dsg', 'ship', 'Diseñador', 'Diseñador de naves: plantillas de naves de guerra (tecla ' + kn('dsg') + ')', ''],
    ['log', 'turn', 'Diario', 'Diario de situaciones y registro (tecla ' + kn('log') + ')', cri ? 'r' : bat ? 'w' : ''],
    ['vic', 'star', 'Victoria y objetivos', 'Victoria, objetivos y gráficas (tecla ' + kn('vic') + ')', ''],
  ];
}
function renderRail() {
  const r = $('#rail');
  if (!r) return;
  r.innerHTML =
    navItems()
      .map(
        ([k, ic, , ti, dt]) =>
          `<button data-nav="${k}" class="${view === k ? 'on' : ''}" title="${ti}" aria-label="${ti}">${sico(ic)}${dt ? `<span class="rdot${dt === 'c' ? '' : ' ' + dt}"></span>` : ''}</button>`,
      )
      .join('') +
    `<span class="rsep"></span><button data-a="find" title="Buscador galáctico (Ctrl+F)" aria-label="Buscador galáctico">${sico('find')}</button>`;
}
function renderNotifs() {
  const box = $('#notifs');
  if (!box) return;
  const list = G && Array.isArray(G.notifs) ? G.notifs.filter(n => G.turn < n.exp) : [];
  box.innerHTML = list
    .map(
      n =>
        `<div class="npill" style="--nc:${NCAT[n.cat] || 'var(--ac)'}"><button class="ngo" data-nf="${n.id}" title="${escH(n.title + (n.sub ? ' · ' + n.sub : ''))}"><span class="nic">${sico(n.ic || 'star')}</span><span class="ntx"><b>${escH(n.title)}${n.cnt > 1 ? ' ×' + n.cnt : ''}</b><small>${escH(n.sub || 'T' + n.t)}</small></span></button><button class="nx" data-nfx="${n.id}" aria-label="Descartar aviso">×</button></div>`,
    )
    .join('');
}
function renderTop() {
  const f = G.f[0],
    mp = myP(),
    rp = rpOf(0),
    sum = k => mp.reduce((a, p) => a + p[k], 0);
  const tc = $('#tcrest');
  if (tc) {
    tc.innerHTML = emblem(f.race, 20);
    tc.style.borderColor = col(0);
    tc.title = RC(0).emp + ' · Imperio (tecla ' + kn('emp') + ')';
  }
  const ot = $('#oturn');
  if (ot) ot.textContent = (isIron() ? '⛨ HIERRO · ' : '') + 'T' + G.turn;
  const inc = mp.reduce((a, p) => a + income(p), 0) + tradeNet(0).tot,
    upk = upkeep(0),
    mka = estMktAuto(0),
    net = inc - upk + mka + branchIncome(0) + corpCr(0) + debCr(0) - civilUpkeep(0),
    oreR = mp.reduce((a, p) => a + oreProd(p), 0);
  const sciRates = scienceProduction(0),
    rs = Object.keys(TECH)
      .map(k => `<span style="color:${TC[k]}">${sico(k)}${fmt(sciRates[k])}</span>`)
      .join(' · ');
  $('#res').innerHTML =
    `<button class="chip${view === 'emp' ? ' on' : ''}" data-v="emp" data-tt="cr">${ico('cr')}<b>${fmt(f.cr)}</b><em${net < 0 ? ' class="bad"' : ''}>${net < 0 ? '−' : '+'}${fmt(Math.abs(net))}</em></button>` +
    `<button class="chip${view === 'sci' ? ' on' : ''}" data-v="sci" data-tt="sci">${ico('sci')}<b>+${fmt(rp)}</b><span>${rs}</span></button>` +
    (() => {
      const r = ranking(),
        i = r.findIndex(x => x.o === 0);
      return `<button class="chip${view === 'vic' ? ' on' : ''}" data-v="vic" data-tt="score">${ico('star')}<b>${fmt(i >= 0 ? r[i].s : 0)}</b><span>${i + 1}.º/${r.length}</span></button>`;
    })() +
    `<button class="chip" data-v="emp" data-tt="pop">${ico('pop')}<b>${fmt(sum('pop'))}k</b></button>` +
    `<button class="chip" data-v="emp" data-tt="ore">${ico('ore')}<b>${fmt(sum('ore'))}</b><em>+${fmt(oreR)}</em></button>` +
    `<button class="chip" data-v="emp" data-tt="cry">${ico('cry')}<b>${fmt(f.cry || 0)}</b><em>+${fmt(cryRate(0))}</em></button>` +
    `<button class="chip" data-v="emp" data-tt="gas">${ico('gas')}<b>${fmt(f.gas || 0)}</b><em>+${fmt(gasRate(0))}</em></button>` +
    `<button class="chip" data-v="emp" data-tt="mo">${ico('mo')}<b>${fmt(f.mo || 0)}</b><em>+${fmt(moRate(0))}</em></button>` +
    `<button class="chip" data-v="emp" data-tt="fleet">${ico('pl')}<b>${mp.length}</b>${ico('ship')}<b${myS().length > navCap(0) ? ' class="bad"' : ''}>${myS().length}/${navCap(0)}</b></button>` +
    `<button class="chip${view === 'doc' ? ' on' : ''}" data-v="doc" data-tt="coh">${ico('doc')}<b>${fmt(f.coh || 0)}</b>${canAscend(0) || canUnlockDoc(0) ? '<em title="Disponible">●</em>' : ''}</button>` +
    `<button class="chip${view === 'dip' ? ' on' : ''}" data-v="dip" title="Relaciones con otros imperios y Consejo Galáctico" aria-label="Diplomacia">${ico('flag')}<b class="lbl">Diplomacia</b>${(() => {
      const w = G.dip.filter(d => d && d.state === 'war').length,
        cv = G.council && G.council.vote && G.council.vote.votes[0] == null;
      return w ? `<em class="n">${w} guerra${w > 1 ? 's' : ''}</em>` : cv ? '<em>voto</em>' : '';
    })()}</button>` +
    `<button class="chip${view === 'mkt' ? ' on' : ''}" data-v="mkt" title="Mercado galáctico, precios y red comercial" aria-label="Mercado">${ico('mkt')}<b class="lbl">Mercado</b>${G.market && G.market.offer ? '<em>oferta</em>' : ''}</button>` +
    `<button class="chip${view === 'log' ? ' on' : ''}" data-v="log" title="Diario de situaciones y registro" aria-label="Registro">${ico('turn')}<b class="lbl">Registro</b></button>`;
}
function renderOutl() {
  $('#outl').hidden = !outl;
  if (!outl) return;
  const ps = myP().sort((a, b) => b.pop - a.pop),
    ss = myS(),
    ids = selIds();
  const oh = (k, t, r) =>
    `<button class="oh" data-fold="${k}" aria-expanded="${!fold[k]}"><span><span class="chv">${fold[k] ? '▸' : '▾'}</span>${t}</span><span>${r}</span></button>`;
  const pr_ = p => {
    const upg = p.yard && ss.some(s => s.at === p.id && upgradeDiff(s) > 0),
      st_ = stab(p);
    const bdg =
      (p.gov ? '<span style="color:var(--ac)" title="Gobernador activo">⚙</span>' : '') +
      (st_ < 40 ? '<span class="bad" title="Estabilidad baja">!</span>' : '') +
      (p.exc || p.mega ? '<span style="color:#f4c14e" title="Proyecto en curso">★</span>' : '') +
      (p.terra ? '<span class="good" title="Terraformando">✦</span>' : '') +
      (upg ? '<span class="good" title="Naves listas para modernizar">↑</span>' : '') +
      (p.yard && p.queue && p.queue.length
        ? `<span style="color:var(--ac)" title="En cola: ${p.queue.length}">Q${p.queue.length}</span>`
        : canBuildHere(p)
          ? '<em title="Astillero libre">' + ico('ship') + '</em>'
          : '');
    return `<button class="ol${sel && sel.k === 'p' && sel.id === p.id ? ' on' : ''}" data-sp="${p.id}"><span class="nm">${dot(0)}${p.name}${p.spec ? `<span class="sdot" style="background:${SPECS[p.spec].col}" title="Enfoque: ${SPECS[p.spec].n}"></span>` : ''}</span><span class="mt">${bdg}${fmt(p.pop)}k</span></button>`;
  };
  const sr = s =>
    `<button class="ol${ids.includes(s.id) ? ' on' : ''}" data-ss="${s.id}"><span class="nm">${shipSvg(s.type, col(0), 18)}${ctag(s.type)}${s.name}</span><span class="mt">${s.dest != null ? (s.auto || s.route ? '<span style="color:var(--ac)">auto</span> · ' : '') + '→ ' + P(s.dest).name + ' · ' + etaS(s) + 't' : s.route ? '<span style="color:var(--ac)">ruta auto</span>' : s.auto ? `<span style="color:var(--ac)">${s.type === 'col' ? 'colonizando' : 'explorando'}</span>` : onGuard(s) ? 'en guardia' : '<em>sin órdenes</em>'}</span></button>`;
  // Civiles en filas individuales; naves de guerra agrupadas por órbita o destino
  const civ = ss
    .filter(s => !T[s.type].atk && s.fl == null)
    .sort(
      (a, b) =>
        (a.dest == null && !onGuard(a) && !a.auto && !a.route ? 0 : 1) - (b.dest == null && !onGuard(b) && !b.auto && !b.route ? 0 : 1),
    );
  const wMap = new Map();
  for (const s of ss.filter(x => T[x.type].atk && x.fl == null)) {
    const k = s.at != null ? 'p' + s.at + '|' + (s.dest ?? '') : 'd' + (s.dest ?? 'x');
    if (!wMap.has(k)) wMap.set(k, []);
    wMap.get(k).push(s);
  }
  const warRows = [...wMap.values()]
    .sort(
      (a, b) =>
        (a.some(s => s.dest == null && !onGuard(s)) ? 0 : 1) - (b.some(s => s.dest == null && !onGuard(s)) ? 0 : 1) || b.length - a.length,
    )
    .map(arr => {
      if (arr.length === 1) return sr(arr[0]);
      const best = arr.slice().sort((a, b) => T[b.type].hp - T[a.type].hp)[0],
        gids = arr.map(s => s.id),
        on = ids.length === gids.length && gids.every(i => ids.includes(i));
      const s0 = arr[0],
        idN = arr.filter(s => s.dest == null && !onGuard(s)).length,
        dsh = arr.find(s => s.dest != null);
      const stTxt = dsh ? '→ ' + P(dsh.dest).name + ' · ' + etaS(dsh) + 't' : idN ? `<em>${idN} sin órd.</em>` : 'en guardia';
      const loc = s0.at != null ? ' · ' + P(s0.at).name : '';
      return `<button class="ol${on ? ' on' : ''}" data-sg="${gids.join(',')}"><span class="nm">${shipSvg(best.type, col(0), 18)}Flota (${arr.length})${compTags(arr, 2)}<small style="color:var(--dim)">${loc}</small></span><span class="mt">${stTxt}</span></button>`;
    });
  const plBody = fold.pl ? '' : ps.map(pr_).join('');
  const flBody = fold.fl
    ? ''
    : fltRows(ids) + civ.map(sr).join('') + warRows.join('') || '<p class="note" style="padding:0 8px">Sin naves.</p>';
  $('#ol').innerHTML =
    `<button class="ofind" data-a="find"><span>Buscar planeta o flota…</span><kbd>Ctrl+F</kbd></button>` +
    oh('pl', 'Planetas', ps.length) +
    plBody +
    oh('fl', 'Flotas y naves', ss.length) +
    flBody;
}
const viewKey = () =>
  view +
  (view === 'sel' && sel
    ? sel.k + (sel.k === 'g' ? sel.ids.join() : sel.id) + (sel.k === 'p' ? plTab : '')
    : view === 'dip'
      ? dipTab
      : view === 'doc'
        ? docTab
        : view === 'log'
          ? logTab
          : view === 'mkt'
            ? mktTab
            : view === 'sci'
              ? SCV.tab
              : '');
// ancho de cada sección: compacto por defecto, salvo las que comparan muchas cosas; se recuerda en las opciones
const cmdWide = v => UOPT.wide?.[v] ?? (v === 'sci' || v === 'dsg');
// apartados plegables de Gobierno: en el panel compacto solo empieza abierta la identidad
const cfold = {};
function foldGov(cb) {
  let i = 0;
  for (const h of cb.querySelectorAll('h3')) {
    const k = h.textContent.replace(/[·\d/].*/, '').trim(),
      first = !i++;
    h.classList.add('cfh');
    h.dataset.cf = k;
    h.tabIndex = 0;
    h.setAttribute('role', 'button');
    const c = cfold[k] ?? (!first && !cmdWide('doc') && !mobile());
    h.classList.toggle('cf0', c);
    h.setAttribute('aria-expanded', !c);
    for (let n = h.nextElementSibling; n && n.tagName !== 'H3' && !n.querySelector('h3'); n = n.nextElementSibling)
      n.classList.toggle('cfx', c);
  }
}
function renderSide() {
  const cmd = $('#cmd'),
    side = $('#side');
  if (view === 'sel') {
    if (cmd) cmd.hidden = true;
    let h = '';
    if (sel && sel.k === 'o') {
      const S = SY(Math.floor(sel.id / 10));
      h = S && S.ob && S.ob[sel.id % 10] ? obHTML(S, sel.id % 10) : '';
    } else if (sel && sel.k === 'p') h = planetHTML(P(sel.id));
    else {
      const ss = selShips();
      h = ss.length === 1 ? shipHTML(ss[0]) : ss.length ? groupHTML(ss) : '';
    }
    if (!h) {
      view = null;
      side.hidden = true;
      return;
    }
    side.hidden = false;
    const pane = $('#pane'),
      k = viewKey(),
      keep = pane.dataset.k === k ? pane.scrollTop : 0;
    pane.innerHTML = h;
    pane.scrollTop = keep;
    pane.dataset.k = k;
    return;
  }
  side.hidden = true;
  if (!view || !CMD_VIEWS.has(view)) {
    if (cmd) cmd.hidden = true;
    return;
  }
  let h = '';
  if (view === 'emp') h = empHTML();
  else if (view === 'sci') h = sciHTML();
  else if (view === 'doc') h = docHTML();
  else if (view === 'log') h = logHTML();
  else if (view === 'dip') h = dipHTML();
  else if (view === 'mkt') h = marketHTML();
  else if (view === 'flt') h = fltHTML();
  else if (view === 'dsg') h = dsgHTML();
  else if (view === 'vic') h = vicHTML();
  if (!cmd) return;
  cmd.hidden = false;
  $('#cmdnav').innerHTML = navItems()
    .map(
      ([k, ic, lb, ti, dt]) =>
        `<button data-nav="${k}" class="${view === k ? 'on' : ''}" title="${ti}">${sico(ic)}<span>${lb}</span>${dt ? `<i class="cdot${dt === 'c' ? '' : ' ' + dt}"></i>` : ''}</button>`,
    )
    .join('');
  const ni = navItems().find(x => x[0] === view),
    w = cmdWide(view),
    bw = $('#cmdw');
  cmd.classList.toggle('wide', w);
  $('#cmdt').innerHTML = ni ? sico(ni[1]) + `<span>${ni[2]}</span>` : '';
  bw.innerHTML = `<svg class="i" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${w ? 'M13 3v10M10 8H3M6 5L3 8l3 3' : 'M3 3v10M6 8h7M10 5l3 3-3 3'}"/></svg>`;
  bw.title = w ? 'Reducir panel' : 'Ampliar panel';
  bw.setAttribute('aria-label', bw.title);
  const cb = $('#cmdb'),
    k = viewKey(),
    keep = cb.dataset.k === k ? cb.scrollTop : 0;
  cb.dataset.view = view;
  cb.innerHTML = h;
  if (view === 'doc' && docTab === 'gov') foldGov(cb);
  if (view === 'sci') sciFit();
  cb.scrollTop = keep;
  cb.dataset.k = k;
}
const RESC = { ore: '#e8c37a', fuel: '#6fd0ff' };
const swc = c => `<i style="background:${c}"></i>`;
/* modos del mapa: el jugador puede fijar uno (lensU); si no, el mapa elige el que ayuda a lo que está haciendo (lensAuto) */
let lensU = null,
  lensCtx = '',
  lensMute = false;
const LENS = [
  ['pol', 'Mapa', 'Fronteras de cada imperio'],
  ['hab', 'Clima', 'Dónde puede vivir tu especie'],
  ['res', 'Recursos', 'Vetas de mineral'],
  ['dip', 'Diplomacia', 'Amigos, enemigos y amenazas'],
  ['feat', 'Rasgos', 'Hallazgos, peligros y agujeros de gusano'],
  ['trade', 'Comercio', 'Rutas comerciales'],
];
function lensAuto() {
  if (UOPT.alens === false) return null;
  if (view === 'dip') return 'dip';
  if (view === 'mkt') return 'trade';
  if (view === 'sel' && sel && (sel.k === 's' || sel.k === 'g')) {
    const l = selShips();
    if (l.length && l.every(s => s.type === 'col')) return 'hab';
    if (l.length && l.every(s => s.type === 'car')) return 'res';
  }
  return null;
}
function syncLens() {
  const a = lensAuto(),
    c = a || '';
  if (c !== lensCtx) {
    lensCtx = c;
    lensMute = false;
  }
  lens = lensU || (a && !lensMute ? a : 'pol');
}
// pulsar el modo activo lo apaga; pulsar otro lo deja fijo
function pickLens(k) {
  if (k === lens || k === 'pol') {
    lensU = null;
    lensMute = true;
  } else lensU = k;
  render();
}
function renderLens() {
  const au = !lensU && lens !== 'pol',
    cur = LENS.find(x => x[0] === lens);
  $('#lens').innerHTML = LENS.map(
    ([k, n, d], i) =>
      `<button data-lens="${k}" class="${au && lens === k ? 'au' : ''}" aria-pressed="${lens === k}" aria-label="${tr(n)}" title="${tr(n)}: ${tr(d)} (${kn('l' + (i + 1))})">${sico('l' + k)}<span>${n}</span></button>`,
  ).join('');
  const lg = $('#lleg');
  lg.hidden = lens === 'pol';
  lg.innerHTML =
    (lens === 'pol' ? '' : `<b class="lgt">${sico('l' + lens)}<span>${cur[1]}</span>${au ? `<em>${tr('automático')}</em>` : ''}</b>`) +
    (lens === 'res'
      ? `<span style="color:${RESC.ore}">${ico('ore')}Mineral</span><small>Veta de mineral de cada planeta</small>`
      : lens === 'hab'
        ? `<span>${swc('#7be08f')}Buena</span><span>${swc('#f4c14e')}Media</span><span>${swc('#ff7b6b')}Mala</span><small>Habitabilidad para tu especie</small>`
        : lens === 'dip'
          ? `<span>${swc(col(0))}Tuyo</span><span>${swc('#7be08f')}Paz</span>${fedOf(0) ? `<span>${swc('#7fa8ff')}Federación</span>` : ''}<span>${swc('#ff6b5b')}Guerra</span><span>${swc('#ff9340')}Piratas</span><span>${swc('#d95bff')}Bestias</span><small>Relaciones diplomáticas y amenazas</small>`
          : lens === 'trade' && view === 'mkt' && mktTab === 'co'
            ? `<small>${tr('Rutas de las compañías entre sus filiales y su sede.')}</small>`
            : lens === 'trade'
              ? (() => {
                  const tn = tradeNet(0),
                    lu = G.f[0].logUsed || 0,
                    lc = logCap(0);
                  return `<span>${swc(col(0))}Ruta</span><span>${swc('#ff6b5b')}Cortada</span><span>${swc('#f4c14e')}Centro</span><small>+${fmt(tn.tot)} cr/turno${tn.mult > 1 ? ` (×${tn.mult.toFixed(1)})` : ''}${tn.cut ? ` · ${tn.cut} cortada${tn.cut > 1 ? 's' : ''}` : ''}. Red logística: ${Math.round(lu)}/${lc} min/t. Alcance ${TRADE_R}.</small>`;
                })()
              : lens === 'feat'
                ? `<span>${swc('#7be08f')}Benéfico</span><span>${swc('#ff7b6b')}Hostil</span><span>${swc('#f4c14e')}Oculto</span><span>${swc('#b68cff')}Gusano</span><span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#7be08f;margin-right:4px"></i>Biosfera</span><span><i style="display:inline-block;width:7px;height:7px;background:#ff7b6b;margin-right:4px"></i>Obstáculo</span><small>Rasgos planetarios, nebulosas y agujeros de gusano</small>`
                : '');
}
