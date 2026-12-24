let mktPid = null;
function sparkSvg(arr, base, c) {
  if (!arr || arr.length < 2) return '<p class="note" style="margin:2px 0 6px">Aún no hay historial de precios.</p>';
  const w = 240,
    h = 46,
    mn = Math.min(base * 0.6, ...arr),
    mx = Math.max(base * 1.4, ...arr),
    y = v => h - 3 - ((v - mn) / (mx - mn)) * (h - 6),
    x = i => (i / (arr.length - 1)) * w;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:46px;display:block;margin:2px 0 8px" aria-label="Historial de precios"><line x1="0" x2="${w}" y1="${y(base)}" y2="${y(base)}" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="3 3"/><polyline fill="none" stroke="${c}" stroke-width="1.6" points="${arr.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ')}"/></svg>`;
}
function mktAutoHTML() {
  const f = G.f[0],
    ma = ensureMktAuto(f),
    net = estMktAuto(0),
    gRes = f.govRes ?? 300;
  const stTxt = a => {
    if (!a.dir) return '<small style="color:var(--dim)">Inactiva</small>';
    if (a.st === 'precio') return '<small class="warn">En pausa (precio fuera de límite)</small>';
    if (a.st === 'tope') return '<small style="color:var(--dim)">En pausa (tope de almacén)</small>';
    if (a.st === 'reserva') return '<small class="warn">En pausa (reserva protegida)</small>';
    if (a.last > 0)
      return `<small class="${a.cr >= 0 ? 'good' : 'warn'}">Último turno: ${a.dir === 'buy' ? '+' : '−'}${a.last} (${a.cr >= 0 ? '+' : '−'}${Math.abs(a.cr)} cr)</small>`;
    return `<small class="good">Activa</small>`;
  };
  return `<h3 style="margin-top:0">Comercio mensual automático <span style="float:right;color:${net > 0 ? 'var(--ok)' : net < 0 ? 'var(--warn)' : 'var(--dim)'}">${net === 0 ? '0 cr/t' : (net > 0 ? '+' : '−') + fmt(Math.abs(net)) + ' cr/t est.'}</span></h3>
  <p class="note" style="margin:0 0 8px">Programa compras o ventas por turno con precio límite y tope de almacén. Las compras respetan tu reserva protegida (<b>${fmt(gRes)} cr</b>) y los imperios de la IA también mueven los precios del mercado.</p>
  <div class="mkar">${Object.entries(MKT_RES)
    .map(([k, info]) => {
      const a = ma[k],
        buyP = mktPrice(k, false),
        sellP = mktPrice(k, true);
      const optSel = (field, arr, suf) =>
        arr.map(v => `<option value="${v}"${Math.abs(a[field] - v) < 0.01 ? ' selected' : ''}>${v}${suf}</option>`).join('');
      return `<div class="mkac${a.dir ? ' on' : ''}">
    <div class="mkah"><b>${ico(k)} ${info.n} <small style="color:var(--dim);font-weight:400">(${buyP} / ${sellP} cr)</small></b>${stTxt(a)}</div>
    <div class="seg" style="gap:4px">${[
      ['', 'Inactivo'],
      ['buy', 'Comprar /t'],
      ['sell', 'Vender /t'],
    ]
      .map(
        ([v, l]) =>
          `<button data-a="mkadir" data-k="${k}" data-val="${v}" aria-pressed="${a.dir === v}" style="min-height:27px;font-size:11.5px;padding:0 8px">${l}</button>`,
      )
      .join('')}</div>
    ${
      a.dir
        ? `<div class="mkaf">
     <label>Cant./t <select data-mka="${k}:qty">${optSel('qty', info.qs, '')}</select></label>
     <label>${a.dir === 'buy' ? 'Precio máx.' : 'Pago mín.'} <select data-mka="${k}:lim">${optSel('lim', info.ls, ' cr')}</select></label>
     <label>${a.dir === 'buy' ? 'Hasta tener' : 'Conservar'} <select data-mka="${k}:stk">${optSel('stk', [0, ...info.ss], '')}</select></label>
    </div>`
        : ''
    }
   </div>`;
    })
    .join('')}</div>`;
}
function marketHTML() {
  if (mktTab === 'pr') return `<h2>Mercado galáctico</h2>${mktTabs()}${loanHTML()}`;
  if (mktTab === 'co') return `<h2>Mercado galáctico</h2>${mktTabs()}${corpHTML()}`;
  const m = mktEnsure(),
    o = m.offer,
    f = G.f[0],
    mp = myP(),
    tn = tradeNet(0),
    H = m.h || { o: [], c: [], g: [], m: [] };
  if (mktPid == null || !mp.some(x => x.id === mktPid)) mktPid = mp[0] ? mp[0].id : null;
  const tp = mktPid != null ? P(mktPid) : null;
  const cb = mktPrice('cry', false),
    cs = mktPrice('cry', true),
    gb = mktPrice('gas', false),
    gs = mktPrice('gas', true),
    mb = mktPrice('mo', false),
    ms = mktPrice('mo', true),
    ob = mktPrice('ore', false),
    os = mktPrice('ore', true);
  const trend = (v, b) =>
    v > b * 1.05 ? '<span class="bad">▲ caro</span>' : v < b * 0.95 ? '<span class="good">▼ barato</span>' : '<span>estable</span>';
  const bb = (k, n, pr) =>
    `<button data-a="mktbuy" data-k="${k}" data-n="${n}" ${n > 0 && f.cr >= Math.round(n * pr) ? '' : 'disabled'}>Comprar ${n} <small>${Math.round(n * pr)} cr</small></button>`;
  const sb = (k, n, have, pr, lbl) =>
    `<button data-a="mktsell" data-k="${k}" data-n="${n}" ${n > 0 && have >= n ? '' : 'disabled'}>${lbl || 'Vender ' + n} <small>+${Math.round(n * pr)} cr</small></button>`;
  const cMax = Math.min(MKT_MAX.cry, Math.floor(f.cr / cb)),
    cSell = Math.min(MKT_MAX.cry, Math.floor(f.cry || 0));
  const gMax = Math.min(MKT_MAX.gas, Math.floor(f.cr / gb)),
    gSell = Math.min(MKT_MAX.gas, Math.floor(f.gas || 0));
  const mMax = Math.min(MKT_MAX.mo, Math.floor(f.cr / mb)),
    mSell = Math.min(MKT_MAX.mo, Math.floor(f.mo || 0));
  const totOre = mp.reduce((a, p) => a + p.ore, 0),
    oreR = mp.reduce((a, p) => a + oreProd(p), 0);
  let spot = `<div class="cmd2">
  <div class="tech"><div class="th"><b>${ico('cry')} Cristal raro</b><span>${cb} cr/u · ${trend(cb, CRY_P)}</span></div>
   ${sparkSvg(H.c, CRY_P, '#9fd8ff')}
   <p class="note" style="margin:0 0 8px">Reserva: <b>${fmt(f.cry || 0)}</b> · Venta: <b>${cs} cr/u</b></p>
   <div class="acts">${bb('cry', 10, cb)}${bb('cry', 50, cb)}<button data-a="mktbuy" data-k="cry" data-n="${cMax}" ${cMax > 0 ? '' : 'disabled'}>Máx (${cMax}) <small>${Math.round(cMax * cb)} cr</small></button>
    ${sb('cry', 10, f.cry || 0, cs)}${sb('cry', cSell, f.cry || 0, cs, `Todo (${cSell})`)}</div></div>
  <div class="tech"><div class="th"><b>${ico('gas')} Gas exótico</b><span>${gb} cr/u · ${trend(gb, GAS_P)}</span></div>
   ${sparkSvg(H.g || [], GAS_P, '#5fd6b0')}
   <p class="note" style="margin:0 0 8px">Reserva: <b>${fmt(f.gas || 0)}</b> · Venta: <b>${gs} cr/u</b></p>
   <div class="acts">${bb('gas', 10, gb)}${bb('gas', 40, gb)}<button data-a="mktbuy" data-k="gas" data-n="${gMax}" ${gMax > 0 ? '' : 'disabled'}>Máx (${gMax}) <small>${Math.round(gMax * gb)} cr</small></button>
    ${sb('gas', 10, f.gas || 0, gs)}${sb('gas', gSell, f.gas || 0, gs, `Todo (${gSell})`)}</div></div>
  <div class="tech"><div class="th"><b>${ico('mo')} Materia oscura</b><span>${mb} cr/u · ${trend(mb, MO_P)}</span></div>
   ${sparkSvg(H.m || [], MO_P, '#d08cff')}
   <p class="note" style="margin:0 0 8px">Reserva: <b>${fmt(f.mo || 0)}</b> · Venta: <b>${ms} cr/u</b></p>
   <div class="acts">${bb('mo', 5, mb)}${bb('mo', 25, mb)}<button data-a="mktbuy" data-k="mo" data-n="${mMax}" ${mMax > 0 ? '' : 'disabled'}>Máx (${mMax}) <small>${Math.round(mMax * mb)} cr</small></button>
    ${sb('mo', 5, f.mo || 0, ms)}${sb('mo', mSell, f.mo || 0, ms, `Todo (${mSell})`)}</div></div>`;
  if (tp) {
    const oMax = Math.min(MKT_MAX.ore, Math.floor(f.cr / ob)),
      oSell = Math.min(MKT_MAX.ore, Math.floor(tp.ore));
    spot += `<div class="tech"><div class="th"><b>${ico('ore')} Mineral</b><span>${ob} cr/u · ${trend(ob, ORE_P)}</span></div>
   ${sparkSvg(H.o, ORE_P, '#f4c14e')}
   <p class="note" style="margin:0 0 8px"><select data-a="mktp" style="background:var(--pan2);color:inherit;border:1px solid var(--line2);border-radius:4px;padding:2px 6px">${mp.map(x => `<option value="${x.id}"${x.id === tp.id ? ' selected' : ''}>${x.name} (${fmt(x.ore)} min)</option>`).join('')}</select> · Venta: <b>${os} cr/u</b></p>
   <div class="acts">${bb('ore', 50, ob)}${bb('ore', 100, ob)}<button data-a="mktbuy" data-k="ore" data-n="${oMax}" ${oMax > 0 ? '' : 'disabled'}>Máx (${oMax}) <small>${Math.round(oMax * ob)} cr</small></button>
    ${sb('ore', 50, tp.ore, os)}${sb('ore', oSell, tp.ore, os, `Todo (${oSell})`)}</div></div>`;
  }
  spot += `</div>`;
  const rs = tn.routes.filter(r => r.hub).sort((a, b) => b.v - a.v),
    far = tn.routes.filter(r => !r.hub).length;
  const auc = !o
    ? `<div class="tech"><b>Sin subastas activas</b><p class="note" style="margin:4px 0 0">Próxima oportunidad en unos ${Math.max(1, m.next - G.turn)} turno(s).</p></div>`
    : `<div class="tech on"><div class="th"><b>${o.n}</b><span class="warn">${o.left} t</span></div><p class="note" style="margin:4px 0 10px">${o.d}</p><div class="acts"><button class="pri" data-a="buymkt" ${f.cr >= o.cr ? '' : 'disabled'}>Adquirir <small>${o.cr} cr</small></button></div></div>`;
  const logBox =
    `<h3>Red comercial y logística</h3><p class="note" style="margin:0 0 8px">Ancho de banda usado: <b>${Math.round(f.logUsed || 0)}/${logCap(0)}</b> min/t · Comercio ×${tn.mult.toFixed(1)}.${tn.cut ? ` <span class="bad">${tn.cut} ruta(s) cortada(s).</span>` : ''}${far ? ` ${far} fuera de red.` : ''} <button class="lnk" data-lens="trade">Ver lente Comercio</button></p>` +
    (rs.length
      ? `<div class="tech">${rs
          .slice(0, 8)
          .map(
            r =>
              `<div class="ml"><span>${r.src.name} → ${r.hub.p.name}</span><span class="${r.cut ? 'bad' : 'good'}">${r.cut ? 'cortada' : '+' + r.v.toFixed(1) + ' cr'}</span></div>`,
          )
          .join('')}</div>`
      : '<p class="note">Aún no tienes rutas comerciales.</p>');
  return `<h2>Mercado galáctico</h2>${mktTabs()}<p class="sub" style="margin-bottom:10px">Oferta y demanda galáctica en tiempo real: tus operaciones y las de los imperios rivales mueven los precios; cada turno tienden un 8 % hacia su valor base.</p>
  <div class="kv" style="grid-template-columns:repeat(6,minmax(0,1fr));margin-bottom:14px"><div><small>Créditos</small><b>${fmt(f.cr)}</b></div><div><small>Cristal</small><b>${fmt(f.cry || 0)} <span class="good" style="font-size:.8em">+${fmt(cryRate(0))}</span></b></div><div><small>Gas exótico</small><b>${fmt(f.gas || 0)} <span class="good" style="font-size:.8em">+${fmt(gasRate(0))}</span></b></div><div><small>Materia oscura</small><b>${fmt(f.mo || 0)} <span class="good" style="font-size:.8em">+${fmt(moRate(0))}</span></b></div><div><small>Mineral</small><b>${fmt(totOre)} <span class="good" style="font-size:.8em">+${fmt(oreR)}</span></b></div><div><small>Comercio</small><b>+${fmt(tn.tot)} cr</b></div></div>
  <div class="cmd2w"><div><h3 style="margin-top:0">Operaciones al contado</h3>${spot}<h3>Subastas y mercenarios</h3>${auc}</div><div>${mktAutoHTML()}${logBox}</div></div>`;
}
