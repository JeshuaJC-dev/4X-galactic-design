/* ---------- estadísticas y gráficas ---------- */
const STM = [
  ['sc', 'Puntuación'],
  ['pl', 'Planetas'],
  ['pop', 'Población (k)'],
  ['fl', 'Poder militar'],
  ['sci', 'Niveles de ciencia'],
];
const DASH = ['', '7 4', '2 4', '10 4 2 4', '4 3', '1 3'];
let stK = 'sc',
  stFin = false;
const stIds = () => G.f.filter(f => stFin || f.id === 0 || G.dip[f.id].met).map(f => f.id);
const stName = o => (o === 0 ? 'Tú' : RC(o).n);
const lastV = (o, k) => {
  const a = G.hist.d[o][k];
  for (let i = a.length - 1; i >= 0; i--) if (a[i] != null) return a[i];
  return 0;
};
const deadT = o => {
  const a = G.hist.d[o].sc;
  if (a[a.length - 1] != null) return null;
  for (let i = a.length - 1; i >= 0; i--) if (a[i] != null) return G.hist.t[i + 1] || G.turn;
  return G.hist.t[0];
};
const swatch = o =>
  `<svg width="26" height="10" aria-hidden="true" style="flex:none"><line x1="1" y1="5" x2="25" y2="5" stroke="${col(o)}" stroke-width="${o === 0 ? 3 : 2}" stroke-dasharray="${DASH[o]}" stroke-linecap="round"/></svg>`;
function statsHTML() {
  const ids = stIds().sort((a, b) => lastV(b, 'sc') - lastV(a, 'sc')),
    S = G.stats;
  const sum = [
    ['Turnos', G.turn - 1],
    ['Naves enemigas destruidas', S.kills || 0],
    ['Planetas conquistados', S.conq || 0],
    ['Sucesos resueltos', S.ev || 0],
    ['Objetivos cumplidos', S.mis || 0],
    ['Paces firmadas', S.peace || 0],
  ];
  return `<div class="kv sumk">${sum.map(([n, v]) => `<div><small>${n}</small><b>${fmt(v)}</b></div>`).join('')}</div>
 <h3>Clasificación${stFin ? ' final' : ''}</h3><div class="stt"><table><thead><tr><th>Imperio</th>${STM.map(([, n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody>${ids
   .map(o => {
     const dt = deadT(o);
     return `<tr${o === 0 ? ' class="me"' : ''}><td><span class="stn">${swatch(o)}<span>${o === 0 ? '<b>' + emp(0) + '</b>' : emp(o)}${dt ? `<small>eliminado en el turno ${dt}</small>` : ''}</span></span></td>${STM.map(([k]) => `<td>${fmt(lastV(o, k))}</td>`).join('')}</tr>`;
   })
   .join('')}</tbody></table></div>
 ${stFin ? '' : '<p class="note">Solo aparecen los imperios con los que has contactado.</p>'}
 <h3>Evolución turno a turno</h3><div class="seg sttab" role="tablist">${STM.map(([k, n]) => `<button role="tab" data-st="${k}" aria-pressed="${stK === k}">${n}</button>`).join('')}</div>
 <div class="stlg">${ids.map(o => `<span>${swatch(o)}${stName(o)}</span>`).join('')}</div>
 <div class="stch" aria-label="Gráfica de la partida"></div>
 <h3>Momentos clave</h3><ol class="moms">${
   (G.moments || [])
     .slice()
     .reverse()
     .map(m => `<li class="${m.c}"><small>T${m.t}</small>${m.m}</li>`)
     .join('') || '<li>Aún no ha pasado nada destacable.</li>'
 }</ol>`;
}
function niceMax(v) {
  const raw = v / 4,
    p = 10 ** Math.floor(Math.log10(raw)),
    st = [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= raw);
  return { step: st, max: Math.ceil(v / st) * st };
}
function drawStat() {
  const box = document.querySelector('.ov:not([hidden]) .stch');
  if (!box || !G.hist) return;
  const w = Math.max(280, box.clientWidth),
    hh = w < 520 ? 230 : 290,
    m = { l: 46, r: w < 520 ? 64 : 84, t: 14, b: 28 },
    iw = w - m.l - m.r,
    ih = hh - m.t - m.b,
    Hs = G.hist,
    n = Hs.t.length,
    ids = stIds().sort((a, b) => (a === 0) - (b === 0));
  let mx = 1;
  for (const o of ids) for (const v of Hs.d[o][stK]) if (v != null && v > mx) mx = v;
  const nm = niceMax(mx);
  const X = i => m.l + (n < 2 ? iw / 2 : (i / (n - 1)) * iw),
    Y = v => m.t + ih - (v / nm.max) * ih;
  let g = '';
  for (let v = 0; v <= nm.max + 1e-9; v += nm.step) {
    const y = Y(v);
    g += `<line x1="${m.l}" x2="${m.l + iw}" y1="${y}" y2="${y}" class="${v ? 'gl' : 'bl'}"/><text x="${m.l - 8}" y="${y + 4}" text-anchor="end">${fmt(v)}</text>`;
  }
  const xs = Math.max(1, Math.ceil((n - 1) / (w < 520 ? 4 : 7)));
  for (let i = 0; i < n; i += xs) g += `<text x="${X(i)}" y="${hh - 8}" text-anchor="middle">T${Hs.t[i]}</text>`;
  let ln = '';
  const ends = [];
  for (const o of ids) {
    const a = Hs.d[o][stK];
    let d = '',
      pen = false,
      li = -1;
    a.forEach((v, i) => {
      if (v == null) {
        pen = false;
        return;
      }
      d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1);
      pen = true;
      li = i;
    });
    if (!d) continue;
    ln += `<path d="${d}" fill="none" stroke="${col(o)}" stroke-width="${o === 0 ? 2.75 : 2}" stroke-dasharray="${DASH[o]}" stroke-linejoin="round" stroke-linecap="round"/>`;
    ends.push({ o, x: X(li), y: Y(a[li]), dead: li < n - 1 });
  }
  ends.sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
  const ov = ends.length ? ends[ends.length - 1].y - (m.t + ih) : 0;
  if (ov > 0) for (const e of ends) e.y -= ov;
  const lb = ends
    .map(
      e =>
        `<circle cx="${e.x}" cy="${Y(lastV(e.o, stK))}" r="${e.dead ? 3 : 3.5}" fill="${e.dead ? '#0c1222' : col(e.o)}" stroke="${e.dead ? col(e.o) : '#0c1222'}" stroke-width="2"/>${e.dead ? '' : `<text x="${m.l + iw + 8}" y="${e.y + 4}" class="el">${stName(e.o)}</text>`}`,
    )
    .join('');
  box.innerHTML = `<svg width="${w}" height="${hh}" role="img" aria-label="${STM.find(x => x[0] === stK)[1]} de cada imperio por turno">${g}${ln}${lb}<g class="xh" visibility="hidden"><line y1="${m.t}" y2="${m.t + ih}"/></g><rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg><div class="sttip glass" hidden></div>`;
  const svg = box.querySelector('svg'),
    xh = svg.querySelector('.xh'),
    tip = box.querySelector('.sttip');
  const hide = () => {
    xh.setAttribute('visibility', 'hidden');
    tip.hidden = true;
  };
  svg.addEventListener('pointermove', e => {
    const r = svg.getBoundingClientRect(),
      px = e.clientX - r.left;
    if (px < m.l - 6 || px > m.l + iw + 6 || n < 1) return hide();
    const i = Math.max(0, Math.min(n - 1, Math.round(((px - m.l) / iw) * (n - 1)))),
      x = X(i),
      vals = ids
        .map(o => ({ o, v: Hs.d[o][stK][i] }))
        .filter(q => q.v != null)
        .sort((a, b) => b.v - a.v);
    xh.setAttribute('visibility', 'visible');
    xh.innerHTML =
      `<line x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t + ih}"/>` +
      vals.map(q => `<circle cx="${x}" cy="${Y(q.v)}" r="4" fill="${col(q.o)}" stroke="#0c1222" stroke-width="2"/>`).join('');
    tip.innerHTML =
      `<b>Turno ${Hs.t[i]}</b>` + vals.map(q => `<div>${swatch(q.o)}<span>${stName(q.o)}</span><b>${fmt(q.v)}</b></div>`).join('');
    tip.hidden = false;
    const tw = tip.offsetWidth;
    tip.style.left = (x + 14 + tw > w ? x - 14 - tw : x + 14) + 'px';
    tip.style.top = m.t + 'px';
  });
  svg.addEventListener('pointerleave', hide);
}
function openStats() {
  stFin = !!G.over;
  $('#statb').innerHTML = statsHTML();
  $('#statc').hidden = false;
  drawStat();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-st]');
  if (!b) return;
  stK = b.dataset.st;
  b.parentNode.querySelectorAll('[data-st]').forEach(x => x.setAttribute('aria-pressed', x === b));
  drawStat();
});
addEventListener('resize', () => {
  if (G) drawStat();
});
