/* ---------- fondo de la galaxia, perspectiva, colores y etiquetas que usa todo el mapa ---------- */
let galBgC = null,
  galBgK = '';
function buildGalBg() {
  const c = document.createElement('canvas'),
    w = (c.width = Math.round(cw * 1.15 * dpr)),
    h = (c.height = Math.round(ch * 1.15 * dpr)),
    g = c.getContext('2d'),
    R_ = seedRng((G.opt.seed || 'g') + '|galbg'),
    hi = UOPT.fx === 'alta';
  const tones = ['38,95,165', '78,52,155', '24,115,135', '125,45,105', '45,80,150'],
    N = hi ? 8 : 4;
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < N; i++) {
    const x = R_() * w,
      y = R_() * h,
      r = (0.22 + R_() * 0.38) * Math.max(w, h),
      t = tones[i % tones.length],
      gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${t},${(0.08 + R_() * 0.06).toFixed(3)})`);
    gr.addColorStop(0.55, `rgba(${t},.025)`);
    gr.addColorStop(1, `rgba(${t},0)`);
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const sc = ['255,255,255', '200,222,255', '255,235,205', '255,212,192', '180,210,255'],
    M = Math.round((w * h) / (hi ? 2100 : 3800));
  for (let i = 0; i < M; i++) {
    const x = Math.floor(R_() * w),
      y = Math.floor(R_() * h),
      q = R_(),
      a = (0.22 + R_() * 0.68).toFixed(2),
      cc = sc[i % 5];
    if (q < 0.014 && hi) {
      const r = 2.5 + R_() * 3.5 * dpr,
        gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${cc},.85)`);
      gr.addColorStop(0.28, `rgba(${cc},.22)`);
      gr.addColorStop(1, `rgba(${cc},0)`);
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, 2 * r, 2 * r);
    } else {
      g.fillStyle = `rgba(${cc},${a})`;
      const z = q < 0.12 ? 2 : 1;
      g.fillRect(x, y, z, z);
    }
  }
  return c;
}
function drawGalBg() {
  const k = cw + 'x' + ch + '|' + dpr + '|' + UOPT.fx + '|' + (G.opt.seed || '');
  if (k !== galBgK) {
    galBgK = k;
    galBgC = buildGalBg();
  }
  const ox = Math.max(-cw * 0.075, Math.min(cw * 0.075, -(cam.x - W / 2) * cam.z * 0.04)),
    oy = Math.max(-ch * 0.075, Math.min(ch * 0.075, -(cam.y - H / 2) * cam.z * 0.04));
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(galBgC, Math.round((-cw * 0.075 + ox) * dpr), Math.round((-ch * 0.075 + oy) * dpr));
  ctx.restore();
}
// brillo suave: un degradado aditivo dibujado directamente, sin lienzo aparte ni desenfoque
function glow(x, y, r, c, a) {
  if (x < -r || y < -r || x > cw + r || y > ch + r) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(c, a));
  g.addColorStop(0.35, rgba(c, a * 0.35));
  g.addColorStop(1, rgba(c, 0));
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
}
const ATMOS = {
  oceanico: '#4fb8ff',
  continental: '#6fc8ff',
  helado: '#9fe6ff',
  tundra: '#8cb8d8',
  arido: '#e8a864',
  volcanico: '#ff6b42',
  gaseoso: '#5fd6b0',
};
function genBg() {
  tKey = '';
  galBgK = '';
}
// perspectiva opcional (UOPT.incl): el plano de la galaxia y el de cada sistema se ven inclinados (eje y comprimido)
const tlt = () => (!UOPT.incl ? 1 : SYSM != null ? 0.56 : 0.8);
const w2s = (x, y) => [(x - cam.x) * cam.z + cw / 2, (y - cam.y) * cam.z * tlt() + ch / 2];
const s2w = (sx, sy) => [(sx - cw / 2) / cam.z + cam.x, (sy - ch / 2) / (cam.z * tlt()) + cam.y];
const pr = p => (SYSM != null ? Math.max(5, p.size * cam.z * 0.2) : Math.max(2.5, p.size * Math.sqrt(cam.z) * 0.62));
const rgba = (h, a) => {
  if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
  return `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;
};
const habCol = h => (h >= 0.6 ? '#7be08f' : h >= 0.3 ? '#f4c14e' : '#ff7b6b');
const ICP = {};
for (const k of ['ore', 'fuel']) ICP[k] = new Path2D(ICON[k].match(/d="([^"]+)"/)[1]);
const fk = v => (v >= 1000 ? (v / 1000).toFixed(1).replace('.', ',') + 'k' : String(Math.round(v)));
// fila de recursos bajo el nombre del planeta: icono con su color y cantidad
function resRow(cx, y, items) {
  ctx.font = '600 11px "IBM Plex Sans",sans-serif';
  const ts = items.map(([k, v]) => fk(v)),
    ws = ts.map(t => ctx.measureText(t).width),
    gap = 9,
    iw = 14;
  let x = cx - (ws.reduce((a, w) => a + w + iw + 3, 0) + gap * (items.length - 1)) / 2;
  ctx.textAlign = 'left';
  items.forEach(([k], i) => {
    const im = RESART[k] && IMG[RESART[k]];
    if (im && im.complete && im.naturalWidth) ctx.drawImage(im, x, y - 11, iw, iw);
    else {
      ctx.save();
      ctx.translate(x, y - 10);
      ctx.scale(0.8, 0.8);
      ctx.lineJoin = 'round';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(4,6,14,.9)';
      ctx.stroke(ICP[k]);
      ctx.fillStyle = rgba(RESC[k], 0.35);
      ctx.fill(ICP[k]);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = RESC[k];
      ctx.stroke(ICP[k]);
      ctx.restore();
    }
    label(ts[i], x + iw + 3, y, RESC[k]);
    x += iw + 3 + ws[i] + gap;
  });
  ctx.textAlign = 'center';
}
function specGlyph(sp, x, y) {
  const c = SPECS[sp].col;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#060a16';
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, 7);
  ctx.fill();
  ctx.strokeStyle = c;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = c;
  ctx.beginPath();
  if (sp === 'minero') {
    ctx.moveTo(0, -3.2);
    ctx.lineTo(3.2, 0);
    ctx.lineTo(0, 3.2);
    ctx.lineTo(-3.2, 0);
    ctx.closePath();
    ctx.fill();
  } else if (sp === 'industrial') {
    ctx.fillRect(-2.6, -2.6, 5.2, 5.2);
  } else if (sp === 'cientifico') {
    ctx.arc(0, 0, 1.6, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.8, 1.5, 0.6, 0, 7);
    ctx.stroke();
  } else if (sp === 'fortaleza') {
    ctx.moveTo(-2.8, -2.8);
    ctx.lineTo(2.8, -2.8);
    ctx.lineTo(2.8, 0.2);
    ctx.lineTo(0, 3.5);
    ctx.lineTo(-2.8, 0.2);
    ctx.closePath();
    ctx.fill();
  } else if (sp === 'astillero') {
    ctx.moveTo(3.4, 0);
    ctx.lineTo(-2.6, 2.8);
    ctx.lineTo(-1.2, 0);
    ctx.lineTo(-2.6, -2.8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
function label(t, x, y, c) {
  t = tr(t);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(4,6,14,.85)';
  ctx.strokeText(t, x, y);
  ctx.fillStyle = c;
  ctx.fillText(t, x, y);
}
