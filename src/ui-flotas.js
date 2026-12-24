/* ---------- gestor de flotas: panel (view==='flt') ---------- */
let FLTO = null,
  FLTT = 'want',
  FSP = {};
const fltOpen = (id, tab) => {
  FLTO = id;
  FLTT = tab || 'want';
  FSP = {};
};
const fltSort = ks => ks.sort((a, b) => T[kType(b)].hp - T[kType(a)].hp || (a < b ? -1 : 1));
const fltKName = k => {
  const t = kTpl(0, k);
  return t ? `<span data-notr>${escH(t.n)}</span>` : `<span>${T[kType(k)].n}</span>`;
};
// dónde está la flota
function fltWhere(f) {
  const c = fltCore(f)[0];
  if (!c) return '<span>Sin naves</span>';
  if (c.dest != null) return `<span>→ ${P(c.dest).name} · ${etaS(c)}t</span>`;
  return `<span>${c.at != null ? P(c.at).name : 'En el espacio'}</span>`;
}
function fltStat(f) {
  const ss = fltShips(f),
    jn = ss.filter(s => s.jn).length,
    q = fltSum(fltQueued(f)),
    st = fltStray(f).length;
  return `${fltWhere(f)}${jn ? `<span class="ac">${jn} de camino</span>` : ''}${q ? `<span class="ac">${q} en astilleros</span>` : ''}${st ? `<span class="am">${st} lejos</span>` : ''}${f.auto ? '<span class="ac">refuerzo automático</span>' : ''}`;
}
const stepper = (a, id, k, lo, hi) =>
  `<span class="stp"><button data-a="${a}" data-id="${id}" data-k="${k}" data-n="-1" ${lo ? 'disabled' : ''} aria-label="Quitar uno">−</button><button data-a="${a}" data-id="${id}" data-k="${k}" data-n="1" ${hi ? 'disabled' : ''} aria-label="Añadir uno">+</button></span>`;
function fltCard(f) {
  const ss = fltShips(f),
    h = fltCount(ss),
    core = fltCore(f),
    miss = fltMiss(f),
    nm = fltSum(miss),
    pl = nm ? fltPlan(f) : [],
    c = fltCost(pl),
    on = FLTO === f.id,
    W = fltSum(f.want);
  const ks = fltSort([...new Set([...Object.keys(h), ...Object.keys(f.want)])]),
    hull = fltHull(ss),
    dk = hull < 0.9 ? fltDock(f) : null,
    war = ss.filter(s => T[s.type].atk > 0);
  const adm = ss.find(s => s.adm);
  let b = `<div class="tile fcd${on ? ' on' : ''}${ss.length ? '' : ' mt'}"><button class="fh" data-a="fltopen" data-id="${f.id}" aria-expanded="${on}"><span class="fn"><b data-notr>${escH(tr(f.n))}</b><small class="fst">${fltStat(f)}</small></span><span class="fc${ss.length < W ? ' am' : ''}" title="Naves que tiene y naves que quieres">${ss.length}${W > ss.length ? '<i>/' + W + '</i>' : ''}</span></button>
  <div class="fsh">${ks.map(k => `<span class="${h[k] ? '' : 'no'}">${shipSvg(kType(k), h[k] ? col(0) : '#56607a', 38, 0)}<em>${h[k] || 0}${(f.want[k] || 0) > (h[k] || 0) ? `<i>/${f.want[k]}</i>` : ''}</em></span>`).join('') || '<small class="note">Elige abajo qué naves quieres en esta flota.</small>'}</div>
  ${ss.length ? `<div class="fbar"><span title="Ataque total">⚔ ${war.reduce((a, s) => a + shSt(s).atk, 0)}</span><span title="Casco medio de la flota" class="${hull < 0.5 ? 'bad' : ''}">♥ ${Math.round(hull * 100)} %</span>${adm ? `<span class="am" title="${ADMT[adm.adm.t].d}">★ <span data-notr>${escH(adm.adm.n)}</span></span>` : ''}</div>` : ''}
  <div class="acts">${ss.length ? `<button data-a="fltsel" data-id="${f.id}">Seleccionar</button>` : ''}${pl.length ? `<button class="pri" data-a="fltreinf" data-id="${f.id}">Reforzar +${pl.length} <small>${costH(c, null)}</small></button>` : ''}${dk && core[0].at !== dk.id && core[0].dest !== dk.id ? `<button data-a="fltdock" data-id="${f.id}">Reparar en ${dk.name}</button>` : ''}${fltStray(f).length ? `<button data-a="fltrally" data-id="${f.id}">Reagrupar</button>` : ''}</div>`;
  if (nm && !pl.length)
    b += `<p class="note bad">${fltYards().length ? 'Astilleros llenos o sin el diseño: no se puede encargar lo que falta.' : 'Necesitas un astillero para reforzar la flota.'}</p>`;
  if (!on) return b + '</div>';
  const others = G.flts.filter(x => x !== f),
    cs = fltCount(core),
    tabs = [
      ['want', 'Composición'],
      ...(ss.length > 1 ? [['split', 'Dividir']] : []),
      ...(others.length && ss.length ? [['join', 'Unir']] : []),
    ];
  if (!tabs.some(t => t[0] === FLTT)) FLTT = 'want';
  b += `<div class="seg ftabs">${tabs.length > 1 ? tabs.map(([k, n]) => `<button data-a="flttab" data-k="${k}" aria-pressed="${FLTT === k}">${n}</button>`).join('') : ''}</div>`;
  const row = (k, mid, st) =>
    `<div class="frow">${shipSvg(kType(k), col(0), 26, 0)}<span class="fk">${fltKName(k)}</span><span class="fnum">${mid}</span>${st}</div>`;
  if (FLTT === 'want') {
    const q = fltQueued(f),
      all = [...BUILDABLE, ...(G.f[0].tpls || []).map(t => t.h + '@' + t.id)].filter(k => fltKeyOk(k) && unl(0, k) && !ks.includes(k));
    b +=
      `<p class="note">Decide cuántas naves de cada clase quieres. Al reforzar, los astilleros construyen las que falten y se reúnen solas con la flota.</p>` +
      ks
        .map(k =>
          row(
            k,
            `${h[k] || 0}/${f.want[k] || 0}${q[k] ? ` <small>+${q[k]}</small>` : ''}`,
            stepper('fltwant', f.id, k, !f.want[k], !fltKeyOk(k) || !unl(0, k) || f.want[k] >= FLT_WANT),
          ),
        )
        .join('') +
      (all.length
        ? `<div class="fadd">${fltSort(all)
            .map(k => `<button data-a="fltwant" data-id="${f.id}" data-k="${k}" data-n="1">+ ${fltKName(k)}</button>`)
            .join('')}</div>`
        : '') +
      `<label class="fauto"><input type="checkbox" data-fltauto="${f.id}" ${f.auto ? 'checked' : ''}><span>Reforzar sola cada turno, si hay dinero</span></label>`;
  } else if (FLTT === 'split') {
    const n = fltSum(FSP),
      ok = n > 0 && n < ss.length && G.flts.length < FLT_MAX;
    b +=
      `<p class="note">Elige las naves que se separan. Formarán una flota nueva en el mismo sitio.</p>` +
      fltSort(Object.keys(cs))
        .map(k => row(k, `${FSP[k] || 0}/${cs[k]}`, stepper('fltsp', f.id, k, !FSP[k], (FSP[k] || 0) >= cs[k])))
        .join('') +
      `<div class="acts"><button class="pri" data-a="fltsplit" data-id="${f.id}" ${ok ? '' : 'disabled'}>Crear flota con ${n} naves</button></div>`;
  } else
    b += `<p class="note">La otra flota viaja hasta esta y las dos quedan como una sola.</p><div class="fadd">${others.map(x => `<button data-a="fltmerge" data-id="${f.id}" data-n="${x.id}"><span data-notr>${escH(tr(x.n))}</span> <small>${fltShips(x).length}</small></button>`).join('')}</div>`;
  return (
    b +
    `<div class="acts ffoot"><button data-a="fltren" data-id="${f.id}">Cambiar nombre</button>${fltSum(fltQueued(f)) ? `<button data-a="fltcancel" data-id="${f.id}">Cancelar encargos</button>` : ''}<button data-a="fltdrop" data-id="${f.id}" title="Las naves siguen siendo tuyas, pero sin flota">Disolver</button></div></div>`
  );
}
// naves de guerra y transportes sin flota, juntas por el sitio en el que están
function fltLoose() {
  const g = new Map();
  for (const s of G.ships) {
    if (!fltCan(s) || s.fl != null) continue;
    const k = s.at != null ? 'p' + s.at + '|' + (s.dest ?? '') : Math.round(s.x) + ',' + Math.round(s.y) + '|' + s.dest;
    if (!g.has(k)) g.set(k, []);
    g.get(k).push(s);
  }
  return [...g.values()].sort((a, b) => b.length - a.length);
}
function fltHTML() {
  const fl = G.flts || [],
    ls = fltLoose(),
    n = G.ships.filter(s => s.owner === 0 && !isSta(s) && !s.fed).length,
    cp = navCap(0),
    up = upkeep(0),
    all = fl.flatMap(fltPlan);
  let h = `<div class="kv"><div><small>Capacidad naval</small><b class="${n > cp ? 'am' : ''}">${n}/${cp}</b></div><div title="Solo pagan las naves que superan la capacidad naval, y las estaciones"><small>Mantenimiento</small><b>${fmt(up)} cr/t</b></div></div>
  <div class="acts"><button data-a="fltnew" ${fl.length >= FLT_MAX ? 'disabled' : ''}>+ Nueva flota</button>${all.length && fl.length > 1 ? `<button class="pri" data-a="fltreinfall">Reforzar todas +${all.length} <small>${costH(fltCost(all), null)}</small></button>` : ''}</div>`;
  if (!fl.length)
    h += `<p class="note">Agrupa tus naves de guerra en flotas con nombre: se mueven juntas, puedes decidir qué naves debe tener cada una y reponer las bajas con un clic.</p>`;
  else h += `<h3>Flotas (${fl.length})</h3><div class="flts">${fl.map(fltCard).join('')}</div>`;
  if (ls.length)
    h += `<h3>Naves sin flota</h3><div class="flts">${ls
      .map(ss => {
        const s = ss[0],
          ids = ss.map(x => x.id).join();
        return `<div class="tile fcd lo"><button class="fh" data-sg="${ids}"><span class="fn"><small class="fst"><span>${s.dest != null ? `→ ${P(s.dest).name} · ${etaS(s)}t` : s.at != null ? P(s.at).name : 'En el espacio'}</span></small></span></button><div class="fsh">${fltSort(
          Object.keys(fltCount(ss)),
        )
          .map(k => `<span>${shipSvg(kType(k), col(0), 32, 0)}<em>${fltCount(ss)[k]}</em></span>`)
          .join('')}</div>
   <div class="acts"><button data-a="fltmk" data-k="${ids}" ${fl.length >= FLT_MAX ? 'disabled' : ''}>Crear flota</button>${fl.length ? `<select data-fltadd="${ids}" aria-label="Añadir a una flota"><option value="">Añadir a…</option>${fl.map(f => `<option value="${f.id}" data-notr>${escH(tr(f.n))}</option>`).join('')}</select>` : ''}</div></div>`;
      })
      .join('')}</div>`;
  return h;
}
// línea de flota en el panel de una nave o de un grupo seleccionado
function fltLine(ss) {
  const can = ss.filter(fltCan);
  if (!can.length) return '';
  const ids = [...new Set(can.map(s => s.fl ?? null))],
    f = ids.length === 1 ? fltOf(ids[0]) : null;
  if (f) {
    const m = fltPlan(f);
    return `<div class="fln"><span>${ico('ship')}<b data-notr>${escH(tr(f.n))}</b>${can.every(s => s.jn) ? '<small>de camino a reunirse</small>' : ''}</span><button data-a="fltview" data-id="${f.id}">Gestionar</button>${m.length ? `<button class="pri" data-a="fltreinf" data-id="${f.id}">Reforzar +${m.length}</button>` : ''}${can.length < fltCore(f).length || can.every(s => s.jn) ? `<button data-a="fltout">Sacar de la flota</button>` : ''}</div>`;
  }
  return `<div class="fln"><span>${ico('ship')}<small>${ids.length > 1 ? 'Naves de varias flotas' : 'Sin flota asignada'}</small></span><button data-a="fltmk" data-k="${can.map(s => s.id).join()}" ${(G.flts || []).length >= FLT_MAX ? 'disabled' : ''}>Crear flota</button></div>`;
}
// fila de cada flota en la lista lateral
function fltRows(ids) {
  return (G.flts || [])
    .map(f => {
      const ss = fltShips(f),
        c = fltCore(f),
        W = fltSum(f.want),
        g = (c.length ? c : ss).map(s => s.id),
        on = g.length && ids.length === g.length && g.every(i => ids.includes(i));
      const w = ss.length < W ? `<b class="am">${ss.length}/${W}</b>` : ss.length,
        best = ss.slice().sort((a, b) => T[b.type].hp - T[a.type].hp)[0];
      return `<button class="ol${on ? ' on' : ''}" ${g.length ? `data-sg="${g.join()}"` : `data-a="fltview" data-id="${f.id}"`}><span class="nm">${shipSvg(best ? best.type : 'fra', best ? col(0) : '#56607a', 18, 0)}<span class="fnm" data-notr>${escH(tr(f.n))}</span></span><span class="mt">${w} · ${fltWhere(f)}</span></button>`;
    })
    .join('');
}
/* acciones: devuelve true si la ha atendido */
function fltAct(d, mv) {
  const f = fltOf(+d.id),
    pick = k =>
      String(k)
        .split(',')
        .map(i => G.ships.find(s => s.id === +i))
        .filter(Boolean);
  const said = (r, n) => {
    if (r.now + r.q) {
      playSfx('build');
      log(
        n > 1
          ? `Refuerzos encargados: ${r.now + r.q} naves para ${n} flotas.`
          : `Refuerzos encargados: ${r.now + r.q} nave${r.now + r.q > 1 ? 's' : ''}.`,
        'g',
      );
    }
  };
  switch (d.a) {
    case 'fltview':
      view = 'flt';
      if (f) fltOpen(f.id);
      break;
    case 'fltopen':
      if (FLTO === +d.id) FLTO = null;
      else fltOpen(+d.id);
      playSfx('click');
      break;
    case 'flttab':
      FLTT = d.k;
      FSP = {};
      break;
    case 'fltnew': {
      const n = fltNew([]);
      if (n) {
        n.nw = 1;
        if (!G.flts.includes(n)) G.flts.push(n);
        fltOpen(n.id);
        playSfx('build');
      }
      break;
    }
    case 'fltmk': {
      const n = fltNew(pick(d.k));
      if (n) {
        view = 'flt';
        fltOpen(n.id);
        playSfx('build');
      }
      break;
    }
    case 'fltsel': {
      const c = fltCore(f),
        l = c.length ? c : fltShips(f);
      if (!l.length) break;
      sel = l.length === 1 ? { k: 's', id: l[0].id } : { k: 'g', ids: l.map(s => s.id) };
      view = 'sel';
      center(l[0]);
      playSfx('click');
      break;
    }
    case 'fltreinf':
      said(fltReinf(f), 1);
      break;
    case 'fltreinfall': {
      const r = { now: 0, q: 0 };
      let n = 0;
      for (const x of G.flts) {
        const y = fltReinf(x);
        if (y.now + y.q) n++;
        r.now += y.now;
        r.q += y.q;
      }
      said(r, n);
      break;
    }
    case 'fltdock': {
      const p = fltDock(f);
      if (p) {
        orderMove(fltCore(f), p.id);
        playSfx('click');
      }
      break;
    }
    case 'fltrally':
      fltRally(f);
      playSfx('click');
      break;
    case 'fltwant':
      fltWant(f, d.k, +d.n);
      break;
    case 'fltsp': {
      const m = fltCount(fltCore(f))[d.k] || 0,
        n = Math.max(0, Math.min(m, (FSP[d.k] || 0) + +d.n));
      if (n) FSP[d.k] = n;
      else delete FSP[d.k];
      break;
    }
    case 'fltsplit': {
      const n = fltSplit(f, FSP);
      if (n) {
        fltOpen(n.id);
        playSfx('build');
      }
      break;
    }
    case 'fltmerge': {
      fltMerge(f, fltOf(+d.n));
      fltOpen(f.id);
      playSfx('build');
      break;
    }
    case 'fltren': {
      const n = prompt(tr('Nuevo nombre de la flota:'), tr(f.n));
      if (n && n.trim()) f.n = n.trim().slice(0, 24);
      break;
    }
    case 'fltcancel':
      fltCancel(f);
      playSfx('click');
      break;
    case 'fltdrop':
      fltDrop(f);
      FLTO = null;
      playSfx('click');
      break;
    case 'fltout':
      for (const s of mv)
        if (s.fl != null) {
          fltLeave(s);
          s.grp = G.gid = (G.gid || 0) + 1;
        }
      fltPrune();
      playSfx('click');
      break;
    default:
      return false;
  }
  return true;
}
$('#wrap').addEventListener('change', e => {
  const a = e.target.dataset.fltauto,
    d = e.target.dataset.fltadd;
  if (a != null) {
    const f = fltOf(+a);
    if (f) f.auto = e.target.checked;
  } else if (d != null) {
    const f = fltOf(+e.target.value);
    if (!f) return;
    fltAdd(
      f,
      d
        .split(',')
        .map(i => G.ships.find(s => s.id === +i))
        .filter(Boolean),
    );
    fltOpen(f.id);
    playSfx('click');
  } else return;
  save();
  render();
});
