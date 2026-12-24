/* ---------- dibujo del mapa: draw() llama en orden a cada capa ---------- */
function draw() {
  if (!G || !cw) return;
  if (SYSM != null) {
    cam.z = sysFit() * sysZ;
    clampSys();
  }
  syncSysBar();
  const ids = new Set(selIds()),
    hi = UOPT.fx === 'alta',
    NE = NEON.on();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#04060e';
  ctx.fillRect(0, 0, cw, ch);
  NEON.begin();
  lastDraw = performance.now();
  const SV = sysV(),
    SS = SV ? SY(SYSM) : null;
  if (SV) drawSysSky(SS);
  else drawGalBg();
  if (!SV) galLayer();
  drawRoutes(ids, SV, NE);
  drawTrip(SV);
  if (SV) {
    drawSysIn();
    for (const id of SS.pl) drawPlanet(P(id), hi);
  } else drawCorps();
  drawFleets(ids, SV);
  if (hi) {
    if (SS) {
      const [sx, sy] = w2s(SS.x, SS.y);
      glow(sx, sy, sunR(SS) * 6, STARS[SS.cls].c, 0.3);
    }
    for (const f of fxList) {
      const [x, y] = w2s(f.x, f.y);
      glow(x, y, 60, f.c1, 0.35);
    }
  }
  if (NE) NEON.flush(ctx);
  drawFx();
  if (hi && SV) drawVignette();
}
// línea quebrada por los puntos de un trayecto; un hueco (null) la corta, como al cruzar un agujero de gusano
function drawPath(pts, x0, y0) {
  ctx.beginPath();
  let first = true;
  if (x0 != null) {
    ctx.moveTo(x0, y0);
    first = false;
  }
  for (const q of pts) {
    if (!q) {
      first = true;
      continue;
    }
    const [x, y] = w2s(q[0], q[1]);
    if (first) {
      ctx.moveTo(x, y);
      first = false;
    } else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
// rutas de tus naves con una marca por turno
function drawRoutes(ids, SV, NE) {
  const me = col(0);
  ctx.font = '600 12px "IBM Plex Sans",sans-serif';
  ctx.textAlign = 'center';
  for (const s of G.ships) {
    if (s.owner !== 0 || s.dest == null) continue;
    const on = ids.has(s.id),
      r = routeOf(s);
    if (!r.pts.length) continue;
    const [a, b] = w2s(...gw(s));
    if (NE) {
      let px = a,
        py = b,
        d0 = 0;
      for (const q of r.pts.slice(1)) {
        if (!q) continue;
        const [qx, qy] = w2s(q[0], q[1]);
        NEON.line(px, py, qx, qy, me, on ? 0.9 : 0.42, on ? 2.2 : 1.2, on ? 6 : 3, 2, 46, 28, d0);
        d0 += Math.hypot(qx - px, qy - py);
        px = qx;
        py = qy;
      }
    } else {
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = on ? 2 : 1.3;
      ctx.strokeStyle = rgba(me, on ? 0.95 : 0.38);
      drawPath(r.pts.slice(1), a, b);
      ctx.setLineDash([]);
    }
    ctx.fillStyle = rgba(me, on ? 1 : 0.5);
    for (const q of r.ticks.slice(0, -1)) {
      const [x, y] = w2s(q[0], q[1]);
      ctx.beginPath();
      ctx.arc(x, y, on ? 3 : 2, 0, 7);
      ctx.fill();
    }
    if (on) {
      const d = P(s.dest),
        A = SV ? d : SY(d.sys),
        [c, e] = w2s(A.x, A.y);
      label(r.n + ' t', c, e - (SV ? pr(d) : starPx(SY(d.sys))) - 12, '#fff');
    }
  }
}
// previsión del viaje al señalar un destino
function drawTrip(SV) {
  const mv = movers();
  const hp = hov && (hov.k === 'p' ? P(hov.id) : hov.k === 'sys' ? P(primaryBody(hov.id)) : null);
  if (mv.length && hp && !mv.every(s => s.at === hp.id)) {
    const tr = trip(mv, hp),
      A = SV ? hp : SY(hp.sys),
      [c, e] = w2s(A.x, A.y),
      cap = mv.length > 1 ? groupCap(mv) : null;
    ctx.strokeStyle = tr.ok ? 'rgba(255,255,255,.9)' : 'rgba(255,123,107,.95)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([2, 4]);
    for (const s of mv) {
      const r = routeOf(s, hp.id, cap);
      if (r.ok) {
        const [a, b] = w2s(s.x, s.y);
        drawPath(r.pts.slice(1), a, b);
      }
    }
    ctx.setLineDash([]);
    label(
      (hov.k === 'sys' ? hp.name + ' · ' : '') + tripTxt(tr),
      c,
      e - (SV ? pr(hp) : starPx(SY(hp.sys))) - 14,
      tr.ok ? '#fff' : '#ff7b6b',
    );
  }
}
