/* ---------- capa fija de la galaxia ----------
   Territorio, rutas, sensores, estrellas y nombres no cambian al arrastrar: se pintan una vez en un lienzo mayor que la pantalla (galC)
   y cada fotograma solo copia el trozo que se ve. Encima van las flotas, las rutas de tus naves, la selección y lo animado.
   render() sube galV y obliga a repintarla; si algo fijo cambia sin pasar por render(), sube galV también. */
let galV = 0,
  galC = null,
  galX = null,
  galK = '',
  galP = { x: 0, y: 0, m: 0 },
  galZ = 0,
  galAnim = [];
function galStatic() {
  ctx.fillStyle = 'rgba(120,150,210,.06)';
  for (let gx = 0; gx <= W; gx += 100) {
    const [a, b] = w2s(gx, 0),
      [, d] = w2s(gx, H);
    ctx.fillRect(Math.round(a), b, 1, d - b);
  }
  for (let gy = 0; gy <= H; gy += 100) {
    const [a, b] = w2s(0, gy),
      [c] = w2s(W, gy);
    ctx.fillRect(a, Math.round(b), c - a, 1);
  }
  if (lens === 'pol' || lens === 'dip') {
    ensureTerr();
    const [tx0, ty0] = w2s(-TPAD, -TPAD);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(tcv, tx0, ty0, (W + TPAD * 2) * cam.z, (H + TPAD * 2) * cam.z * tlt());
    ctx.restore();
  }
  // rutas estelares, una a una: juntas en un solo trazo son mucho más lentas para la gráfica
  if (isLanes())
    for (const [w, c] of UOPT.fx === 'alta'
      ? [
          [5, 'rgba(107,168,239,.07)'],
          [1.4, 'rgba(125,178,240,.4)'],
        ]
      : [[1.3, 'rgba(115,155,225,.26)']]) {
      ctx.strokeStyle = c;
      ctx.lineWidth = w;
      for (const [a, b] of G.lanes) {
        if (!sysKnown(a) && !sysKnown(b)) continue;
        const A = SY(a),
          B = SY(b),
          [x1, y1] = w2s(A.x, A.y),
          [x2, y2] = w2s(B.x, B.y);
        if (Math.max(x1, x2) < -9 || Math.min(x1, x2) > cw + 9 || Math.max(y1, y2) < -9 || Math.min(y1, y2) > ch + 9) continue;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }
  // agujeros de gusano (visibles al descubrir al menos uno de sus sistemas)
  for (const [a, b] of G.worms || []) {
    if (!sysKnown(a) && !sysKnown(b)) continue;
    const A = SY(a),
      B = SY(b),
      [x1, y1] = w2s(A.x, A.y),
      [x2, y2] = w2s(B.x, B.y);
    ctx.save();
    ctx.strokeStyle = 'rgba(182,140,255,.45)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 6]);
    const mx = (x1 + x2) / 2 - (y2 - y1) * 0.12,
      my = (y1 + y2) / 2 + (x2 - x1) * 0.12;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [px, py, q] of [
      [x1, y1, a],
      [x2, y2, b],
    ])
      if (sysKnown(q)) {
        ctx.strokeStyle = '#b68cff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(px, py, starPx(SY(q)) + 10, 0, 7);
        ctx.stroke();
      }
    ctx.restore();
  }
  ensureSens();
  const [sx, sy] = w2s(senB[0], senB[1]);
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(scv, sx, sy, senB[2] * cam.z, senB[3] * cam.z * tlt());
  ctx.restore();
  ctx.font = '600 12px "IBM Plex Sans",sans-serif';
  ctx.textAlign = 'center';
  if (lens === 'trade' && !(view === 'mkt' && mktTab === 'co')) {
    const tn = tradeNet(0);
    ctx.save();
    ctx.lineCap = 'round';
    for (const r of tn.routes) {
      if (!r.hub || r.ids.length < 2) continue;
      ctx.strokeStyle = r.cut ? 'rgba(255,107,91,.85)' : col(0);
      ctx.globalAlpha = r.cut ? 1 : 0.75;
      ctx.lineWidth = r.cut ? 2 : 1.5 + Math.min(4, r.v / 4);
      ctx.setLineDash(r.cut ? [6, 5] : []);
      ctx.beginPath();
      r.ids.forEach((id, i) => {
        const q = P(id),
          [x, y] = w2s(q.x, q.y);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    for (const h of tn.hubs) {
      const [x, y] = w2s(h.p.x, h.p.y);
      ctx.strokeStyle = '#f4c14e';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.ellipse(x, y, TRADE_R * cam.z, TRADE_R * cam.z * tlt(), 0, 0, 7);
      ctx.stroke();
    }
    ctx.restore();
  }
  drawMegBridges();
  galAnim = [];
  drawGal(false);
}
function galLayer() {
  const hs = hov && hov.k === 'sys' ? hov.id : -1,
    ss = sel && sel.k === 'p' ? P(sel.id).sys : -1,
    z = cam.z,
    t = tlt();
  // acercando o alejando cambia todo: se dibuja directo, y la capa se rehace al parar
  if (z !== galZ) {
    galZ = z;
    galK = '';
    galStatic();
  } else {
    const k = [galV, G.turn, OWNV, z, t, cw, ch, dpr, lens, hs, ss, UOPT.fx, UOPT.labels, view === 'mkt' && mktTab === 'co'].join('|'),
      dx = (cam.x - galP.x) * z * dpr,
      dy = (cam.y - galP.y) * z * t * dpr;
    if (k !== galK || Math.abs(dx) > galP.m || Math.abs(dy) > galP.m) {
      galK = k;
      const w = Math.round(cw * dpr),
        h = Math.round(ch * dpr),
        m = w * h > 5e6 ? 160 : Math.round(Math.min(w, h) * 0.3),
        c0 = ctx,
        w0 = cw,
        h0 = ch;
      if (!galC) {
        galC = document.createElement('canvas');
        galX = galC.getContext('2d');
      }
      if (galC.width !== w + 2 * m || galC.height !== h + 2 * m) {
        galC.width = w + 2 * m;
        galC.height = h + 2 * m;
      }
      galP = { x: cam.x, y: cam.y, m };
      ctx = galX;
      cw = galC.width / dpr;
      ch = galC.height / dpr;
      try {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, galC.width, galC.height);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        galStatic();
      } finally {
        ctx = c0;
        cw = w0;
        ch = h0;
      }
    }
    // la cámara se ajusta al píxel para que la capa y las naves se muevan a la vez y los nombres no se emborronen
    const ox = Math.round((cam.x - galP.x) * z * dpr),
      oy = Math.round((cam.y - galP.y) * z * t * dpr);
    cam.x = galP.x + ox / (z * dpr);
    cam.y = galP.y + oy / (z * t * dpr);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(galC, galP.m + ox, galP.m + oy, cv.width, cv.height, 0, 0, cv.width, cv.height);
    ctx.restore();
  }
  ctx.textAlign = 'center';
  for (const f of galAnim) f();
  drawGal(true);
}
if (document.fonts && document.fonts.addEventListener)
  document.fonts.addEventListener('loadingdone', () => {
    galV++;
    if (G) qDraw();
  });
// al arrastrar o hacer zoom llegan muchos avisos del ratón: se dibuja una sola vez por fotograma
let qRaf = 0,
  lastDraw = 0;
function qDraw() {
  if (!qRaf)
    qRaf = requestAnimationFrame(() => {
      qRaf = 0;
      draw();
      drawMini();
    });
}
// nave visible en el mapa del sistema abierto (también la que sale de él durante la animación del turno)
function inSysV(s, gk) {
  const S = SY(SYSM);
  if (shSys(s) === SYSM) return true;
  if (gk < 1) {
    const fr = glide.from.get(s.id);
    if (fr && Math.hypot(fr[0] - S.x, fr[1] - S.y) < RJ + 6) return true;
  }
  return false;
}
// vista de sistema: estrella, órbitas, límite del sistema y puntos de salto
const jumpList = sid => {
  const out = [];
  if (isLanes()) for (const n of sysNeighbors(sid)) if (wormOf(sid) !== n) out.push({ id: n, w: false, pt: jumpPt(sid, n) });
  const w = wormOf(sid);
  if (w != null && sysKnown(sid)) out.push({ id: w, w: true, pt: wormPt(sid) });
  return out;
};
const sunR = S => Math.max(12, RJ * cam.z * 0.072 * (0.75 + 0.35 * STARS[S.cls].r));
// etiqueta en placa oscura con una barra del color del dueño
function plate(t, x, y, c, bar, hl) {
  t = tr(t);
  if (!bar) {
    ctx.font = (hl ? '600 ' : '500 ') + '11.5px "IBM Plex Sans",sans-serif';
    ctx.textAlign = 'center';
    label(t, x, y, c);
    return;
  }
  ctx.font = (hl ? '600 ' : '500 ') + '11.5px "IBM Plex Sans",sans-serif';
  const w = ctx.measureText(t).width + (bar ? 16 : 12),
    h = 17,
    x0 = x - w / 2,
    y0 = y - 12;
  ctx.fillStyle = hl ? 'rgba(10,18,36,.9)' : 'rgba(4,8,18,.72)';
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x0, y0, w, h, 2) : ctx.rect(x0, y0, w, h);
  ctx.fill();
  ctx.strokeStyle = hl ? 'rgba(255,255,255,.45)' : 'rgba(140,170,230,.16)';
  ctx.lineWidth = 1;
  ctx.stroke();
  if (bar) {
    ctx.fillStyle = bar;
    ctx.fillRect(x0, y0, 3, h);
  }
  ctx.fillStyle = c;
  ctx.textAlign = 'center';
  ctx.fillText(t, x + (bar ? 2 : 0), y + 1);
}
