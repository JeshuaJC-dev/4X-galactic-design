/* ---------- precursores: historia en el Diario, ruina en el sistema y marcas en la galaxia (reglas en precursores.js) ---------- */
const preImg = () => 'precursor-' + precOf().k;
const preArt = () =>
  `<div class="evban pre${G.prec.site == null ? ' far' : ''}" style="--c:${precC().col}"><img src="${ART[preImg()] || ''}" alt=""></div>`;
// símbolo de cada pista: el mismo trazo en toda la partida, distinto para cada civilización
function preGlyph(i) {
  const R = seedRng((G.opt.seed || 'x') + '|simb|' + precOf().k + '|' + i),
    k = precOf().k;
  let d = '';
  const n = k === 'arq' ? 4 : k === 'cor' ? 0 : k === 'jar' ? 6 : 8;
  if (k === 'cor')
    for (let j = 0; j < 5; j++) {
      const h = 5 + R() * 11;
      d += `M${8 + j * 6} ${20 - h}V${20 + h * 0.8}`;
    }
  else
    for (let j = 0; j < n; j++) {
      const a = (j / n) * 6.283 + (k === 'arq' ? 0.785 : 0),
        r = 9 + R() * 7,
        q = r * (0.35 + R() * 0.4),
        b = a + (R() < 0.5 ? -1 : 1) * (k === 'arq' ? 0.785 : 0.5);
      d += `M${(20 + Math.cos(a) * 3).toFixed(1)} ${(20 + Math.sin(a) * 3).toFixed(1)}L${(20 + Math.cos(a) * r).toFixed(1)} ${(20 + Math.sin(a) * r).toFixed(1)}L${(20 + Math.cos(b) * q).toFixed(1)} ${(20 + Math.sin(b) * q).toFixed(1)}`;
    }
  return `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">${k === 'vig' || k === 'jar' ? '<circle cx="20" cy="20" r="17.5"/>' : k === 'arq' ? '<path d="M3 3H37V37H3Z"/>' : '<path d="M3 20H37"/>'}<path d="${d}"/></svg>`;
}
// qué toca hacer ahora: [texto, planeta, acción]
function preNext() {
  const pr = precOf(),
    C = precC();
  if (pr.out) return null;
  if (G.events.some(e => String(e.k).startsWith('pre_'))) return ['Hay un hallazgo esperando tu respuesta.', null];
  if (!pr.n) return ['Explora mundos sin visitar o excava ruinas antiguas. La primera pista puede estar en cualquiera.', null];
  if (pr.n < 4)
    return pr.at == null
      ? [`Descifrando los símbolos: ${Math.max(1, pr.wait - G.turn)} t`, null]
      : [`Envía una nave a ${P(pr.at).name}: allí hay otra pista.`, pr.at];
  if (pr.site == null) return [`Situando la ruina en el mapa: ${Math.max(1, pr.wait - G.turn)} t`, null];
  if (pr.left != null)
    return [
      pr.stop
        ? 'La expedición espera: vuelve a poner una nave en órbita.'
        : `La expedición sale en ${Math.max(1, pr.left)} t. No retires la nave de la órbita.`,
      pr.site,
    ];
  return [
    preHere(pr.site)
      ? `Tu nave está en órbita. La expedición cuesta ${PRE_CR} créditos.`
      : `Envía una nave a ${P(pr.site).name}, donde está la ruina.`,
    pr.site,
    1,
  ];
}
function preSit() {
  const pr = precOf();
  if (!pr || !pr.n || pr.out) return '';
  const C = precC(),
    x = preNext();
  return `<div class="sit" style="border-color:${C.col}"><div><b style="color:${C.col}">Precursores: ${C.n}</b><small>${x[0]}</small></div><button data-ltab="pre">Ver</button></div>`;
}
function preHTML() {
  const pr = precOf();
  if (!pr) return '<p class="note">No disponible en esta partida.</p>';
  const C = precC(),
    x = preNext();
  let h = `<div class="prh" style="--c:${pr.n ? C.col : '#8fa3c7'}">${preArt()}<div style="max-width:52%"><b>${pr.n ? C.n : 'Alguien estuvo aquí antes'}</b><small>${pr.n ? C.s : 'Las ruinas más antiguas de la galaxia no son de ninguna especie conocida.'}</small></div></div>`;
  if (x)
    h += `<div class="sit" style="border-color:${C.col}"><div><b>Siguiente paso</b><small>${x[0]}</small></div><span class="btns" style="margin:0">${x[1] != null ? `<button data-p="${x[1]}">Ver</button>` : ''}${x[2] ? `<button class="pri" data-a="presend" ${preCanGo() ? '' : 'disabled'}>Enviar la expedición</button>` : ''}</span></div>`;
  if (pr.out === 'est' || pr.out === 'sel') {
    const r = RELICS[pr.out === 'est' ? C.rel : 'sello'];
    h += `<div class="tech on" style="border-color:${r.col};margin-bottom:12px"><div class="th"><b style="color:${r.col}">${r.n}</b><span class="good">${pr.out === 'est' ? 'Ruina estudiada' : 'Ruina sellada'}</span></div><p class="note" style="margin:4px 0 0">${r.d}</p></div>`;
  }
  if (pr.out === 'arm') {
    const w = preFireWhy(),
      t = preTargets();
    h += `<div class="tech on" style="border-color:${C.col};margin-bottom:12px"><div class="th"><b style="color:${C.col}">${C.arm.n}</b><span class="${w ? 'warn' : 'good'}">${w || 'Arma lista'}</span></div><p class="note" style="margin:4px 0 8px">${C.arm.d}</p><p class="note" style="margin:0 0 8px">Cada uso cuesta ${PRE_COH} de cohesión, tarda ${PRE_CD} turnos en volver a estar lista y empeora la opinión de todos.</p>${
      t.length
        ? t
            .slice(0, 6)
            .map(
              e =>
                `<div class="lr" style="margin-bottom:5px"><span>${dot(e.o)}<b>${SY(e.s).name}</b> <small>${e.n > 1 ? e.n + ' planetas' : '1 planeta'}</small></span><button class="danger" data-a="prefire" data-id="${e.s}" ${w ? 'disabled' : ''}>Usar aquí</button></div>`,
            )
            .join('')
        : '<p class="note">Solo se puede usar contra un imperio con el que estés en guerra.</p>'
    }</div>`;
  }
  return (
    h +
    `<h3>Pistas · ${pr.n}/4</h3><div class="prc" style="--c:${C.col}">${PRE_CH.map((t, i) => (i < pr.n ? `<div>${preGlyph(i)}<span><b>${t}</b><p>${C.ch[i].replace('{p}', pr.pl?.[i] != null ? P(pr.pl[i]).name : '…')}</p></span></div>` : `<div class="no">${preGlyph(i)}<span><b>Sin descubrir</b></span></div>`)).join('')}</div>`
  );
}
/* mapa */
const preTag = sid => {
  const pr = G.prec;
  if (!pr || !preOn()) return null;
  return pr.site != null && P(pr.site).sys === sid
    ? ['Ruina precursora', precC().col]
    : pr.at != null && P(pr.at).sys === sid
      ? ['Pista precursora', precC().col]
      : null;
};
function preMark(x, y, c) {
  const t = performance.now() / 600,
    k = UOPT.fx === 'alta' ? 1 + 0.12 * Math.sin(t) : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = c;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 7 * k, Math.sin(a) * 7 * k);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(0, 0, 2, 0, 7);
  ctx.fill();
  ctx.restore();
}
// la ruina se dibuja detrás de su planeta, mucho más grande que él
function ruinBox() {
  const pr = G && G.prec;
  if (!pr || pr.site == null || SYSM == null || !preOn()) return null;
  const p = P(pr.site);
  if (p.sys !== SYSM) return null;
  const S = SY(SYSM),
    d = Math.hypot(p.x - S.x, p.y - S.y) || 1,
    s = RJ * cam.z * 0.92,
    k = Math.max(d + 6, RJ * 0.74) / d,
    [x, y] = w2s(S.x + (p.x - S.x) * k, S.y + (p.y - S.y) * k);
  return { x, y, s };
}
const ruinHit = (sx, sy) => {
  const b = ruinBox();
  return !!b && Math.hypot(sx - b.x, sy - b.y) < b.s * 0.4;
};
let ruinI = null,
  ruinK = '';
function drawRuin() {
  const b = ruinBox();
  if (!b) return;
  const k = preImg();
  if (ruinK !== k) {
    ruinK = k;
    ruinI = new Image();
    ruinI.onload = () => draw();
    ruinI.src = ART[k] || '';
  }
  const C = precC(),
    off = G.prec.out === 'sel',
    g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.s * 0.75);
  g.addColorStop(0, rgba(C.col, off ? 0.05 : 0.2));
  g.addColorStop(1, rgba(C.col, 0));
  ctx.fillStyle = g;
  ctx.fillRect(b.x - b.s, b.y - b.s, b.s * 2, b.s * 2);
  if (ruinI.complete && ruinI.naturalWidth) {
    ctx.save();
    ctx.globalAlpha = off ? 0.5 : 0.96;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(ruinI, b.x - b.s / 2, b.y - b.s / 2, b.s, b.s);
    ctx.restore();
  }
  ctx.font = '600 11px "IBM Plex Sans",sans-serif';
  ctx.textAlign = 'center';
  label('Ruina precursora', b.x, b.y + b.s / 2 + 12, C.col);
}
