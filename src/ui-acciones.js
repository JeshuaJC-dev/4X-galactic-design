/* ---------- alerts, toasts, context menu ---------- */
function getAlerts() {
  const f = G.f[0],
    a = [];
  const ub = (G.battles || []).filter(b => b.unseen);
  if (ub.length)
    a.push({
      k: 'bat',
      t: `Informe de batalla: ${ub[0].pn}${ub.length > 1 ? ' (+' + (ub.length - 1) + ')' : ''}`,
      c: ub[0].win === false ? 'b' : 'r',
      i: 'warn',
      list: ub,
    });
  const thr = myP().filter(p =>
    G.ships.some(s => s.owner !== 0 && hostile(0, s.owner) && T[s.type].atk && visS.has(s.id) && Math.hypot(s.x - p.x, s.y - p.y) <= 130),
  );
  const tcut = tradeNet(0).cut;
  if (tcut)
    a.push({
      k: 'trade',
      t: `${tcut} ruta${tcut > 1 ? 's' : ''} comercial${tcut > 1 ? 'es' : ''} cortada${tcut > 1 ? 's' : ''}`,
      c: 'r',
      i: 'warn',
    });
  if (thr.length)
    a.push({
      k: 'thr',
      t: `Naves enemigas cerca de ${thr[0].name}${thr.length > 1 ? ' y ' + (thr.length - 1) + ' más' : ''}`,
      c: 'b',
      list: thr,
    });
  if (scienceIdle(0)) a.push({ k: 'res', t: 'Elige una investigación', c: 'r', i: 'sci' });
  if (canAscend(0)) a.push({ k: 'doc', t: 'Elige tu Senda de Ascensión', c: 'r', i: 'doc' });
  else if (canUnlockDoc(0)) a.push({ k: 'doc', t: 'Doctrina disponible', c: 'r', i: 'doc' });
  if (G.council && G.council.vote && G.council.vote.votes[0] == null)
    a.push({ k: 'con', t: `Votación del Consejo (${G.council.vote.left} t)`, c: 'r', i: 'flag' });
  if (G.market && G.market.offer) a.push({ k: 'mkt', t: `Mercado: ${G.market.offer.n} (${G.market.offer.left} t)`, c: 'r', i: 'star' });
  const col_ = myS().filter(s => s.at != null && s.cargo.pop > 0 && P(s.at).owner < 0 && !isGas(P(s.at)));
  if (col_.length) a.push({ k: 'col', t: `Puedes colonizar ${P(col_[0].at).name}`, c: 'r', i: 'pl', list: col_ });
  const id = idleList();
  if (id.length) a.push({ k: 'idle', t: `${id.length} nave${id.length > 1 ? 's' : ''} sin órdenes`, i: 'ship', list: id });
  if (G.crisis && G.crisis.active && G.crisis.p != null)
    a.unshift({ k: 'cri', t: `CRISIS activa: Nexo en ${P(G.crisis.p).name}`, c: 'b', i: 'warn', list: [P(G.crisis.p)] });
  {
    const x = sitAlert();
    if (x) a.unshift(x);
  }
  const uns = myP().filter(p => stab(p) < 30 && (p.rb || 0) < 10);
  if (uns.length)
    a.push({
      k: 'stab',
      t: `Inestabilidad en ${uns[0].name}${uns.length > 1 ? ' y ' + (uns.length - 1) + ' más' : ''}`,
      c: 'b',
      i: 'warn',
      list: uns,
    });
  const y = myP().filter(
    p => canBuildHere(p) && !(p.queue && p.queue.length) && (!p.gov || p.spec === 'astillero') && canAfford(p, shipCost(p, 'exp')),
  );
  if (y.length)
    a.push({ k: 'yard', t: `${y.length} astillero${y.length > 1 ? 's' : ''} libre${y.length > 1 ? 's' : ''}`, i: 'flag', list: y });
  return a;
}
function renderAlerts() {
  const al = getAlerts();
  $('#al').innerHTML = G.over
    ? ''
    : al
        .map(x => `<button class="al ${x.c || ''}${autoHot === x.k ? ' hot' : ''}" data-al="${x.k}">${ico(x.i || 'warn')}${x.t}</button>`)
        .join('');
  const eb = $('#endb');
  if (eb) eb.classList.toggle('ready', !G.over && !al.some(x => x.k === 'idle' || x.k === 'res' || x.k === 'col'));
  const br = $('#br'),
    sd = $('#side');
  if (br && sd) sd.style.bottom = mobile() ? br.offsetHeight + 10 + 'px' : '';
}
function alertAct(k) {
  if (autoHot === k) autoHot = null;
  const a = getAlerts().find(x => x.k === k);
  if (!a) return;
  if (k === 'bat') {
    openBattle(a.list[0].id);
    return;
  }
  if (k === 'res') {
    view = 'sci';
    render();
    return;
  }
  if (k === 'trade') {
    lensU = 'trade';
    render();
    return;
  }
  if (k === 'sit') {
    view = 'log';
    logTab = 'sit';
    render();
    return;
  }
  if (k === 'doc') {
    view = 'doc';
    render();
    return;
  }
  if (k === 'con') {
    view = 'dip';
    dipTab = 'con';
    render();
    return;
  }
  if (k === 'mkt') {
    view = 'mkt';
    render();
    return;
  }
  const i = (alIdx[k] = ((alIdx[k] ?? -1) + 1) % a.list.length),
    o = a.list[i];
  sel = k === 'idle' || k === 'col' ? { k: 's', id: o.id } : { k: 'p', id: o.id };
  view = 'sel';
  center(o);
  render();
}
let toastT = [];
function toasts(list) {
  const box = $('#toasts');
  toastT.forEach(clearTimeout);
  toastT = [];
  box.innerHTML = '';
  const rank = l => (l.c === 'r' ? 0 : l.c === 'g' ? 1 : 2);
  const filt = list.filter(l => (auto.on ? l.c === 'r' : l.c || l.p != null));
  const seen = new Map();
  for (const l of filt) {
    const k = l.m + '|' + l.c;
    if (seen.has(k)) seen.get(k).n++;
    else seen.set(k, { l, n: 1 });
  }
  [...seen.values()]
    .sort((a, b) => rank(a.l) - rank(b.l))
    .slice(0, 4)
    .forEach(({ l, n }, i) => {
      const b = document.createElement('button');
      b.className = 'toast ' + l.c;
      b.textContent = l.m + (n > 1 ? ` (×${n})` : '') + (l.b != null ? ' · ver informe' : '');
      if (l.b != null) b.dataset.bat = l.b;
      else if (l.p != null) b.dataset.p = l.p;
      box.appendChild(b);
      toastT.push(setTimeout(() => b.remove(), 6500 + i * 600));
    });
}
function openCtxSys(x, y, sid) {
  const ss = movers(),
    S = SY(sid),
    c = $('#ctx');
  if (!sysKnown(sid)) {
    const pb = primaryBody(sid),
      tr = trip(ss, P(pb));
    c.innerHTML = `<button data-a="ctxmove" data-id="${pb}">Enviar ${ss.length > 1 ? 'flota' : 'nave'} a sistema sin explorar <small class="${tr.ok ? '' : 'bad'}">${tripTxt(tr)}</small></button>`;
  } else {
    c.innerHTML =
      S.pl
        .map(id => {
          const p = P(id),
            tr = trip(ss, p),
            k = G.known[id],
            o = p.owner === 0 ? 0 : k ? k.o : -1;
          return `<button data-a="ctxmove" data-id="${id}">${dot(o)}${p.name}${isGas(p) ? ' (gas)' : ''} <small class="${tr.ok ? '' : 'bad'}">${tripTxt(tr)}</small></button>`;
        })
        .join('') + `<button data-a="entersys" data-id="${sid}">Ver el sistema ${S.name}</button>`;
  }
  c.hidden = false;
  const w = c.offsetWidth,
    h = c.offsetHeight;
  c.style.left = Math.max(6, Math.min(cw - w - 6, x + 10)) + 'px';
  c.style.top = Math.max(6, Math.min(ch - h - 6, y + 10)) + 'px';
}
function openCtx(x, y, pid) {
  const ss = movers(),
    p = P(pid),
    tr = trip(ss, p),
    c = $('#ctx');
  c.innerHTML = `<button data-a="ctxmove" data-id="${pid}">Mover ${ss.length > 1 ? 'flota' : 'nave'} aquí <small class="${tr.ok ? '' : 'bad'}">${tripTxt(tr)}</small></button><button data-sp="${pid}">Ver ${p.name}</button>`;
  c.hidden = false;
  const w = c.offsetWidth,
    h = c.offsetHeight;
  c.style.left = Math.max(6, Math.min(cw - w - 6, x + 10)) + 'px';
  c.style.top = Math.max(6, Math.min(ch - h - 6, y + 10)) + 'px';
}
function closeCtx() {
  const c = $('#ctx');
  if (c) c.hidden = true;
}

/* ---------- actions ---------- */
// acciones a las que responde el líder: se mira cómo cambia la relación
const LACT = new Set(
  'dgift dtrade dcancel doreb dores dscib dopen ddef dguar demb dtrib dvas dfree dally dcall dwarcb pzsign spy'.split(' '),
);
// cada acción es una función (d, { p, s, mv }): los datos del botón, el planeta elegido, la nave elegida si es una sola y todas las elegidas
// si devuelve false no hay nada que guardar ni que repintar; están repartidas por temas en acciones/
const ACTS = {
  ...ACTS_GENERAL,
  ...ACTS_PLANETA,
  ...ACTS_IMPERIO,
  ...ACTS_NAVES,
  ...ACTS_DISENO,
  ...ACTS_DIPLOMACIA,
  ...ACTS_MERCADO,
  ...ACTS_SUCESOS,
};
function act(d) {
  OWNV++;
  const was = LACT.has(d.a) && d.id != null ? leadSnap(+d.id) : null;
  const mv = movers(),
    p = sel && sel.k === 'p' ? P(sel.id) : null,
    s = mv.length === 1 ? mv[0] : null;
  if (String(d.a).startsWith('flt') && fltAct(d, mv)) {
    save();
    render();
    return;
  }
  const f = ACTS[d.a];
  if (!f || f(d, { p, s, mv }) === false) return;
  if (was) leadReact(+d.id, was);
  if (!String(d.a).startsWith('dwar')) confirmWar = 0;
  checkMissions();
  save();
  render();
}
