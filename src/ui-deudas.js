/* ---------- préstamos: pestaña del Mercado (reglas en deudas.js) ---------- */
let PRK = 2,
  PRX = null;
const prMeter = x =>
  `<div class="meter"><i style="width:${Math.round((1 - x.left / DEB_T) * 100)}%;background:${x.l === 0 ? 'var(--ok)' : 'var(--warn)'}"></i></div>`;
function prLoan(x) {
  const me = x.l === 0,
    i = me ? x.b : x.l,
    ask = PRX === x.id,
    n = me ? 0 : debPayN(x);
  return `<div class="dbow ${me ? 'in' : 'out'}"><div class="dbh"><b>${dot2(i)}${coWho(i)}</b><span class="${me ? 'good' : 'warn'}">${tr(me ? 'Te debe' : 'Le debes')} ${fmt(debLeft(x))} ${tr('cr')}</span></div>${prMeter(x)}<small>${me ? '+' : '−'}${x.n} ${tr('cr/t')} · ${tr(x.left === 1 ? 'Queda 1 turno' : `Quedan ${x.left} turnos`)}${x.miss ? ` · <span class="bad">${tr(`${x.miss} de ${DEB_MISS} cuotas sin pagar`)}</span>` : ''}</small>
 ${me ? '' : ask ? `<p class="note">${tr(`Se quedará tus acciones o, si no bastan, parte de tu mineral. Perderás 30 de su opinión y nadie te prestará en ${DEB_BAN} turnos.`)}</p><div class="acts"><button class="danger" data-a="prstop" data-id="${x.id}">${tr('Confirmar el impago')}</button><button data-a="prask" data-id="">${tr('Cancelar')}</button></div>` : `<div class="acts"><button data-a="prpay" data-id="${x.id}" ${G.f[0].cr >= n ? '' : 'disabled'}>${tr('Saldar ahora')} <small>${fmt(n)} ${tr('cr')}</small></button><button data-a="prask" data-id="${x.id}">${tr('Dejar de pagar')}</button></div>`}</div>`;
}
function loanHTML() {
  if (!corpOn()) return `<p class="note">${tr('No disponible en esta partida.')}</p>`;
  const L = debL(),
    sum = me => L.reduce((a, x) => a + ((me ? x.l : x.b) === 0 ? debLeft(x) : 0), 0),
    net = debCr(0),
    ban = (G.f[0].credT || 0) - G.turn,
    R = rivals().filter(i => G.f[i].alive && G.dip[i].met),
    C = conL().filter(x => x.l === 0 || x.b === 0);
  const bt = (i, me) => {
    const a = me ? debSize(i, PRK) : debOffer(i, PRK),
      w = me ? debWhy(0, i, a) : debWhy(i, 0, a);
    return `<button data-a="${me ? 'prlend' : 'prtake'}" data-id="${i}" data-n="${a}" ${w ? 'disabled' : ''}><span>${tr(me ? 'Prestarle' : 'Pedirle')} ${fmt(a)} ${tr('cr')}</span><small>${w ? tr(w) : `${me ? '+' : '−'}${debQ(a)} ${tr('cr/t')} · ${tr(`${DEB_T} turnos`)}`}</small></button>`;
  };
  return `<div class="kv cokv"><div><small>${tr('Te deben')}</small><b>${fmt(sum(true))} ${tr('cr')}</b></div><div><small>${tr('Debes')}</small><b>${fmt(sum(false))} ${tr('cr')}</b></div><div><small>${tr('Cada turno')}</small><b class="${net < 0 ? 'bad' : net ? 'good' : ''}">${net > 0 ? '+' : net < 0 ? '−' : ''}${Math.abs(net)} ${tr('cr')}</b></div></div>
 ${ban > 0 ? `<p class="note bad" style="margin:0 0 8px">${tr(`Nadie te prestará dinero durante ${ban} turnos: dejaste una deuda sin pagar.`)}</p>` : ''}
 ${L.length ? `<div class="colist">${L.map(prLoan).join('')}</div>` : ''}
 ${C.map(x => {
   const me = x.l === 0,
     i = me ? x.b : x.l;
   return `<p class="note ${me ? 'good' : 'bad'}" style="margin:8px 0 0">${dot2(i)}<b>${coWho(i)}</b>: ${tr(me ? `te entrega el ${Math.round(CON_P * 100)} % de su mineral y su cristal durante ${x.t - G.turn} turnos.` : `se lleva el ${Math.round(CON_P * 100)} % de tu mineral y tu cristal durante ${x.t - G.turn} turnos.`)}</p>`;
 }).join('')}
 <div class="dbt"><h3>${tr('Imperios')}</h3><div class="tabs"><button data-a="prsize" data-n="2" aria-pressed="${PRK === 2}">${tr('Préstamo pequeño')}</button><button data-a="prsize" data-n="4" aria-pressed="${PRK === 4}">${tr('Préstamo grande')}</button></div></div>
 ${
   R.length
     ? R.map(i => {
         const op = Math.round(G.dip[i].op);
         return `<div class="dbow"><div class="dbh"><b>${dot2(i)}${coWho(i)}</b><span class="${op >= 10 ? 'good' : op < -20 ? 'bad' : ''}">${tr(opTxt(op))} ${op > 0 ? '+' : op < 0 ? '−' : ''}${Math.abs(op)}</span></div><div class="dbb">${bt(i, true)}${bt(i, false)}</div></div>`;
       }).join('')
     : `<p class="note">${tr('Todavía no conoces a nadie a quien prestar o pedir dinero.')}</p>`
 }
 <p class="note">${tr(`Se devuelve un ${Math.round((DEB_I - 1) * 100)} % más de lo prestado. Si alguien no te paga, podrás quedarte con sus acciones, explotar sus minas o exigirle vasallaje. La guerra rompe el trato.`)}</p>`;
}
function loanDo(d) {
  const id = +d.id,
    n = +d.n;
  if (d.a === 'prgo') {
    view = 'mkt';
    mktTab = 'pr';
    return true;
  }
  if (d.a === 'prsize') {
    PRK = n;
    return true;
  }
  if (d.a === 'prask') {
    PRX = d.id === '' ? null : id;
    return true;
  }
  if (d.a === 'prlend') return debLend(id, n);
  if (d.a === 'prtake') return debAsk(id, n);
  if (d.a === 'prpay') return debPay(id);
  if (d.a === 'prstop') {
    PRX = null;
    return debStop(id);
  }
  return false;
}
