/* ---------- audiencia: el líder elegido te habla en grande ----------
 dipSel es el imperio elegido. LSAY[clave] {t,t0} guarda la frase que se está diciendo y LREA la reacción a lo último que hiciste ({i,mood,t,turn,til}).
 Los lienzos .lface (data-i imperio, data-k clave, data-m gesto fijo opcional) los pinta leadTick() mientras estén a la vista. */
let dipSel = 0,
  LREA = null,
  LRAF = 0,
  LLAST = 0;
const LSAY = {};
const MOODC = { sereno: '#6fc7ff', feliz: '#ffd27a', frio: '#86a9ff', furia: '#ff6250', altivo: '#c79bff', hundido: '#97a3b8' };
const leadLive = () => UOPT.fx !== 'baja' && UOPT.anim !== 'off' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const leadNow = i => (LREA && LREA.i === i && LREA.turn === G.turn && performance.now() < LREA.til ? LREA.mood : leadMood(i));
// retrato pequeño con su gesto, para listas
function leadPort(i, sz = 44) {
  const r = G.f[i].race,
    m = G.f[i].alive ? leadMood(i) : 'hundido',
    u = FACE.still(r, m);
  return u ? portrait(r, sz, 'pm').replace(/src="[^"]*"/, `src="${u}"`) : portrait(r, sz);
}
const leadCv = (i, k, m) =>
  `<canvas class="lface" width="512" height="512" data-i="${i}" data-k="${k}"${m ? ` data-m="${m}"` : ''} aria-hidden="true"></canvas>`;
// la frase va entera en la página (la parte por decir, transparente) para que nada se mueva mientras habla
function leadTalk(k, txt) {
  txt = '«' + txt + '»';
  const s = LSAY[k];
  if (!s || s.t !== txt) LSAY[k] = { t: txt, t0: performance.now() };
  return `<p class="lsay" data-k="${k}" data-notr><span></span><i>${escH(txt)}</i></p>`;
}
function leadStage(i) {
  const r = RC(i),
    re = LREA && LREA.i === i && LREA.turn === G.turn ? LREA : null,
    s = re || leadSay(i),
    m = leadNow(i);
  return `<div class="lstage" style="--c:${col(i)};--m:${MOODC[m]}">${leadCv(i, 'aud')}<div class="lsc"></div><div class="linf"><b class="lemp" data-notr>${tr(r.emp)}</b><small data-notr>${tr(r.lead)} · ${tr(PERS[r.pers].n)}</small><span class="lmood">${tr(MOODS[m])}</span>${leadTalk('aud' + i, tr(s.t).replace('{0}', s.p || ''))}</div></div>`;
}
function leadMem(i) {
  const L = remList(i);
  if (!L.length) return `<p class="note">${tr('Todavía no tiene nada que recordar de ti.')}</p>`;
  return `<ul class="lmem">${L.map(x => `<li class="${x.v > 0 ? 'g' : 'r'}"><b>${x.v > 0 ? '+' : '−'}${Math.max(1, Math.round(Math.abs(x.v)))}</b><span data-notr>${tr(DEED[x.k].n).replace('{0}', x.p || '')}${x.n > 1 ? ` ×${x.n}` : ''}</span><small>${tr('se le pasa en')} ${x.left} t</small></li>`).join('')}</ul>`;
}
// el gesto y la respuesta a una acción del jugador: se compara cómo estaba la relación antes y después
const leadSnap = i => {
  const d = G.dip[i];
  return d && d.met ? { op: d.op, ask: d.ask || 0, rem: JSON.stringify(d.rem || {}), st: d.state } : null;
};
function leadReact(i, a) {
  const d = G.dip[i];
  if (!a || !d || !G.f[i].alive) return;
  const V = LVOZ[G.f[i].race],
    dv = d.op - a.op,
    was = JSON.parse(a.rem);
  let k = null,
    m;
  if (a.st === 'war' && d.state === 'paz') {
    k = 'si';
    m = 'sereno';
  } else if (dv <= -3) {
    const n = Object.keys(d.rem || {}).find(x => DEED[x].v < 0 && (!was[x] || was[x].n !== d.rem[x].n));
    k = n && n !== 'mundo' ? n : 'no';
    m = 'furia';
  } else if (dv >= 3) {
    k = 'si';
    m = 'feliz';
  } else if ((d.ask || 0) > a.ask) {
    k = 'no';
    m = 'frio';
  }
  if (k) LREA = { i, mood: m, t: V[k], turn: G.turn, til: performance.now() + 5000 };
}
function audHTML() {
  const met = rivals().filter(i => G.dip[i].met);
  if (!met.length) return `<p class="note">${tr('Encuentra naves o planetas de otro imperio para hablar con su líder.')}</p>`;
  if (!met.includes(dipSel)) dipSel = met.find(i => G.f[i].alive && G.dip[i].state === 'war') || met.find(i => G.f[i].alive) || met[0];
  const un = rivals().length - met.length,
    i = dipSel;
  return `<div class="lrow">${met
    .map(j => {
      const d = G.dip[j],
        al = G.f[j].alive,
        m = al ? leadMood(j) : 'hundido';
      return `<button data-a="lead" data-id="${j}" aria-pressed="${j === i}" class="${al ? '' : 'dead'}${d.state === 'war' && al ? ' war' : ''}" style="--c:${col(j)};--m:${MOODC[m]}">${leadPort(j, 54)}<b data-notr>${tr(RC(j).n)}</b><small>${tr(!al ? 'Eliminado' : d.state === 'war' ? 'En guerra' : d.vas ? 'Vasallo' : d.ally ? 'Aliado' : MOODS[m])}</small></button>`;
    })
    .join(
      '',
    )}${un ? `<span class="lunk" title="${tr('Imperios que aún no conoces')}">+${un}<small>${tr('por conocer')}</small></span>` : ''}</div>${leadCard(i)}`;
}
function leadCard(i) {
  const d = G.dip[i],
    f = G.f[i],
    r = RC(i);
  let h = leadStage(i);
  if (!f.alive) return h.replace(/<p class="lsay"[\s\S]*?<\/p>/, `<p class="note">${tr('Este imperio ha sido eliminado.')}</p>`);
  const op = Math.round(d.op),
    rt = ratio(i),
    pw =
      rt > 1.3
        ? '<span class="bad">Más fuerte que tú</span>'
        : rt < 0.77
          ? '<span class="good">Más débil que tú</span>'
          : 'Parecido al tuyo',
    wait = d.ask > G.turn,
    rels = [];
  for (const j of rivals()) {
    if (j === i || !G.f[j].alive || !G.dip[j].met) continue;
    const ad = getAid(i, j);
    if (!ad) continue;
    if (ad.state === 'war') rels.push(`<span class="bad">En guerra con ${RC(j).n}</span>`);
    else if (ad.state === 'ali') rels.push(`<span class="good">Aliado con ${RC(j).n}</span>`);
  }
  const lo = loadoutOf(i),
    spyL = (d.spy || 0) > G.turn ? d.spy - G.turn : 0,
    spyCd = (d.spyCd || 0) > G.turn ? d.spyCd - G.turn : 0,
    trv = Math.round(d.trust || 0),
    tags = [];
  if (d.state === 'war') tags.push('En guerra');
  else if (d.vas) tags.push('Estado vasallo');
  else {
    tags.push(d.ally ? 'Aliado' : 'En paz');
    if (d.def && !d.ally) tags.push('pacto def.');
    if (d.open && !d.ally && !d.def) tags.push('fronteras ab.');
    if (d.trade && !d.ally) tags.push('comercio');
    if (d.guar) tags.push('garantizado');
    if (d.emb) tags.push('embargo');
  }
  const B = (a, txt, o = {}) =>
    `<button data-a="${a}" data-id="${i}"${o.k != null ? ` data-k="${o.k}"` : ''} class="${o.c || ''}" ${o.off ? 'disabled' : ''} ${o.t ? `title="${o.t}"` : ''}>${txt}${o.s ? ` <small>${o.s}</small>` : ''}</button>`;
  h += `<div class="tech lcard${d.state === 'war' ? ' warb' : ''}"><div class="ml"><span>Opinión sobre ti</span><span>${opTxt(op)} (${op > 0 ? '+' : ''}${op})</span></div><div class="opbar"><i style="left:${(op + 100) / 2}%"></i></div>
 <h4>${tr('Lo que recuerda de ti')}</h4>${leadMem(i)}
 <div class="kv"><div><small>Estado</small><b class="${d.state === 'war' || d.emb ? 'bad' : 'good'}">${tags.join(' · ')}</b></div><div><small>Poder militar</small><b>${pw}</b></div></div>
 <p class="note" style="margin:6px 0 0">Doctrina táctica: <b>${LOAD_W[lo.w].n}</b> · <b>${LOAD_D[lo.d].n}</b> · Confianza: <b class="${trv >= 10 ? 'good' : trv <= -10 ? 'bad' : ''}">${trustTxt(trv)} (${trv > 0 ? '+' : ''}${trv})</b>${spyL ? ` · <span class="good">Espías activos (${spyL} t)</span>` : ''}</p>
 ${d.vas ? `<p class="note good" style="margin:4px 0 0">Te paga <b>${d.vtr ?? vasTrib(i)} cr/t</b> de tributo, lucha en tus guerras y comparte sensores y fronteras.${ratio(i) > 0.6 ? ' <span class="bad">Se está haciendo fuerte: si te guarda rencor, se independizará.</span>' : ''}</p>` : ''}
 ${d.claim != null ? `<p class="note bad" style="margin:4px 0 0">Reclaman tu sistema <b>${P(d.claim).name}</b>.</p>` : ''}
 ${(d.clms || []).length ? `<p class="note good" style="margin:4px 0 0">${tr('Reclamas:')} <b data-notr>${d.clms.map(id => P(id).name).join(', ')}</b></p>` : ''}
 ${fedOf(i) ? `<p class="note fdin" style="--pc:${FEDT[fedOf(i).t].col}"><button data-dtab="fed" data-notr>${fedName(fedOf(i))}</button> ${tr(sameFed(0, i) ? '· federado contigo' : '· atacarle es enfrentarte a todo el bloque')}</p>` : ''}
 ${rels.length ? `<p class="note" style="margin:6px 0 0">${rels.join(' · ')}</p>` : ''}
 ${d.state === 'war' ? warHTML(i, wait) : ''}${d.truce > G.turn && d.state === 'paz' ? `<p class="note">Tregua: ${d.truce - G.turn} turnos (romperla daña tu confianza global).</p>` : ''}`;
  const gift = B('dgift', 'Regalar 100 cr', { off: G.f[0].cr < 100 }),
    A = [gift],
    X = [];
  if (d.vas) {
    A.push(B('dfree', 'Conceder la independencia', { t: 'Dejan de pagarte tributo y de luchar en tus guerras (+25 opinión).' }));
    if (corpOn()) A.push('<button data-a="prgo">Préstamos</button>');
  } else if (d.state === 'paz') {
    if (!d.emb)
      A.push(
        d.trade
          ? B('dcancel', 'Cancelar comercio')
          : B('dtrade', 'Proponer comercio', { s: tradeOk(i) ? '· aceptarían' : '· rechazarían' }),
      );
    if (corpOn() && !d.emb) A.push('<button data-a="prgo">Préstamos</button>');
    if (!d.emb && d.op >= 10) {
      const cd = (d.trdCd || 0) > G.turn,
        hp0 = myP().some(x => x.ore >= 150);
      A.push(
        B('doreb', 'Comprar 150 min', { s: '360 cr', off: cd || G.f[0].cr < 360, t: 'Compra 150 de mineral a este imperio (+4 opinión)' }),
        B('dores', 'Vender 150 min', {
          s: '+300 cr',
          off: cd || !hp0 || G.f[i].cr < 300,
          t: 'Vende 150 de mineral a este imperio (+4 opinión)',
        }),
      );
    }
    if (!d.emb && d.op >= 25 && Object.keys(TECH).some(k => TL(i, k) > TL(0, k)))
      A.push(
        B('dscib', 'Intercambio científico', {
          s: '260 cr · 20 coh',
          off: !canBuySci(i),
          t: 'Compra +160 de investigación aprovechando su ventaja tecnológica',
        }),
      );
    if (!d.ally && !d.def && !d.emb)
      A.push(
        B('dopen', d.open ? 'Cerrar fronteras' : 'Fronteras abiertas', {
          s: d.open ? '' : openOk(i) ? '· aceptarían' : '· op. ≥ 18',
          t: 'Permite cruzar sus sistemas en rutas estelares sin alianza.',
        }),
      );
    if (!d.ally && !d.emb)
      A.push(
        B('ddef', d.def ? 'Romper pacto def.' : 'Pacto defensivo', {
          s: d.def ? '' : defOk(i) ? '· disponible' : '· op. ≥ 32',
          t: 'Os defendéis mutuamente si un tercero ataca y compartís fronteras.',
        }),
      );
    if (!d.ally && !d.emb && (d.guar || rt < 1.15))
      A.push(B('dguar', d.guar ? 'Retirar garantía' : 'Garantizar indep.', { t: 'Proteges a un imperio más débil (+12 opinión).' }));
    if (!d.ally && !d.emb)
      A.push(
        B('dally', 'Alianza militar', {
          s: allyOk(i) ? '· disponible' : '· op. ≥ 60',
          c: allyOk(i) ? 'pri' : '',
          off: !allyOk(i),
          t: 'Requiere opinión ≥ 60. Comparte sensores, fronteras, +15 cr/t y defensa mutua.',
        }),
      );
    else if (d.ally)
      for (const j of rivals().filter(
        j => j !== i && G.f[j].alive && G.dip[j].state === 'war' && getAid(i, j) && getAid(i, j).state !== 'war',
      ))
        A.push(B('dcall', `Llamar vs ${RC(j).n}`, { k: j, c: 'pri', s: '30 coh', off: (G.f[0].coh || 0) < 30 }));
    X.push(
      B('dvas', 'Exigir vasallaje', {
        s: `${vasAccept(i) ? '· aceptarían' : '· se negarían'} · ${vasCoh()} coh`,
        c: vasDemandOk(i) && vasAccept(i) && !wait ? 'pri' : '',
        off: !vasDemandOk(i) || wait,
        t: `Pasa a ser tu estado vasallo: te paga el ${Math.round(VAS_TRIB * 100)} % de sus ingresos, lucha en tus guerras y no puede atacarte. Solo acepta si eres mucho más fuerte, y cada vasallo que ya tienes lo pone más difícil.`,
      }),
    );
    if (!sameFed(0, i)) {
      X.push(
        B('dtrib', 'Exigir tributo', { s: tribOk(i) ? '· pagarían' : '· se negarían', off: wait }),
        B('demb', d.emb ? 'Levantar embargo' : 'Imponer embargo', {
          t: 'Corta acuerdos y resta 15 cr/t a su economía (+8 opinión con sus enemigos en guerra).',
        }),
        claimBtn(i),
      );
      X.push(B('dwar', confirmWar === i ? 'Cancelar' : 'Declarar la guerra', { c: confirmWar === i ? 'danger' : '' }));
      if (confirmWar === i) X.push(cbHTML(i));
    }
  } else X.push(claimBtn(i));
  h += `<h4>${tr('Acuerdos')}</h4><div class="acts">${A.join('')}</div>${X.join('') ? `<h4>${tr('Presión')}</h4><div class="acts">${X.join('')}</div>` : ''}${wait ? '<p class="note">Esperan unos turnos antes de volver a negociar.</p>' : ''}
 <h4>Espionaje${spyCd ? ` · espera ${spyCd} t` : ''}</h4><div class="acts">${Object.entries(SPY_OPS)
   .map(([k, o]) => B('spy', o.n, { k, s: `${o.cr} cr · ${o.coh} coh`, off: !canSpy(i, k), t: o.d }))
   .join('')}</div></div>`;
  return h;
}
// comunicación entrante: el gesto depende de a qué viene
const EVMOOD = {
  contact: 'sereno',
  war: 'furia',
  demand: 'altivo',
  tradeoffer: 'feliz',
  scioffer: 'feliz',
  vasoffer: 'sereno',
  rend: 'hundido',
  peaceoffer: 'frio',
  tri_trade: 'furia',
  def_call: 'frio',
  liga: 'furia',
};
function leadEv(e) {
  const r = RC(e.o),
    m = e.k === 'peaceoffer' && leadSunk(e.o) ? 'hundido' : EVMOOD[e.k] || leadMood(e.o);
  LSAY.ev = { t: e.k + e.o + G.turn, t0: LSAY.ev && LSAY.ev.t === e.k + e.o + G.turn ? LSAY.ev.t0 : performance.now(), n: 70 };
  return `<div class="lstage ev" style="--c:${col(e.o)};--m:${MOODC[m]}">${leadCv(e.o, 'ev', m)}<div class="lsc"></div><div class="linf"><b class="lemp" data-notr>${tr(r.emp)}</b><small data-notr>${tr(r.lead)} · ${tr(PERS[r.pers].n)}</small><span class="lmood">${tr(MOODS[m])}</span></div></div>`;
}
// al responder, el líder cambia de cara según cómo le siente
function leadEvEnd(i, a) {
  const c = $('#evart .lface'),
    d = G.dip[i];
  if (!c) return;
  const v = d.op - a.op;
  c.dataset.m =
    d.state === 'war' && a.st !== 'war'
      ? 'furia'
      : v >= 3 || (a.st === 'war' && d.state === 'paz')
        ? 'feliz'
        : v <= -3
          ? 'furia'
          : c.dataset.m;
  const st = c.parentNode;
  st.style.setProperty('--m', MOODC[c.dataset.m]);
  st.querySelector('.lmood').textContent = tr(MOODS[c.dataset.m]);
}
const LCPS = 30,
  VOW = /[aeiouáéíóúàèìòùâêîôûäëïöüãõyœæ]/i;
function leadTick(now) {
  LRAF = 0;
  const L = document.querySelectorAll('.lface');
  if (!L.length || !G) return;
  const live = leadLive();
  let wait = false;
  if (live && now - LLAST < 30 && LLAST) {
    LRAF = requestAnimationFrame(leadTick);
    return;
  }
  LLAST = now;
  for (const p of document.querySelectorAll('.lsay')) {
    const s = LSAY[p.dataset.k];
    if (!s) continue;
    const n = live ? Math.min(s.t.length, Math.floor(((performance.now() - s.t0) / 1000) * LCPS)) : s.t.length;
    if (p._n !== n) {
      p._n = n;
      p.children[0].textContent = s.t.slice(0, n);
      p.children[1].textContent = s.t.slice(n);
    }
  }
  for (const c of L) {
    if (!c.offsetParent) continue;
    const i = +c.dataset.i,
      k = c.dataset.k,
      f = G.f[i],
      m = c.dataset.m || (f.alive ? leadNow(i) : 'hundido'),
      s = LSAY[k === 'ev' ? 'ev' : 'aud' + i],
      t = performance.now() / 1000;
    let o = 0;
    if (live && s) {
      const n = Math.floor(((performance.now() - s.t0) / 1000) * LCPS);
      if (s.n) o = n < s.n ? Math.abs(Math.sin(n * 0.9)) * 0.8 * (Math.sin(n * 0.21) > -0.6 ? 1 : 0) : 0;
      else if (n < s.t.length) {
        const ch = s.t[n];
        o = VOW.test(ch) ? 1 : /\p{L}/u.test(ch) ? 0.4 : 0;
      }
      s.o = (s.o || 0) + (o - (s.o || 0)) * 0.4;
      o = s.o;
    }
    if (!FACE.draw(c, k + i, f.race, m, { t, op: o, vivo: live })) wait = true;
    const st = c.parentNode;
    if (st && k !== 'ev') {
      st.style.setProperty('--m', MOODC[m]);
      const e = st.querySelector('.lmood');
      if (e && e._m !== m) {
        e._m = m;
        e.textContent = tr(MOODS[m]);
      }
    }
  }
  if (live || wait) LRAF = requestAnimationFrame(leadTick);
}
// tras repintar el panel: el primer fotograma va enseguida para que no parpadee
function leadSync() {
  if (LRAF) cancelAnimationFrame(LRAF);
  LLAST = 0;
  leadTick(performance.now());
}
