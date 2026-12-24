/* ---------- lienzo del mapa: estrellas de fondo, sensores, territorio y efectos ---------- */
const wrap = $('#wrap'),
  cv = $('#map'),
  ctx0 = cv.getContext('2d');
let ctx = ctx0,
  cw = 0,
  ch = 0,
  dpr = 1,
  stacks = [],
  hov = null;
const SP = {};
for (const k in SHIP) SP[k] = new Path2D(SHIP[k]);
let stars = [],
  neb = [];
const tcv = document.createElement('canvas'),
  tctx = tcv.getContext('2d');
let tKey = '';
const TSTEP = 3,
  TINF = 165,
  TPAD = 180;
// zona de sensores: se pinta opaca en un lienzo propio y el mapa y el minimapa la copian con transparencia.
// render() pone senDirty; solo se repinta si de verdad cambió algún círculo.
const scv = document.createElement('canvas'),
  sctx = scv.getContext('2d');
let senKey = '',
  senQ = '',
  senG = null,
  senDirty = true,
  senB = [0, 0, 1, 1];
function ensureSens() {
  const q = G.turn + '|' + G.ships.length + '|' + OWNV + '|' + col(0);
  if (!senDirty && senG === G && q === senQ) return;
  senDirty = false;
  senG = G;
  senQ = q;
  const m = new Map();
  for (const [x, y, r] of sensors(0)) m.set(Math.round(x * 2) + ',' + Math.round(y * 2) + ',' + Math.round(r * 2), [x, y, r]);
  const k = col(0) + '|' + [...m.keys()].join(';');
  if (k === senKey) return;
  senKey = k;
  let x0 = 0,
    y0 = 0,
    x1 = W,
    y1 = H;
  for (const [x, y, r] of m.values()) {
    x0 = Math.min(x0, x - r);
    y0 = Math.min(y0, y - r);
    x1 = Math.max(x1, x + r);
    y1 = Math.max(y1, y + r);
  }
  const sc = Math.min(1.5, 2560 / Math.max(x1 - x0, y1 - y0));
  scv.width = Math.ceil((x1 - x0) * sc);
  scv.height = Math.ceil((y1 - y0) * sc);
  senB = [x0, y0, scv.width / sc, scv.height / sc];
  sctx.setTransform(sc, 0, 0, sc, -x0 * sc, -y0 * sc);
  sctx.fillStyle = col(0);
  for (const [x, y, r] of m.values()) {
    sctx.beginPath();
    sctx.arc(x, y, r, 0, 7);
    sctx.fill();
  }
}
function ensureTerr() {
  const tstep = W > 1500 ? 4 : TSTEP,
    k =
      W +
      'x' +
      H +
      '|' +
      G.planets.map(p => (p.owner === 0 ? 0 : G.known[p.id] ? G.known[p.id].o : -1)).join(',') +
      (lens === 'dip' ? G.f.map(f => relCol(f.id)).join() : '');
  if (k === tKey) return;
  tKey = k;
  const tw = Math.ceil((W + TPAD * 2) / tstep),
    th = Math.ceil((H + TPAD * 2) / tstep);
  if (tcv.width !== tw || tcv.height !== th) {
    tcv.width = tw;
    tcv.height = th;
  }
  const pts = [];
  for (const p of G.planets) {
    const o = p.owner === 0 ? 0 : G.known[p.id] ? G.known[p.id].o : -1;
    if (o >= 0) pts.push({ x: p.x, y: p.y, o });
  }
  tctx.clearRect(0, 0, tw, th);
  if (!pts.length) return;
  const grid = new Int8Array(tw * th).fill(-1),
    maxD2 = TINF * TINF;
  for (let gy = 0; gy < th; gy++) {
    const wy = gy * tstep - TPAD + tstep * 0.5;
    for (let gx = 0; gx < tw; gx++) {
      const wx = gx * tstep - TPAD + tstep * 0.5;
      let bo = -1,
        bd = maxD2;
      for (let i = 0; i < pts.length; i++) {
        const dx = wx - pts[i].x,
          dy = wy - pts[i].y,
          d2 = dx * dx + dy * dy;
        if (d2 < bd) {
          bd = d2;
          bo = pts[i].o;
        }
      }
      if (bo >= 0) grid[gy * tw + gx] = bo;
    }
  }
  const img = tctx.createImageData(tw, th),
    d = img.data;
  const pal = G.f.map(f => {
    const h = lens === 'dip' ? relCol(f.id) : col(f.id);
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  });
  for (let gy = 0; gy < th; gy++)
    for (let gx = 0; gx < tw; gx++) {
      const idx = gy * tw + gx,
        o = grid[idx];
      if (o < 0) continue;
      const edge =
        gx === 0 ||
        gy === 0 ||
        gx === tw - 1 ||
        gy === th - 1 ||
        grid[idx - 1] !== o ||
        grid[idx + 1] !== o ||
        grid[idx - tw] !== o ||
        grid[idx + tw] !== o;
      const c = pal[o],
        p4 = idx * 4;
      d[p4] = c[0];
      d[p4 + 1] = c[1];
      d[p4 + 2] = c[2];
      d[p4 + 3] = edge ? 132 : 26;
    }
  tctx.putImageData(img, 0, 0);
}
const fxList = [];
let fxRaf = 0,
  fxHold = 0;
function addFx(k, x, y, c1, c2) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  fxList.push({ k, x, y, c1: c1 || '#fff', c2: c2 || '#ff9340', t0: Math.max(performance.now(), fxHold), dur: k === 'bat' ? 1150 : 950 });
  if (!fxRaf) {
    const step = () => {
      fxRaf = 0;
      if (G) draw();
      if (fxList.length) fxRaf = requestAnimationFrame(step);
    };
    fxRaf = requestAnimationFrame(step);
  }
}
function drawFx() {
  if (!fxList.length) return;
  const now = performance.now();
  for (let i = fxList.length - 1; i >= 0; i--) {
    const f = fxList[i],
      u = (now - f.t0) / f.dur;
    if (u >= 1) {
      fxList.splice(i, 1);
      continue;
    }
    if (u < 0) continue;
    const [x, y] = w2s(f.x, f.y);
    if (f.k === 'pulse') {
      for (const off of [0, 0.25]) {
        const v = Math.max(0, Math.min(1, (u - off) / (1 - off)));
        if (!v) continue;
        ctx.strokeStyle = rgba(f.c1, (1 - v) * 0.85);
        ctx.lineWidth = 2.4 * (1 - v) + 0.6;
        ctx.beginPath();
        ctx.arc(x, y, (10 + v * 46) * Math.sqrt(cam.z), 0, 7);
        ctx.stroke();
      }
    } else if (f.k === 'bat') {
      const sc = Math.sqrt(cam.z),
        hi = UOPT.fx === 'alta';
      if (hi) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(x, y, 0, x, y, 26 * sc);
        g.addColorStop(0, rgba('#fff', (1 - u) * 0.65));
        g.addColorStop(0.4, rgba(f.c2, (1 - u) * 0.55));
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 26 * sc, 0, 7);
        ctx.fill();
        ctx.restore();
      }
      ctx.strokeStyle = rgba(f.c2, (1 - u) * 0.75);
      ctx.lineWidth = (hi ? 2.6 : 2) * (1 - u) + 0.5;
      ctx.beginPath();
      ctx.arc(x, y, (8 + u * 38) * sc, 0, 7);
      ctx.stroke();
      if (u < 0.75) {
        const bu = u / 0.75;
        ctx.lineWidth = hi ? 2.1 : 1.8;
        for (let b = 0; b < (hi ? 8 : 6); b++) {
          const a = b * 0.85 + bu * 0.9,
            r1 = (4 + ((b * 7) % 10)) * sc,
            r2 = (16 + ((b * 11) % 16)) * sc;
          ctx.strokeStyle = rgba(b % 2 ? f.c1 : f.c2, (1 - bu) * 0.95);
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
          ctx.lineTo(x + Math.cos(a + 0.6) * r2, y + Math.sin(a + 0.6) * r2);
          ctx.stroke();
        }
      }
      const spN = hi ? 16 : 8,
        eu = 1 - (1 - u) * (1 - u);
      for (let s = 0; s < spN; s++) {
        const a = s * (6.283 / spN) + u * 0.35,
          rr = (5 + eu * (24 + ((s * 7) % 18))) * sc,
          px = x + Math.cos(a) * rr,
          py = y + Math.sin(a) * rr;
        ctx.fillStyle = rgba(s % 3 === 0 ? '#fff' : s % 2 ? f.c1 : '#ffd27d', (1 - u) * 0.95);
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.9, (hi ? 2.8 : 2.5) * (1 - u)), 0, 7);
        ctx.fill();
        if (hi) {
          ctx.strokeStyle = rgba(f.c2, (1 - u) * 0.45);
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x + Math.cos(a) * Math.max(0, rr - 6 * sc), y + Math.sin(a) * Math.max(0, rr - 6 * sc));
          ctx.stroke();
        }
      }
    }
  }
}
