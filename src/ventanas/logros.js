/* ---------- logros ---------- */
const ACHKEY = 'imperios-vacio-logros',
  WEEKKEY = 'imperios-vacio-semanal';
const achGot = () => {
  try {
    return JSON.parse(localStorage.getItem(ACHKEY)) || {};
  } catch (e) {
    return {};
  }
};
const won = k => G.over === 'win' && (!k || G.end.k === k);
const ACH = [
  { k: 'tuto', n: 'Cadete', d: 'Completa el tutorial.' },
  { k: 'col', n: 'Primeros pasos', d: 'Funda tu primera colonia.', c: () => myP().length >= 2 },
  { k: 'imp10', n: 'Imperio en ciernes', d: 'Gobierna 10 planetas a la vez.', c: () => myP().length >= 10 },
  { k: 'imp25', n: 'Señor de las estrellas', d: 'Gobierna 25 planetas a la vez.', c: () => myP().length >= 25 },
  { k: 'pop', n: 'Multitudes', d: 'Alcanza 3.000k de población.', c: () => myP().reduce((a, p) => a + p.pop, 0) >= 3000 },
  {
    k: 'sci',
    n: 'Mente brillante',
    d: 'Lleva una rama de ciencia al nivel máximo.',
    c: () => Object.values(G.f[0].tech).some(v => v >= MAXL),
  },
  { k: 'kill', n: 'Bautismo de fuego', d: 'Destruye tu primera nave enemiga.', c: () => G.stats.kills >= 1 },
  { k: 'kill50', n: 'Azote del vacío', d: 'Destruye 50 naves enemigas.', c: () => G.stats.kills >= 50 },
  { k: 'conq', n: 'Desembarco', d: 'Ocupa un planeta enemigo con tus tropas.', c: () => G.stats.conq >= 1 },
  { k: 'adm', n: 'Al mando', d: 'Nombra a tu primer almirante.', c: () => G.ships.some(s => s.owner === 0 && s.adm) },
  { k: 'elite', n: 'Tripulación de élite', d: 'Consigue una nave de élite.', c: () => G.ships.some(s => s.owner === 0 && rankOf(s) === 2) },
  { k: 'peace', n: 'Rama de olivo', d: 'Firma la paz con un imperio.', c: () => (G.stats.peace || 0) >= 1 },
  { k: 'trade', n: 'Rutas comerciales', d: 'Comercia con tres imperios a la vez.', c: () => G.dip.filter(d => d && d.trade).length >= 3 },
  { k: 'relic', n: 'Arqueología estelar', d: 'Consigue una reliquia.', c: () => (G.f[0].relics || []).length > 0 },
  { k: 'mundo', n: 'Arquitecto de mundos', d: 'Termina un mundo especial.', c: () => G.planets.some(p => p.owner === 0 && p.wc) },
  { k: 'mega', n: 'Obra titánica', d: 'Termina un megaproyecto.', c: () => G.planets.some(p => p.owner === 0 && p.megaDone) },
  {
    k: 'crisis',
    n: 'Amanecer',
    d: 'Sigue en pie cuando la Crisis Galáctica sea derrotada.',
    c: () => !!(G.crisis && G.crisis.defeated) && G.f[0].alive,
  },
  { k: 't200', n: 'Larga vida', d: 'Llega al turno 200.', c: () => G.turn >= 200 },
  ...Object.keys(VIC).map(k => ({ k: 'v' + k, n: VIC[k].v, d: VIC[k].d.replace(/ (Siempre activa|Los rivales).*$/, ''), c: () => won(k) })),
  {
    k: 'hard',
    n: 'Contra todo pronóstico',
    d: 'Gana en dificultad Difícil o Brutal.',
    c: () => won() && ['dificil', 'brutal'].includes(G.opt.diff),
  },
  { k: 'week', n: 'Desafío aceptado', d: 'Gana un desafío semanal.', c: () => won() && !!G.opt.weekly },
];
let achQ = [],
  achT = 0;
function unlockAch(k) {
  const got = achGot();
  if (got[k]) return;
  got[k] = Date.now();
  try {
    localStorage.setItem(ACHKEY, JSON.stringify(got));
  } catch (e) {}
  const a = ACH.find(x => x.k === k);
  if (a) {
    achQ.push(a);
    showAchNote();
  }
}
function showAchNote() {
  const el = $('#achn');
  if (!el || achT || !achQ.length) return;
  const a = achQ.shift();
  el.innerHTML = `<small>Logro desbloqueado</small><b>${a.n}</b><span>${a.d}</span>`;
  el.hidden = false;
  playSfx('col');
  achT = setTimeout(() => {
    el.hidden = true;
    achT = 0;
    showAchNote();
  }, 4200);
}
function checkAch() {
  if (!G || !G.f[0]) return;
  const got = achGot();
  for (const a of ACH) if (a.c && !got[a.k] && a.c()) unlockAch(a.k);
  if (G.over) weeklyEnd();
}
/* ---------- desafío semanal: misma semilla y regla para todos durante una semana ---------- */
const WEEKLY = [
  { n: 'Gran galaxia', d: 'Galaxia grande con cinco rivales.', o: { size: 'l', rivals: 5 } },
  { n: 'Rutas estrechas', d: 'Rutas estelares y tres rivales difíciles.', o: { lanes: 'rutas', diff: 'dificil', rivals: 3 } },
  {
    n: 'Arcas vacías',
    d: 'Empiezas con la mitad de créditos y cuatro rivales.',
    o: { rivals: 4 },
    fx: () => {
      G.f[0].cr = Math.round(G.f[0].cr / 2);
    },
  },
  { n: 'Anillo de fuego', d: 'Galaxia en anillo con dos rivales brutales.', o: { shape: 'anillo', diff: 'brutal', rivals: 2 } },
  { n: 'Tiempos de hierro', d: 'Sin Crisis y con cuatro rivales.', o: { crisis: 'off', rivals: 4 } },
  { n: 'Contrarreloj', d: 'La partida termina en el turno 120.', o: { limit: 120, rivals: 4 } },
  { n: 'Cúmulos', d: 'Galaxia en cúmulos con rutas estelares.', o: { shape: 'cumulos', lanes: 'rutas', rivals: 4 } },
];
function isoWeek(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())),
    day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear(),
    w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7);
  return { y, w, key: y + '-S' + String(w).padStart(2, '0') };
}
function weekly() {
  const wk = isoWeek();
  let rec = null;
  try {
    rec = JSON.parse(localStorage.getItem(WEEKKEY));
  } catch (e) {}
  return Object.assign(wk, {
    r: WEEKLY[(wk.y * 53 + wk.w) % WEEKLY.length],
    race: (wk.y + wk.w * 5) % RACES.length,
    seed: 'SEMANA' + wk.y + 'S' + wk.w,
    rec: rec && rec.key === wk.key ? rec : null,
  });
}
function startWeekly() {
  const wk = weekly();
  setAuto(false);
  newGame(wk.race, Object.assign({}, DEFOPT, { seed: wk.seed, vic: Object.assign({}, DEFVIC) }, wk.r.o, { weekly: wk.key }));
  startCam(home());
  if (wk.r.fx) wk.r.fx();
  save();
  try {
    localStorage.setItem(
      WEEKKEY,
      JSON.stringify(Object.assign({ key: wk.key, best: 0, won: false }, wk.rec, { played: ((wk.rec && wk.rec.played) || 0) + 1 })),
    );
  } catch (e) {}
  genBg();
  document.querySelectorAll('.ov').forEach(o => (o.hidden = true));
  outl = !mobile();
  $('#toasts').innerHTML = '';
  render();
  log(`Desafío semanal «${wk.r.n}»: ${wk.r.d}`, 'g');
  render();
}
function weeklyEnd() {
  if (!G.opt.weekly || G.weeklyRec) return;
  G.weeklyRec = true;
  const wk = weekly();
  if (wk.key !== G.opt.weekly) return;
  const sc = score(0).tot,
    rec = Object.assign({ key: wk.key, best: 0, won: false, played: 1 }, wk.rec);
  rec.best = Math.max(rec.best, sc);
  rec.won = rec.won || G.over === 'win';
  try {
    localStorage.setItem(WEEKKEY, JSON.stringify(rec));
  } catch (e) {}
  save();
}
function openAch() {
  const got = achGot(),
    wk = weekly(),
    r = RACES[wk.race],
    n = ACH.filter(a => got[a.k]).length;
  const fmtD = ts => new Date(ts).toLocaleDateString(LANG === 'es' ? 'es-ES' : LANG, { day: 'numeric', month: 'short', year: 'numeric' });
  $('#achb').innerHTML =
    `<div class="wkly"><div><small>Desafío de la semana ${wk.w} · cambia cada lunes</small><b>${wk.r.n}</b><p><span>${wk.r.d}</span> <span>Juegas con</span> <span style="color:${r.col}">${r.emp}</span>; <span>la galaxia es la misma para todos esta semana.</span></p>
  <p class="note">${wk.rec ? `Partidas: ${wk.rec.played || 0} · mejor puntuación: ${wk.rec.best || '—'}${wk.rec.won ? ' · ¡ganado!' : ''}` : 'Aún no lo has jugado.'}</p></div><button class="pri" id="achw">Jugar el desafío</button></div>
  <h3>Logros · ${n} de ${ACH.length} conseguidos</h3><div class="achl">${ACH.map(a => `<div class="ach${got[a.k] ? ' on' : ''}"><b><i>${got[a.k] ? '★' : '☆'}</i> <span>${a.n}</span></b><span>${a.d}</span>${got[a.k] ? `<small>${fmtD(got[a.k])}</small>` : ''}</div>`).join('')}</div>`;
  $('#achw').onclick = startWeekly;
  document.querySelectorAll('.ov').forEach(o => {
    if (o.id !== 'titlec') o.hidden = true;
  });
  $('#achc').hidden = false;
}
