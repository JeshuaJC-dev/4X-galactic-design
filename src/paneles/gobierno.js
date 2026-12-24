// Textos de ayuda de presentación. Las reglas permanecen en logic/.
/* emblemas de la identidad política: iconos en trazo y color de cada opción */
const POL_IC = {
  individual:
    '<circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="4" cy="10" r="2"/><circle cx="20" cy="10" r="2"/><path d="M1 18c0-2 1.3-3.4 3-3.4M23 18c0-2-1.3-3.4-3-3.4"/>',
  hive: '<path d="M12 2.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><path d="M7.5 10.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><path d="M16.5 10.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><circle cx="12" cy="20.5" r="1"/>',
  machine:
    '<rect x="7" y="7" width="10" height="10" rx="1.5"/><circle cx="12" cy="12" r="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  mil: '<path d="M3 3l10 10M11 15l4-4M13 13l4 4M21 3L11 13M9 11l4 4M11 13l-4 4"/>',
  pac: '<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19l9-9M10 14h4M13 11V7"/>',
  xen: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-22 12 12)"/>',
  ais: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 7v10M8 11h8"/>',
  mat: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)"/>',
  esp: '<path d="M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M12 1.5v2M12 20.5v2M4.5 4.5l1.4 1.4M19.5 4.5l-1.4 1.4"/>',
  igu: '<circle cx="12" cy="6.5" r="3"/><circle cx="6" cy="16.5" r="3"/><circle cx="18" cy="16.5" r="3"/><path d="M10.4 9l-2.6 4.6M13.6 9l2.6 4.6M9 16.5h6"/>',
  aut: '<path d="M12 3l9.5 17h-19z"/><path d="M7.6 12h8.8M5.1 16.5h13.8"/>',
  dem: '<path d="M3 9l9-5.5L21 9z"/><path d="M5.5 9v9M10 9v9M14 9v9M18.5 9v9M3 20.5h18"/>',
  oli: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  imp: '<path d="M3 8l4.5 4.5L12 5l4.5 7.5L21 8l-2 11H5z"/><path d="M5 15.5h14"/><circle cx="12" cy="3" r="1"/>',
  corp: '<path d="M3 20.5h18"/><path d="M5 20V13h3v7M10.5 20V9h3v11M16 20V5h3v15"/><path d="M4 9l5-4 4 2 7-5"/>',
  ges: '<circle cx="12" cy="12" r="2.6"/><circle cx="4" cy="5.5" r="1.8"/><circle cx="20" cy="5.5" r="1.8"/><circle cx="4" cy="18.5" r="1.8"/><circle cx="20" cy="18.5" r="1.8"/><path d="M5.6 6.8l4.3 3.5M18.4 6.8l-4.3 3.5M5.6 17.2l4.3-3.5M18.4 17.2l-4.3-3.5M5.8 5.5h12.4M5.8 18.5h12.4"/>',
  trade: '<path d="M3 8h15M14 4l4 4-4 4M21 16H6M10 12l-4 4 4 4"/>',
  stab: '<path d="M12 3v17M7 20.5h10M4 7h16M12 3l-1.5 2h3z"/><path d="M4 7l-2.5 6h5zM20 7l-2.5 6h5z"/>',
  fac: '<path d="M2.5 20.5V11l5 3v-3l5 3v-3l5 3V4h4v16.5z"/><path d="M6 17.5h2M11 17.5h2"/>',
  mine: '<path d="M12 2.5l6.5 7L12 21.5 5.5 9.5z"/><path d="M5.5 9.5h13M9 9.5l3 12 3-12M9 9.5l3-7 3 7"/>',
  scan: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12l6.4-6.4"/><circle cx="16" cy="15" r="1"/>',
  spd: '<path d="M3 6l6 6-6 6M10 6l6 6-6 6M17 6l4 6-4 6"/>',
  grow: '<path d="M12 21.5V11"/><path d="M12 12C12 7 8.5 4.5 3.5 4.5c0 4.5 3.5 7.5 8.5 7.5zM12 15c0-4.3 3-6.5 8.5-6.5 0 4.3-3.2 6.5-8.5 6.5z"/>',
  ship: '<path d="M12 2l3.5 8v8L12 21l-3.5-3v-8z"/><path d="M8.5 12l-5 4.5v2.5l5-1.5M15.5 12l5 4.5v2.5l-5-1.5M12 7v4"/>',
  admin: '<rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M8.5 7.5h7M8.5 11.5h7M8.5 15.5h4"/>',
  tax: '<circle cx="12" cy="12" r="9"/><path d="M15 8.6c-.8-1-1.9-1.6-3.2-1.6-1.8 0-3.2 1-3.2 2.4s1.4 2 3.4 2.5 3.4 1.1 3.4 2.6-1.5 2.5-3.4 2.5c-1.4 0-2.6-.6-3.4-1.6M12 4.5V7M12 17v2.5"/>',
  hp: '<path d="M12 2.5l8.5 5v9L12 21.5l-8.5-5v-9z"/><path d="M12 7.5l4.3 2.5v4.5L12 17l-4.3-2.5V10z"/>',
  def: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  sci: '<path d="M9 2.5h6M10 2.5v6L4.5 19a1.6 1.6 0 001.4 2.5h12.2a1.6 1.6 0 001.4-2.5L14 8.5v-6"/><path d="M7 15h10"/>',
  coh: '<path d="M12 2.5l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.8l-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5z"/>',
  atk: '<path d="M3 3l10 10M11 15l4-4M13 13l4 4M21 3L11 13M9 11l4 4M11 13l-4 4"/>',
  rep: '<rect x="4" y="10" width="16" height="11" rx="1"/><path d="M9 10V3.5h6V10M10.5 6h3M4 14.5h16"/>',
  dic: '<rect x="2.5" y="8.5" width="10" height="7" rx="3.5"/><rect x="11.5" y="8.5" width="10" height="7" rx="3.5"/><path d="M12 3v3M12 18v3"/>',
  sup: '<path d="M5 21.5V2.5"/><path d="M5 3.5h14l-3.2 4.5L19 12.5H5"/><path d="M11 5.6l.8 1.5 1.6.2-1.2 1.1.3 1.6-1.5-.8-1.5.8.3-1.6-1.2-1.1 1.6-.2z"/>',
  jun: '<path d="M12 2.5l2.4 5 5.4.6-4 3.7 1.1 5.3L12 14.4l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z"/><path d="M5.5 19.5l6.5 2.5 6.5-2.5"/>',
};
const POL_COL = {
  individual: '#4fd8ef',
  hive: '#9be15d',
  machine: '#7fa8ff',
  mil: '#ff6b5b',
  pac: '#7be08f',
  xen: '#4fd8ef',
  ais: '#f4c14e',
  mat: '#7fa8ff',
  esp: '#b48cff',
  igu: '#5fe3b0',
  aut: '#ff9340',
  dem: '#6fd3ff',
  oli: '#7fa8ff',
  imp: '#f4c14e',
  corp: '#ffb347',
  ges: '#b48cff',
  rep: '#5fe3b0',
  dic: '#ff5d73',
  sup: '#ff9340',
  jun: '#d4b072',
  atk: '#ff6b5b',
  stab: '#7be08f',
  trade: '#4fd8ef',
  def: '#f4c14e',
  sci: '#7fa8ff',
  coh: '#b48cff',
  grow: '#5fe3b0',
  mine: '#ff9340',
  fac: '#ff9340',
  scan: '#4fd8ef',
  spd: '#4fd8ef',
  ship: '#c9d6e2',
  admin: '#f4c14e',
  tax: '#f4c14e',
  hp: '#c9d6e2',
};
/* emblema hexagonal grande (tarjetas) o icono simple (fichas del resumen) */
function polEmb(k, big) {
  const c = POL_COL[k] || 'var(--ac)',
    p = POL_IC[k] || POL_IC.coh;
  return big
    ? `<svg class="pol-emb" viewBox="0 0 48 48" style="--pc:${c}" aria-hidden="true"><polygon points="24,2 43,13 43,35 24,46 5,35 5,13" class="pol-hex"/><polygon points="24,6 39.5,15 39.5,33 24,42 8.5,33 8.5,15" class="pol-hex2"/><g transform="translate(12 12)">${p}</g></svg>`
    : `<svg class="pol-ic" viewBox="0 0 24 24" style="--pc:${c}" aria-hidden="true">${p}</svg>`;
}
const POL_EFFECT_LABELS = {
  atk: 'ataque de naves',
  sci: 'ciencia de todas las ramas',
  fac: 'ingresos de fábricas',
  grow: 'crecimiento de población',
  mine: 'mineral de minas',
  tax: 'ingresos por impuestos',
  trade: 'ingresos de comercio',
  ship: 'coste y mantenimiento de naves',
  scan: 'alcance de sensores',
  spd: 'velocidad de naves',
  stab: 'puntos de estabilidad',
  coh: 'producción de cohesión',
};
const POL_ETH = {
    mil: 'Prioriza la fuerza militar y mejora el ataque de tus naves.',
    pac: 'Rechaza la guerra y busca la estabilidad interna, que mantiene productivas las colonias.',
    xen: 'Abierto a otras especies: favorece el intercambio y aumenta los ingresos de comercio.',
    ais: 'Desconfía de las demás especies: protege su territorio y refuerza las defensas planetarias.',
    mat: 'Separa el Estado de la fe, da prioridad a la ciencia y aumenta su producción.',
    esp: 'La fe une al pueblo y refuerza la cohesión, que permite adoptar doctrinas y mantener edictos.',
    igu: 'Defiende la igualdad entre ciudadanos y acelera el crecimiento de población.',
    aut: 'Gobierna con mano dura, impone el orden y aumenta el mineral producido por las minas.',
  },
  POL_AUTH = {
    dem: 'Gobierno representativo. Aumenta la cohesión, celebra elecciones cada 20 turnos y es incompatible con la convicción Autoritario.',
    oli: 'Gobierno de especialistas. Aumenta la producción de ciencia.',
    imp: 'Poder dinástico. Refuerza las defensas planetarias y es incompatible con la convicción Igualitario.',
    corp: 'Gobierno comercial. Mejora el comercio y permite abrir sucursales con socios en paz.',
    ges: 'Una conciencia compartida gobierna el imperio. Solo está disponible para Coro o Núcleo sintético.',
    rep: 'Gobierno elegido. Cada 20 turnos hay elecciones entre las facciones con más apoyo y el ganador da un bono a su prioridad mientras gobierna.',
    dic: 'Poder absoluto sin elecciones ni facciones. Los trabajos forzados aumentan la producción, pero la opresión crece y provoca disturbios y rebeliones.',
    sup: 'Tu especie por encima de las demás. Más cohesión en guerra; los planetas conquistados a otras especies quedan sometidos y los demás imperios desconfían de ti. Incompatible con la convicción Xenófilo.',
    jun: 'Los militares gobiernan tras un golpe de Estado, sin elecciones. Solo se llega a ella por un golpe.',
  },
  POL_MODE = {
    individual: 'Ciudadanos independientes. Reparte tres puntos de convicción y atiende a sus facciones políticas.',
    hive: 'Una conciencia orgánica compartida. Sustituye las convicciones, usa Mente unida y no tiene facciones políticas. Aporta un 6 % de crecimiento en total.',
    machine:
      'Una conciencia artificial compartida. Sustituye las convicciones y no tiene facciones políticas. Aporta un 6 % de casco de naves. Su penalización de crecimiento compensa el bono de Mente unida.',
  };
function politicalEffect(key, value) {
  const amount = Math.round(Math.abs(value) * (key === 'stab' || key === 'admin' ? 1 : 100)),
    negative = key === 'ship' ? value > 0 : value < 0;
  const name = POL_EFFECT_LABELS[key] || (key === 'admin' ? 'Capacidad administrativa' : BL[key] || key);
  return `${negative ? '−' : '+'}${amount}${key === 'stab' || key === 'admin' ? '' : ' %'} ${tr(name)}`;
}
/* efectos de una autoridad: el bono base más los propios de su régimen */
function authFx(k) {
  const A = AUTHORITIES[k],
    b = { [A.effect]: 0.03 };
  for (const [e, v] of Object.entries(A.fx || {})) b[e] = (b[e] || 0) + v;
  return Object.entries(b)
    .map(([e, v]) => politicalEffect(e, v))
    .join(' · ');
}
function pillarRequirement(id) {
  const c = CIVICS[id];
  return c.eth
    ? tr('Requiere la convicción') + ' ' + tr(ETHICS[c.eth].n)
    : c.auth
      ? tr('Requiere la autoridad') + ' ' + tr(AUTHORITIES[c.auth].n)
      : tr('Sin requisitos adicionales');
}
function identitySummary(g) {
  const bonuses = {},
    add = (k, v) => (bonuses[k] = (bonuses[k] || 0) + v);
  for (const [k, v] of Object.entries(g.ethics)) if (ETHICS[k]) add(ETHICS[k].effect, v * (ETHICS[k].effect === 'stab' ? 3 : 0.04));
  add(AUTHORITIES[g.authority].effect, 0.03);
  for (const [e, v] of Object.entries(AUTHORITIES[g.authority].fx || {})) add(e, v);
  if (g.gestalt === 'hive') add('grow', 0.03);
  if (g.gestalt === 'machine') {
    add('grow', -0.03);
    add('hp', 0.06);
  }
  for (const id of g.civics) {
    const c = CIVICS[id];
    if (c) add(c.effect, c.effect === 'stab' ? 5 : c.effect === 'admin' ? 15 : 0.06);
  }
  return `<aside class="pol-summary"><h4>${tr('Efectos totales de esta identidad')}</h4><ul>${Object.entries(bonuses)
    .filter(([, v]) => Math.abs(v) > 0.00001)
    .map(([k, v]) => `<li style="--pc:${POL_COL[k] || 'var(--ac)'}">${polEmb(k)}${politicalEffect(k, v)}</li>`)
    .join(
      '',
    )}</ul><p class="note">${tr('Estos bonos reúnen conciencia, convicciones, autoridad y pilares. Se combinan con los rasgos de especie, las tecnologías y las condiciones de cada colonia.')}</p></aside>`;
}
function identityIssues(g) {
  const issues = [];
  if (!g.gestalt && Object.values(g.ethics).reduce((a, b) => a + b, 0) !== 3) issues.push('Reparte exactamente tres puntos de convicción.');
  const no = AUTHORITIES[g.authority]?.no;
  if (no && g.ethics[no])
    issues.push(
      {
        dem: 'La Asamblea no admite la convicción Autoritario.',
        imp: 'La Dinastía no admite la convicción Igualitario.',
        sup: 'La Supremacía no admite la convicción Xenófilo.',
      }[g.authority],
    );
  if (g.civics.length !== 2 || g.civics.some(id => !civicCompatible(id, g))) issues.push('Elige exactamente dos pilares compatibles.');
  return issues;
}
function identityPillars(g, selected, slots, setup) {
  const draw = ([id, c]) => {
    const compatible = civicCompatible(id, g),
      on = selected.includes(id),
      full = !on && selected.length >= slots;
    return `<button class="pol-card pol-tile${compatible && full ? ' pol-wait' : ''}" style="--pc:${POL_COL[c.effect]}" ${setup ? `data-civic="${id}"` : `data-a="govpick" data-k="${id}"`} aria-pressed="${on}" ${!compatible || full ? 'disabled' : ''}>${polEmb(c.effect, 1)}<div class="pol-tx"><b>${tr(c.n)}</b><strong>${politicalEffect(c.effect, c.effect === 'stab' ? 5 : c.effect === 'admin' ? 15 : 0.06)}</strong><small>${pillarRequirement(id)}</small>${c.effect === 'admin' ? `<small>${tr('Amplía la capacidad administrativa y reduce el exceso de tamaño que encarece la investigación.')}</small>` : ''}${compatible && full ? `<small class="pol-full">${tr('Desmarca un pilar antes de elegir otro.')}</small>` : ''}</div>${on ? '<i class="pol-chk">✓</i>' : ''}</button>`;
  };
  const list = Object.entries(CIVICS),
    available = list.filter(([id]) => civicCompatible(id, g)),
    locked = list.filter(([id]) => !civicCompatible(id, g));
  return `<div class="pol-grid pol-tiles">${available.map(draw).join('')}</div>${locked.length ? `<details class="pol-catalog"><summary>${tr('Ver pilares con otros requisitos')} (${locked.length})</summary><div class="pol-grid pol-tiles">${locked.map(draw).join('')}</div></details>` : ''}`;
}

let civicDraft = null;
function governmentHTML() {
  const f = G.f[0],
    g = f.gov,
    slots = civicSlots(0),
    factions = factionReport(0);
  if (!civicDraft) civicDraft = [...g.civics];
  let h = `<h3>${tr('Identidad política')}</h3><p class="note">${tr('La conciencia define quién forma tu imperio. Las convicciones marcan sus prioridades, la autoridad organiza el poder y los pilares añaden especializaciones.')}</p><div class="pol-grid"><article class="pol-card pol-tile" aria-pressed="true" style="--pc:${POL_COL[g.gestalt || 'individual']}">${polEmb(g.gestalt || 'individual', 1)}<div class="pol-tx"><b>${tr(g.gestalt === 'hive' ? 'Coro' : g.gestalt === 'machine' ? 'Núcleo sintético' : 'Individual')}</b><p>${tr(POL_MODE[g.gestalt || 'individual'])}</p></div></article><article class="pol-card pol-tile" aria-pressed="true" style="--pc:${POL_COL[g.authority]}">${polEmb(g.authority, 1)}<div class="pol-tx"><b>${tr(AUTHORITIES[g.authority].n)}</b><p>${tr(POL_AUTH[g.authority])}</p><strong>${authFx(g.authority)}</strong></div></article></div>${
    g.gestalt
      ? ''
      : `<div class="pol-grid">${Object.entries(g.ethics)
          .filter(([, v]) => v > 0)
          .map(
            ([k, v]) =>
              `<article class="pol-card pol-tile" aria-pressed="true" style="--pc:${POL_COL[k]}">${polEmb(k, 1)}<div class="pol-tx"><b>${v === 2 ? tr('Ferviente') + ' ' : ''}${tr(ETHICS[k].n)} · ${v}/2</b><p>${tr(POL_ETH[k])}</p><strong>${politicalEffect(ETHICS[k].effect, v * (ETHICS[k].effect === 'stab' ? 3 : 0.04))}</strong></div></article>`,
          )
          .join('')}</div>`
  }${identitySummary(g)}<h3>${tr('Pilares')} ${g.civics.length}/${slots}</h3><p class="note">${tr('Los pilares especializan tu imperio. Sus bonos se suman a los de convicciones y autoridad.')}</p><p class="note">${tr('Elige dos pilares compatibles. El tercer espacio requiere 15 niveles tecnológicos.')}</p><p><b>${tr('Pilares vigentes')}</b> · ${g.civics.map(id => tr(CIVICS[id].n)).join(' · ')}</p><p class="note">${tr('La selección prepara una reforma. Los bonos del resumen cambian al aplicarla.')}</p>${identityPillars(g, civicDraft, slots, false)}<p class="note">${tr('Reformar cuesta 100 de cohesión y tiene una espera de 20 turnos.')}</p><p class="note">${tr('Cohesión necesaria')} ${fmt(f.coh)}/100 · ${tr('Espera restante')} ${Math.max(0, 20 - (G.turn - g.reform))} ${tr('turnos')}</p><button data-a="govreform" ${validIdentity({ ...g, civics: civicDraft }, slots) && civicDraft.some(id => !g.civics.includes(id)) && f.coh >= 100 && G.turn - g.reform >= 20 ? '' : 'disabled'}>${tr('Reformar pilares')}</button><h3>${tr('Facciones internas')}</h3><p class="note">${tr('Apoyo es la proporción de población representada. Aprobación indica si cumples la demanda de esa corriente. Juntos determinan su efecto sobre cohesión y estabilidad.')}</p><p class="note">${tr('La cohesión se gasta en doctrinas, edictos y reformas. La estabilidad influye en la producción de cada colonia.')}</p><div class="pol-summary">${tr('Cohesión política')} ${factionCohesion(0).toFixed(1)} / ${tr('turno')} · ${tr('Estabilidad')} ${factionStability(0).toFixed(1)} · ${tr('Mantenimiento civil')} ${civilUpkeep(0)}</div>`;
  h += g.gestalt
    ? `<p class="note">${tr('La Mente unida utiliza los tres puntos y no tiene facciones políticas.')}</p>`
    : `<div class="cmd2">${factions.map(x => `<article class="tech"><div class="th"><b>${tr(ETHICS[x.k].n)}</b><span>${tr('Apoyo')} ${(x.support * 100).toFixed(1)} %</span></div><p class="${x.met ? 'good' : 'bad'}">${tr('Aprobación')} ${x.approval} % · ${tr(x.demand)} ${x.met ? '✓' : '×'}</p></article>`).join('')}</div>`;
  h += regimeHTML(f) + rightsHTML(f);
  h += `<h3>${tr('Consejo de líderes')} ${g.leaders.length}/12</h3><p class="note">${tr('Reclutar cuesta 80 créditos. Cada líder mantiene 2 créditos por turno y gana experiencia al ejercer.')}</p><div class="cmd3">`;
  for (const [k, t] of Object.entries(TECH)) {
    const l = civilLeader(0, 'sci', k);
    h += `<article class="tech"><b>${tr('Científico')} · ${t.n}</b>${l ? leaderHTML(l) : `<p>${tr('Sin asignar')}</p><button data-a="govrecruit" data-role="sci" data-k="${k}" ${f.cr >= 80 && g.leaders.length < 12 ? '' : 'disabled'}>${tr('Reclutar')}</button>`}</article>`;
  }
  h += '</div><div class="cmd2">';
  for (const p of myP()) {
    const l = civilLeader(0, 'gov', p.id);
    h += `<article class="tech"><b>${tr('Gobernador civil')} · ${escH(p.name)}</b>${l ? leaderHTML(l) : `<button data-a="govrecruit" data-role="gov" data-k="${p.id}" ${f.cr >= 80 && g.leaders.length < 12 ? '' : 'disabled'}>${tr('Reclutar')}</button>`}</article>`;
  }
  h += '</div>';
  h += `<h3>${tr('Almirantes')}</h3><div class="cmd2">${myS()
    .filter(s => s.adm)
    .map(
      s =>
        `<article class="tech"><b>${escH(s.adm.n)}</b><p>${tr(ADMT[s.adm.t].n)} · ${escH(s.name)}</p><small>${tr(ADMT[s.adm.t].d)}</small></article>`,
    )
    .join('')}</div>`;
  for (const l of g.leaders.filter(l => l.target === null))
    h += `<article class="tech"><b>${tr('Sin asignar')}</b>${leaderHTML(l)}</article>`;
  if (g.authority === 'corp')
    h += `<h3>${tr('Sucursales comerciales')}</h3><p class="note">${tr('Una sucursal cuesta 180 créditos y requiere comercio y paz. Cada socio aporta un 5 % de sus ingresos y recibe un 2 % adicional, sin perder ingresos.')}</p>${rivals()
      .filter(o => G.f[o].alive && G.dip[o]?.met)
      .map(
        o =>
          `<div class="tech"><b>${escH(emp(o))}</b><button data-a="govbranch" data-k="${o}" ${canOpenBranch(0, o) ? '' : 'disabled'}>${tr(g.branches.includes(o) ? 'Activa' : 'Abrir sucursal')}</button></div>`,
      )
      .join('')}`;
  return h;
}
/* régimen: elecciones, opresión, sometidos y riesgo de golpe */
const RIGHT_COL = { ciu: '#5fe3b0', res: '#4fd8ef', ser: '#ff5d73' };
const rightFx = r =>
  [
    ...Object.entries(RIGHTS[r].b).map(([k, v]) => `${v > 1 ? '+' : '−'}${Math.round(Math.abs(v - 1) * 100)} % ${tr(BL[k])}`),
    RIGHTS[r].unr < 1 ? tr('convivencia fácil') : RIGHTS[r].unr > 1 ? tr('doble tensión') : tr('tensión normal'),
  ].join(' · ');
// derechos de cada especie del imperio y permiso para migrar
function rightsHTML(f) {
  const me = spKey(0),
    l = empSpecies(0).filter(x => x.k !== me),
    op = f.mig !== false,
    e = f.gov?.ethics || {};
  let h = `<h3 class="pol-h">${tr('Especies y derechos')}</h3><div class="pol-acts"><button data-a="mig" aria-pressed="${op}">${tr(op ? 'Migración abierta' : 'Migración cerrada')}<small>${tr(op ? 'La gente se muda sola de los mundos llenos o de mal clima a otros con sitio' : 'Nadie cambia de planeta por su cuenta')}</small></button></div>`;
  if (!l.length)
    return (
      h +
      `<p class="note">${tr('Todos tus habitantes son de tu especie. Si conquistas planetas o acoges refugiados, aquí decidirás sus derechos.')}</p>`
    );
  h += `<p class="note">${tr('Cambiar los derechos de una especie cuesta 25 de cohesión y no se puede repetir en 10 turnos.')}${e.xen ? ' ' + tr('Tu imperio Xenófilo lleva mejor la convivencia.') : e.ais ? ' ' + tr('Tu imperio Xenófobo lleva peor la convivencia.') : ''}</p>`;
  return (
    h +
    l
      .map(x => {
        const cur = rightOf(0, x.k),
          cd = rightCd(0, x.k);
        return `<div class="rgt" style="--pc:${x.r.col}">${spFace(x, 46)}<div class="rgn"><b style="color:${x.r.col}">${x.r.n}</b><small>${fmt(x.n)}k${cd ? ` · ${tr('se puede cambiar en')} ${cd} ${tr('turnos')}` : ''}</small></div><div class="rgb">${Object.entries(
          RIGHTS,
        )
          .map(([r, d]) => {
            const on = r === cur,
              al = canRight(0, r);
            return `<button data-a="right" data-k="${x.k}" data-r="${r}" style="--rc:${RIGHT_COL[r]}" aria-pressed="${on}" title="${escH(tr(d.d))}" ${on || (al && !cd && f.coh >= RIGHT_COH) ? '' : 'disabled'}><b>${tr(d.n)}</b><small>${al ? rightFx(r) : tr('Incompatible con') + ' ' + tr(ETHICS[d.no.find(q => e[q])].n)}</small></button>`;
          })
          .join('')}</div></div>`;
      })
      .join('')
  );
}
function regimeHTML(f) {
  const g = f.gov,
    A = AUTHORITIES[g.authority];
  if (g.gestalt || !A) return '';
  const bar = (v, c) => `<div class="pol-bar"><i style="width:${Math.max(0, Math.min(100, v))}%;background:${c}"></i></div>`;
  let h = `<h3 class="pol-h">${tr('Régimen')} · ${tr(A.n)}</h3><div class="pol-reg" style="--pc:${POL_COL[g.authority]}">${polEmb(g.authority, 1)}<div class="pol-tx"><b>${tr(A.n)}</b><span class="pol-d">${tr(POL_AUTH[g.authority])}</span><strong>${authFx(g.authority)}</strong></div></div>`;
  if (A.elec) {
    const r = g.ruler,
      m = r && factionReport(0).find(x => x.k === r.k);
    h += `<div class="pol-reg" style="--pc:${r ? POL_COL[r.k] : 'var(--ac)'}">${r ? `${polEmb(r.k, 1)}<div class="pol-tx"><b>${tr('Gobernante')} · ${escH(r.n)} · ${tr(ETHICS[r.k].n)}</b><strong>${politicalEffect(ETHICS[r.k].effect, ETHICS[r.k].effect === 'stab' ? 5 : RULER_B)}</strong><small>${tr('Programa')}: ${tr(m?.demand || '')} · <span class="${m?.met ? 'good' : 'bad'}">${tr(m?.met ? 'Cumplido' : 'Sin cumplir')}</span> · ${tr('Turnos cumplidos')} ${r.ok}/${r.d}</small></div>` : `<div class="pol-tx"><b>${tr('Sin gobernante electo')}</b><small>${tr('Las primeras elecciones darán el poder a una facción.')}</small></div>`}</div>
  <p class="note">${tr('Próximas elecciones en')} ${Math.max(0, (g.next ?? G.turn) - G.turn)} ${tr('turnos')}. ${tr('Cada candidato representa a una facción. Si cumples la demanda del gobernante, su partido tiene más fácil la reelección.')}</p>`;
  }
  if (g.authority === 'dic') {
    const o = g.opp || 0,
      riot = myP().filter(p => p.riot > G.turn);
    h += `<div class="pol-reg" style="--pc:${o > 70 ? '#ff5d73' : o > 40 ? '#f4c14e' : '#4fd8ef'}"><div class="pol-tx"><b>${tr('Opresión')} ${Math.round(o)}/100</b>${bar(o, 'var(--pc)')}<small>${tr('Sube cada turno. Por encima de 40 provoca disturbios en planetas inestables; por encima de 70 pueden sublevarse e independizarse.')}</small>${riot.length ? `<small class="bad">${tr('Disturbios')}: ${riot.map(p => escH(p.name)).join(', ')}</small>` : ''}</div></div>
  <div class="pol-acts"><button data-a="regpol" aria-pressed="${!!g.pol}">${tr(g.pol ? 'Disolver la policía secreta' : 'Crear policía secreta')}<small>${tr('+10 estabilidad · 1 cr por planeta y turno · la opresión sube más rápido')}</small></button><button data-a="regprop" ${f.coh >= 60 && o > 0 ? '' : 'disabled'}>${tr('Propaganda')}<small>${tr('60 de cohesión · −15 opresión')}</small></button><button data-a="regpurge" ${g.purge > G.turn ? 'disabled' : ''}>${tr('Purga')}<small>${tr('+12 estabilidad 10 turnos · +20 opresión · −5 % población')}</small></button><button data-a="regdemo" ${canDemo(0) ? '' : 'disabled'}>${tr('Transición a la República')}<small>${tr('150 de cohesión · opresión de 30 o menos')}</small></button></div><p class="note">${tr('La Dictadura suprime las facciones políticas.')}</p>`;
  }
  if (g.authority === 'jun') {
    const t = G.turn - (g.since || 0);
    h += `<p class="note">${tr('Turnos en el poder')} ${t}. ${tr('Tras 30 turnos puedes devolver el poder a los civiles por 100 de cohesión.')}</p><div class="pol-acts"><button data-a="regelec" ${canJunElec(0) ? '' : 'disabled'}>${tr('Convocar elecciones')}<small>${tr('Pasas a República · 100 de cohesión')}</small></button></div>`;
  }
  if (g.authority === 'sup') {
    const sp = myP().filter(p => p.subj);
    h += `<p class="note">${tr('Sometido: +25 % producción y −20 estabilidad; puede sublevarse. Asimilando: −25 % producción y −5 estabilidad durante 25 turnos; después se integra en tu pueblo.')}</p>${
      sp.length
        ? `<div class="pol-grid pol-tiles">${sp
            .map(p => {
              const som = p.subj.m === 'som';
              return `<div class="pol-card pol-tile" style="--pc:${som ? '#ff5d73' : '#5fe3b0'}">${polEmb(som ? 'dic' : 'igu', 1)}<div class="pol-tx"><b>${escH(p.name)}</b><strong>${tr(som ? 'Sometido' : 'Asimilando')}${som ? '' : ` · ${Math.min(25, G.turn - p.subj.t)}/25`}</strong><small>${tr('Estabilidad')} ${stab(p)}${p.riot > G.turn ? ' · ' + tr('Disturbios') : ''}</small><button data-a="regsubj" data-k="${p.id}">${tr(som ? 'Asimilar' : 'Someter')}</button></div></div>`;
            })
            .join('')}</div>`
        : `<p class="note">${tr('No tienes planetas conquistados a otras especies.')}</p>`
    }`;
  }
  if (!['dic', 'jun', 'sup'].includes(g.authority) && g.unrest > 0)
    h += `<div class="pol-reg" style="--pc:#f4c14e"><div class="pol-tx"><b>${tr('Descontento militar')} ${g.unrest}/${COUP_T}</b>${bar((g.unrest / COUP_T) * 100, 'var(--pc)')}<small>${tr('Si la estabilidad media sigue por debajo de 35, el ejército puede dar un golpe de Estado.')}</small></div></div>`;
  if (g.resist > G.turn)
    h += `<p class="note bad">${tr('Golpe sofocado: −10 estabilidad durante')} ${g.resist - G.turn} ${tr('turnos')}.</p>`;
  return h;
}
function leaderHTML(l) {
  const names = { analitico: 'Analítico', organizador: 'Organizador', mediador: 'Mediador' };
  return `<p>${escH(l.n)} · ${tr('Nivel')} ${leaderLevel(l)} · ${tr(names[l.trait])}</p><p class="note">${l.role === 'sci' ? (l.target === null ? tr('Sin asignar') : '+' + Math.round((scientistMult(0, l.target) - 1) * 100) + ' % ' + tr('Investigación')) : '+' + (l.trait === 'mediador' ? leaderLevel(l) * 2 : leaderLevel(l)) + ' ' + tr('Estabilidad') + (l.trait === 'organizador' ? ' · +' + leaderLevel(l) * 2 + ' % ' + tr(BL.fac) : '')}</p><small>${fmt(l.xp)} XP${l.trait === 'organizador' ? ' · +20 % XP' : ''}</small><select data-leaderassign="${l.id}" aria-label="${tr('Asignación')}"><option value="">${tr('Sin asignar')}</option>${(l.role === 'sci' ? Object.entries(TECH).map(([k, t]) => [k, t.n]) : myP().map(p => [p.id, p.name])).map(([k, n]) => `<option value="${k}" ${String(l.target) === String(k) ? 'selected' : ''} ${civilLeader(0, l.role, k) && civilLeader(0, l.role, k) !== l ? 'disabled' : ''}>${escH(tr(n))}</option>`).join('')}</select><button data-a="govdismiss" data-k="${l.id}">${tr('Destituir')}</button>`;
}

function docHTML() {
  const f = G.f[0],
    ds = f.doc || [],
    n = ds.length,
    cost = docCost(n),
    cr = cohRate(0),
    eds = f.edicts || [],
    rels = f.relics || [];
  let h = `<h2>Doctrinas y gobierno</h2><p class="sub">Cohesión: <b>${fmt(f.coh || 0)}</b> (${cr >= 0 ? '+' : ''}${cr.toFixed(1)}/t) · ${n}/12 rasgos</p>
 <div class="tabs"><button data-doctab="gov" aria-pressed="${docTab === 'gov'}">${tr('Gobierno')}</button><button data-doctab="doc" aria-pressed="${docTab === 'doc'}">Doctrinas</button><button data-doctab="ed" aria-pressed="${docTab === 'ed'}">Edictos${eds.length ? ' (' + eds.length + ')' : ''}</button><button data-doctab="rel" aria-pressed="${docTab === 'rel'}">Reliquias${rels.length ? ' (' + rels.length + ')' : ''}</button></div>`;
  if (docTab === 'gov') return h + governmentHTML();
  if (docTab === 'ed') {
    h += `<p class="note" style="margin:0 0 10px">Activar un edicto cuesta <b>${EDICT_ACT} cohesión</b> y mantiene un coste por turno. Si tu cohesión llega a 0, los edictos se suspenden.</p><div class="cmd2">`;
    return (
      h +
      Object.entries(EDICTS)
        .filter(([k]) => edictOk(0, k) || eds.includes(k))
        .map(([k, e]) => {
          const on = eds.includes(k),
            ok = on || (f.coh || 0) >= EDICT_ACT;
          return `<div class="tech${on ? ' on' : ''}"><div class="th"><b>${e.n}</b><button class="${on ? 'danger' : 'pri'}" data-a="edict" data-k="${k}" ${ok ? '' : 'disabled'}>${on ? 'Desactivar' : 'Activar (' + EDICT_ACT + ')'}</button></div><p class="note" style="margin:4px 0 0">${e.d}</p></div>`;
        })
        .join('') +
      '</div>'
    );
  }
  if (docTab === 'rel') {
    if (!rels.length)
      return (
        h +
        `<div class="tech"><b>Sin reliquias todavía</b><p class="note" style="margin:4px 0 0">Excava planetas propios con <b>Ruinas antiguas</b> o <b>Mundo hogar abandonado</b> (o derrota a la Crisis Galáctica) para conseguir Reliquias permanentes.</p></div>`
      );
    return (
      h +
      `<div class="cmd2">` +
      rels
        .map(k => {
          const r = RELICS[k];
          return `<div class="tech on" style="border-color:${r.col}"><div class="th"><b style="color:${r.col}">${r.n}</b><span class="good">Pasiva</span></div><p class="note" style="margin:4px 0 0">${r.d}</p></div>`;
        })
        .join('') +
      '</div>'
    );
  }
  if (n < 12)
    h += `<div class="ml" style="margin-top:4px"><span>Siguiente rasgo: ${fmt(cost)} cohesión</span><span>${Math.min(100, Math.round(((f.coh || 0) / cost) * 100))} %</span></div><div class="meter"><i style="width:${Math.min(100, ((f.coh || 0) / cost) * 100)}%"></i></div>`;
  h += `<h3>Senda de Ascensión</h3>`;
  if (f.asc) {
    const a = ASCENSIONS[f.asc];
    h += `<div class="tech on" style="border-color:${a.col}"><div class="th"><b style="color:${a.col}">${a.n}</b><span class="good">Activa</span></div><p class="note" style="margin:4px 0 0">${a.d}</p></div>`;
  } else if (canAscend(0)) {
    h +=
      `<p class="note good" style="margin:0 0 8px">¡Elige una Senda de Ascensión permanente para tu imperio!</p><div class="cmd3">` +
      Object.entries(ASCENSIONS)
        .map(
          ([k, a]) =>
            `<div class="tech" style="border-color:${a.col}"><div class="th"><b style="color:${a.col}">${a.n}</b><button class="pri" data-a="asc" data-k="${k}">Elegir</button></div><p class="note" style="margin:4px 0 0">${a.d}</p></div>`,
        )
        .join('') +
      '</div>';
  } else
    h += `<p class="note" style="margin:0 0 10px">Adopta ${ASC_NEED} rasgos de doctrina (${n}/${ASC_NEED}) para desbloquear una Senda de Ascensión única.</p>`;
  h +=
    `<h3>Árboles de doctrina</h3><div class="cmd2">` +
    Object.entries(DOCTRINES)
      .map(
        ([tr, D]) =>
          `<div class="tech"><div class="th"><b style="color:${D.col}">${D.n}</b><span>${D.perks.filter(x => ds.includes(x.k)).length}/3</span></div>${D.perks
            .map((pk, i) => {
              const got = ds.includes(pk.k),
                ok = canPickPerk(0, tr, i);
              return `<div class="perk${got ? ' got' : ''}"><div><b>${pk.n}</b><small>${pk.d}</small></div>${got ? '<span class="good">✓</span>' : `<button class="${ok ? 'pri' : ''}" data-a="perk" data-tr="${tr}" data-i="${i}" ${ok ? '' : 'disabled'}>${ok ? 'Adoptar' : fmt(cost)}</button>`}</div>`;
            })
            .join('')}</div>`,
      )
      .join('') +
    '</div>';
  return h;
}
function councilHTML() {
  const c = G.council || { founded: false, laws: [], vote: null, next: 20 };
  if (!c.founded)
    return `<div class="tech"><b>Consejo Galáctico aún no fundado</b><p class="note">Se constituirá automáticamente en cuanto establezcas contacto diplomático con otros imperios.</p></div>`;
  const ws = G.f
      .filter(f => f.alive)
      .map(f => ({ o: f.id, w: dipWeight(f.id) }))
      .sort((a, b) => b.w - a.w),
    mx = Math.max(1, ...ws.map(x => x.w));
  let left = `<div class="kv" style="margin-bottom:10px"><div><small>Tu peso diplomático</small><b>${fmt(dipWeight(0))}</b></div><div><small>Leyes vigentes</small><b>${c.laws.length} de ${Object.keys(LAWS).length}</b></div></div>`;
  if (c.vote) {
    const v = c.vote,
      L = LAWS[v.law],
      t = councilTally(v),
      mv = v.votes[0];
    left += `<div class="tech on"><div class="th"><b>${v.repeal ? 'Derogar' : 'Aprobar'}: ${L.n}</b><span class="warn">${v.left} t</span></div><p class="note" style="margin:4px 0 8px">${L.d}</p>
  <div class="ml"><span class="good">A favor: ${fmt(t.yes)}</span><span class="bad">En contra: ${fmt(t.no)}</span><span>Abst.: ${fmt(t.abs)}</span></div>
  <div class="meter"><i style="width:${t.yes + t.no ? (t.yes / (t.yes + t.no)) * 100 : 50}%;background:${t.yes > t.no ? 'var(--ok)' : 'var(--bad)'}"></i></div>
  <div class="acts"><button data-a="cvote" data-k="yes" class="${mv === 'yes' ? 'pri' : ''}">A favor</button><button data-a="cvote" data-k="no" class="${mv === 'no' ? 'danger' : ''}">En contra</button><button data-a="cvote" data-k="abs" aria-pressed="${mv === 'abs'}">Abstenerse</button></div></div>`;
  } else left += `<p class="note" style="margin:0 0 10px">Próxima sesión del Consejo en ${Math.max(1, c.next - G.turn)} turno(s).</p>`;
  left +=
    `<h3>Leyes galácticas activas</h3>` +
    (c.laws.length
      ? c.laws
          .map(
            k =>
              `<div class="tech"><div class="th"><b>${LAWS[k].n}</b><span class="good">Vigente</span></div><p class="note" style="margin:4px 0 0">${LAWS[k].d}</p></div>`,
          )
          .join('')
      : '<p class="note">Ninguna ley aprobada todavía.</p>');
  const right =
    `<h3 style="margin-top:0">Hemiciclo · peso diplomático</h3><div class="tech">` +
    ws
      .map(
        x =>
          `<div class="bar scb"><span>${dot(x.o === 0 || G.dip[x.o].met ? x.o : -1)}${x.o === 0 ? '<b>Tú</b>' : G.dip[x.o].met ? RC(x.o).emp : 'Desconocido'}</span><span class="track"><i style="width:${(x.w / mx) * 100}%;background:${x.o === 0 || G.dip[x.o].met ? col(x.o) : '#56607a'}"></i></span><b>${fmt(x.w)}</b></div>`,
      )
      .join('') +
    '</div>';
  return `<div class="cmd2w"><div>${left}</div><div>${right}</div></div>`;
}
