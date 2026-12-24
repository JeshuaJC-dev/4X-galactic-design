/* ---------- situaciones con barra: tarjetas del Diario, aviso y marcas en el mapa (reglas en situaciones.js) ---------- */
let sitAim = false;
const sitArt = (k, cls = '') =>
  `<div class="evban pre ${cls}" style="--c:${MIDC[k].col}"><img src="${ART[MIDC[k].img] || ''}" alt=""></div>`;
const sitBar = (v, c, mk = []) =>
  `<div class="sbar" style="--c:${c}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v)}"><i style="width:${Math.max(0, Math.min(100, v)).toFixed(1)}%"></i>${mk.map(m => `<s style="left:${m}%"></s>`).join('')}</div>`;
// «+4 por turno · quedan 9 t»
function sitRate(x) {
  if (x.nx) return tr(`más máquinas en ${x.nx} t`);
  if (x.r == null) return '';
  const r = Math.round(x.r * 10) / 10,
    up = r > 0,
    n = up ? Math.ceil((100 - x.v) / r) : r < 0 ? Math.ceil(x.v / -r) : 0;
  if (!r) return tr('estable');
  return `<span class="${x.bad == null ? 'good' : up ? 'bad' : 'good'}">${up ? '+' : '−'}${String(Math.abs(r)).replace('.', LANG === 'en' ? '.' : ',')} ${tr('por turno')}</span> · ${tr(up ? `llega a 100 en ${n} t` : `se resuelve en ${n} t`)}`;
}
const sitBtn = (a, l, cost, why, x = '') =>
  `<button data-a="${a}" ${x} ${why ? `disabled title="${escH(tr(why))}"` : ''}><span>${tr(l)}</span><small>${tr(why || cost)}</small></button>`;
function sitActs(x) {
  const [k, id] = x.id.split(':');
  if (k === 'mid') {
    const m = G.mid,
      C = midC(),
      W = midWhy,
      n = midPayN(),
      l = midAimL();
    return (
      sitBtn('sitmid', C.pay.l, `${C.pay.r === 'cr' ? `${n} créditos` : `${n} de mineral`} · ${MID_PAY} t`, W('pay'), 'data-k="pay"') +
      sitBtn('sitmid', 'Pedir un frente común', '40 de cohesión', W('coal'), 'data-k="coal"') +
      sitBtn('sitmid', C.under.l, `${C.under.cr} créditos`, W('under'), 'data-k="under"') +
      sitBtn('sitaim', C.aim.l, `${C.aim.cr} créditos`, W('aim'), `aria-expanded="${sitAim}"`) +
      (sitAim && !W('aim')
        ? `<div class="sitaim"><p class="note">${tr('Elige a quién enviarla. Hay un 35 % de que te descubran: 25 menos de su opinión y 6 menos de la de todos.')}</p>${l.map(i => `<button data-a="sitmid" data-k="aim" data-n="${i}">${dot(i)}${emp(i)}</button>`).join('')}</div>`
        : '')
    );
  }
  if (k === 'reb') {
    const p = P(+id);
    return (
      sitBtn('sitreb', 'Hacer concesiones', `${REB_CR} créditos · −25`, rbWhy(p, 'conc'), `data-id="${id}" data-k="conc"`) +
      sitBtn('sitreb', 'Bajar impuestos al 5 %', 'Mejora la estabilidad', rbWhy(p, 'tax'), `data-id="${id}" data-k="tax"`) +
      sitBtn('sitreb', 'Enviar tropas a la calle', '−45 · −6 % de población', rbWhy(p, 'rep'), `data-id="${id}" data-k="rep"`)
    );
  }
  if (k === 'deu') {
    const ln = G.f[0].loan;
    return (
      sitBtn('sitloan', 'Pedir un préstamo', `+${LOAN.cr} · devuelves ${LOAN.n} × ${LOAN.t} t`, ln ? `Ya debes ${ln.n} × ${ln.t} t` : '') +
      sitBtn('sitgo', 'Vender en el mercado', 'Mineral y cristal', '', 'data-k="mkt"') +
      sitBtn('sitgo', 'Revisar las flotas', `Mantenimiento: ${Math.round(upkeep(0))} por turno`, '', 'data-k="flt"')
    );
  }
  if (k === 'con') {
    const d = G.dip[+id];
    return (
      sitBtn('sitcon', 'Enviar lingüistas', '40 créditos · +25', ctWhy(+id), `data-id="${id}" data-k="go"`) +
      sitBtn(
        'sitcon',
        d.cm === 'obs' ? 'Saludar abiertamente' : 'Observar en silencio',
        d.cm === 'obs' ? 'Más rápido' : 'Más lento · 15 t de espionaje',
        '',
        `data-id="${id}" data-k="mode"`,
      )
    );
  }
  return sitBtn('sitgo', 'Negociar la paz', 'Diplomacia', '', 'data-k="dip"');
}
function sitCard(x) {
  if (x.mg) return megCard(P(x.p), true);
  const mid = x.id === 'mid',
    m = G.mid,
    p = x.p != null ? P(x.p) : null;
  let info = '';
  if (mid) {
    const t = midTruce(),
      c = [];
    if (t) c.push(`<span class="good">${tr(`Tregua contigo: ${t} t`)}</span>`);
    if (m.coal && m.coal.t > G.turn)
      c.push(
        `<span style="color:var(--ac)">${tr('Frente común')}: ${m.coal.m
          .filter(i => G.f[i].alive)
          .map(i => `${dot(i)}${G.dip[i].met ? tr(emp(i)) : tr('Desconocido')}`)
          .join(' ')}</span>`,
      );
    if (midAim() != null) c.push(`<span>${tr('Apunta a')} ${dot(m.aim.o)}${tr(emp(m.aim.o))} (${m.aim.t - G.turn} t)</span>`);
    if (m.k === 'maq') {
      const h = maqSys().size;
      c.push(`<span>${tr(`Sistemas tomados: ${h} de ${maqNeed()}`)}</span>`);
    } else c.push(`<span>${tr(`Corsarios en activo: ${G.ships.filter(s => s.type === 'pir').length}`)}</span>`);
    info = `<p class="stinf">${c.join('')}</p>${m.u ? `<div class="stsub"><span>${tr(m.k === 'cau' ? 'Capitanes sobornados' : 'Mecanismo descifrado')}</span>${sitBar(m.u, '#7be08f', [20, 40, 60, 80])}<b>${m.u} %</b></div>` : ''}`;
  }
  return `<article class="sitc${mid ? ' big' : ''}" style="--c:${x.c}" data-sit="${x.id}">${mid ? sitArt(m.k) : ''}<div class="sth"><b>${tr(x.n)}</b>${p ? `<button data-p="${p.id}">${tr(`Ver ${p.name}`)}</button>` : ''}</div>
 <p class="stl"><span>${x.b ? tr(x.b) + ' · ' : ''}<b>${Math.round(x.v)} %</b></span><span>${sitRate(x)}</span></p>${sitBar(x.v, x.c, x.id === 'deu' ? [40] : x.id.startsWith('reb') ? [50] : [])}
 <p class="note">${x.why ? (x.why.length ? `${tr('Causas')}: ${x.why.map(tr).join(', ')}. ` : '') : tr(x.d) + ' '}${tr(x.e)}</p>${info}<div class="sita">${sitActs(x)}</div></article>`;
}
const sitHTML = () => situations().map(sitCard).join('');
// aviso único en pantalla: lo más urgente y cuántas más hay
function sitAlert() {
  const l = situations().filter(x => x.id === 'mid' || x.bad);
  if (!l.length) return null;
  const x = l[0];
  return {
    k: 'sit',
    t: `<span class="alsit" style="--c:${x.c}"><span>${tr(x.n)}${l.length > 1 ? ` <i>+${l.length - 1}</i>` : ''}</span>${sitBar(x.v, x.c)}</span>`,
    c: x.v >= 60 ? 'b' : 'r',
    i: 'warn',
    list: l.map(z => z.id),
  };
}
function sitDo(d) {
  const k = d.k;
  if (d.a === 'sitaim') {
    sitAim = !sitAim;
    return true;
  }
  if (d.a === 'sitmid') {
    const ok = midAct(k, d.n);
    if (ok) sitAim = false;
    if (ok && G.events.length) setTimeout(showEvent, 0);
    return ok;
  }
  if (d.a === 'sitreb') return rbAct(P(+d.id), k);
  if (d.a === 'sitloan') return takeLoan();
  if (d.a === 'sitcon') return ctAct(+d.id, k);
  if (d.a === 'sitgo') {
    view = k;
    if (k === 'log') logTab = 'sit';
    return true;
  }
  return false;
}
/* mapa: sistema de la nave principal y sistemas que ya han tomado las máquinas */
const sitTag = sid => {
  if (!midOn()) return null;
  const s = midShip();
  return s && s.at != null && P(s.at).sys === sid ? [G.mid.k === 'cau' ? G.mid.n : 'Gran Reloj', midC().col] : null;
};
let maqT = -1,
  maqS = new Set();
const maqHeld = sid => {
  if (!midIs('maq')) return false;
  if (maqT !== G.turn) {
    maqT = G.turn;
    maqS = maqSys();
  }
  return maqS.has(sid);
};
// anillo dentado, como una rueda de reloj
function maqRing(x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  if (UOPT.fx === 'alta') ctx.rotate((performance.now() / 9000) % 6.283);
  ctx.strokeStyle = rgba(MIDC.maq.col, 0.85);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, 7);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.setLineDash([r * 0.18, r * 0.3435]);
  ctx.beginPath();
  ctx.arc(0, 0, r + 3, 0, 7);
  ctx.stroke();
  ctx.restore();
}
let sitI = null,
  sitK = '';
// la nave principal se dibuja detrás de su planeta en el mapa del sistema
function drawSitShip() {
  if (!midOn() || SYSM == null) return;
  const s = midShip();
  if (!s || s.at == null) return;
  const p = P(s.at);
  if (p.sys !== SYSM) return;
  const C = midC();
  if (sitK !== C.img) {
    sitK = C.img;
    sitI = new Image();
    sitI.onload = () => draw();
    sitI.src = ART[C.img] || '';
  }
  const S = SY(SYSM),
    d = Math.hypot(p.x - S.x, p.y - S.y) || 1,
    k = Math.max(d + RJ * 0.42, RJ * 0.8) / d,
    [x, y] = w2s(S.x + (p.x - S.x) * k, S.y + (p.y - S.y) * k),
    z = RJ * cam.z * 0.8,
    g = ctx.createRadialGradient(x, y, 0, x, y, z * 0.7);
  g.addColorStop(0, rgba(C.col, 0.16));
  g.addColorStop(1, rgba(C.col, 0));
  ctx.fillStyle = g;
  ctx.fillRect(x - z, y - z, z * 2, z * 2);
  if (sitI.complete && sitI.naturalWidth) {
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sitI, x - z / 2, y - z / 2, z, z);
  }
  ctx.font = '600 11px "IBM Plex Sans",sans-serif';
  ctx.textAlign = 'center';
  label(G.mid.k === 'cau' ? G.mid.n : 'Gran Reloj', x, G.mid.k === 'cau' ? y - z * 0.33 : y + z / 2 + 12, C.col);
}
