/* transferencia nave ⇄ planeta: tú eliges cuánto cargas, cuánto descargas y con cuántos colonos fundas una colonia */
const XF = {},
  xf = s => XF[s.id] || (XF[s.id] = {});
const xfMax = (s, p, k) => {
  const c = s.cargo,
    o = k === 'pop' ? c.ore : c.pop;
  return Math.floor(
    Math.max(
      c[k],
      Math.min(
        T[s.type].cargo - o,
        c[k] + (k === 'pop' ? Math.min(Math.max(0, p.pop - 5), p.mix && p.emb ? Math.floor((p.mix[p.emb] || 0) * p.pop) : 1e9) : p.ore),
      ),
    ),
  );
};
const xfCol = s => {
  const mx = s.cargo.pop;
  return [Math.min(COL_MIN, mx), mx];
};
function xvText(k, v, s, p) {
  const c = s.cargo;
  if (k === 'col') return `Desembarcan <b>${v}k</b> · quedan a bordo ${c.pop - v}k`;
  if (k === 'coo') return `Desembarcan <b>${v}</b> de mineral`;
  const u = k === 'pop' ? 'k' : '',
    pl = Math.floor(k === 'pop' ? p.pop : p.ore);
  return `Nave <b>${v}${u}</b> · Planeta ${Math.floor(pl - (v - c[k]))}${u}`;
}
function xferHTML(s, p) {
  const c = s.cargo,
    x = xf(s),
    pre = (k, lbl) =>
      `<div class="xp">${[
        [lbl, 0],
        ['25 %', 0.25],
        ['50 %', 0.5],
        ['Todo', 1],
      ]
        .map(([n, f]) => `<button data-a="xset" data-k="${k}" data-f="${f}">${n}</button>`)
        .join('')}</div>`;
  if (isGas(p)) return '<p class="note">Gigante gaseoso: no habitable.</p>';
  if (p.owner === 0) {
    let h = '<h3>Transferencia nave ⇄ planeta</h3><div class="xfer">';
    if (p.mix)
      h += `<div class="xr"><b>Quién embarca</b></div><div class="acts embs">${[
        ['', 'Automático'],
        ...popsOf(p)
          .filter(q => q.n >= 1)
          .map(q => [q.k, q.r.n + ' (' + fmt(q.n) + 'k)']),
      ]
        .map(
          ([q, n]) =>
            `<button data-a="emb" data-k="${q}" class="${(p.emb || '') === q ? 'pri' : ''}" aria-pressed="${(p.emb || '') === q}">${n}</button>`,
        )
        .join('')}</div>`;
    for (const k of ['pop', 'ore']) {
      const M = xfMax(s, p, k),
        v = Math.min(M, x[k] != null ? x[k] : c[k]);
      h += `<div class="xr"><b>${k === 'pop' ? 'Colonos' : 'Mineral'} a bordo</b><span id="xv-${k}">${xvText(k, v, s, p)}</span></div><input type="range" min="0" max="${M}" value="${v}" data-xf="${k}" aria-label="${k === 'pop' ? 'Colonos' : 'Mineral'} a bordo">${pre(k, 'Vaciar')}`;
    }
    return (
      h +
      '<div class="acts"><button class="pri" data-a="xfer">Aplicar transferencia</button></div><small class="note">El deslizador es la cantidad que quedará a bordo. Un planeta conserva siempre 5k de población.</small></div>'
    );
  }
  if (p.owner < 0) {
    const [mn, mx] = xfCol(s),
      v = Math.max(mn, Math.min(mx, x.col != null ? x.col : mx)),
      vo = Math.min(c.ore, x.coo != null ? x.coo : c.ore),
      ok = c.pop > 0;
    let h = `<h3>Fundar colonia en ${p.name}</h3><div class="xfer">`;
    if (!ok) return h + '<p class="note">Necesitas colonos a bordo para fundar una colonia.</p></div>';
    h += `<div class="xr"><b>Colonos</b><span id="xv-col">${xvText('col', v, s, p)}</span></div><input type="range" min="${mn}" max="${mx}" value="${v}" data-xf="col" aria-label="Colonos que desembarcan">${pre('col', 'Mín.')}`;
    if (c.ore)
      h += `<div class="xr"><b>Mineral</b><span id="xv-coo">${xvText('coo', vo, s, p)}</span></div><input type="range" min="0" max="${c.ore}" value="${vo}" data-xf="coo" aria-label="Mineral que desembarca">${pre('coo', 'Nada')}`;
    return (
      h +
      `<div class="acts"><button class="pri" data-a="un">Colonizar con ${v}k</button></div><small class="note">Mínimo ${COL_MIN}k para fundar. Los colonos que no desembarques siguen a bordo para otra colonia. Habitabilidad aquí: ${Math.round(habM(p, 0, cargoMix(s)) * 100)} % (máx. ${maxPopM(p, 0, cargoMix(s))}k).</small></div>`
    );
  }
  return '<p class="note">Este mundo pertenece a otro imperio.</p>';
}
function shipHTML(s) {
  const t = T[s.type],
    x = shSt(s),
    here = s.at != null ? P(s.at) : null,
    sy = shSys(s),
    where = here
      ? 'en órbita de ' + here.name
      : sy != null
        ? 'en el sistema ' + SY(sy).name
        : 'en el hiperespacio' + (s.hop != null ? ' hacia ' + SY(s.hop).name : '');
  if (s.owner !== 0)
    return (
      shipHead(s.type, col(s.owner), t.n, `${emp(s.owner)} · ${where}`, '', s.owner) +
      `<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Ataque</small><b>${x.atk}</b></div><div><small>Velocidad</small><b>${x.spd}</b></div></div>`
    );
  let h =
    shipHead(
      s.type,
      col(0),
      `${s.name}<button class="renb" data-a="rens" data-id="${s.id}" title="Renombrar nave">✎</button>`,
      `${t.n}${t.atk ? ' · ' + RANKS[rankOf(s)].n.toLowerCase() : ''} · ${where}`,
    ) +
    `<div class="kv"><div><small>Casco</small><b>${Math.ceil(s.hp)}/${s.mhp}</b></div><div><small>Velocidad</small><b>${x.spd} al/turno</b></div><div><small>${t.atk ? 'Ataque' : 'Sensores'}</small><b>${t.atk ? x.atk : x.scan}</b></div></div>`;
  if (s.dest != null) {
    const d = P(s.dest);
    h += `<p class="res" style="margin-top:12px">${s.route ? 'Ruta de mineral · ' : s.auto ? (s.type === 'col' ? 'Colonización automática · ' : s.type === 'car' ? 'Logística automática · ' : 'Exploración automática · ') : ''}Rumbo a ${d.name} · llega en ${etaS(s)} turno(s)</p>`;
  } else
    h += `<p class="note">${s.route ? 'Ruta automática activa: espera mineral en el origen para partir.' : s.auto ? (s.type === 'col' ? 'Colonización automática activa: busca mundos habitables libres para colonizar.' : s.type === 'car' ? 'Logística automática activa: abastece tus astilleros/colonias (+140 ancho de banda y bonus comercial).' : 'Exploración automática activa: busca planetas sin visitar de forma autónoma.') : s.hold ? 'En guardia: no aparece en los avisos. ' : 'Toca un planeta en el mapa para enviarla' + (matchMedia('(pointer:fine)').matches ? ' o haz clic derecho sobre él' : '') + '.'}</p>`;
  if (isWarHull(s.type))
    h += `<p class="note dsl">${s.ds ? `Diseño <b>${escH(s.ds.n)}</b>${dsOld(s) ? ' <span class="good">(hay una versión nueva: modernízala en un astillero)</span>' : ''}: ${dsTxt(s.ds)}` : `Diseño estándar: ${dsTxt(stdDesign(0, s.type))} (sigue tu doctrina táctica)`}. <button class="lnk" data-v="dsg">Diseñador</button></p>`;
  if (s.type === 'tro')
    h +=
      '<p class="note dsl">Transporte de tropas: no combate. Llévalo a un planeta enemigo sin defensas orbitales y pulsa «Desembarcar tropas» en su panel.</p>';
  h += fltLine([s]);
  if (t.atk) h += fleetCtl([s]);
  const hasY = myP().some(p => p.yard);
  h += `<div class="acts">${s.dest != null ? '<button data-a="cancel">Detener</button>' : ''}${canUndoMove() ? '<button data-a="undomove" title="Deshacer el último movimiento de este turno (Ctrl+Z)">Deshacer mov.</button>' : ''}${s.type === 'exp' ? `<button data-a="autoexp" class="${s.auto ? 'pri' : ''}">${s.auto ? 'Detener exploración' : 'Exploración automática'}</button>` : ''}${s.type === 'col' ? `<button data-a="autocol" class="${s.auto ? 'pri' : ''}">${s.auto ? 'Detener colonización' : 'Colonización automática'}</button>` : ''}${s.type === 'car' ? `<button data-a="autocar" class="${s.auto ? 'pri' : ''}">${s.auto ? 'Detener logística' : 'Logística automática'}</button>` : ''}<button data-a="hold">${s.hold ? 'Quitar guardia' : 'Mantener posición'}</button>${t.atk && hasY && s.fl == null ? `<button data-a="reinf" data-k="${shKey(s)}" title="Encarga una nave igual en tu astillero más cercano">Reforzar (+1 ${escH(kName(0, shKey(s)))})</button>` : ''}</div>`;
  if (s.type === 'car') h += frouteHTML(s);
  if (upgradeDiff(s) > 0) {
    const gains = upgGains(s);
    if (here && here.owner === 0 && here.yard) {
      const uc = upgradeCost(s, here);
      h += `<h3>Modernización</h3><div class="tile"><b>Mejorar en el astillero de ${here.name}</b><small>${gains} · ${costH(uc)}</small><div class="btns"><button class="pri" data-a="upg" ${canAfford(here, uc) ? '' : 'disabled'}>Mejorar nave</button></div></div>`;
    } else h += `<p class="note">Mejora disponible (${gains}): llévala a un astillero propio para modernizarla.</p>`;
  }
  if (t.cargo) {
    const tot = s.cargo.pop + s.cargo.ore;
    h +=
      `<h3>Bodega ${tot}/${t.cargo} · colonos ${s.cargo.pop}k · mineral ${s.cargo.ore}</h3><div class="meter"><i style="width:${(tot / t.cargo) * 100}%"></i></div>${
        s.cargo.mix
          ? `<p class="note">Colonos: ${Object.entries(s.cargo.mix)
              .sort((a, b) => b[1] - a[1])
              .map(([q, v]) => SPR(q).n + ' ' + Math.round(v * 100) + ' %')
              .join(' · ')}</p>`
          : ''
      }` + (here ? xferHTML(s, here) : '<p class="note">Carga y descarga en órbita de un planeta.</p>');
  }
  return h + outpostHTML(s.at);
}
// postura, veteranía y almirante de una nave o flota propia
// botón de puesto avanzado cuando tus naves orbitan un sistema libre sin estación
function frouteHTML(s) {
  const ps = myP().sort((a, b) => b.ore - a.ore);
  if (ps.length < 2) return '';
  if (s.route) {
    const pa = P(s.route.a),
      pb = P(s.route.b);
    return `<h3>Ruta automática de mineral</h3><div class="tile froute"><b>${pa ? pa.name : '?'} → ${pb ? pb.name : '?'}</b><small>Carga mineral en ${pa ? pa.name : '?'} y lo descarga en ${pb ? pb.name : '?'} de forma repetitiva.</small><div class="btns"><button data-a="fswap">Invertir</button><button data-a="fstop">Cancelar ruta</button></div></div>`;
  }
  const defA = s.at != null && P(s.at).owner === 0 ? s.at : ps[0].id;
  const defB = (ps.find(p => p.id !== defA && p.yard) || ps.find(p => p.id !== defA)).id;
  const opts = selId =>
    ps
      .map(
        p =>
          `<option value="${p.id}"${p.id === selId ? ' selected' : ''}>${escH(p.name)} (${fmt(p.ore)} min${p.yard ? ' · ast.' : ''})</option>`,
      )
      .join('');
  return `<h3>Ruta automática de mineral</h3><div class="tile froute"><small>Lleva mineral de un planeta propio a otro cada viaje sin dar órdenes manuales.</small><div class="frsel"><label>Origen<select id="fra">${opts(defA)}</select></label><label>Destino<select id="frb">${opts(defB)}</select></label></div><div class="btns"><button class="pri" data-a="froute">Activar ruta</button></div></div>`;
}
function outpostHTML(at) {
  if (at == null) return '';
  const p = P(at);
  if (p.owner >= 0 || staAt(p)) return '';
  const w = staWhy(p, 0),
    c = staPay(p, 0, STA_UP[1]);
  return `<h3>Puesto avanzado</h3><div class="tile sta"><small>Construye una estación orbital en ${p.name}: reclama el sistema (nadie más podrá colonizarlo), amplía tus sensores y admite módulos.</small><div class="btns"><button data-a="stahere" data-id="${p.id}" ${w ? 'disabled' : ''}>${w && w !== 'Faltan recursos' ? w : 'Construir · ' + c.cr + ' cr'}</button></div></div>`;
}
function fleetCtl(ss) {
  const war = ss.filter(s => T[s.type].atk > 0);
  if (!war.length) return '';
  const cur = war.every(s => (s.post || 'agr') === (war[0].post || 'agr')) ? war[0].post || 'agr' : null;
  const rk = [0, 0, 0];
  for (const s of war) rk[rankOf(s)]++;
  const ad = war.find(s => s.adm),
    cand = war.slice().sort((a, b) => T[b.type].hp - T[a.type].hp)[0];
  let h = `<h3>Postura${cur ? '' : ' · mixta'}</h3><div class="seg post">${Object.entries(POSTS)
    .map(([k, v]) => `<button data-a="post" data-k="${k}" aria-pressed="${cur === k}" title="${v.d}">${v.n}</button>`)
    .join('')}</div><p class="note">${cur ? POSTS[cur].d : 'Las naves tienen posturas distintas.'}</p>`;
  h += `<p class="note" style="margin-top:6px">Veteranía: ${rk
    .map((n, i) => (n ? `${n} ${RANKS[i].n.toLowerCase()}${n > 1 ? 's' : ''}` : ''))
    .filter(Boolean)
    .join(' · ')}. Ganan experiencia al sobrevivir a combates; veteranas +10 % de ataque y élite +20 %.</p>`;
  if (ad)
    h += `<div class="tile adm"><b>★ Almirante ${ad.adm.n} · ${ADMT[ad.adm.t].n}</b><small>${ADMT[ad.adm.t].d} Va a bordo de ${ad.name}${ad.adm.v ? ` · ${ad.adm.v} combate${ad.adm.v > 1 ? 's' : ''}` : ''}.</small></div>`;
  else {
    const ok = canAdm(cand),
      full = admCount(0) >= maxAdm(0);
    h += `<h3>Almirante</h3><p class="note">${full ? `Tienes ${admCount(0)} de ${maxAdm(0)} almirantes (uno más por cada 6 planetas).` : `Nombra un almirante para esta ${ss.length > 1 ? 'flota' : 'nave'} (${ADMCOST} cr). Si su nave cae, se pierde.`}</p><div class="acts">${Object.entries(
      ADMT,
    )
      .map(([k, v]) => `<button data-a="adm" data-k="${k}" ${ok ? '' : 'disabled'} title="${v.d}">${v.n}</button>`)
      .join('')}</div>`;
  }
  return h;
}
function groupHTML(ss) {
  const o = ss[0].owner,
    own = o === 0,
    best = ss.slice().sort((a, b) => T[b.type].hp - T[a.type].hp)[0];
  const spd = Math.min(...ss.map(s => shSt(s).spd)),
    atk = ss.reduce((a, s) => a + shSt(s).atk, 0),
    hp = ss.reduce((a, s) => a + Math.ceil(s.hp), 0),
    mhp = ss.reduce((a, s) => a + s.mhp, 0);
  const sameAt = ss.every(s => s.at != null && s.at === ss[0].at) ? P(ss[0].at) : null;
  const at = sameAt ? 'en órbita de ' + sameAt.name : 'en el espacio';
  const comp = Object.entries(ss.reduce((m, s) => ((m[s.type] = (m[s.type] || 0) + 1), m), {}))
    .sort((a, b) => T[b[0]].hp - T[a[0]].hp)
    .map(([k, n]) => `<span class="cmp">${shipSvg(k, col(o), 16, o)}${ctag(k)}${n}× ${T[k].n}</span>`)
    .join('');
  let h =
    shipHead(
      best.type,
      col(o),
      own && ss[0].fl != null && ss.every(s => s.fl === ss[0].fl) && fltOf(ss[0].fl)
        ? `<span data-notr>${escH(tr(fltOf(ss[0].fl).n))}</span>`
        : `Flota de ${ss.length} naves`,
      (own ? '' : emp(o) + ' · ') + at,
      '',
      o,
    ) +
    `<div class="cmps">${comp}</div>` +
    `<div class="kv"><div><small>Velocidad de flota</small><b>${spd} al/turno</b></div><div><small>Ataque total</small><b>${atk}</b></div><div><small>Casco</small><b>${hp}/${mhp}</b></div>${own ? `<div><small>Mantenimiento si superas la capacidad</small><b>${fmt(ss.reduce((a, s) => a + upkOf(s), 0))} cr/t</b></div>` : ''}</div>`;
  if (own) {
    const mixed = ss.some(s => T[s.type].atk) && ss.some(s => !T[s.type].atk);
    const upg = sameAt && sameAt.owner === 0 && sameAt.yard ? ss.filter(s => upgradeDiff(s) > 0) : [];
    const uc = upg.reduce(
      (a, s) => {
        const c = upgradeCost(s, sameAt);
        return { cr: a.cr + c.cr, ore: a.ore + c.ore };
      },
      { cr: 0, ore: 0 },
    );
    const canAny = upg.some(s => canAfford(sameAt, upgradeCost(s, sameAt)));
    const wClasses = [...new Set(ss.filter(s => T[s.type].atk && unl(0, shKey(s))).map(shKey))];
    const hasY = myP().some(p => p.yard);
    h +=
      fltLine(ss) +
      fleetCtl(ss) +
      `<p class="note">Toca un planeta para mover la flota: viajan juntas a la velocidad de la más lenta.</p><div class="acts">${ss.some(s => s.dest != null) ? '<button data-a="cancel">Detener</button>' : ''}${canUndoMove() ? '<button data-a="undomove" title="Deshacer el último movimiento de este turno (Ctrl+Z)">Deshacer mov.</button>' : ''}<button data-a="hold">${ss.every(s => s.hold) ? 'Quitar guardia' : 'Mantener posición'}</button>${mixed ? '<button data-a="war">Solo naves de guerra</button>' : ''}${upg.length ? `<button class="pri" data-a="upgall" ${canAny ? '' : 'disabled'}>Mejorar ${upg.length} nave${upg.length > 1 ? 's' : ''} <small>${costH(uc)}</small></button>` : ''}</div>`;
    if (hasY && wClasses.length && !ss.some(s => s.fl != null))
      h += `<div class="acts" style="margin-top:6px">${wClasses.map(k => `<button data-a="reinf" data-k="${k}" title="Pone en cola en el astillero más cercano">Reforzar +1 ${escH(kName(0, k))}</button>`).join('')}</div>`;
  }
  return (
    h +
    (own && ss.every(x => x.at === ss[0].at) ? outpostHTML(ss[0].at) : '') +
    `<h3>Naves</h3><div class="list">${ss.map(lrow).join('')}</div>`
  );
}
