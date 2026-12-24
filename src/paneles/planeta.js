function yields(p) {
  return `<div class="yl"><span title="Créditos por turno">${ico('cr')}+${income(p).toFixed(0)}</span><span title="Investigación por turno">${ico('sci')}+${research(p).toFixed(0)}</span><span title="Mineral por turno${p.dOre <= 0 && p.mines > 0 ? ' (extracción profunda 30 %)' : ''}">${ico('ore')}+${oreProd(p).toFixed(0)}</span></div>`;
}
function featBadges(p) {
  const pt = PTYPES[p.ptype],
    kf = knownFeats(p),
    hf = hiddenFeats(p),
    wp = wormPair(p.id);
  let b = `<div class="badges"><span class="bdg" title="${pt.d}"><b>${pt.n}</b> <small>${p.wc === 'habitat' ? 'rico en cristal' : pt.d}</small></span>`;
  if (p.wc)
    b += `<span class="bdg" style="border-color:${WCLS[p.wc].col}88;color:${WCLS[p.wc].col}" title="${WCLS[p.wc].d}"><b>${WCLS[p.wc].n}</b></span>`;
  for (const k of kf) {
    const f = PFEATS[k];
    b += `<span class="bdg ${f.bad ? 'bad' : 'good'}" title="${f.d}"><b>${f.n}</b> <small>${f.d}</small></span>`;
  }
  if (wp != null)
    b += `<span class="bdg" style="border-color:rgba(182,140,255,.55);color:#cfaeff"><b>Agujero de gusano</b> <small>→ ${P(wp).name} (salto en 1 t)</small></span>`;
  if (p.prim && (p.owner === 0 || G.visited[p.id]))
    b += `<span class="bdg" style="border-color:#7be08f;color:#7be08f"><b>Nativos: ${p.prim.n}</b> <small>${p.prim.era} · ${PRIM_ST[p.prim.st]}</small></span>`;
  if (surfKnown(p)) {
    if (p.bio)
      b += `<span class="bdg" style="border-color:${BIOS[p.bio].col}88;color:${BIOS[p.bio].col}" title="${BIOS[p.bio].d}"><b>${BIOS[p.bio].n}</b> <small>${bioFx(p)}</small></span>`;
    for (const k of p.obs || [])
      b += `<span class="bdg bad" title="${OBST[k].d}"><b>${OBST[k].n}</b> <small>obstáculo · −${OBS_POP * 100} % pob. máx. · −${OBS_CAP * 100} % edificios</small></span>`;
  }
  if (hf.length) b += `<span class="bdg hid">? ${hf.length} rasgo${hf.length > 1 ? 's' : ''} sin estudiar</span>`;
  return b + '</div>';
}
const FXN = {
  mine: 'minería',
  grow: 'crecimiento',
  tax: 'ingresos',
  def: 'defensas',
  sci: 'ciencia',
  pop: 'pob. máx.',
  fac: 'fábricas',
  fuel: 'combustible',
};
function bioFx(p, k = p.bio, st = p.bioSt) {
  const bi = BIOS[k],
    q = { bio: k, bioSt: st };
  const out = Object.keys(bi.b).map(x => {
    const v = Math.round((bioMult(q, x) - 1) * 100);
    return `${v > 0 ? '+' : '−'}${Math.abs(v)} % ${FXN[x]}`;
  });
  const s = bioMult(q, 'st');
  if (s) out.push(`${s > 0 ? '+' : '−'}${Math.abs(s)} estabilidad`);
  return out.join(' · ');
}
function tradeLine(p) {
  const tn = tradeNet(0),
    r = tn.routes.find(x => x.src === p),
    hb = tn.hubs.find(h => h.p === p);
  if (!r) return '';
  const t = hb
    ? `Centro comercial: recoge <b>+${fmt(hb.v)} cr/turno</b> de ${tn.routes.filter(x => x.hub === hb && !x.cut).length} planeta(s).`
    : r.cut
      ? `<span class="bad">Ruta comercial cortada</span> hacia ${r.hub.p.name}: hay naves hostiles en el camino (${r.v.toFixed(1)} cr/turno perdidos).`
      : r.hub
        ? `Comercio: +${r.v.toFixed(1)} cr/turno hacia ${r.hub.p.name}.`
        : `Sin red comercial: está a más de ${TRADE_R} de tu capital y de cualquier Lonja.`;
  return `<p class="note" style="margin:8px 0 0">${t} <button class="lnk" data-lens="trade">Ver lente Comercio</button></p>`;
}
function staHTML(p) {
  const sa = staAt(p),
    cst = c => costH(c, p);
  if (sa && sa.owner !== 0) {
    if (!visS.has(sa.id) && !inR.has(p.id)) return '';
    const x = shSt(sa);
    return `<h3>Estación orbital</h3><div class="tile sta"><b>${dot(sa.owner)}Estación de ${emp(sa.owner)} · nivel ${sa.slv}</b><small>Casco ${Math.ceil(sa.hp)}/${sa.mhp} · ataque ${x.atk}${sa.mods.length ? ' · ' + sa.mods.map(k => STAMOD[k].n).join(', ') : ''}${p.owner < 0 ? ' · reclama el sistema: nadie más puede colonizarlo' : ''}</small></div>`;
  }
  if (sa) {
    const x = shSt(sa),
      L = sa.slv,
      nx = STA_UP[L + 1],
      uw = staUpWhy(sa);
    let h = `<h3>Estación orbital · nivel ${L}</h3><div class="tile sta"><div class="kv"><div><small>Casco</small><b>${Math.ceil(sa.hp)}/${sa.mhp}</b></div><div><small>Ataque</small><b>${x.atk}</b></div><div><small>Sensores</small><b>${Math.round(x.scan)}</b></div><div><small>Módulos</small><b>${sa.mods.length}/${L}</b></div></div>`;
    if (sa.mods.length)
      h += `<div class="mods">${sa.mods.map(k => `<span class="bdg good" title="${STAMOD[k].d}"><b>${STAMOD[k].n}</b> <small>${STAMOD[k].d}</small></span>`).join('')}</div>`;
    const free = Object.keys(STAMOD).filter(k => !sa.mods.includes(k) && (!STAMOD[k].tec || hasSci(0, STAMOD[k].tec)));
    if (free.length && sa.mods.length < L)
      h += `<small>Añade un módulo (${cst(staPay(p, 0, STA_MOD))}):</small><div class="btns">${free
        .map(k => {
          const w = modWhy(sa, k);
          return `<button data-a="stamod" data-k="${k}" ${w ? 'disabled' : ''} title="${w || STAMOD[k].d}">${STAMOD[k].n}</button>`;
        })
        .join('')}</div>`;
    if (nx)
      h += `<div class="btns"><button data-a="staup" ${uw ? 'disabled' : ''}>${uw && uw !== 'Faltan recursos' ? uw : `Mejorar a nivel ${L + 1} · ${cst(staPay(p, 0, nx))}`}</button></div><small class="note">Cada nivel suma casco, ataque y un hueco de módulo.</small>`;
    return h + '</div>';
  }
  if (!(p.owner === 0 || (p.owner < 0 && G.ships.some(s => s.at === p.id && s.owner === 0 && !isSta(s))))) return '';
  const w = staWhy(p, 0),
    c = staPay(p, 0, STA_UP[1]);
  return `<h3>Estación orbital</h3><div class="tile sta"><b>Construir estación orbital</b><small>${p.owner === 0 ? 'Es una base fija en órbita: dispara a los enemigos que ataquen el planeta (casco 180, ataque 10 en nivel 1), amplía tus sensores, y admite módulos: Baterías (más daño y casco), Muelle (repara naves), Radar o Lonja (comercio). Paga mantenimiento cada turno y no puede moverse.' : 'Puesto avanzado: reclama el sistema (nadie más podrá colonizarlo), amplía tus sensores y admite módulos. Sin mineral local, se paga en créditos.'} Tienes ${staCount(0)} de ${maxSta(0)} (una más por cada 4 planetas).</small><div class="btns"><button data-a="sta" ${w ? 'disabled' : ''}>${w && w !== 'Faltan recursos' ? w : 'Construir · ' + cst(c)}</button></div></div>`;
}
function surfHTML(p) {
  const f = G.f[0],
    bi = p.bio && BIOS[p.bio];
  if (!p.prim && !bi && !(p.obs || []).length && !(p.errT > G.turn)) return '';
  let h0 = '';
  if (p.prim) {
    const pr = p.prim;
    h0 = `<h3>Especie nativa primitiva</h3><div class="tile bio" style="border-left:3px solid #7be08f"><b>${pr.n} · ${pr.era} · ${PRIM_ST[pr.st]}</b><small>${pr.st === 'pro' ? 'Reserva protegida: +5 ciencia/t y +5 % estabilidad.' : pr.st === 'int' ? `Integrando en tu sociedad: faltan ${pr.t} turno(s).` : pr.st === 'done' ? 'Integrados en la colonia: +10 % crecimiento y +6 % estabilidad.' : pr.st === 'exp' ? 'Explotación forzada: +25 % minería y fábricas, −10 % estabilidad.' : 'Civilización preespacial local. Decide su futuro.'}</small>${pr.st !== 'done' && pr.st !== 'int' ? `<div class="btns" style="margin-top:4px">${pr.st !== 'pro' ? `<button data-a="prim" data-k="pro" ${f.cr >= 60 ? '' : 'disabled'}>Proteger (60 cr)</button>` : ''}<button class="pri" data-a="prim" data-k="int" ${f.cr >= 140 ? '' : 'disabled'}>Integrar (140 cr · 4 t)</button>${pr.st !== 'exp' ? `<button class="danger" data-a="prim" data-k="exp" ${f.cr >= 40 ? '' : 'disabled'}>Explotar (40 cr)</button>` : ''}</div>` : ''}</div>`;
  }
  if (!bi && !(p.obs || []).length && !(p.errT > G.turn)) return h0;
  const cst = c => costH(c, p);
  let h = h0 + '<h3>Superficie</h3>';
  if (bi) {
    const st = p.bioSt,
      bt = (a, lbl, c, why) => {
        const ok = canBio(p, a);
        return `<button data-a="bio" data-k="${a}" ${ok ? '' : 'disabled'} title="${ok ? '' : why || 'Faltan recursos'}">${lbl} · ${cst(c)}</button>`;
      };
    h +=
      `<div class="tile bio" style="border-color:${bi.col}66"><b style="color:${bi.col}">${bi.n}<span style="color:var(--dim);font-weight:400;font-size:13px"> · ${BIO_ST[st]}</span></b><small>${bi.d}</small><small><b style="color:var(--tx)">${bioFx(p)}</b>${st === 'con' ? ` · si la aprovechas: ${bioFx(p, p.bio, 'apr')}` : ''}</small>` +
      (st === 'est'
        ? `<p class="note" style="margin:4px 0 0">Estudio en curso: faltan ${p.bioT} turno${p.bioT > 1 ? 's' : ''}.</p>`
        : `<div class="btns">${st === 'nat' ? bt('est', `Estudiar (${BIO_COST.est.t} t)`, BIO_COST.est) : ''}${st === 'con' ? bt('apr', 'Aprovechar', BIO_COST.apr) : ''}${st !== 'apr' ? bt('err', 'Erradicar', BIO_COST.err, TL(0, 'bio') < 1 ? 'Requiere Sociedad 1' : '') : ''}</div>`) +
      `<small class="note">Estudiarla da ciencia y permite aprovecharla (dobla sus ventajas). Erradicarla quita todo su efecto y baja la estabilidad 15 puntos durante 10 turnos.</small></div>`;
  }
  if (p.errT > G.turn)
    h += `<p class="note bad">Pesar por la vida erradicada: −15 estabilidad durante ${p.errT - G.turn} turno${p.errT - G.turn > 1 ? 's' : ''} más.</p>`;
  for (const k of p.obs || []) {
    const o = OBST[k],
      rq = TL(0, o.req[0]) >= o.req[1],
      run = p.clr && p.clr.k === k,
      ok = canClear(p, k);
    const rw = Object.entries(o.rw)
      .map(([r, v]) => `+${v} ${{ cr: 'cr', rp: 'ciencia', ore: 'mineral', fuel: 'combustible' }[r]}`)
      .join(', ');
    h +=
      `<div class="tile obs"><b>${o.n}</b><small>−${OBS_POP * 100} % pob. máx. · −${OBS_CAP * 100} % límite de edificios · ${o.d} Al despejarlo: ${rw}.</small>` +
      (run
        ? `<p class="note" style="margin:4px 0 0">Despejando: faltan ${p.clr.left} turno${p.clr.left > 1 ? 's' : ''}.</p>`
        : `<div class="btns"><button data-a="clr" data-k="${k}" ${ok ? '' : 'disabled'}>${rq ? `Despejar · ${cst(o)} · ${o.tn} t` : `Requiere ${TECH[o.req[0]].n} ${o.req[1]}`}</button></div>${p.clr && rq ? '<small class="note">Solo se despeja un obstáculo a la vez.</small>' : ''}`) +
      '</div>';
  }
  return h;
}
function specHTML(p) {
  const cur = p.spec,
    sp = cur && SPECS[cur];
  return `<h3>Especialización${sp ? ' · ' + sp.n : ''}</h3><div class="specs"><button data-a="spec" data-k="" aria-pressed="${!cur}">Equilibrado</button>${Object.entries(
    SPECS,
  )
    .map(
      ([k, v]) =>
        `<button data-a="spec" data-k="${k}" aria-pressed="${cur === k}" style="--sc:${v.col}" title="${v.d}"><span class="sdot" style="background:${v.col}"></span>${v.n}</button>`,
    )
    .join('')}</div><p class="note" style="margin:2px 0 0">${sp ? sp.d : 'Sin bonos ni penalizaciones específicas.'}</p>`;
}
function ubHTML(p) {
  const cur = p.ub || [],
    mx = ubMax(p),
    full = cur.length >= mx;
  const note =
    mx === 1 ? '1 ranura (2 a 80k pob., 3 a 180k).' : mx === 2 ? '2 ranuras (3 a 180k pob.).' : 'Máximo de 3 ranuras desbloqueado.';
  return `<h3>Edificios únicos · ${cur.length}/${mx}</h3><p class="note" style="margin:-2px 0 8px">${note}</p><div class="ubl">${Object.entries(
    UBLD,
  )
    .filter(([k, u]) => !u.tec || cur.includes(k) || ubReqOk(0, k))
    .map(([k, u]) => {
      const on = cur.includes(k),
        rq = ubReqOk(0, k),
        c = ubCost(0, k),
        ok = canUb(p, k);
      const foot = on
        ? `<span class="good" style="font-size:12px;font-weight:600">Construido</span><button data-a="ubdel" data-k="${k}" title="Demoler para liberar la ranura">Demoler</button>`
        : `<span>${costH(c, p)}</span><button data-a="ub" data-k="${k}" class="${ok ? 'pri' : ''}" ${ok ? '' : 'disabled'}>${!rq ? 'Requiere ' + ubReqTxt(k) : full ? 'Sin ranuras' : 'Construir'}</button>`;
      return `<div class="tile ub${on ? ' on' : ''}" style="--uc:${u.col}"><div class="ubh"><b><span class="sdot" style="background:${u.col}"></span>${u.n}</b></div><small>${u.d}</small><div class="ubf">${foot}</div></div>`;
    })
    .join('')}</div>`;
}
function excHTML(p) {
  if (p.exc)
    return `<h3>Excavación arqueológica</h3><p class="res">En curso en ${p.name}: faltan ${p.exc.left} turno${p.exc.left > 1 ? 's' : ''} para descubrir una Reliquia.</p>`;
  if (p.excDone || !((p.feats || []).includes('ruinas') || (p.feats || []).includes('hogar'))) return '';
  const ok = canExc(p);
  return `<h3>Excavación arqueológica</h3><div class="tile"><b>Excavar restos antiguos</b><small>${EXC_COST.cr} cr · ${EXC_TURNS} turnos · otorga una Reliquia permanente del imperio</small><div class="btns"><button class="${ok ? 'pri' : ''}" data-a="exc" ${ok ? '' : 'disabled'}>Iniciar excavación</button></div></div>`;
}
// obras de mundos especiales: la actual, la terminada o las que se pueden empezar aquí
function phaseBar(w, names, col) {
  const f = phaseOf(w);
  return `<div class="phb" style="--pc:${col}">${names.map((n, i) => `<i class="${i < f ? 'on' : i === f ? 'cur' : ''}"><span>${n}</span></i>`).join('')}</div>`;
}
function worldHTML(p) {
  if (p.wc) {
    const c = WCLS[p.wc];
    return `<h3>Mundo especial</h3><div class="tech on" style="border-color:${c.col}"><div class="th"><b style="color:${c.col}">${c.n}</b><span class="${p.hun ? 'bad' : 'good'}">${p.hun ? 'Sin mineral' : 'Activo'}</span></div><p class="note" style="margin:4px 0 0">${c.d}</p></div>`;
  }
  if (p.wk) {
    const c = WCLS[p.wk.k];
    return p.wk.o !== 0
      ? ''
      : `<h3>Mundo especial</h3><div class="tile"><b style="color:${c.col}">${c.n}</b><small>Faltan ${p.wk.left} turnos</small>${phaseBar(p.wk, c.ph, c.col)}</div>`;
  }
  const l = Object.keys(WCLS).filter(k => wcFits(p, k) && (k !== 'habitat' || sysOwnS(p.sys) === 0));
  if (!l.length) return '';
  return (
    `<h3>Mundos especiales</h3>` +
    l
      .map(k => {
        const c = WCLS[k],
          w = wcWhy(p, k, 0),
          y = wcPay(p, k, 0);
        return `<div class="tile" style="margin-bottom:6px"><b style="color:${c.col}">${c.n}</b><small>${c.d}</small><small>${costH(wcCost(p, k, 0), y)} · ${c.t} t</small><div class="btns"><button class="${w ? '' : 'pri'}" data-a="wcls" data-k="${k}" ${w ? 'disabled' : ''}>${w || 'Empezar la obra'}</button></div></div>`;
      })
      .join('')
  );
}
let megaHTML = () => ''; // en ui-megaproyectos.js
function terraHTML(p) {
  if (isGas(p)) return '';
  const rate = hasAsc(0, 'biologica') ? 10 : 5,
    tc = terraCost(0);
  if (p.terra) {
    const trg = domR(p).temp,
      left = Math.max(1, Math.ceil(Math.abs(trg - p.temp) / rate)),
      tx = (p.feats || []).includes('toxica');
    return `<h3>Terraformación</h3><p class="res">En curso: ${p.temp}° → ${trg}° (${rate}°/turno · ~${left} t)${tx ? '. Purificará la atmósfera tóxica' : ''}</p>`;
  }
  if (!needsTerra(p, 0)) return '';
  const hasBio = TL(0, 'bio') >= TERRA_REQ,
    ok = canTerra(p),
    tx = (p.feats || []).includes('toxica');
  return `<h3>Terraformación</h3><div class="tile"><b>Proyecto de terraformación</b><small>Mueve la temperatura ${rate}° por turno hacia ${p.mix ? 'el ideal de la mayoría' : 'tu ideal'} (${domR(p).temp}°)${tx ? ' y purifica la atmósfera tóxica' : ''} · ${costH(tc, p)}</small><div class="btns"><button data-a="terra" ${ok ? '' : 'disabled'}>${hasBio ? 'Iniciar terraformación' : 'Requiere Biología ' + TERRA_REQ}</button></div></div>`;
}
// habitantes de un planeta por especie: barra de reparto y una línea por cada una
const spFace = (x, z) => portrait(x.k === 'x' ? G.f[0].race : +x.k, z);
const mixBar = l =>
  `<div class="mixb">${l.map(x => `<i style="width:${(x.s * 100).toFixed(1)}%;background:${x.r.col}"></i>`).join('')}</div>`;
// solo los rasgos que cuentan en un planeta (no los de naves o líderes)
const PLK = ['tax', 'sci', 'grow', 'mine', 'fac', 'trade', 'def', 'pop', 'stab', 'tol'];
const plTraits = r =>
  r.t
    ? `<span class="trs">${r.t
        .map(id => TRAITS[id])
        .filter(t => Object.keys(t.b).some(k => PLK.includes(k)))
        .map(t => `<span class="trt ${t.c > 0 ? 'good' : 'bad'}" title="${bTxt(t.b)}"><b>${t.n}</b></span>`)
        .join('')}</span>`
    : '';
function mixHTML(p) {
  if (!p.mix) return '';
  const l = popsOf(p),
    al = Math.round(mixUnrest(p)),
    mg = p.mg || 0;
  return `<h3>Habitantes</h3>${mixBar(l)}<div class="mixl">${l
    .map(x => {
      const h = Math.round(habR(p, p.owner, x.r) * 100);
      return `<div class="mixr">${spFace(x, 38)}<div><b style="color:${x.r.col}">${x.r.n}</b><small>${fmt(x.n)}k · ${Math.max(1, Math.round(x.s * 100))} %${(r => (r ? ` · <span style="color:${RIGHT_COL[r]}">${RIGHTS[r].n}</span>` : ''))(rightOf(p.owner, x.k))}</small></div><span class="${h >= 60 ? 'good' : h < 25 ? 'bad' : 'warn'}">Clima ${h} %</span>${plTraits(x.r)}</div>`;
    })
    .join('')}</div>
 <p class="note" style="margin:6px 0 0">La producción, el crecimiento y la defensa usan los rasgos de quienes viven aquí. La especie que mejor soporta el clima va ganando peso.</p>${al > 0 ? `<p class="note" style="margin:4px 0 0">Convivencia: −${al} de estabilidad.</p>` : ''}${Math.abs(mg) >= 0.1 ? `<p class="note" style="margin:4px 0 0">Migración reciente: ${mg > 0 ? '+' : '−'}${Math.abs(mg).toFixed(1)}k</p>` : ''}<div class="acts" style="margin-top:6px"><button data-a="goright">Derechos de las especies</button></div>`;
}
// otras especies de tu imperio que vivirían en un mundo libre mejor que la tuya
function bestSpHTML(p) {
  const me = spKey(0),
    mx = maxPop(p, 0),
    l = empSpecies(0)
      .filter(x => x.k !== me && x.n >= COL_MIN)
      .map(x => ({ ...x, m: maxPopR(p, 0, x.r) }))
      .filter(x => x.m > mx)
      .sort((a, b) => b.m - a.m)
      .slice(0, 3);
  return l.length
    ? `<p class="note good" style="margin:6px 0 0">${l.map(x => `<b>${x.r.n}</b>: hasta ${x.m}k`).join(' · ')}</p><p class="note" style="margin:2px 0 0">Estas especies de tu imperio vivirían mejor aquí. Embárcalas desde un planeta donde habiten.</p>`
    : '';
}
function tempBar(p) {
  const mx = p.mix && p.owner === 0,
    r = mx ? domR(p) : RC(0),
    t = tolOf(r) + empTol(0),
    lo = Math.max(0, r.temp - t),
    hi = Math.min(100, r.temp + t),
    h = Math.round(hab(p, 0) * 100);
  return `<h3>Temperatura ${p.temp}° · ${mx ? 'habitabilidad media' : 'habitabilidad para ti'} <span class="${h >= 60 ? 'good' : h < 25 ? 'bad' : 'warn'}">${h} %</span></h3><div class="tbar"><div class="tz" style="left:${lo}%;width:${hi - lo}%"></div><div class="tp" style="left:${p.temp}%"></div></div><div class="ml"><span>0°</span><span>${mx ? 'rango de la mayoría' : 'tu rango'} ${lo}°–${hi}°</span><span>100°</span></div>`;
}
function taxNote(p) {
  const g = growth(p) * 100;
  return `≈ +${income(p).toFixed(0)} cr por turno · crecimiento ${g > 0 ? '+' : ''}${g.toFixed(1)} %`;
}
function tile(p, k, n, d) {
  const c = strCost(p.owner, k),
    lim = k === 'def' ? capDef(p) : cap(p),
    cur = k === 'def' ? Math.ceil(p.def) : p[k],
    f = G.f[0],
    full = cur >= lim,
    crOk = f.cr >= c.cr,
    oreOk = oreAvail(p) >= c.ore,
    ok = !full && crOk && oreOk;
  const fn = { mines: mineRate, fac: income, labs: research }[k],
    unit = { mines: 'mineral', fac: 'cr', labs: 'ciencia' }[k],
    gain = fn ? fn(Object.assign({}, p, { [k]: p[k] + 1 })) - fn(p) : 0;
  const why = full
    ? `Límite alcanzado (${lim}). Crece con la población del planeta.`
    : !crOk && !oreOk
      ? 'Faltan créditos y mineral'
      : !crOk
        ? 'Faltan créditos'
        : !oreOk
          ? 'Faltan minerales disponibles'
          : '';
  const tot = m => `${c.cr * m} créditos${c.ore ? ' y ' + c.ore * m + ' de mineral' : ''}`;
  const mx = full
    ? 0
    : Math.max(0, Math.min(lim - cur, c.cr > 0 ? Math.floor(f.cr / c.cr) : 99, c.ore > 0 ? Math.floor(oreAvail(p) / c.ore) : 99));
  return `<div class="tile bld"><span class="cnt">${cur}/${lim}</span><b>${n}</b><small>${d}${gain > 0 ? ` · cada una <b class="good" style="display:inline">+${gain.toFixed(1)} ${unit}</b>/turno` : ''}</small><div class="meter"><i style="width:${Math.min(100, (cur / lim) * 100)}%"></i></div><small class="bc">Coste: <span class="rc rc-cr ${crOk ? '' : 'bad'}">${ico('cr')}${c.cr}</span>${c.ore ? `<span class="rc rc-ore ${oreOk ? '' : 'bad'}">${ico('ore')}${c.ore}</span>` : ''}${why ? `<br><span class="bad">${why}</span>` : ''}</small><div class="btns"><button data-a="b" data-k="${k}" data-n="1" ${ok ? '' : 'disabled'} title="Construir 1 por ${tot(1)}">+1</button><button data-a="b" data-k="${k}" data-n="5" ${ok ? '' : 'disabled'} title="Construir hasta 5 (hasta ${tot(5)}, según lo que puedas pagar)">+5</button><button data-a="b" data-k="${k}" data-n="${mx}" ${mx > 0 ? '' : 'disabled'} title="Construir todas las que puedas pagar y quepan: ${mx} por ${tot(mx)}">Máx</button></div></div>`;
}
const lrow = s =>
  `<button class="lr" data-ss="${s.id}"><span style="display:flex;align-items:center;gap:8px">${shipSvg(s.type, col(s.owner), 20, s.owner)}${ctag(s.type)}${s.owner === 0 ? s.name : T[s.type].n + ' · ' + (s.owner < 0 ? NEUT[s.owner].n : RC(s.owner).n)}</span><small>${s.owner !== 0 ? '' : (s.adm ? '★ ' : '') + (rankOf(s) ? RANKS[rankOf(s)].n.toLowerCase() + ' · ' : '') + (s.dest != null ? '→ ' + P(s.dest).name : onGuard(s) ? 'en guardia' : 'sin órdenes')}</small></button>`;
function orbitHTML(p) {
  const ss = G.ships.filter(s => s.at === p.id && visS.has(s.id));
  if (!ss.length) return '';
  const mine = ss.filter(s => s.owner === 0);
  const upg = p.owner === 0 && p.yard ? mine.filter(s => upgradeDiff(s) > 0) : [];
  const upgCost = upg.reduce(
    (a, s) => {
      const c = upgradeCost(s, p);
      return { cr: a.cr + c.cr, ore: a.ore + c.ore };
    },
    { cr: 0, ore: 0 },
  );
  const canAny = upg.some(s => canAfford(p, upgradeCost(s, p)));
  return `<h3>En órbita</h3>${mine.length > 1 || upg.length ? `<div class="acts" style="margin:0 0 6px">${mine.length > 1 ? `<button data-a="selall" data-id="${p.id}">Seleccionar mis ${mine.length} naves</button>` : ''}${new Set(mine.filter(s => !isSta(s) && s.fl == null).map(s => s.grp || 0)).size > 1 ? `<button data-a="mergeorb" data-id="${p.id}" title="Junta en un solo grupo del mapa tus naves en órbita que no tienen flota">Juntar grupos (${new Set(mine.filter(s => !isSta(s) && s.fl == null).map(s => s.grp || 0)).size})</button>` : ''}${upg.length ? `<button data-a="upgall" data-id="${p.id}" ${canAny ? '' : 'disabled'}>Mejorar ${upg.length} nave${upg.length > 1 ? 's' : ''} <small>${costH(upgCost, p)}</small></button>` : ''}</div>` : ''}<div class="list">${ss.map(lrow).join('')}</div>`;
}
function sendHTML(p) {
  const mv = movers();
  if (!mv.length || mv.every(s => s.at === p.id)) return '';
  const tr = trip(mv, p);
  return `<div class="acts"><button class="pri" data-a="ctxmove" data-id="${p.id}">Enviar ${mv.length > 1 ? 'la flota' : mv[0].name} aquí · ${tr.n} t</button></div>${!tr.ok ? '<p class="note bad">Alguna nave no tiene ruta hasta aquí.</p>' : ''}`;
}
const SHIPD = {
  exp: 'Explora y revela planetas. Sin armas: huye del combate.',
  col: 'Lleva colonos para fundar colonias en mundos libres.',
  car: 'Transporta colonos o mineral entre planetas.',
  tro: 'Lleva un ejército de asalto: desembárcalo en un planeta enemigo sin defensas orbitales para invadirlo, o úsalo para reforzar la guarnición de uno tuyo. Sin armas.',
  fra: 'Guerra ligera: barata y rápida. Escolta y caza piratas.',
  cru: 'Guerra media: buen equilibrio de casco y ataque.',
  des: 'Guerra pesada: mucho daño y bastante velocidad.',
  aco: 'Buque insignia: casco y daño enormes, pero lento y muy caro.',
};
function shipCard(p, key, q, qFull) {
  const id = kType(key),
    tp = kTpl(0, key),
    t = T[id],
    s = st(id, 0, null, tp),
    c = shipCost(p, key),
    u = unl(0, key),
    f = G.f[0],
    upk = upkOf({ type: id, owner: 0 }),
    oa = oreAvail(p);
  const now = u && canBuildHere(p) && !q.length && canAfford(p, c),
    canQ = u && !now && !qFull,
    why = !u
      ? unl(0, id)
        ? 'Algún componente aún no está investigado'
        : 'Requiere ' + reqTxt(id)
      : !canBuildHere(p)
        ? 'Límite de naves de este turno: se pondrá en cola'
        : f.cr < c.cr && oa < c.ore
          ? 'Faltan créditos y mineral'
          : f.cr < c.cr
            ? 'Faltan créditos'
            : oa < c.ore
              ? 'Faltan minerales'
              : (f.cry || 0) < (c.cry || 0)
                ? 'Faltan cristales'
                : (f.gas || 0) < (c.gas || 0)
                  ? 'Falta gas exótico'
                  : (f.mo || 0) < (c.mo || 0)
                    ? 'Falta materia oscura'
                    : '';
  const act = now ? 'Construir ahora' : canQ ? why || 'Poner en cola' : 'Cola llena';
  return (
    `<button class="shc${u ? '' : ' lock'}" data-a="ship" data-id="${key}" ${now || canQ ? '' : 'disabled'}><span class="shi">${shipSvg(id, u ? col(0) : '#56607a', 34)}</span><span class="shb"><b>${tp ? escH(tp.n) : t.n} ${ctag(id)}</b><small>${tp ? T[id].n + ' · ' + dsTxt(tp) : SHIPD[id] || ''}</small>` +
    (u
      ? `<span class="shs"><span title="Daño por ronda de combate (hasta 10 rondas por batalla)">${t.atk ? '⚔ Daño <b>' + s.atk + '</b>' : '⚔ Sin armas'}</span><span title="Puntos de casco">♥ Casco <b>${s.hp}</b></span><span title="Alcance por turno">➤ Vel. <b>${s.spd}</b></span>${t.cargo ? `<span>▣ Bodega <b>${t.cargo}</b></span>` : `<span>◎ Sensores <b>${s.scan}</b></span>`}</span>
  <span class="shp"><span class="rcost rcost-cr ${f.cr >= c.cr ? '' : 'bad'}">${ico('cr')}${c.cr}</span><span class="rcost rcost-ore ${oa >= c.ore ? '' : 'bad'}">${ico('ore')}${c.ore}</span>${c.cry ? `<span class="rcost rcost-cry ${(f.cry || 0) >= c.cry ? '' : 'bad'}">${ico('cry')}${c.cry}</span>` : ''}${c.gas ? `<span class="rcost rcost-gas ${(f.gas || 0) >= c.gas ? '' : 'bad'}">${ico('gas')}${c.gas}</span>` : ''}${c.mo ? `<span class="rcost rcost-mo ${(f.mo || 0) >= c.mo ? '' : 'bad'}">${ico('mo')}${c.mo}</span>` : ''}<small>mant. ${upk.toFixed(1)} cr/t</small><em>${act}</em></span>`
      : `<span class="shp"><small>${why}</small></span>`) +
    `</span></button>`
  );
}
// invasión: guarnición, desembarco y combate terrestre en el panel del planeta
function invHTML(p) {
  if (p.owner < 0 || isGas(p)) return '';
  const o = p.owner,
    vis = o === 0 || inR.has(p.id) || (p.gb && p.gb.o === 0);
  if (!vis && !G.known[p.id]) return '';
  const gar = garOf(p),
    mx = garMax(p);
  if (p.gb) {
    const g = p.gb,
      mine = g.o === 0,
      tot = Math.max(1, g.str + p.gar),
      odds = invOdds(g.str, p.gar * GAR_FORT);
    return `<div class="tech warb" style="margin-top:10px"><div class="th"><b>Combate terrestre · turno ${g.r + 1}</b><span class="${(mine ? odds === 'desfavorable' : odds !== 'desfavorable') ? 'bad' : 'good'}">${mine ? odds : o === 0 ? 'te invaden' : odds}</span></div>
   <div class="gbar"><i style="width:${(g.str / tot) * 100}%;background:${col(g.o)}"></i><i style="background:${col(o)}"></i></div>
   <div class="ml"><span>${mine ? 'Tus tropas' : 'Invasores (' + RC(g.o).n + ')'} <b>${Math.round(g.str)}</b> <small>/ ${Math.round(g.a0)}</small></span><span>Guarnición <b>${Math.round(p.gar)}</b>${o === 0 ? '' : ' (' + RC(o).n + ')'}</span></div>
   <p class="note" style="margin:4px 0 0">${mine ? 'Los combates siguen cada turno hasta que caiga la guarnición o tus tropas. Desembarcar más transportes refuerza el asalto. La población sufre bajas mientras dura.' : 'Tu guarnición resiste con ventaja de atrincheramiento. Trae transportes de tropas a la órbita para reforzarla.'}</p>
   ${(() => {
     const ts = troopsAt(p, 0);
     if (!ts.length && !(mine && legAt(p, 0).length)) return '';
     return mine
       ? `${legHTML(p)}<div class="acts"><button class="pri" data-a="land" data-id="${p.id}" ${landWhy(p, 0) ? 'disabled' : ''}>Reforzar el asalto <small>+${landStr(p, 0)}</small></button></div>`
       : o === 0
         ? `<div class="acts"><button class="pri" data-a="garinf" data-id="${p.id}">Reforzar la guarnición <small>+${ts.length * armyStr(0)}</small></button></div>`
         : '';
   })()}</div>`;
  }
  if (p.pop < 25) return '';
  if (o === 0) {
    const ts = troopsAt(p, 0);
    return `<div class="tech" style="margin-top:10px"><div class="th"><b>Guarnición</b><span>${gar} / ${mx}</span></div><div class="meter"><i style="width:${Math.min(100, (gar / Math.max(1, mx)) * 100)}%"></i></div>
   <p class="note" style="margin:4px 0 0">Las tropas que defienden el planeta de una invasión. Crecen con la población, las defensas y la Ingeniería, y se recuperan un 10 % por turno; un asedio enemigo las desgasta.</p>
   ${ts.length ? `<div class="acts"><button data-a="garinf" data-id="${p.id}">Reforzar con ${ts.length} transporte${ts.length > 1 ? 's' : ''} <small>+${ts.length * armyStr(0)}</small></button></div>` : ''}</div>`;
  }
  if (!hostile(0, o)) return `<div class="kv" style="margin-top:8px"><div><small>Guarnición</small><b>${gar}</b></div></div>`;
  const ts = troopsAt(p, 0),
    str = landStr(p, 0),
    why = landWhy(p, 0),
    need = troopsNeed(p, 0);
  const msg =
    {
      def: `Destruye primero sus defensas orbitales (quedan ${Math.ceil(p.def)}).`,
      flota: 'Hay naves de guerra enemigas en órbita: derrótalas primero.',
      tropas: `Trae transportes de tropas a la órbita: cada uno aporta ${armyStr(0)} de fuerza y necesitas unos ${need}.`,
      otro: 'Otro imperio ya combate en su superficie.',
    }[why] || '';
  return `<div class="tech warb" style="margin-top:10px"><div class="th"><b>Invasión</b><span>Guarnición ${gar}${besieged(p) ? ' · bombardeada' : ''}</span></div>
  <div class="kv"><div><small>Tus tropas en órbita</small><b>${str ? (ts.length ? ts.length + ' · ' : '') + 'fuerza ' + str : 'ninguna'}</b></div><div><small>Pronóstico</small><b class="${!str ? '' : invOdds(str, gar * GAR_FORT) === 'desfavorable' ? 'bad' : invOdds(str, gar * GAR_FORT) === 'igualada' ? '' : 'good'}">${str ? invOdds(str, gar * GAR_FORT) : '—'}</b></div></div>
  ${p.leg ? `<p class="legg"><img src="${ART[SHIPART[p.leg]] || ''}" alt=""><span><b>${tr(p.leg === 'tit' ? 'Los Titanes guardan este mundo' : 'Los Viltrumitas guardan este mundo')}</b><small>${tr('+40 % de guarnición. En tierra tendrás que derribarlos.')}</small></span></p>` : ''}${legHTML(p)}${msg ? `<p class="note" style="margin:6px 0 0">${msg}</p>` : ''}
  <p class="note" style="margin:4px 0 0">Pon tus naves de guerra en postura de asedio para bombardear la guarnición antes de desembarcar.</p>
  <div class="acts">${canDes() && !p.gb ? `<button class="pri" data-a="landgo" data-id="${p.id}" ${desWhy(p) ? 'disabled' : ''} title="${tr('Tú das las órdenes en la superficie, turno a turno.')}">${tr('Dirigir el desembarco')}</button>` : ''}<button class="${canDes() && !p.gb ? '' : 'pri'}" data-a="land" data-id="${p.id}" ${why ? 'disabled' : ''} title="${tr('Tus tropas combaten solas durante varios turnos.')}">${tr(canDes() && !p.gb ? 'Desembarco automático' : 'Desembarcar tropas')}${str ? ` <small>${str} vs ${gar}</small>` : ''}</button></div></div>`;
}
function planetHTML(p) {
  const own = p.owner === 0,
    k = G.known[p.id],
    o = own ? 0 : k ? k.o : null,
    pt = PTYPES[p.ptype] || PTYPES.continental;
  if (!own && !k) {
    const sk = sysKnown(p.sys);
    return `<div class="hd">${planetSvg(p, 60)}<div><h2>${sk ? p.name : 'Sistema sin explorar'}</h2><p class="sub">${dot(-1)}${sk ? 'Planeta sin explorar' : 'Fuera del alcance de tus sensores'}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}
  <div class="tech" style="margin-top:12px"><b>Datos desconocidos</b><p class="note" style="margin:4px 0 0">El tipo de mundo, su habitabilidad, su veta de mineral y posibles rasgos permanecen ocultos hasta que entre en el alcance de tus sensores.</p><p class="note" style="margin:6px 0 0">Envía un <b>Explorador</b> (o activa su <i>Exploración automática</i>) para cartografiar este sector.</p></div>${orbitHTML(p)}`;
  }
  if (!own) {
    const ownerTxt = isGas(p) ? 'Gigante gaseoso · no habitable' : o < 0 ? 'Sin colonizar' : emp(o) + ' · ' + RC(o).n;
    return `<div class="hd">${planetSvg(p, 60)}<div><h2>${p.name}</h2><p class="sub">${dot(o)}${ownerTxt}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}${featBadges(p)}${isGas(p) ? worldHTML(p) : ''}${
      isGas(p)
        ? `<div class="kv" style="margin-top:8px"><div><small>Habitabilidad</small><b class="bad">No habitable</b></div></div><p class="note">${tr('No se puede colonizar, pero sí reclamar con una estación orbital.')}${G.visited[p.id] && p.dCry > 0 ? tr(` Rico en cristal (${fmt(p.dCry)}): una estación con módulo Colector extrae +${CRY_COL} por turno.`) : ''}${!G.visited[p.id] ? tr(' Sin visitar: puede esconder una anomalía.') : ''}</p>`
        : `${tempBar(p)}
  <div class="kv" style="margin-top:12px"><div><small>Población máx. para ti</small><b>${maxPop(p, 0)}k</b></div><div><small>Veta de mineral</small><b>${fmt(p.dOre)}</b></div>${G.visited[p.id] && p.dCry > 0 ? `<div><small>Veta de cristal</small><b>${fmt(p.dCry)}</b></div>` : ''}${G.visited[p.id] && p.dGas > 0 ? `<div><small>Veta de gas exótico</small><b>${fmt(p.dGas)}</b></div>` : ''}${G.visited[p.id] && p.dMo > 0 ? `<div><small>Veta de materia oscura</small><b>${fmt(p.dMo)}</b></div>` : ''}${k && k.o >= 0 ? `<div><small>Población</small><b>${k.pop}k</b></div><div><small>Defensas</small><b>${k.def}</b></div>` : ''}</div>${o < 0 ? bestSpHTML(p) : ''}${
    k && k.mix
      ? `<h3>Habitantes</h3>${(l =>
          mixBar(l) + `<p class="note" style="margin:4px 0 0">${l.map(x => x.r.n + ' ' + Math.round(x.s * 100) + ' %').join(' · ')}</p>`)(
          Object.entries(k.mix)
            .map(([q, s]) => ({ r: SPR(q), s }))
            .sort((a, b) => b.s - a.s),
        )}`
      : ''
  }${k && k.o >= 0 ? invHTML(p) : ''}${besieged(p) && inR.has(p.id) ? '<p class="note bad">Bajo asedio: produce la mitad y pierde población.</p>' : ''}
  <p class="note">${tr(inR.has(p.id) ? 'Bajo la vigilancia de tus sensores.' : 'Datos del turno ' + k.t + '.')}${!G.visited[p.id] && k.o < 0 ? tr(' Sin visitar: puede esconder rasgos o anomalías.') : ''}${k.o < 0 ? tr(' Lleva un colonizador con colonos para fundar una colonia.') : ''}</p>`
    }${o > 0 && G.dip[o].met && !G.dip[o].vas ? ((G.dip[o].clms || []).includes(p.id) ? `<p class="note good">${tr('Reclamas este sistema.')}</p>` : `<div class="acts">${claimBtn(o, p.id)}</div>`) : ''}${staHTML(p)}${orbitHTML(p)}`;
  }
  const g = growth(p) * 100,
    mp = maxPop(p),
    st_ = stab(p),
    stLbl =
      st_ >= 75 ? 'Próspero (+10 % prod.)' : st_ >= 40 ? 'Estable' : st_ >= 25 ? 'Inestable (−20 % prod.)' : '¡Disturbios! (−20 % prod.)',
    stCls = st_ >= 75 ? 'good' : st_ < 40 ? 'bad' : '';
  const head =
    (tl =>
      tl.length
        ? `<p class="note" style="margin:0 0 8px"><b>${tr('Efectos recientes')}:</b> ${tl.map(([m, e]) => tr(m.s ? `${sg(m.s)} de estabilidad${e ? ' en todo el imperio' : ''} durante ${m.t - G.turn} turnos` : `${sg(m.m * 100)} % de producción durante ${m.t - G.turn} turnos`)).join(' · ')}</p>`
        : '')([...(p.tm || []).map(m => [m, 0]), ...(G.f[0].tm || []).map(m => [m, 1])].filter(([m]) => m.t > G.turn && m.t < 99999)) +
    (p.occ
      ? `<p class="note" style="margin:0 0 8px">${tr('Planeta ocupado: produce un 15 % menos y tiene −5 de estabilidad hasta que firmes la paz o pasen 30 turnos.')}</p>`
      : '') +
    (besieged(p)
      ? '<p class="note bad" style="margin:0 0 8px">⚠ Bajo asedio: produce la mitad, pierde población y edificios. Envía naves de guerra para romperlo.</p>'
      : '') +
    `<div class="hd">${planetSvg(p, 60)}<div><h2>${p.name}<button class="renb" data-a="renp" data-id="${p.id}" title="Renombrar planeta">✎</button></h2><p class="sub">${pt.n}${p.spec ? ' · ' + SPECS[p.spec].n.toLowerCase() : ''}${p.yard && p.spec !== 'astillero' ? ' · astillero' : ''}${p.terra ? ' · terraformando' : ''}</p></div></div>${sysNavHTML(p)}${sendHTML(p)}`;
  const govBar = `<div class="govstrip"><div><b>⚙ Gobernador ${p.gov ? 'activo' : 'inactivo'} · ${p.spec ? SPECS[p.spec].n : 'Equilibrado'}</b><small>${p.gov ? p.govLast || `Gestiona según enfoque · reserva ${G.f[0].govRes ?? 300} cr` : 'Construcción manual · actívalo para delegar edificios y superficie'}</small></div><button class="${p.gov ? 'pri' : ''}" data-a="gov" data-id="${p.id}" aria-pressed="${!!p.gov}">${p.gov ? 'En mando' : 'Asignar'}</button></div>`;
  const ubBdg =
    p.ub && p.ub.length
      ? `<div class="badges">${p.ub.map(k => (UBLD[k] ? `<span class="bdg" style="border-color:${UBLD[k].col}" title="${UBLD[k].d}"><span class="sdot" style="background:${UBLD[k].col}"></span>${UBLD[k].n}</span>` : '')).join('')}</div>`
      : '';
  const resumen = `${govBar}${yields(p)}${featBadges(p)}${ubBdg}${invHTML(p)}
 <div class="ml"><span>Población ${fmt(p.pop)}k de ${mp}k</span><span>${g > 0 ? '+' : ''}${g.toFixed(1)} % por turno</span></div><div class="meter"><i style="width:${Math.min(100, (p.pop / mp) * 100)}%"></i></div>
 <div class="ml" style="margin-top:8px"><span>Estabilidad <b>${st_} %</b></span><span class="${stCls}">${stLbl}</span></div><div class="meter"><i style="width:${st_}%;background:${st_ >= 75 ? 'var(--ok)' : st_ < 40 ? 'var(--bad)' : 'var(--warn)'}"></i></div>
 ${mixHTML(p)}
 ${tempBar(p)}
 <h3 id="taxh">Impuestos ${p.tax} %</h3><input type="range" min="0" max="30" value="${p.tax}" data-a="tax" aria-label="Impuestos"><p class="note" id="taxn" style="margin-top:2px">${taxNote(p)}</p>
 <div class="kv" style="margin-top:12px"><div><small>Mineral local</small><b>${fmt(p.ore)}</b></div><div><small>Disponible en red</small><b class="${inLogNet(p) ? 'good' : 'bad'}">${inLogNet(p) ? fmt(oreAvail(p)) : 'Aislado'}</b></div><div><small>Veta restante</small><b>${p.dOre > 0 ? fmt(p.dOre) : 'Agotada (30 %)'}</b></div></div>
 ${inLogNet(p) ? `<p class="note" style="margin:4px 0 0">En red logística (ancho restante: <b>${Math.round(logRem(0))}/${logCap(0)}</b> min/t).</p>` : '<p class="note bad" style="margin:4px 0 0">Aislado de la red logística: solo puedes usar mineral local hasta conectar una Lonja o liberar la ruta.</p>'}
 ${p.dOre <= 0 && p.mines > 0 ? '<p class="note" style="margin:6px 0 0">Veta superficial agotada: tus minas siguen produciendo al <b>30 %</b> por extracción profunda y reciclaje.</p>' : ''}
 ${(() => {
   const op = mktPrice('ore', false),
     cp = mktPrice('cry', false),
     oc = Math.round(ORE_LOT * op),
     cc = Math.round(10 * cp);
   return `<div class="acts imp" style="margin-top:6px"><button data-a="buyore" title="Comprar en el mercado galáctico (${op} cr/u)" ${G.f[0].cr >= oc ? '' : 'disabled'}>Importar ${rc('ore', ORE_LOT)}<small>${rc('cr', oc)}</small></button><button data-a="buycry" title="Comprar cristal en el mercado galáctico (${cp} cr/u)" ${G.f[0].cr >= cc ? '' : 'disabled'}>Importar ${rc('cry', 10)}<small>${rc('cr', cc)}</small></button></div>`;
 })()}${p.dCry > 0 ? `<p class="note" style="margin:6px 0 0">Veta de cristal: <b>${fmt(p.dCry)}</b>. Tus minas extraen un ${Math.round(CRY_MINE * 100)} % de su producción en cristal.</p>` : ''}${p.dGas > 0 ? `<p class="note" style="margin:4px 0 0">Veta de gas exótico: <b>${fmt(p.dGas)}</b>. Tus minas extraen un ${Math.round(GAS_MINE * 100)} % en gas exótico.</p>` : ''}${p.dMo > 0 ? `<p class="note" style="margin:4px 0 0">Veta de materia oscura: <b>${fmt(p.dMo)}</b>. Tus minas extraen un ${(MO_MINE * 100).toFixed(1)} % en materia oscura.</p>` : ''}
 ${tradeLine(p)}${orbitHTML(p)}`;
  const edif = `${govBar}${specHTML(p)}<h3>Edificios</h3><div class="tiles">${tile(p, 'mines', 'Minas', 'Extraen mineral')}${tile(p, 'fac', 'Fábricas', 'Producen créditos')}${tile(p, 'labs', 'Laboratorios', '+1 de ciencia')}${tile(p, 'def', 'Defensas', 'Protegen el planeta')}</div>${ubHTML(p)}${staHTML(p)}`;
  let ast = `<h3>Astillero${p.yard && !canBuildHere(p) ? ` · límite alcanzado (${p.built | 0}/${buildLim(p)} este turno)` : p.yard && buildLim(p) > 1 ? ` · ${p.megaDone === 'megaast' ? 'Megaastillero' : 'Diques gravitatorios'} (${p.built | 0}/${buildLim(p)} este turno)` : ''}</h3>`;
  if (!p.yard)
    ast += `<div class="tile"><b>Construir astillero</b><small>Permite botar una nave por turno. Sin astillero no puedes construir ni mejorar naves aquí. · ${costH(COST.yard, p)}</small><div class="btns"><button data-a="yard" ${canAfford(p, COST.yard) ? '' : 'disabled'}>Construir</button></div></div>`;
  else {
    const q = p.queue || [],
      qFull = q.length >= 8,
      fcr = G.f[0].cr;
    ast += `<p class="note" style="margin:0 0 8px">Tienes <b>${rc('cr', fmt(fcr))}</b> y <b>${rc('ore', fmt(oreAvail(p)))}</b> disponibles (${fmt(p.ore)} locales). El mantenimiento solo se paga por las naves que superen tu capacidad naval (${navCap(0)}); las estaciones pagan siempre.</p>${(() => {
      const tp = G.f[0].tpls || [];
      return `<h3>Tus plantillas</h3>${tp.length ? `<div class="shl">${tp.map(t => shipCard(p, t.h + '@' + t.id, q, qFull)).join('')}</div>` : '<p class="note">Aún no tienes plantillas de naves de guerra.</p>'}<div class="acts" style="margin:6px 0 4px"><button data-v="dsg">Abrir el diseñador de naves (${kn('dsg')})</button></div><h3>Diseños estándar</h3>`;
    })()}<div class="shl">${BUILDABLE.map(id => shipCard(p, id, q, qFull)).join('')}</div>`;
    if (p.lastShip && unl(0, p.lastShip))
      ast += `<div class="acts" style="margin-top:8px"><button data-a="qrep" ${qFull && (!canBuildHere(p) || !canAfford(p, shipCost(p, p.lastShip))) ? 'disabled' : ''}>Repetir último (${escH(kName(0, p.lastShip))})</button>${q.length > 1 ? '<button data-a="qclr">Vaciar cola</button>' : ''}</div>`;
    if (q.length)
      ast += `<h3>Cola de construcción (${q.length}/8)</h3><div class="qlist">${q
        .map((k, i) => {
          const c = shipCost(p, k);
          return `<div class="qi"><span><small style="color:var(--dim)">#${i + 1}</small>${shipSvg(kType(k), col(0), 18)}<b>${escH(kName(0, k))}</b>${fltOf(kFlt(k)) ? ` <small style="color:var(--ac)">→ <span data-notr>${escH(tr(fltOf(kFlt(k)).n))}</span></small>` : ''} <small style="color:var(--dim)">${rc('cr', c.cr)}${rc('ore', c.ore)}${c.cry ? rc('cry', c.cry) : ''}${c.gas ? rc('gas', c.gas) : ''}${c.mo ? rc('mo', c.mo) : ''}</small></span><button data-a="qdel" data-i="${i}" aria-label="Quitar de la cola">×</button></div>`;
        })
        .join('')}</div>`;
  }
  const mas = surfHTML(p) + excHTML(p) + terraHTML(p) + worldHTML(p) + megaHTML(p);
  const tabs = [
    ['res', 'Resumen', resumen],
    ['edi', 'Edificios', edif],
    ['ast', 'Astillero' + (p.queue && p.queue.length ? ' (' + p.queue.length + ')' : ''), ast],
    [
      'mas',
      'Más' + (mas ? '' : ''),
      mas ||
        '<p class="note">Este planeta no tiene superficie especial, ruinas ni proyectos disponibles ahora mismo. Los megaproyectos aparecen cuando tienes astillero y suficiente ciencia.</p>',
    ],
  ];
  if (!tabs.some(t => t[0] === plTab)) plTab = 'res';
  return (
    head +
    `<div class="tabs ptabs">${tabs.map(([k, n]) => `<button data-ptab="${k}" aria-pressed="${plTab === k}">${n}</button>`).join('')}</div>` +
    tabs.find(t => t[0] === plTab)[2]
  );
}
const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// unidades legendarias en órbita: bajan con las tropas salvo que las dejes arriba
function legHTML(p) {
  return legsIn(p, 0)
    .map(s => {
      const w = s.hp < s.mhp * 0.3,
        on = !s.noland && !w;
      return `<button class="legg${on ? ' on' : ''}" data-a="legdown" data-id="${s.id}" aria-pressed="${on}" ${w ? 'disabled' : ''} title="${tr('Si cae en tierra, la pierdes. Si ganas, vuelve a la órbita.')}"><img src="${ART[SHIPART[s.type]] || ''}" alt=""><span><b data-notr>${escH(tr(s.name))}</b><small>${w ? tr('Demasiado dañada para bajar') : on ? `${tr('Baja con tus tropas')} · +${legStr(s)}` : tr('Se queda en órbita')}</small></span></button>`;
    })
    .join('');
}
