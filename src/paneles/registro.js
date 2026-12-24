function logHTML() {
  const bs = (G.battles || []).slice(0, 6);
  let h = `<h2>Diario y registro</h2><div class="tabs"><button data-ltab="sit" aria-pressed="${logTab === 'sit'}">Situaciones</button><button data-ltab="pre" aria-pressed="${logTab === 'pre'}">Precursores</button><button data-ltab="all" aria-pressed="${logTab === 'all'}">Historial</button></div>`;
  if (logTab === 'pre') return h + preHTML();
  if (logTab === 'sit') {
    const sits = [];
    {
      const x = sitHTML();
      if (x) sits.push(x);
    }
    {
      const x = preSit();
      if (x) sits.push(x);
    }
    if (G.crisis && G.crisis.active && G.crisis.p != null) {
      const ct = CRISIS_TYPES[G.crisis.k] || CRISIS_TYPES.enjambre;
      sits.push(
        `<div class="sit" style="border-color:${col(CRI)}"><div><b style="color:${col(CRI)}">CRISIS: ${ct.n}</b><small>Nexo en ${P(G.crisis.p).name} · ${ct.tip}</small></div><button class="pri" data-p="${G.crisis.p}">Ver</button></div>`,
      );
    }
    const ch = G.chains && G.chains.active;
    if (ch) {
      const cn =
        {
          prec: 'Señal precursora',
          merc: 'Flotilla errante',
          eco: 'Ecos de la colmena',
          viltrum: 'Legado de Viltrum',
          cyber: 'Night City',
          aot: 'Paradis y Marley',
          kyber: 'Estrella Kyber',
          halo: 'El Anillo Sagrado',
        }[ch.k] || ch.k;
      sits.push(
        `<div class="sit"><div><b>Cadena: ${cn} (${ch.step}/3)</b><small>${ch.queued ? 'Suceso pendiente' : 'Siguiente fase en ' + Math.max(1, ch.nextTurn - G.turn) + ' t'}</small></div>${ch.p != null ? `<button data-p="${ch.p}">Ver</button>` : ''}</div>`,
      );
    }
    if (G.council && G.council.vote) {
      const v = G.council.vote;
      sits.push(
        `<div class="sit"><div><b>Consejo: ${v.repeal ? 'Derogar' : 'Aprobar'} ${LAWS[v.law].n}</b><small>Quedan ${v.left} t · tu voto: ${v.votes[0] ? { yes: 'a favor', no: 'en contra', abs: 'abstención' }[v.votes[0]] : 'pendiente'}</small></div><button data-a="gocon">Votar</button></div>`,
      );
    }
    for (const p of myP().filter(x => x.exc))
      sits.push(
        `<div class="sit"><div><b style="color:#f4c14e">Excavación en ${p.name}</b><small>Faltan ${p.exc.left} t para descubrir una Reliquia</small>${sitBar(100 - (p.exc.left / EXC_TURNS) * 100, '#f4c14e')}</div><button data-sp="${p.id}">Ver</button></div>`,
      );
    for (const p of G.planets.filter(x => x.wk && x.wk.o === 0))
      sits.push(
        `<div class="sit"><div><b style="color:${WCLS[p.wk.k].col}">${WCLS[p.wk.k].n} (${p.name})</b><small>Faltan ${p.wk.left} t para completar</small>${sitBar(100 - (p.wk.left / p.wk.t) * 100, WCLS[p.wk.k].col)}</div><button data-sp="${p.id}">Ver</button></div>`,
      );
    for (const p of myP().filter(x => stab(x) < 40 && (x.rb || 0) < 10))
      sits.push(
        `<div class="sit"><div><b class="bad">Estabilidad baja en ${p.name} (${stab(p)} %)</b><small>Baja impuestos, refuerza defensas o activa Ley Marcial</small></div><button data-sp="${p.id}">Ver</button></div>`,
      );
    for (const p of myP().filter(x => x.terra)) {
      const rate = hasAsc(0, 'biologica') ? 10 : 5;
      sits.push(
        `<div class="sit"><div><b>Terraformando ${p.name}</b><small>${p.temp}° → ${domR(p).temp}° (~${Math.max(1, Math.ceil(Math.abs(domR(p).temp - p.temp) / rate))} t)</small></div><button data-sp="${p.id}">Ver</button></div>`,
      );
    }
    const pb = G.ships.find(s => s.type === 'pbase');
    if (pb && pb.at != null && !midIs('cau'))
      sits.push(
        `<div class="sit"><div><b style="color:${col(PIR)}">Base pirata en ${P(pb.at).name}</b><small>Botín al destruirla: 400 cr y 100 ciencia</small></div><button data-p="${pb.at}">Ver</button></div>`,
      );
    const mons = G.ships.filter(s => s.type === 'mon');
    if (mons.length)
      sits.push(
        `<div class="sit"><div><b style="color:${col(MON)}">${mons.length > 1 ? `${mons.length} Leviatanes` : '1 Leviatán'} del vacío</b><small>Protegen planetas ricos en la galaxia</small></div></div>`,
      );
    const batBox = bs.length
      ? `<div class="list">${bs.map(b => `<button class="lr" data-bat="${b.id}"><span>${dot(b.conq ? b.conq.to : b.pin ? 0 : b.sides[0].o)}<b>${b.pn}</b> <small>T${b.t} · ${b.rounds.length} ronda${b.rounds.length > 1 ? 's' : ''}</small></span><small class="${b.win === true ? 'good' : b.win === false ? 'bad' : ''}">${b.conq ? (b.conq.to === 0 ? 'Conquista' : b.conq.from === 0 ? 'Perdido' : 'Conquista') : b.win === true ? 'Victoria' : b.win === false ? 'Derrota' : 'Combate'}</small></button>`).join('')}</div>`
      : '<p class="note">Sin combates recientes.</p>';
    return (
      h +
      `<div class="cmd2w"><div><h3 style="margin-top:0">Situaciones activas</h3>${sits.join('') || '<p class="note">Sin proyectos ni amenazas activas en este momento.</p>'}</div><div><h3 style="margin-top:0">Informes de batalla</h3>${batBox}</div></div>`
    );
  }
  const matchLog = l => {
    if (logFilt === 'imp' && !l.c && l.b == null) return false;
    if (
      logFilt === 'bat' &&
      l.b == null &&
      !/combate|batalla|asedio|invasión|guarnición|derrota|victoria|aniquilad|destruid|pirata|crisis|leviatán|guerra/i.test(l.m)
    )
      return false;
    if (
      logFilt === 'dip' &&
      !/contacto|comercio|alianza|pacto|tregua|paz|embargo|tributo|vasall|consejo|ley|espía|espías|regalas|reclama|guerra/i.test(l.m)
    )
      return false;
    if (
      logFilt === 'col' &&
      !/colonia|terraform|excavación|reliquia|megaproyecto|investigación completada|astillero|construido|demolido|despejado|estudio|ruta|estabilidad|disturbios|puerta/i.test(
        l.m,
      )
    )
      return false;
    if (logQ && !l.m.toLowerCase().includes(logQ.toLowerCase()) && !('t' + l.t).includes(logQ.toLowerCase())) return false;
    return true;
  };
  const fl = G.log.filter(matchLog);
  const fbtns = [
    ['all', 'Todo'],
    ['imp', 'Avisos'],
    ['bat', 'Combate'],
    ['dip', 'Diplomacia'],
    ['col', 'Imperio'],
  ]
    .map(([k, n]) => `<button data-lfilt="${k}" aria-pressed="${logFilt === k}">${n}</button>`)
    .join('');
  return (
    h +
    `<div class="logf"><div class="sortb">${fbtns}</div><input type="search" id="logq" data-a="logq" value="${escH(logQ)}" placeholder="Filtrar registro o turno (ej. T12)…" autocomplete="off"></div><div class="log">${fl.length ? fl.map(l => `<button class="${l.c}" ${l.b != null ? `data-bat="${l.b}"` : l.p != null ? `data-p="${l.p}"` : ''}><small>T${l.t}</small>${l.m}${l.b != null ? '<span class="btag">Informe</span>' : ''}</button>`).join('') : '<p class="note">No hay entradas que coincidan con este filtro.</p>'}</div>`
  );
}
function openBattle(id) {
  const rep = (G.battles || []).find(b => b.id === id);
  if (!rep) return;
  rep.unseen = false;
  save();
  renderAlerts();
  const sName = o => (o === 0 ? 'Tu flota (' + emp(0) + ')' : emp(o));
  const types = Object.keys(T);
  const sideCard = sd => {
    const o = sd.o,
      c = col(o);
    const rows = types
      .filter(k => sd.start.ships[k])
      .map(k => {
        const n0 = sd.start.ships[k],
          nl = sd.lost.ships[k] || 0,
          nr = sd.left.ships[k] || 0;
        return `<div class="brow"><span>${shipSvg(k, c, 18, o)}${T[k].n}</span><span><b>${n0}</b>${nl ? ` → <b class="bad">−${nl}</b> · ${nr}` : ` · intacta${n0 > 1 ? 's' : ''}`}</span></div>`;
      })
      .join('');
    const defRow = sd.start.def
      ? `<div class="brow"><span>Defensas planetarias</span><span><b>${sd.start.def}</b>${sd.lost.def ? ` → <b class="bad">−${sd.lost.def}</b> · ${sd.left.def}` : ` · intacta${sd.start.def > 1 ? 's' : ''}`}</span></div>`
      : '';
    const lo = sd.start.lo;
    return `<div class="bside" style="--c:${c}"><div class="bsh"><span>${dot(o)}<b>${sName(o)}</b></span><small>ataque ${sd.start.atk}${lo ? ` · ${LOAD_W[lo.w].n}/${LOAD_D[lo.d].n}` : ''}</small></div>${rows || '<p class="note" style="margin:0">Solo defensas planetarias.</p>'}${defRow}</div>`;
  };
  const resTxt = rep.conq
    ? `<div class="bconq ${rep.conq.to === 0 ? 'g' : rep.conq.from === 0 ? 'r' : ''}">${EmpA(rep.conq.to)} ${vb(rep.conq.to, 'conquista', 'conquistan')} ${rep.pn}, que era de ${empA(rep.conq.from)}.</div>`
    : '';
  const tbl = `<h3>Desarrollo ronda a ronda (${rep.rounds.length} ronda${rep.rounds.length > 1 ? 's' : ''})</h3><div class="stt"><table><thead><tr><th>Ronda</th>${rep.sides.map(sd => `<th>${dot(sd.o)}${sd.o === 0 ? 'Tú' : sd.o < 0 ? NEUT[sd.o].n : RC(sd.o).n}</th>`).join('')}</tr></thead><tbody>${rep.rounds
    .map(
      rd =>
        `<tr><td>R${rd.r}</td>${rep.sides
          .map(sd => {
            const o = sd.o,
              dm = rd.dmg[o] || 0,
              ls = rd.lost[o] || 0,
              dl = (rd.def && rd.def[o]) || 0;
            const parts = [];
            if (dm) parts.push(`−${dm} daño`);
            if (ls) parts.push(`<span class="bad">−${ls} nave${ls > 1 ? 's' : ''}</span>`);
            if (dl) parts.push(`<span class="bad">−${dl} def.</span>`);
            return `<td>${parts.join(' · ') || '—'}</td>`;
          })
          .join('')}</tr>`,
    )
    .join('')}</tbody></table></div>`;
  $('#batb').innerHTML =
    `<p class="kick" style="margin-bottom:4px">Informe de batalla · turno ${rep.t}</p><h2>Combate en ${rep.pn}</h2>${resTxt}<div class="bsides">${rep.sides.map(sideCard).join('')}</div>${tbl}<div class="btns" style="margin-top:16px">${can3D(rep) ? `<button class="pri" data-bat3d="${rep.id}">Ver la batalla en 3D</button>` : ''}<button data-close>Cerrar</button><button data-batgo="${rep.p}">Ir a ${rep.pn}</button></div>`;
  $('#batc').hidden = false;
}
