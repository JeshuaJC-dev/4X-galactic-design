// botón para reclamar el sistema enemigo más cercano
function claimBtn(i, pid) {
  const d = G.dip[i],
    tg = pid != null ? claimable(i).find(p => p.id === pid) : claimable(i)[0],
    n = (d.clms || []).length,
    c = claimCost(i);
  if (!tg || n >= CLAIM_MAX) return '';
  return `<button data-a="dclaim" data-id="${i}" ${(G.f[0].coh || 0) >= c ? '' : 'disabled'} ${pid != null ? `data-k="${pid}"` : ''} title="Una reclamación es motivo de guerra y permite exigir ese sistema en la paz. Máximo 4 por imperio.">Reclamar ${tg.name} <small>${c} coh</small></button>`;
}
// motivos para declarar la guerra
function cbHTML(i) {
  return `</div><div class="cbs"><h4>${tr('Elige el motivo de la guerra')}</h4>${(fd => (fd && fd.laws.guerra !== 'lib' ? (f => `<p class="note fdw"><b class="${f.ok ? 'good' : 'bad'}">${tr(f.ok ? 'Tu federación votaría a favor' : 'Tu federación votaría en contra')}</b> ${fedDots(fd, f.v)} ${fd.lead === 0 ? '' : `· ${FED_PROP} ${tr('cohesión')}`}</p>`)(fedVt(fd, 'war', i)) : ''))(fedOf(0))}${
    fedOf(i)
      ? `<p class="note bad fdw">${tr('Entrarán en guerra contigo')}: <span data-notr>${fedOf(i)
          .m.map(o => tr(RC(o).emp))
          .join(', ')}</span></p>`
      : ''
  }${Object.entries(CB)
    .filter(([k]) => k !== 'def')
    .map(([k, c]) => {
      const ok = canCB(i, k),
        fx = [`${c.op} ${tr('opinión de los demás')}`];
      if (c.coh) fx.push(`${c.coh} ${tr('cohesión')}`);
      if (c.wx) fx.push(`+${c.wx} ${tr('desgaste')}`);
      if (c.m !== 1) fx.push(`${tr('desgaste')} ×${c.m}`);
      return `<button data-a="dwarcb" data-id="${i}" data-k="${k}" class="${k === 'sin' ? 'danger' : ''}" ${ok ? '' : 'disabled'}><b>${tr(c.n)}</b><small>${tr(c.d)}</small><small>${ok ? fx.join(' · ') : tr({ rec: 'Antes reclama uno de sus sistemas', ame: 'No reclaman nada tuyo', lib: 'No oprimen a tu especie', ide: 'Vuestras convicciones no chocan', sub: 'Necesitas ser claramente más fuerte y 40 de cohesión' }[k] || '')}</small></button>`;
    })
    .join('')}</div><div class="acts">`;
}
const wxBar = (n, v) =>
  `<div class="ml"><span>${n}</span><span class="${v >= 70 ? 'bad' : ''}">${Math.round(v)} %</span></div><div class="meter"><i style="width:${Math.min(100, v)}%;background:${v >= 70 ? 'var(--bad)' : v >= 40 ? 'var(--warn)' : 'var(--ok)'}"></i></div>`;
const pzOf = i => PZ[i] || (PZ[i] = { base: occBy(0, i).length >= occBy(i, 0).length ? 'quo' : 'bla', ask: [], rep: '', vas: false });
// marcador, desgaste y negociación de la paz con un imperio en guerra
function warHTML(i, wait) {
  const w = warOf(i),
    s = warScore(i),
    me = occBy(0, i),
    he = occBy(i, 0),
    nm = l => l.map(p => p.name).join(', '),
    t = pzOf(i);
  t.ask = t.ask.filter(id => askable(i).some(p => p.id === id));
  const will = peaceWill(i),
    cost = peaceCost(i, t),
    why = peaceWhy(i, t),
    B = (k, on, l, sm, dis) =>
      `<button data-a="pz" data-id="${i}" data-k="${k}" aria-pressed="${!!on}" ${dis ? 'disabled' : ''}>${l}${sm ? `<small>${sm}</small>` : ''}</button>`;
  return `<div class="warx"><div class="ml"><span>${tr('Marcador de la guerra')}</span><b class="${s > 0 ? 'good' : s < 0 ? 'bad' : ''}">${s > 0 ? '+' : ''}${s}</b></div><div class="opbar"><i style="left:${(s + 100) / 2}%"></i></div>
 <p class="note">${tr(w.by === 0 ? 'La declaraste tú' : 'La declararon ellos')} · ${tr('Motivo')}: <b>${tr(CB[w.cb].n)}</b> · ${G.turn - w.t} ${tr('turnos')}</p>
 <div class="cmd2">${`<div>${wxBar(tr('Tu desgaste'), G.f[0].wx || 0)}</div><div>${wxBar(tr('Su desgaste'), G.f[i].wx || 0)}</div>`}</div>
 ${me.length ? `<p class="note good">${tr('Ocupas')}: <b data-notr>${nm(me)}</b></p>` : ''}${he.length ? `<p class="note bad">${tr('Te ocupan')}: <b data-notr>${nm(he)}</b></p>` : ''}
 <h4>${tr('Condiciones de paz')}</h4><div class="pzo">${B('quo', t.base === 'quo' && !t.vas, tr('Fronteras actuales'), tr('Cada uno conserva lo que ocupa'))}${B('bla', t.base === 'bla' && !t.vas, tr('Paz blanca'), tr('Se devuelve todo lo ocupado'))}${B('vas', t.vas, tr('Vasallaje'), tr('Pasan a ser tu estado vasallo'))}
 ${
   t.vas
     ? ''
     : askable(i)
         .map(p => B('a' + p.id, t.ask.includes(p.id), `<b>${tr('Exigir')} <span data-notr>${p.name}</span></b>`, tr('Sistema reclamado')))
         .join('')
 }
 ${B('win', t.rep === 'win', tr('Cobrar reparaciones'), `+${peaceRepCr(i)} cr · +12 ${tr('cristal')}`)}${B('pay', t.rep === 'pay', tr('Pagar indemnización'), `−${peaceRepCr(i)} cr`, G.f[0].cr < peaceRepCr(i))}</div>
 <div class="pzr"><div><div class="ml"><span>${tr('Disposición a firmar')}</span><b class="${why ? 'bad' : 'good'}">${will} / ${cost}</b></div><div class="meter"><i style="width:${Math.max(0, Math.min(100, (100 * will) / Math.max(1, cost)))}%;background:${why ? 'var(--bad)' : 'var(--ok)'}"></i></div><small class="${why ? 'bad' : 'good'}">${tr(why ? 'Se negarían' : 'Aceptarían')}${why ? ': ' + tr(why) : ''}</small></div><button data-a="pzsign" data-id="${i}" class="pri" ${wait ? 'disabled' : ''}>${tr('Proponer la paz')}</button></div></div>`;
}
/* federaciones: la tuya (nivel, miembros, leyes y flota) o fundar una, y las de los demás */
let FEDK = 'uni',
  fedOut = 0,
  fedOpen = null;
const FED_IC = { uni: 'xen', mar: 'atk', com: 'trade', sci: 'mat' },
  FED_BL = {
    coh: 'cohesión',
    stab: 'estabilidad',
    atk: 'ataque de naves',
    ship: 'coste de naves',
    cr: 'ingresos de planetas',
    sci: 'ciencia',
  };
const fedFx = (t, l) =>
  Object.entries(FEDT[t].b)
    .map(
      ([k, v]) =>
        `${k === 'ship' ? '−' : '+'}${Math.round(v * l * (k === 'stab' ? 1 : 1000)) / (k === 'stab' ? 1 : 10)}${k === 'stab' ? '' : ' %'} ${tr(FED_BL[k])}`,
    )
    .join(' · ');
const fedEmb = t =>
  `<span class="fde" style="--pc:${FEDT[t].col}">${polEmb(FED_IC[t], true).replace(/--pc:[^"]*/, '--pc:' + FEDT[t].col)}</span>`;
const fedVt = (fd, k, arg) => {
  const v = fedVotes(fd, k, arg, 0),
    r = fedTally(fd, v);
  return { v, r, ok: r.ok };
};
const fedDots = (fd, v) =>
  `<span class="fdv" data-notr>${fd.m
    .map(o => {
      const x = v.votes[o] || 'abs';
      return `<i class="${x}" title="${o === 0 ? tr('Tú') : tr(RC(o).emp)}: ${tr({ yes: 'A favor', no: 'En contra', abs: 'Se abstienen' }[x])}" style="--c:${col(o)}">${x === 'yes' ? '✓' : x === 'no' ? '✕' : '–'}</i>`;
    })
    .join('')}</span>`;
function fedBtn(fd, a, k, arg, txt, sub, cls = '') {
  const f = fedVt(fd, k, arg),
    coh = fd.lead === 0 ? 0 : FED_PROP,
    no = (G.f[0].coh || 0) < coh || (k === 'law' && (fd.lawT || 0) > G.turn);
  return `<button data-a="${a}" data-id="${fd.id}" data-k="${arg}" class="${cls}" ${no ? 'disabled' : ''} title="${tr(f.ok ? 'Se aprobaría' : 'Se rechazaría')}${coh ? ` · ${coh} ${tr('cohesión')}` : ''}"><b>${txt}</b>${sub ? `<small>${sub}</small>` : ''}<span class="fdr ${f.ok ? 'good' : 'bad'}">${fedDots(fd, f.v)}${tr(f.ok ? 'Se aprobaría' : 'Se rechazaría')}</span></button>`;
}
function fedCard(fd) {
  const mine = fd.m.includes(0),
    why = fedAskWhy(fd),
    kn = fd.m.filter(o => o === 0 || G.dip[o]?.met),
    w = fd.m.some(o => atWar(o, 0)),
    r = mine ? null : fedWant(fd);
  return `<div class="tech fdc${w ? ' warb' : ''}" style="--pc:${FEDT[fd.t].col}"><div class="fdh">${fedEmb(fd.t)}<div><b data-notr>${fedName(fd)}</b><small>${tr('Nivel')} ${fd.lv} · ${tr('Unidad')} ${Math.round(fd.uni)}</small></div></div>
 <div class="fdm">${fd.m.map(o => (kn.includes(o) ? `<span style="--c:${col(o)}">${dot(o)}<span data-notr>${tr(RC(o).emp)}</span>${fd.lead === o ? `<small>★ ${tr('preside')}</small>` : ''}</span>` : `<span>${tr('Desconocido')}</span>`)).join('')}</div>
 ${w ? `<p class="note bad">${tr('Estás en guerra con este bloque.')}</p>` : ''}${fedOf(0) ? '' : `<div class="acts"><button data-a="fedask" data-id="${fd.id}" ${why ? 'disabled' : ''} class="${!why && r.ok ? 'pri' : ''}">${tr('Pedir la entrada')} <small>${why ? tr(why) : tr(r.ok ? '· aceptarían' : '· se negarían')}</small></button></div>`}</div>`;
}
function fedHTML() {
  const fd = fedOf(0),
    others = (G.feds || []).filter(f => f !== fd && fedKnown(f)),
    oth = others.length ? `<h3>${tr('Otras federaciones')}</h3>${others.map(fedCard).join('')}` : '';
  if (!fd) {
    const cand = rivals().filter(i => G.f[i].alive && G.dip[i].met);
    return `<p class="sub">${tr('Un bloque de imperios con leyes propias: alianza entre todos, ventajas que crecen con el tiempo y una flota común. A cambio, la guerra ya no la decides solo.')}</p>
  <h3>${tr('Elige qué tipo quieres fundar')}</h3><div class="fdt">${Object.entries(FEDT)
    .map(
      ([k, t]) =>
        `<button data-a="fedtype" data-k="${k}" aria-pressed="${FEDK === k}" style="--pc:${t.col}">${fedEmb(k)}<b>${tr(t.n)}</b><small>${tr(t.d)}</small><small class="good">${fedFx(k, 1)}<br>${tr('Nivel')} 5: ${fedFx(k, 5)}</small></button>`,
    )
    .join('')}</div>
  <h3>${tr('Con quién')}</h3>${
    cand.length
      ? `<div class="fdl">${cand
          .map(i => {
            const w = fedWhy(i),
              no = w || (G.f[0].coh || 0) < FED_COH;
            return `<div class="fdp">${leadPort(i, 44)}<div><b data-notr style="color:${col(i)}">${tr(RC(i).emp)}</b><small>${tr('Opinión sobre ti')}: <b class="${G.dip[i].op >= FED_OP ? 'good' : 'bad'}">${Math.round(G.dip[i].op)}</b> / ${FED_OP}${w ? ` · <span class="bad">${tr(w)}</span>` : ''}</small></div><button data-a="fedfound" data-id="${i}" class="${no ? '' : 'pri'}" ${no ? 'disabled' : ''}>${tr('Fundar')} <small>${FED_COH} ${tr('cohesión')}</small></button></div>`;
          })
          .join('')}</div>`
      : `<p class="note">${tr('Aún no conoces a ningún imperio.')}</p>`
  }${oth}`;
  }
  const t = FEDT[fd.t],
    nx = FED_XP[fd.lv],
    pv = FED_XP[fd.lv - 1],
    un = fedUni(fd),
    du = Object.values(un).reduce((a, b) => a + b, 0.2),
    fl = fedFleet(fd),
    sh = fedShip(fd),
    mx = FED_FLEET(fd.lv),
    lead = fd.lead === 0;
  const cand =
    fd.m.length < fedMax()
      ? rivals().filter(i => G.f[i].alive && G.dip[i].met && !isVas(i) && !fedOf(i) && !fd.m.some(o => atWar(o, i)))
      : [];
  let h = `<div class="fdhero" style="--pc:${t.col}">${fedEmb(fd.t)}<div><b class="fdn" data-notr>${fedName(fd)}</b><small>${tr(t.d)}</small><div class="good">${fedFx(fd.t, fd.lv)}</div></div></div>
 <div class="fdlv" style="--pc:${t.col}">${[1, 2, 3, 4, 5].map(l => `<div class="${fd.lv >= l ? 'on' : ''}" title="${tr('Nivel')} ${l}: ${fedFx(fd.t, l)}${l >= 2 ? ` · ${tr('Flota común')}: ${FED_FLEET(l)}` : ''}"><i style="width:${fd.lv > l ? 100 : fd.lv === l ? (nx ? Math.min(100, ((fd.xp - pv) / (nx - pv)) * 100) : 100) : 0}%"></i><span>${l}</span></div>`).join('')}</div>
 <div class="kv"><div><small>${tr('Unidad')}</small><b class="${fd.uni < 25 ? 'bad' : fd.uni >= 60 ? 'good' : ''}">${Math.round(fd.uni)} <small>(${du >= 0 ? '+' : '−'}${Math.abs(du).toFixed(1)}/t)</small></b></div><div><small>${tr('Presidencia')}</small><b data-notr>${lead ? tr('Tú') : tr(RC(fd.lead).emp)} <small>· ${tr('relevo en')} ${Math.max(0, fd.next - G.turn)} t</small></b></div></div>
 <p class="note">${tr('La unidad sube si los miembros se aprecian o comparten enemigo. Cuanto mayor es, antes sube de nivel; si cae a cero, alguien se marcha.')}</p>
 ${fd.last ? `<p class="note fdlast"><b class="${fd.last.ok ? 'good' : 'bad'}">${tr(fd.last.ok ? 'Aprobado' : 'Rechazado')}</b> <span data-notr>${fedVoteTxt(fd.last)}</span> · ${tr('turno')} ${fd.last.t} ${fedDots(fd, fd.last)}</p>` : ''}
 <h3>${tr('Miembros')} · ${fd.m.length} / ${fedMax()}</h3><div class="fdl">${fd.m.map(o => `<div class="fdp${fd.lead === o ? ' lead' : ''}">${o ? leadPort(o, 44) : portrait(G.f[o].race, 44)}<div><b data-notr style="color:${col(o)}">${o === 0 ? tr('Tú') : tr(RC(o).emp)}${fd.lead === o ? ` ★` : ''}</b><small>${o === 0 ? tr('Tu imperio') : `${tr('Opinión sobre ti')}: ${Math.round(G.dip[o].op)}`}</small></div>${o === 0 || fd.m.length < 3 ? '' : fedOpen === 'k' + o ? fedBtn(fd, 'fedkick', 'kick', o, tr('Expulsar'), '', 'danger') : `<button data-a="fedopen" data-k="k${o}">${tr('Expulsar')}…</button>`}</div>`).join('')}</div>
 ${cand.length ? `<h4>${tr('Proponer un nuevo miembro')}</h4><div class="fdo">${cand.map(i => fedBtn(fd, 'fedadd', 'add', i, `<span data-notr>${tr(RC(i).emp)}</span>`)).join('')}</div>` : ''}
 <h3>${tr('Leyes')}</h3><p class="note">${tr('Pulsa una opción para someterla a votación.')} ${lead ? tr('Como presides, proponer es gratis.') : `${tr('Proponer sin presidir cuesta cohesión')}: ${FED_PROP}.`}</p>
 ${(fd.lawT || 0) > G.turn ? `<p class="note warn">${tr('Turnos hasta poder cambiar otra ley')}: ${fd.lawT - G.turn}</p>` : ''}
 ${Object.entries(FEDL)
   .map(
     ([l, L]) =>
       `<h4>${tr(L.n)}</h4><div class="fdo">${Object.entries(L.o)
         .map(([x, o]) =>
           fd.laws[l] === x
             ? `<button class="cur" aria-pressed="true" disabled><b>${tr(o[0])}</b><small>${tr(o[1])}</small><span class="fdr">${tr('Vigente')}</span></button>`
             : fedBtn(fd, 'fedlaw', 'law', l + ':' + x, tr(o[0]), tr(o[1])),
         )
         .join(
           '',
         )}</div>${l === 'lider' && fd.laws.lider === 'ele' ? `<div class="acts"><span class="note">${tr('Tu voto para presidir')}:</span>${fd.m.map(o => `<button data-a="fedsup" data-id="${o}" aria-pressed="${fd.end === o}" data-notr>${o === 0 ? tr('Tú') : tr(RC(o).emp)}</button>`).join('')}</div>` : ''}`,
   )
   .join('')}
 <h3>${tr('Flota común')} · ${fl.length} / ${mx}</h3>${fd.lv < 2 ? `<p class="note">${tr('Se desbloquea en el nivel 2. La manda quien preside y no paga mantenimiento.')}</p>` : `<div class="ml"><span>${tr('Próxima nave')}: ${tr(T[sh.t].n)}</span><span>${Math.round(fd.bank)} / ${sh.cr} cr (+${fd.in || 0}/t)</span></div><div class="meter"><i style="width:${Math.min(100, (fd.bank / sh.cr) * 100)}%"></i></div><p class="note">${tr(lead ? 'La mandas tú mientras presidas: la tienes en el mapa como una flota más.' : 'La manda quien preside y no paga mantenimiento.')}</p>${lead && fl.length ? `<div class="acts"><button data-a="fedgo" class="pri">${tr('Ver la flota común')}</button></div>` : ''}`}
 <div class="acts"><button data-a="fedleave" class="danger">${tr(fedOut === G.turn ? 'Confirmar: abandonar la federación' : 'Abandonar la federación')}</button></div>${fedOut === G.turn ? `<p class="note bad">${tr('Pierdes la alianza con todos y sus ventajas, y su opinión de ti baja 15.')}</p>` : ''}`;
  return h + oth;
}
function dipHTML() {
  const hasV = G.council && G.council.vote && G.council.vote.votes[0] == null;
  if (dipTab === 'mkt') dipTab = 'emp';
  for (const i in PZ) if (G.dip[i]?.state !== 'war') delete PZ[i];
  let h = `<h2>Diplomacia y Consejo Galáctico</h2><div class="tabs"><button data-dtab="emp" aria-pressed="${dipTab === 'emp'}">Imperios</button><button data-dtab="con" aria-pressed="${dipTab === 'con'}">Consejo Galáctico${hasV ? ' · ●' : ''}</button><button data-dtab="fed" aria-pressed="${dipTab === 'fed'}">Federación</button></div>`;
  if (dipTab === 'con') return h + councilHTML();
  if (dipTab === 'fed') return h + fedHTML();
  h += audHTML() + '<div class="cmd2">';
  const pbase = G.ships.find(s => s.type === 'pbase');
  if (midOn())
    h += `<div class="tech warb" style="border-color:${midC().col}"><div class="th"><b style="color:${midC().col}">${G.mid.k === 'cau' ? G.mid.n : MIDC.maq.n}</b><span>${Math.round(G.mid.v)} %</span></div><p class="note" style="margin:4px 0 8px">${midC().d}</p><div class="acts"><button data-a="sitgo" data-k="log">Ver en el Diario</button></div></div>`;
  if (pbase && pbase.at != null && !midIs('cau')) {
    const bp = P(pbase.at),
      tr = G.pirates && G.pirates.truce > G.turn ? G.pirates.truce - G.turn : 0;
    h += `<div class="tech warb"><div class="th"><b style="color:${col(PIR)}">Piratas del Vacío</b><span>${tr ? `tregua ${tr} t` : 'hostiles'}</span></div><p class="note" style="margin:4px 0 8px">Base activa en <b>${bp.name}</b>. Destruirla otorga 400 cr y 100 ciencia.</p><div class="acts"><button data-p="${bp.id}">Ver ${bp.name}</button>${!tr ? `<button data-a="ptruce" ${G.f[0].cr >= 120 ? '' : 'disabled'}>Pagar peaje (120 cr · 15 t)</button>` : ''}</div></div>`;
  }
  if (G.crisis && G.crisis.active && G.crisis.p != null) {
    const ct = CRISIS_TYPES[G.crisis.k] || CRISIS_TYPES.enjambre,
      cp = P(G.crisis.p);
    h += `<div class="tech warb" style="border-color:${col(CRI)}"><div class="th"><b style="color:${col(CRI)}">${ct.n}</b><span class="bad">CRISIS</span></div><p class="note" style="margin:4px 0 8px">Nexo activo en <b>${cp.name}</b>. ${ct.tip}</p><div class="acts"><button class="pri" data-p="${cp.id}">Ver ${cp.name}</button></div></div>`;
  }
  return h + '</div>';
}
