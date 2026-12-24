/* ---------- compañías: pestaña del Mercado, cargueros en la galaxia y filiales en los sistemas (reglas en companias.js) ---------- */
let mktTab = 'mk',
  COS = null,
  NATC = null;
const COIC = {
  min: 'M2 12.500l4-7 3 4 2-3 3 6z',
  cri: 'M8 2l4 4-4 8-4-8zM4 6h8',
  gas: 'M8 2c3 4 4 5.500 4 8a4 4 0 0 1-8 0c0-2.500 1-4 4-8z',
  lab: 'M6 2.500h4M7 2.500v4l-4 7h10l-4-7v-4',
  com: 'M2 6l6-4 6 4zM4 6v6M8 6v6M12 6v6M2 13h12',
  ast: 'M8 2l3 5v4l2 3H3l2-3V7z',
};
const coEmb = (c, s = 38) =>
  `<svg class="coemb" style="--c:${c.col}" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><path class="h" d="M16 1.500l12.500 7.250v14.500L16 30.500 3.500 23.250V8.750z"/><path class="g" transform="translate(8 8)" d="${COIC[c.k]}"/></svg>`;
// cabecera del suceso de apertura: los emblemas de todas
const coArt = () =>
  `<div class="coart">${corpAll()
    .map(c => `<span style="--c:${c.col}">${coEmb(c, 54)}<b data-notr>${c.n}</b></span>`)
    .join('')}</div>`;
const coDec = (v, d = 1) => {
  const t = v.toFixed(d);
  return LANG === 'en' ? t : t.replace('.', ',');
};
const coWho = o => (o === 0 ? tr('Tú') : G.dip[o]?.met ? tr(RC(o).n) : tr('Desconocido'));
const coCol = o => (o === 0 || G.dip[o]?.met ? col(o) : '#6b7894');
function corpShow(id) {
  view = 'mkt';
  mktTab = 'co';
  if (id != null) COS = id;
  render();
}
// línea de precios sin ejes: verde si sube, roja si baja
function coSpark(h, w = 84, H = 26) {
  if (h.length < 2) return `<svg width="${w}" height="${H}" aria-hidden="true"></svg>`;
  const mn = Math.min(...h),
    mx = Math.max(...h, mn + 0.4),
    up = h[h.length - 1] >= h[Math.max(0, h.length - 8)];
  return `<svg class="cosp ${up ? 'up' : 'dn'}" width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${h.map((v, i) => ((i / (h.length - 1)) * w).toFixed(1) + ',' + (H - 3 - ((v - mn) / (mx - mn)) * (H - 6)).toFixed(1)).join(' ')}"/></svg>`;
}
const coChg = c => {
  const a = c.h[Math.max(0, c.h.length - 6)] || c.px;
  return Math.round((c.px / a - 1) * 100);
};
// reparto de las acciones, con la marca del control
const coBar = c =>
  `<div class="cobar" role="img" aria-label="${escH(tr('Reparto de las acciones'))}">${Object.keys(c.sh)
    .sort((a, b) => (b === '0') - (a === '0') || c.sh[b] - c.sh[a])
    .map(o => `<i style="width:${c.sh[o]}%;background:${coCol(+o)}"></i>`)
    .join('')}<s style="left:${CORP_CTL}%"></s></div>`;
function coRow(c) {
  const mine = corpHas(c, 0),
    g = coChg(c),
    k = corpCtl(c),
    on = COS === c.id,
    loc = corpIn(c, 0);
  return `<button class="corow${on ? ' on' : ''}" data-a="cosel" data-id="${c.id}" aria-expanded="${on}" style="--c:${c.col}">${coEmb(c)}<span class="conm"><b data-notr>${c.n}</b><small>${tr(SECT[c.k].n)}${loc ? ` · ${tr(loc === 1 ? '1 filial en tu imperio' : `${loc} filiales en tu imperio`)}` : ''}</small></span>${coSpark(c.h)}<span class="copx"><b>${coDec(c.px)}</b><small class="${g > 0 ? 'good' : g < 0 ? 'bad' : ''}">${g > 0 ? '+' : g < 0 ? '−' : ''}${Math.abs(g)} %</small></span><span class="coown">${coBar(c)}<small>${k === 0 ? `<b class="good">${tr('La controlas')}</b>` : k != null ? `<span>${dot2(k)}${tr('Manda')} ${coWho(k)}</span>` : mine ? tr(`Tienes ${mine} de ${CORP_N}`) : tr('Sin acciones tuyas')}</small></span></button>`;
}
const dot2 = o => `<span class="dot" style="background:${coCol(o)}"></span>`;
const COSTA = { ok: ['Funciona', 'good'], cor: ['Ruta cortada', 'warn'], blo: ['Bloqueada', 'bad'], emb: ['Sin suministro', 'bad'] };
const COY = { ore: 'mineral', cry: 'cristal', gas: 'gas exótico', sci: 'ciencia', cr: 'créditos', shp: 'coste de naves' };
const coY = y => (y.r === 'shp' ? `−${coDec(y.v * 100, 0)} % ${tr(COY.shp)}` : `+${coDec(y.v)} ${tr(COY[y.r])}`);
function coCard(c) {
  const mine = corpHas(c, 0),
    ctl = corpCtl(c) === 0,
    cr = G.f[0].cr,
    free = corpFree(c),
    need = CORP_CTL - mine,
    mx = corpMax(c, cr);
  const bb = (n, l) => {
    const w = corpBuyWhy(c, n);
    return `<button data-a="cobuy" data-id="${c.id}" data-n="${n}" ${w ? `disabled title="${escH(tr(w))}"` : ''}>${tr(l || `Comprar ${n}`)} <small>${n > 0 && free >= n ? `${fmt(corpCost(c, n))} ${tr('cr')}` : tr(w)}</small></button>`;
  };
  const sb = (n, l) =>
    `<button data-a="cosell" data-id="${c.id}" data-n="${n}">${tr(l || `Vender ${n}`)} <small>+${fmt(corpGain(c, n))} ${tr('cr')}</small></button>`;
  const own =
    Object.keys(c.sh)
      .map(Number)
      .sort((a, b) => c.sh[b] - c.sh[a])
      .map(o => `<span>${dot2(o)}${coWho(o)} <b>${c.sh[o]}</b></span>`)
      .join('') + `<span>${tr('A la venta')} <b>${free}</b></span>`;
  const st = c.s
    .slice()
    .sort((a, b) => (b.i === c.hq) - (a.i === c.hq) || (b.o === 0) - (a.o === 0) || b.pr - a.pr)
    .map(x => {
      const kn = sysKnown(x.i),
        q = COSTA[x.st] || COSTA.ok;
      return `<div class="cosi"><span>${dot2(x.o)}${kn ? `<button class="lnk" data-a="cogo" data-id="${x.i}" data-notr>${SY(x.i).name}</button>` : tr('Sistema sin explorar')}${x.i === c.hq ? ` <em>${tr('sede')}</em>` : ''}</span><span class="${q[1]}">${tr(q[0])}</span><span>${x.o === 0 ? coY(corpYield(c, x)) : `${coDec(x.pr)} ${tr('cr de beneficio')}`}</span></div>`;
    })
    .join('');
  const riv = rivals().filter(i => G.f[i].alive && G.dip[i].met && corpIn(c, i));
  return `<div class="cocard" style="--c:${c.col}"><div class="kv cokv"><div><small>${tr('Beneficio')}</small><b>${coDec(c.prof)} ${tr('cr/t')}</b></div><div><small>${tr('Cobras')}</small><b class="${mine ? 'good' : ''}">+${coDec(corpDiv(c, 0))} ${tr('cr/t')}</b></div><div><small>${tr('Dirige')}</small><b data-notr>${c.ceo}</b></div></div>
 <div class="coleg">${own}</div>
 <div class="acts">${bb(5)}${mine < CORP_CTL && need > 5 ? bb(need, 'Tomar el control') : bb(Math.max(10, Math.min(25, mx)))}${mine ? sb(Math.min(5, mine)) + (mine > 5 ? sb(mine, 'Vender todas') : '') : ''}${rivals()
   .filter(i => corpHas(c, i) && G.dip[i].met && G.f[i].alive)
   .map(i => {
     const w = corpAskWhy(c, i),
       n = corpAskN(c, i);
     return n < 1
       ? ''
       : `<button data-a="coask" data-id="${c.id}" data-n="${i}" ${w ? 'disabled' : ''} title="${escH(tr('Solo vende si se fía de ti, y más caro que en la bolsa.'))}">${dot2(i)}${tr(`Comprar ${n} a`)} ${coWho(i)} <small>${w ? tr(w) : `${fmt(corpAskV(c, i, n))} ${tr('cr')}`}</small></button>`;
   })
   .join('')}</div>
 ${
   ctl
     ? `<h4>${tr('Tus órdenes')}</h4><div class="acts"><button data-a="cofav" data-id="${c.id}" aria-pressed="${c.fav}">${tr('Abrir primero en mi imperio')}</button>${riv
         .map(i => {
           const w = corpWhy(c, 'cut', i),
             q = c.cut.includes(i);
           return `<button data-a="cocut" data-id="${c.id}" data-n="${i}" aria-pressed="${q}" class="${q ? 'warb' : ''}" ${w ? 'disabled' : ''} title="${escH(tr(w || (q ? 'Vuelve a servirle' : `Pierde sus filiales y hasta un ${Math.round(CORP_CUTM * 100)} % de lo que produce del sector. En paz, te cuesta 20 de su opinión.`)))}">${dot2(i)}${tr(q ? 'Restablecer a' : 'Cortar a')} ${coWho(i)}${w ? ` <small>${tr(w)}</small>` : ''}</button>`;
         })
         .join('')}</div>`
     : corpCtl(c) != null
       ? ''
       : `<p class="note">${tr(`Con ${CORP_CTL} acciones mandas: sus filiales te dan un 50 % más, eliges dónde abre y puedes cortar el suministro a un rival. Como mucho puedes controlar ${CORP_MON} compañías.`)}</p>`
 }
 <h4>${tr('Filiales')}</h4>${st}${coNat(c)}</div>`;
}
// nacionalizar: primero explica lo que cuesta y luego pide confirmación
function coNat(c) {
  if (corpCtl(c) === 0) return '';
  const L = c.s.filter(x => x.o === 0);
  if (!L.length) return '';
  const q = L.find(x => NATC === c.id + '|' + x.i);
  if (!q)
    return `<div class="acts">${L.map(x => `<button data-a="conatq" data-id="${c.id}" data-n="${x.i}">${tr('Nacionalizar')} <span data-notr>${SY(x.i).name}</span></button>`).join('')}</div>`;
  const w = natWhy(c, q.i),
    g = natLeave(c, q.i, 0).length;
  return `<div class="conat"><b>${tr('Nacionalizar')} <span data-notr>${SY(q.i).name}</span></b><p class="note">${tr('Te la quedas para siempre: rinde lo mismo y nadie podrá cortártela.')} ${tr(g === 0 ? 'Ninguna otra filial se marchará.' : g === 1 ? 'Se marchará otra filial de tu imperio.' : `Se marcharán otras ${g} filiales de tu imperio.`)} ${tr(`Durante ${NAT_T} turnos no abrirá ninguna más y el mercado te cobrará un ${Math.round((NAT_MK - 1) * 100)} % más.`)}</p><div class="acts"><button class="danger" data-a="conat" data-id="${c.id}" data-n="${q.i}" ${w ? 'disabled' : ''}>${tr('Nacionalizar')} <small>${w ? tr(w) : `${natCost(0)} ${tr('cohesión')}`}</small></button><button data-a="conatq" data-id="">${tr('Cancelar')}</button></div></div>`;
}
function natHTML() {
  const f = G.f[0],
    L = f.nat || [],
    t = (f.natT || 0) - G.turn;
  return (
    (t > 0
      ? `<p class="note warn" style="margin:10px 0 0">${tr(`Las compañías desconfían de ti: ${t} turnos sin filiales nuevas y con el mercado más caro.`)}</p>`
      : '') +
    (L.length
      ? `<h3 style="margin:14px 0 4px">${tr('Filiales nacionalizadas')}</h3>${L.map(x => `<div class="cosi"><span><button class="lnk" data-a="cogo" data-id="${x.i}" data-notr>${SY(x.i).name}</button></span><span>${tr(SECT[x.k].n)}</span><span>${coY(natYield(0, x))}</span></div>`).join('')}`
      : '')
  );
}
function corpHTML() {
  const L = corpAll();
  if (!corpOn() || !L.length)
    return `<p class="note">${tr(corpOn() ? 'La bolsa galáctica abre en unos turnos. Cuando lo haga, aquí verás las compañías y sus acciones.' : 'No disponible en esta partida.')}</p>`;
  if (COS != null && !corpId(COS)) COS = null;
  const val = L.reduce((a, c) => a + (corpHas(c, 0) ? corpGain(c, corpHas(c, 0)) : 0), 0),
    t = corpTot(0),
    fil = L.reduce((a, c) => a + corpIn(c, 0), 0),
    cut = L.filter(c => c.cut.includes(0) && corpIn(c, 0));
  return `<div class="kv cokv"><div><small>${tr('Tus acciones')}</small><b>${fmt(val)} ${tr('cr')}</b></div><div><small>${tr('Dividendos')}</small><b class="${t.div ? 'good' : ''}">+${coDec(t.div)} ${tr('cr/t')}</b></div><div><small>${tr('Filiales en tu imperio')}</small><b>${fil}</b></div></div>
 ${cut.length ? `<p class="note bad" style="margin:0 0 8px">${tr('Te han cortado el suministro')}: ${cut.map(c => `<span data-notr>${c.n}</span> (${tr(SECT[c.k].cut)})`).join(', ')}.</p>` : ''}
 <div class="colist">${L.map(c => coRow(c) + (COS === c.id ? coCard(c) : '')).join('')}</div>${natHTML()}
 <label class="codoor"><input type="checkbox" data-a="codoor" ${G.f[0].cdoor ? '' : 'checked'}><span>${tr('Dejar que abran filiales en mis sistemas')}<small>${tr('Te dan recursos, pero quien las controle podrá cortártelos.')}</small></span></label>`;
}
const mktTabs = () =>
  `<div class="tabs"><button data-a="cotab" data-k="mk" aria-pressed="${mktTab === 'mk'}">Mercado</button><button data-a="cotab" data-k="co" aria-pressed="${mktTab === 'co'}">Compañías</button>${corpOn() ? `<button data-a="cotab" data-k="pr" aria-pressed="${mktTab === 'pr'}">Préstamos</button>` : ''}</div>`;
function corpDo(d) {
  const id = d.id != null ? +d.id : null,
    n = +d.n;
  if (d.a === 'cotab') {
    mktTab = d.k;
    return true;
  }
  if (d.a === 'cosel') {
    COS = COS === id ? null : id;
    return true;
  }
  if (d.a === 'cobuy') return corpBuy(id, n);
  if (d.a === 'cosell') return corpSell(id, n);
  if (d.a === 'cofav') return corpOrder(id, 'fav');
  if (d.a === 'cocut') return corpOrder(id, 'cut', n);
  if (d.a === 'codoor') return corpDoor();
  if (d.a === 'coask') return corpAsk(id, n);
  if (d.a === 'conatq') {
    NATC = d.id === '' ? null : id + '|' + n;
    return true;
  }
  if (d.a === 'conat') {
    NATC = null;
    return corpNat(id, n);
  }
  if (d.a === 'cogo') {
    openSys(id);
    return true;
  }
  return false;
}
/* ---------- mapa ---------- */
const COP = {};
const coP2 = k => COP[k] || (COP[k] = new Path2D(COIC[k]));
function coMark(x, y, c, r, on) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(5,14,24,.94)';
  ctx.strokeStyle = c.col;
  ctx.lineWidth = on ? 2 : 1.3;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 6 + (i * Math.PI) / 3;
    ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.scale(r / 13, r / 13);
  ctx.translate(-8, -8);
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  ctx.stroke(coP2(c.k));
  ctx.restore();
}
// galaxia: cargueros que van y vienen de la sede. Las rutas y las sedes solo se marcan con la pestaña abierta
function drawCorps() {
  const L = corpAll();
  if (!L.length) return;
  const op = view === 'mkt' && mktTab === 'co',
    hi = UOPT.fx === 'alta',
    tm = hi ? performance.now() / 1000 : 0;
  if (!op && (!hi || cam.z < 0.3)) return;
  ctx.save();
  ctx.lineCap = 'round';
  for (const c of L) {
    const on = COS === c.id,
      dim = op && COS != null && !on;
    if (dim) continue;
    c.s.forEach((x, i) => {
      if (x.i === c.hq || x.st === 'blo' || x.st === 'emb') return;
      const pt = corpPath(c, x);
      if (!pt) return;
      const q = pt.map(j => (sysKnown(j) ? w2s(SY(j).x, SY(j).y) : null));
      if (op) {
        ctx.strokeStyle = c.col;
        ctx.globalAlpha = on ? 0.95 : 0.3;
        ctx.lineWidth = on ? 2.2 : 1.2;
        ctx.setLineDash(x.st === 'cor' ? [3, 6] : []);
        ctx.beginPath();
        q.forEach((a, j) => {
          if (a && j && q[j - 1]) {
            ctx.moveTo(...q[j - 1]);
            ctx.lineTo(...a);
          }
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (!hi) return;
      const n = q.length - 1,
        u = (tm / (7 * n) + corpH(c.id + '|' + x.i)) % 2,
        v = (u < 1 ? u : 2 - u) * n,
        j = Math.min(n - 1, Math.floor(v)),
        a = q[j],
        b = q[j + 1];
      if (!a || !b) return;
      const f = v - j,
        px = a[0] + (b[0] - a[0]) * f,
        py = a[1] + (b[1] - a[1]) * f,
        an = Math.atan2(b[1] - a[1], b[0] - a[0]) + (u < 1 ? 0 : Math.PI);
      ctx.globalAlpha = op ? 1 : 0.75;
      ctx.fillStyle = c.col;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(an);
      ctx.beginPath();
      ctx.moveTo(4.5, 0);
      ctx.lineTo(-3, 2.4);
      ctx.lineTo(-3, -2.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }
  ctx.restore();
  if (op) {
    const n = {};
    for (const c of L) {
      if (COS != null && COS !== c.id) continue;
      for (const x of c.s) {
        if (!sysKnown(x.i) || (COS == null && x.i !== c.hq)) continue;
        const S = SY(x.i),
          [X, Y] = w2s(S.x, S.y),
          k = (n[x.i] = (n[x.i] || 0) + 1);
        coMark(X - starPx(S) - 14 - (k - 1) * 22, Y - starPx(S) - 10, c, x.i === c.hq ? 11 : 8, COS === c.id);
      }
    }
  }
}
// sistema: cada filial es una plataforma cerca del límite, con el emblema de su compañía
// las nacionalizadas se dibujan igual, con el color de su dueño
const coIn = sid => [
  ...corpAll().filter(c => c.s.some(x => x.i === sid)),
  ...G.f.flatMap(f =>
    (f.nat || [])
      .filter(x => x.i === sid)
      .map((x, j) => ({
        id: `n${f.id}-${j}`,
        k: x.k,
        col: coCol(f.id),
        n: tr('Nacionalizada'),
        nat: x,
        s: [{ i: sid, o: f.id, st: 'ok' }],
        hq: null,
      })),
  ),
];
// ángulo de cada una: el hueco más libre de salidas, planetas y de las que ya están colocadas
let coAK = '',
  coA = [];
function coPos(S, c) {
  const L = coIn(S.id),
    k = (G.opt.seed || '') + '|' + S.id + '|' + L.map(q => q.id) + '|' + sysKnown(S.id);
  if (k !== coAK) {
    coAK = k;
    const R = 0.8 * RJ,
      pt = a => ({ x: S.x + Math.cos(a) * R, y: S.y + Math.sin(a) * R }),
      ob = [...jumpList(S.id).map(j => j.pt), ...S.pl.map(i => P(i))],
      a0 = corpH(k) * 6.283;
    coA = [];
    for (const q of L) {
      let b = 0,
        bv = -1;
      for (let i = 0; i < 36; i++) {
        const a = a0 + (i * Math.PI) / 18,
          z = pt(a),
          v = Math.min(1e9, ...ob.map(o => dst(o, z)), ...coA.map(o => dst(o, z) * 0.8));
        if (v > bv) {
          bv = v;
          b = a;
        }
      }
      coA.push(pt(b));
    }
  }
  return coA[L.findIndex(q => q.id === c.id)] || S;
}
function drawCorpSys(S) {
  if (!corpOn() || !sysKnown(S.id)) return;
  for (const c of coIn(S.id)) {
    const x = c.s.find(q => q.i === S.id),
      q = coPos(S, c),
      [X, Y] = w2s(q.x, q.y),
      h = hov && hov.k === 'corp' && hov.id === c.id,
      off = x.st === 'blo' || x.st === 'emb';
    ctx.save();
    ctx.globalAlpha = off ? 0.5 : 1;
    coMark(X, Y, c, h ? 17 : 15, h);
    if (x.i === c.hq) {
      ctx.strokeStyle = rgba(c.col, 0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(X, Y, 21, 0, 7);
      ctx.stroke();
    }
    ctx.restore();
    ctx.font = '600 11px "IBM Plex Sans",sans-serif';
    ctx.textAlign = 'center';
    label(c.n, X, Y + 34, off ? '#ff8f7d' : h ? '#fff' : c.col);
  }
}
function corpHit(sx, sy) {
  if (!corpOn() || SYSM == null) return null;
  const S = SY(SYSM);
  if (!sysKnown(S.id)) return null;
  for (const c of coIn(S.id)) {
    const q = coPos(S, c),
      [X, Y] = w2s(q.x, q.y);
    if (Math.hypot(X - sx, Y - sy) < 20) return { k: 'corp', id: c.id };
  }
  return null;
}
function corpTip(h) {
  const N = coIn(SYSM).find(q => q.nat && q.id === h.id);
  if (N)
    return `<b>${tr(SECT[N.k].n)}</b><br><span style="color:var(--dim)">${N.n} · ${coWho(N.s[0].o)}${N.s[0].o === 0 ? ' · ' + coY(natYield(0, N.nat)) : ''}</span>`;
  const c = corpId(h.id),
    x = c && c.s.find(q => q.i === SYSM);
  if (!x) return '';
  const q = COSTA[x.st] || COSTA.ok;
  return `<b data-notr>${c.n}</b><br><span style="color:var(--dim)">${tr(SECT[c.k].n)}${x.i === c.hq ? ' · ' + tr('sede') : ''} · <span class="${q[1]}">${tr(q[0])}</span> · ${x.o === 0 ? coY(corpYield(c, x)) : `${coDec(x.pr)} ${tr('cr de beneficio')}`}</span>`;
}
