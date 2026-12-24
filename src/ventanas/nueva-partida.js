/* ---------- inicio y nueva partida ---------- */
let setupStep = 1;
let opt = (() => {
  try {
    return Object.assign({}, DEFOPT, JSON.parse(localStorage.getItem(OPTKEY)) || {});
  } catch (e) {
    return Object.assign({}, DEFOPT);
  }
})();
opt.seed = '';
const OPTS = [
  ['size', 'Tamaño de la galaxia', Object.entries(SIZES).map(([k, v]) => [k, v.n, v.pl + ' planetas'])],
  ['shape', 'Forma', Object.entries(SHAPES).map(([k, v]) => [k, v])],
  ['crisis', 'Crisis final', Object.entries(CRISIS_OPT).map(([k, v]) => [k, v])],
  ['legend', 'Mundos y naves legendarios', Object.entries(LEGEND_OPT).map(([k, v]) => [k, v])],
  ['iron', 'Guardado', Object.entries(IRON_OPT).map(([k, v]) => [k, v, k === 'on' ? 'un solo guardado, sin deshacer' : ''])],
  ['rivals', 'Imperios rivales', [1, 2, 3, 4, 5, 6, 7].map(n => [n, String(n)])],
  ['diff', 'Dificultad', Object.entries(DIFF).map(([k, v]) => [k, v.n])],
];
opt.vic = normVic(opt.vic);
opt.limit = +opt.limit || 200;
const CUST_COLS = ['#4fd8ef', '#ff6b5b', '#f4c14e', '#7be08f', '#a68bff', '#ff8fd0', '#ff9340', '#efe6cf'];
const CUST_MAX = 5;
let cust = {
  n: 'Aurelianos',
  emp: 'Mancomunidad Aureliana',
  col: '#4fd8ef',
  temp: 50,
  tol: 40,
  ts: ['beli', 'noma', 'este'],
  u: null,
  sh: 'a',
};
const custPts = () => 2 - cust.ts.reduce((a, id) => a + TRAITS[id].c, 0) - (cust.u ? UNIQ[cust.u].c : 0);
function buildCustomRace() {
  const b = mixTraits(cust.ts);
  return {
    n: (cust.n || 'Personalizada').trim().slice(0, 20),
    emp: (cust.emp || 'Imperio Estelar').trim().slice(0, 28),
    col: cust.col,
    temp: cust.temp,
    tol: cust.tol,
    t: [...cust.ts],
    b,
    u: cust.u,
    sh: cust.sh,
    d: 'Especie personalizada.',
    art: 'el',
    lead: 'Comandante Supremo',
    pers: 'diplomatico',
  };
}
function renderCustom() {
  const box = $('#customb');
  box.hidden = pickRace !== 'custom';
  if (box.hidden) return;
  const pts = custPts();
  box.innerHTML = `<div class="th" style="margin-bottom:10px"><b style="color:var(--gold)">Creador de imperio propio</b><span class="${pts < 0 ? 'bad' : 'good'}">Puntos disponibles: <b>${pts}</b></span></div>
 <div class="cgrid"><div><label>Nombre de la especie</label><input id="cn" type="text" maxlength="20" value="${escH(cust.n)}"></div>
 <div><label>Nombre del imperio</label><input id="ce" type="text" maxlength="28" value="${escH(cust.emp)}"></div>
 <div><label>Color del imperio</label><div class="sws">${CUST_COLS.map(c => `<button data-cc="${c}" style="background:${c}" aria-pressed="${cust.col === c}" aria-label="${c}"></button>`).join('')}</div></div>
 <div><label>Clima ideal: <b id="ctempl">${cust.temp}° (${climate(cust.temp)})</b> · Tolerancia ±${tolOf({ tol: cust.tol, b: mixTraits(cust.ts) })}°</label><input id="ctemp" type="range" min="10" max="90" step="5" value="${cust.temp}"><div class="seg" style="margin-top:6px">${[30, 40, 50].map(v => `<button data-ctol="${v}" aria-pressed="${cust.tol === v}">±${v}°</button>`).join('')}</div></div></div>
 ${[
   ['Ventajas', 1],
   ['Defectos (devuelven puntos)', -1],
 ]
   .map(
     ([h, sg]) =>
       `<label>${h}</label><div class="ctraits">${Object.entries(TRAITS)
         .filter(([, t]) => t.c * sg > 0)
         .map(([id, t]) => {
           const on = cust.ts.includes(id),
             n = Math.abs(t.c);
           return `<button data-ct="${id}" aria-pressed="${on}" class="${on ? (sg < 0 ? 'danger' : 'pri') : ''}"><b>${t.n}</b> <span>${sg < 0 ? '(+1 pt)' : n > 1 ? '(2 pts)' : '(1 pt)'}</span><small>${bTxt(t.b)}</small></button>`;
         })
         .join('')}</div>`,
   )
   .join('')}<small class="note">Máximo 5 rasgos. Dos rasgos sobre lo mismo se sustituyen.</small>
 <label>Mecánica única (opcional, elige una)</label>
 <div class="ctraits">${Object.entries(UNIQ)
   .map(
     ([k, u]) =>
       `<button data-cu="${k}" aria-pressed="${cust.u === k}" class="${cust.u === k ? 'pri' : ''}" title="${u.d}"><span>${u.n}</span> <span>${u.c > 1 ? '(2 pts)' : '(1 pt)'}</span></button>`,
   )
   .join('')}</div>${uniqHTML(cust)}
 <label>Estilo de las naves</label>
 <div class="cships">${SHIPK.map((k, i) => `<button data-csh="${k}" aria-pressed="${cust.sh === k}">${shipSvg('cru', cust.col, 46, k)}<span>${RACES[i].n}</span></button>`).join('')}</div>${fleetHTML(cust.sh, cust.col)}`;
  $('#bfound').disabled = pts < 0 || (identityDraft && !validIdentity(identityDraft));
}
function renderRaces() {
  $('#races').innerHTML =
    RACES.map(
      (r, i) =>
        `<button class="rc" data-r="${i}" aria-pressed="${i === pickRace}" style="border-color:${i === pickRace ? r.col : 'var(--line)'}">${portrait(i, 68)}<b style="color:${r.col}">${r.n}${r.lvl ? ' <span class="good" style="font-size:11px;font-weight:600">★ Sencilla</span>' : ''}</b><small>${r.emp} · clima ideal ${r.temp}° (±${tolOf(r)}°)</small><small>${r.d}<br><span style="color:var(--ink)">${traits(r)}</span></small>${uniqHTML(r)}${fleetHTML(SHIPK[i], r.col)}</button>`,
    ).join('') +
    `<button class="rc" data-r="custom" aria-pressed="${pickRace === 'custom'}" style="border-color:${pickRace === 'custom' ? 'var(--gold)' : 'var(--line)'}"><div class="port" style="width:68px;height:68px;--c:var(--gold);display:grid;place-items:center;font:700 28px Oxanium,sans-serif;color:var(--gold)">✦</div><b style="color:var(--gold)">Imperio propio</b><small>Crea tu propia especie y elige sus rasgos</small><small>Nombre, color, clima ideal y sistema de puntos equilibrado.</small></button>`;
  if (pickRace !== 'custom') $('#bfound').disabled = false;
  renderCustom();
  renderSteps();
}
function renderSetup() {
  renderRaces();
  renderIdentitySetup();
  $('#scens').innerHTML =
    `<button class="scen" data-scen="" aria-pressed="${!opt.scen}" style="--sc:var(--ac)"><b>Partida libre</b><small>Configura la galaxia, los rivales y las reglas a tu gusto desde el turno 1.</small></button>` +
    Object.entries(SCENARIOS)
      .map(
        ([k, v]) =>
          `<button class="scen" data-scen="${k}" aria-pressed="${opt.scen === k}" style="--sc:${v.col}"><b>${v.n}</b><small>${v.d}</small></button>`,
      )
      .join('');
  $('#opts').innerHTML = OPTS.map(
    ([k, n, vs]) =>
      `<div class="og"><h3>${n}</h3><div class="seg" role="group" aria-label="${n}">${vs.map(([v, l, sub]) => `<button data-o="${k}" data-v="${v}" aria-pressed="${String(opt[k]) === String(v)}">${l}${sub ? `<small>${sub}</small>` : ''}</button>`).join('')}</div>${k === 'diff' ? `<p class="note">${DIFF[opt.diff].d}</p>` : ''}</div>`,
  ).join('');
  $('#vics').innerHTML =
    `<p class="note vfull">${tr('Ganas por conquista al eliminar o someter a todos los rivales. Si hay límite de turnos, al llegar a él gana el imperio con más puntos.')}</p><div class="og"><h3>Límite de turnos</h3><div class="seg" role="group" aria-label="Límite de turnos">${[100, 200, 300, 400].map(n => `<button data-o="limit" data-v="${n}" aria-pressed="${opt.vic.score && opt.limit === n}">${n} turnos</button>`).join('')}<button data-o="limit" data-v="0" aria-pressed="${!opt.vic.score}">Sin límite<small>solo conquista</small></button></div></div>`;
  $('#setwarn').hidden = !(G && !G.over);
  renderSteps();
}

let identityDraft = null;
function renderIdentitySetup() {
  if (!identityDraft) identityDraft = defaultIdentity(typeof pickRace === 'number' ? pickRace : 0);
  const g = identityDraft,
    valid = validIdentity(g);
  const used = Object.values(g.ethics).reduce((a, b) => a + b, 0),
    pts = g.gestalt ? 3 : used,
    MN = { individual: 'Individual', hive: 'Coro', machine: 'Núcleo sintético' };
  const eth = (k, r) => {
    const e = ETHICS[k],
      v = g.ethics[k] || 0;
    return `<button class="pol-card pol-eth${r ? ' pol-r' : ''}${v === 2 ? ' fer' : ''}" style="--pc:${POL_COL[k]}" data-eth="${k}" aria-pressed="${v > 0}" title="${tr('Convicción opuesta')} · ${tr(ETHICS[e.opp].n)}" ${g.gestalt ? 'disabled' : ''}>${polEmb(k, 1)}<div class="pol-tx"><b>${tr(e.n)}</b><span class="pol-pips">${[1, 2].map(i => `<i class="${i <= v ? 'on' : ''}"></i>`).join('')}${v === 2 ? `<em>${tr('Ferviente')}</em>` : ''}</span><span class="pol-d">${tr(POL_ETH[k])}</span><strong>${tr(v ? 'Bono elegido' : 'Bono por punto')} · ${politicalEffect(e.effect, (v || 1) * (e.effect === 'stab' ? 3 : 0.04))}</strong></div></button>`;
  };
  const crest = [
    g.gestalt || 'individual',
    ...(g.gestalt
      ? []
      : Object.entries(g.ethics)
          .filter(([, v]) => v > 0)
          .map(([k]) => k)),
    g.authority,
    ...g.civics.filter(id => CIVICS[id]).map(id => CIVICS[id].effect),
  ]
    .map(k => polEmb(k, 1))
    .join('');
  $('#identity-setup').innerHTML =
    `<div class="pol-intro"><h3>${tr('Cómo funciona tu identidad')}</h3><p>${tr('La conciencia define quién forma tu imperio. Las convicciones marcan sus prioridades, la autoridad organiza el poder y los pilares añaden especializaciones.')}</p></div>` +
    `<h3 class="pol-h">${tr('1. Conciencia')}</h3><div class="pol-grid pol-modes">${['individual', 'hive', 'machine'].map(k => `<button class="pol-card pol-mode" style="--pc:${POL_COL[k]}" data-gestalt="${k}" aria-pressed="${k === 'individual' ? !g.gestalt : g.gestalt === k}">${polEmb(k, 1)}<div class="pol-tx"><b>${tr(MN[k])}</b><span class="pol-d">${tr(POL_MODE[k])}</span></div></button>`).join('')}</div>` +
    `<h3 class="pol-h">${tr('2. Convicciones')}<span class="pol-meter">${[0, 1, 2].map(i => `<i class="${i < pts ? 'on' : ''}"></i>`).join('')}${tr('Puntos usados')} ${pts}/3</span></h3>${g.gestalt ? `<p class="pol-note">${tr('La Mente unida utiliza los tres puntos y no tiene facciones políticas.')}</p>` : `<p class="pol-note">${tr('Cada clic recorre 0, 1 y 2 puntos. Dos puntos hacen la convicción Ferviente y duplican su bono. Elegir una convicción retira su opuesta.')}</p>`}<div class="pol-axes" ${g.gestalt ? 'hidden' : ''}>${[
      ['mil', 'pac'],
      ['xen', 'ais'],
      ['mat', 'esp'],
      ['igu', 'aut'],
    ]
      .map(([a, b]) => `<div class="pol-pair">${eth(a)}<span class="pol-vs" aria-hidden="true"></span>${eth(b, 1)}</div>`)
      .join('')}</div>` +
    `<h3 class="pol-h">${tr('3. Autoridad')}</h3><div class="pol-grid pol-auths">${Object.entries(AUTHORITIES)
      .filter(([, a]) => !a.coup)
      .map(
        ([k, a]) =>
          `<button class="pol-card pol-auth" style="--pc:${POL_COL[k]}" data-authority="${k}" aria-pressed="${g.authority === k}" ${g.gestalt ? (k !== 'ges' ? 'disabled' : '') : k === 'ges' ? 'disabled' : ''}>${polEmb(k, 1)}<b>${tr(a.n)}</b><strong>${authFx(k)}</strong><span class="pol-d">${tr(POL_AUTH[k])}</span></button>`,
      )
      .join('')}</div>` +
    `<h3 class="pol-h">${tr('4. Pilares')}<span class="pol-meter">${[0, 1].map(i => `<i class="${i < g.civics.length ? 'on' : ''}"></i>`).join('')}${g.civics.length}/2</span></h3><p class="pol-note">${tr('Los pilares especializan tu imperio. Sus bonos se suman a los de convicciones y autoridad.')} ${tr('Cambiar convicciones o autoridad retira los pilares que dejen de ser compatibles.')}</p>${identityPillars(g, g.civics, 2, true)}${identitySummary(g)}<div class="pol-foot"><div class="pol-status ${valid ? 'good' : 'bad'}" role="status" aria-live="polite"><span class="pol-crest">${crest}</span><span>${valid ? tr('Identidad lista para fundar el imperio.') : identityIssues(g).map(tr).join('<br>')}</span></div><button data-govreset>${tr('Restablecer identidad')}</button></div>`;

  $('#bfound').disabled = !valid || (pickRace === 'custom' && custPts() < 0);
  renderSteps();
}
$('#racec').addEventListener('click', e => {
  const b = e.target.closest('[data-eth],[data-gestalt],[data-authority],[data-civic],[data-govreset],[data-r]');
  if (!b) return;
  if (b.hasAttribute('data-r')) identityDraft = defaultIdentity(b.dataset.r === 'custom' ? 0 : +b.dataset.r);
  const g = identityDraft;
  if (b.dataset.eth) {
    const k = b.dataset.eth;
    g.ethics[k] = ((g.ethics[k] || 0) + 1) % 3;
    if (g.ethics[k]) delete g.ethics[ETHICS[k].opp];
  }
  if (b.dataset.gestalt) {
    const type = b.dataset.gestalt;
    g.gestalt = type === 'individual' ? null : type;
    g.ethics = type === 'individual' ? { xen: 1, igu: 2 } : {};
    g.authority = type === 'individual' ? 'dem' : 'ges';
  }
  if (b.dataset.authority) g.authority = b.dataset.authority;
  if (b.hasAttribute('data-govreset')) identityDraft = defaultIdentity(typeof pickRace === 'number' ? pickRace : 0);
  if (b.dataset.civic) {
    const id = b.dataset.civic;
    g.civics = g.civics.includes(id) ? g.civics.filter(x => x !== id) : [...g.civics, id];
  }
  identityDraft.civics = identityDraft.civics.filter(id => civicCompatible(id, identityDraft));
  renderIdentitySetup();
});

/* asistente de nueva partida: 1 imperio, 2 galaxia, 3 identidad */
function renderSteps() {
  const nav = $('#nsteps');
  if (!nav) return;
  const g = identityDraft,
    ok = g && validIdentity(g);
  const r = pickRace === 'custom' ? { n: cust.n || tr('Imperio propio'), emp: cust.emp, col: cust.col } : RACES[pickRace] || RACES[0];
  const S = [
    [tr('Imperio'), `<span style="color:${r.col}">${escH(r.n)}</span> · ${escH(r.emp || '')}`],
    [tr('Galaxia'), `${tr(SIZES[opt.size]?.n || '')} · ${tr('Imperios rivales')} ${opt.rivals} · ${tr(DIFF[opt.diff]?.n || '')}`],
    [
      tr('Identidad política'),
      ok
        ? `${tr(g.gestalt === 'hive' ? 'Coro' : g.gestalt === 'machine' ? 'Núcleo sintético' : 'Individual')} · ${tr(AUTHORITIES[g.authority].n)}`
        : `<span class="bad">${tr('Identidad incompleta o incompatible')}</span>`,
    ],
  ];
  nav.innerHTML = S.map(([t, d], i) => {
    const n = i + 1,
      st = n === setupStep ? 'cur' : n < setupStep ? 'done' : '';
    return `<button class="nst ${st}" data-nstep="${n}" ${n === setupStep ? 'aria-current="step"' : ''}><svg viewBox="0 0 40 40" aria-hidden="true"><polygon points="20,2 36,11 36,29 20,38 4,29 4,11"/><text x="20" y="25.5" text-anchor="middle">${n < setupStep ? '✓' : n}</text></svg><span><b>${t}</b><small>${d}</small></span></button>`;
  }).join('');
  $('#bprev').hidden = setupStep === 1;
  $('#bnext').hidden = setupStep === 3;
  $('#bfound').classList.toggle('pri', setupStep === 3);
}
function goStep(n) {
  setupStep = Math.max(1, Math.min(3, n));
  document.querySelectorAll('#racec .nstep').forEach(x => (x.hidden = +x.dataset.step !== setupStep));
  $('#nbody').scrollTop = 0;
  renderSteps();
}
$('#nsteps').addEventListener('click', e => {
  const b = e.target.closest('[data-nstep]');
  if (b) goStep(+b.dataset.nstep);
});
$('#bprev').onclick = () => goStep(setupStep - 1);
$('#bnext').onclick = () => goStep(setupStep + 1);
function openSetup() {
  $('#seedi').value = '';
  renderSetup();
  document.querySelectorAll('.ov').forEach(o => (o.hidden = true));
  $('#racec').hidden = false;
  goStep(1);
  $('#bnext').focus({ preventScroll: true });
}
$('#races').addEventListener('click', e => {
  const b = e.target.closest('.rc');
  if (!b) return;
  pickRace = b.dataset.r === 'custom' ? 'custom' : +b.dataset.r;
  renderRaces();
});
$('#customb').addEventListener('click', e => {
  const cc = e.target.closest('[data-cc]');
  if (cc) {
    cust.col = cc.dataset.cc;
    renderCustom();
    return;
  }
  const tl = e.target.closest('[data-ctol]');
  if (tl) {
    cust.tol = +tl.dataset.ctol;
    renderCustom();
    return;
  }
  const sh = e.target.closest('[data-csh]');
  if (sh) {
    cust.sh = sh.dataset.csh;
    renderCustom();
    return;
  }
  const cu = e.target.closest('[data-cu]');
  if (cu) {
    cust.u = cust.u === cu.dataset.cu ? null : cu.dataset.cu;
    renderCustom();
    return;
  }
  const ct = e.target.closest('[data-ct]');
  if (ct) {
    const id = ct.dataset.ct,
      ks = Object.keys(TRAITS[id].b);
    if (cust.ts.includes(id)) cust.ts = cust.ts.filter(x => x !== id);
    else {
      const rest = cust.ts.filter(x => !Object.keys(TRAITS[x].b).some(k => ks.includes(k)));
      if (rest.length >= CUST_MAX) return;
      cust.ts = [...rest, id];
    }
    renderCustom();
  }
});
$('#customb').addEventListener('input', e => {
  if (e.target.id === 'cn') cust.n = e.target.value;
  else if (e.target.id === 'ce') cust.emp = e.target.value;
  else if (e.target.id === 'ctemp') {
    cust.temp = +e.target.value;
    const el = $('#ctempl');
    if (el) el.textContent = `${cust.temp}° (${climate(cust.temp)})`;
  }
});
$('#scens').addEventListener('click', e => {
  const b = e.target.closest('[data-scen]');
  if (!b) return;
  const k = b.dataset.scen;
  opt.scen = k;
  if (k && SCENARIOS[k]) {
    const so = SCENARIOS[k].o;
    Object.assign(opt, so);
    opt.vic = normVic(so.vic);
  }
  renderSetup();
});
$('#opts').addEventListener('click', e => {
  const b = e.target.closest('[data-o]');
  if (!b) return;
  const k = b.dataset.o;
  opt[k] = k === 'rivals' ? +b.dataset.v : b.dataset.v;
  renderSetup();
});
$('#vics').addEventListener('click', e => {
  const l = e.target.closest('[data-o=limit]');
  if (l) {
    const n = +l.dataset.v;
    opt.vic.score = n > 0;
    if (n) opt.limit = n;
    renderSetup();
  }
});
$('#seedr').onclick = () => {
  $('#seedi').value = newSeed();
};
$('#bfound').onclick = () => {
  const first = !G;
  if (pickRace === 'custom' && custPts() < 0) return;
  opt.seed = $('#seedi').value.trim().toUpperCase().slice(0, 16);
  try {
    localStorage.setItem(OPTKEY, JSON.stringify(Object.assign({}, opt, { seed: '' })));
  } catch (e) {}
  const runOpt = pickRace === 'custom' ? Object.assign({}, opt, { custom: buildCustomRace() }) : opt;
  if (!validIdentity(identityDraft)) return;
  runOpt.identity = JSON.parse(JSON.stringify(identityDraft));
  civicDraft = null;
  newGame(pickRace === 'custom' ? 0 : pickRace, runOpt);
  startCam(home());
  opt.seed = '';
  genBg();
  document.querySelectorAll('.ov').forEach(o => (o.hidden = true));
  outl = !mobile();
  $('#toasts').innerHTML = '';
  render();
  if (first) openHelp();
};
$('#rcancel').onclick = showTitle;
