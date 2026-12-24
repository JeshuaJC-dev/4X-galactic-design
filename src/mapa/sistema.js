// aspecto propio de cada tipo de sistema (pre: bajo la estrella; post: sobre ella)
function drawSysVar(S, x, y, r, T, ph) {
  const sv = S.sv;
  if (!sv || !sysKnown(S.id)) return;
  const z = cam.z,
    R = RJ * z,
    t = performance.now() / 1000,
    hi = UOPT.fx === 'alta',
    R_ = seedRng((G.opt.seed || 'x') + '|svd|' + S.id),
    hue = S.sh || 200;
  ctx.save();
  if (ph === 'pre') {
    if (sv === 'neb' || sv === 'ion') {
      ctx.globalCompositeOperation = 'lighter';
      const n = hi ? 7 : 4;
      for (let i = 0; i < n; i++) {
        const a = R_() * 7,
          d = R_() * R * 0.85,
          cx = x + Math.cos(a) * d,
          cy = y + Math.sin(a) * d * T,
          rr = R * (0.25 + R_() * 0.35),
          h = sv === 'ion' ? 270 + R_() * 40 : (hue + R_() * 70) % 360,
          g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
        g.addColorStop(0, `hsla(${h},75%,58%,${sv === 'ion' ? 0.09 : 0.13})`);
        g.addColorStop(1, `hsla(${h},75%,58%,0)`);
        ctx.fillStyle = g;
        ctx.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      }
      if (sv === 'ion') {
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 4; i++) {
          const ph2 = (t * 0.7 + i * 0.37) % 1;
          const a = R_() * 7,
            d = R * (0.3 + R_() * 0.6);
          if (ph2 > 0.12) continue;
          const sx = x + Math.cos(a) * d,
            sy = y + Math.sin(a) * d * T;
          ctx.strokeStyle = `rgba(200,170,255,${(1 - ph2 / 0.12) * 0.85})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          let px = sx,
            py = sy;
          for (let k = 0; k < 7; k++) {
            px += (R_() - 0.5) * R * 0.12;
            py += (R_() - 0.5) * R * 0.12 * T + R * 0.02;
            ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
      }
    }
    if (sv === 'dis' || sv === 'met') {
      const r0 = ORB0 * 0.5 * z,
        r1 = RJ * 0.85 * z;
      ctx.translate(x, y);
      ctx.scale(1, T);
      const g = ctx.createRadialGradient(0, 0, r0, 0, 0, r1);
      const c = sv === 'dis' ? '190,150,110' : '165,170,180';
      g.addColorStop(0, `rgba(${c},0)`);
      g.addColorStop(0.35, `rgba(${c},.17)`);
      g.addColorStop(0.7, `rgba(${c},.09)`);
      g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r1, 0, 7);
      ctx.arc(0, 0, r0, 0, 7, true);
      ctx.fill();
      const N = hi ? 700 : 300;
      for (let i = 0; i < N; i++) {
        const a = R_() * 7 + t * 0.004 * (1 + R_()),
          d = r0 + (r1 - r0) * Math.pow(R_(), 0.8),
          s = 0.7 + R_() * 1.6;
        ctx.fillStyle = `rgba(${c},${(0.4 + R_() * 0.5).toFixed(2)})`;
        ctx.fillRect(Math.cos(a) * d, Math.sin(a) * d, s, s);
      }
    }
    if (sv === 'oor') {
      {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, T);
        const g = ctx.createRadialGradient(0, 0, R * 0.8, 0, 0, R * 1.12);
        g.addColorStop(0, 'rgba(170,215,255,0)');
        g.addColorStop(0.5, 'rgba(170,215,255,.1)');
        g.addColorStop(1, 'rgba(170,215,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, R * 1.12, 0, 7);
        ctx.fill();
        ctx.restore();
      }
      const N = hi ? 700 : 300;
      for (let i = 0; i < N; i++) {
        const a = R_() * 7,
          d = R * (0.86 + R_() * 0.24),
          s = 0.7 + R_() * 1.5;
        ctx.fillStyle = `rgba(200,230,255,${(0.4 + R_() * 0.5).toFixed(2)})`;
        ctx.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d * T, s, s);
      }
    }
    if (sv === 'rui') {
      const rr = (ORB0 + ORBD * 0.5 + (S.pl.length > 1 ? ORBD : 0)) * z + R_() * 0,
        a0 = S.sa || 0;
      ctx.translate(x, y);
      ctx.scale(1, T);
      ctx.lineCap = 'butt';
      for (let i = 0; i < 5; i++) {
        const s = a0 + i * 1.13 + R_() * 0.3,
          e = s + 0.35 + R_() * 0.45;
        ctx.strokeStyle = 'rgba(120,135,160,.55)';
        ctx.lineWidth = Math.max(3, z * 0.9);
        ctx.beginPath();
        ctx.arc(0, 0, rr, s, e);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(170,220,255,.5)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, rr - Math.max(1.5, z * 0.45), s, e);
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
          const aa = s + (e - s) * R_();
          ctx.fillStyle = Math.sin(t * 2 + i * 3 + k) > 0.3 ? 'rgba(255,210,120,.9)' : 'rgba(255,210,120,.25)';
          ctx.fillRect(Math.cos(aa) * rr - 1, Math.sin(aa) * rr - 1, 2, 2);
        }
      }
    }
  } else {
    if (sv === 'bin') {
      const keys = Object.keys(STARS).filter(k => k !== S.cls),
        c2 = STARS[keys[hue % keys.length]].c,
        a = (S.sa || 0) + t * 0.03,
        d = ORB0 * 0.48 * z,
        cx = x + Math.cos(a) * d,
        cy = y + Math.sin(a) * d * T,
        r2 = Math.max(5, r * 0.5);
      ctx.globalCompositeOperation = 'lighter';
      let g = ctx.createRadialGradient(cx, cy, r2 * 0.6, cx, cy, r2 * 4);
      g.addColorStop(0, rgba(c2, 0.5));
      g.addColorStop(0.3, rgba(c2, 0.12));
      g.addColorStop(1, rgba(c2, 0));
      ctx.fillStyle = g;
      ctx.fillRect(cx - r2 * 4, cy - r2 * 4, r2 * 8, r2 * 8);
      ctx.globalCompositeOperation = 'source-over';
      g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r2);
      g.addColorStop(0, '#fffdf6');
      g.addColorStop(0.65, c2);
      g.addColorStop(1, rgba(c2, 0.85));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r2, 0, 7);
      ctx.fill();
    }
    if (sv === 'pul') {
      ctx.globalCompositeOperation = 'lighter';
      const a = t * 0.9;
      for (const s of [0, Math.PI]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, T);
        ctx.rotate(a + s);
        const L = R * 1.05,
          g = ctx.createLinearGradient(0, 0, L, 0);
        g.addColorStop(0, 'rgba(200,225,255,.45)');
        g.addColorStop(1, 'rgba(160,200,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(L, -L * 0.05);
        ctx.lineTo(L, L * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.6);
      g.addColorStop(0, 'rgba(220,235,255,.6)');
      g.addColorStop(1, 'rgba(160,200,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r * 1.6, y - r * 1.6, r * 3.2, r * 3.2);
    }
    if (sv === 'fla') {
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const a = (S.sa || 0) + i * 1.7 + Math.sin(t * 0.2 + i) * 0.2,
          k = 0.5 + 0.5 * Math.sin(t * (0.6 + i * 0.13) + i * 2),
          h = r * (0.5 + k * 1.1);
        if (k < 0.15) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a);
        ctx.strokeStyle = `rgba(255,${150 + i * 15},70,${0.35 + k * 0.4})`;
        ctx.lineWidth = Math.max(1.5, r * 0.14);
        ctx.beginPath();
        ctx.moveTo(r * 0.95, -r * 0.3);
        ctx.quadraticCurveTo(r + h * 1.4, 0, r * 0.95, r * 0.3);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
  ctx.restore();
}
// vista de sistema: órbitas finas, límite tenue, estrella con corona y salidas de las rutas estelares
function drawSysIn() {
  const S = SY(SYSM),
    [x, y] = w2s(S.x, S.y),
    T = tlt(),
    R = RJ * cam.z,
    st = STARS[S.cls],
    v = sysSum(S),
    r = sunR(S),
    hi = UOPT.fx === 'alta',
    NE = NEON.on(),
    oc = v.o >= 0 ? (lens === 'dip' ? relCol(v.o) : col(v.o)) : null,
    jl = jumpList(S.id);
  // luz de la estrella sobre el sistema
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, T);
  let g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.1);
  g.addColorStop(0, rgba(st.c, hi ? 0.1 : 0.06));
  g.addColorStop(0.35, rgba(st.c, 0.03));
  g.addColorStop(1, rgba(st.c, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, R * 1.1, 0, 7);
  ctx.fill();
  ctx.restore();
  // límite del sistema: un trazo fino y discreto (del color del dueño en la vista política)
  ctx.strokeStyle = oc && lens === 'pol' ? rgba(oc, 0.38) : 'rgba(140,165,215,.22)';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 5]);
  ctx.beginPath();
  ctx.ellipse(x, y, R, R * T, 0, 0, 7);
  ctx.stroke();
  ctx.setLineDash([]);
  drawRuin(S);
  drawSitShip();
  drawMegSys(S);
  // órbitas: líneas de un píxel; la de un planeta con dueño, apenas teñida de su color
  for (const id of S.pl) {
    const p = P(id),
      d = Math.hypot(p.x - S.x, p.y - S.y) * cam.z,
      k = G.known[id],
      o = p.owner === 0 ? 0 : k ? k.o : -1;
    ctx.strokeStyle = o >= 0 ? rgba(col(o), 0.3) : 'rgba(170,190,230,.13)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(x, y, d, d * T, 0, 0, 7);
    ctx.stroke();
  }
  drawSysVar(S, x, y, r, T, 'pre');
  drawObs(S);
  drawCorpSys(S);
  // salidas de las rutas: una línea que se pierde hacia el sistema vecino
  for (const j of jl) {
    const [jx, jy] = w2s(j.pt.x, j.pt.y),
      isH = hov && hov.k === 'jp' && hov.from === S.id && hov.id === j.id,
      dx = jx - x,
      dy = jy - y,
      l = Math.hypot(dx, dy) || 1,
      ux = dx / l,
      uy = dy / l,
      jc = j.w ? '#b68cff' : '#8cb9ff',
      L = Math.max(cw, ch) * 0.4;
    if (NE) {
      const K = 8;
      for (let i = 0; i < K; i++) {
        const a0 = 7 + (L * i) / K,
          a1 = 7 + (L * (i + 1)) / K;
        NEON.line(
          jx + ux * a0,
          jy + uy * a0,
          jx + ux * a1,
          jy + uy * a1,
          isH ? '#ffffff' : jc,
          (isH ? 0.9 : 0.6) * (1 - i / K),
          1,
          3,
          j.w ? 1 : 2,
          j.w ? 7 : 80,
          j.w ? 5 : 40,
          a0,
        );
      }
    } else {
      const lg = ctx.createLinearGradient(jx, jy, jx + ux * L, jy + uy * L);
      lg.addColorStop(0, rgba(jc, isH ? 0.8 : 0.45));
      lg.addColorStop(1, rgba(jc, 0));
      ctx.strokeStyle = lg;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(jx + ux * 7, jy + uy * 7);
      ctx.lineTo(jx + ux * L, jy + uy * L);
      ctx.stroke();
    }
  }
  if (NE) NEON.flush(ctx);
  // estrella: corona suave, disco con el borde más intenso y un leve latido
  const dim = !v.known,
    sc = dim ? '#5d6884' : st.c,
    t = performance.now() / 1000;
  if (!dim) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const cr = r * (4.2 + (hi ? 0.15 * Math.sin(t * 1.1) : 0));
    g = ctx.createRadialGradient(x, y, r * 0.8, x, y, cr);
    g.addColorStop(0, rgba(sc, 0.55));
    g.addColorStop(0.18, rgba(sc, 0.2));
    g.addColorStop(0.5, rgba(sc, 0.05));
    g.addColorStop(1, rgba(sc, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - cr, y - cr, cr * 2, cr * 2);
    if (T < 1) {
      ctx.translate(x, y);
      ctx.scale(1, 0.05);
      g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 14);
      g.addColorStop(0, 'rgba(255,255,255,.4)');
      g.addColorStop(0.3, rgba(sc, 0.12));
      g.addColorStop(1, rgba(sc, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r * 14, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  }
  g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, dim ? '#9aa3bb' : '#fffdf6');
  g.addColorStop(0.6, dim ? '#6b7490' : '#fff3d6');
  g.addColorStop(0.88, dim ? '#4a5470' : sc);
  g.addColorStop(1, dim ? '#363d52' : rgba(sc, 0.9));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  drawSysVar(S, x, y, r, T, 'post');
  // salidas: rombo pequeño y el nombre del destino en texto
  ctx.font = '600 11px Oxanium,sans-serif';
  for (const j of jl) {
    const [jx, jy] = w2s(j.pt.x, j.pt.y),
      isH = hov && hov.k === 'jp' && hov.from === S.id && hov.id === j.id,
      dx = jx - x,
      dy = jy - y,
      l = Math.hypot(dx, dy) || 1,
      ux = dx / l,
      uy = dy / l,
      jc = j.w ? '#b68cff' : '#8cb9ff';
    ctx.save();
    ctx.translate(jx, jy);
    ctx.rotate(Math.PI / 4);
    const z = isH ? 6 : 4.5;
    ctx.fillStyle = '#070c18';
    ctx.strokeStyle = isH ? '#fff' : jc;
    ctx.lineWidth = 1.3;
    ctx.fillRect(-z, -z, 2 * z, 2 * z);
    ctx.strokeRect(-z, -z, 2 * z, 2 * z);
    ctx.restore();
    const nm = (j.w ? 'Gusano · ' : '') + (sysKnown(j.id) ? SY(j.id).name : 'Sin explorar'),
      o2 = sysKnown(j.id) ? sysSum(SY(j.id)).o : -1;
    ctx.textAlign = ux < -0.35 ? 'left' : ux > 0.35 ? 'right' : 'center';
    label(
      nm + ' ›',
      jx - ux * 12,
      jy - uy * 14 + (uy > 0.35 ? -2 : uy < -0.35 ? 11 : 4),
      isH ? '#fff' : o2 >= 0 ? col(o2) : j.w ? '#c9a8ff' : 'rgba(170,200,250,.85)',
    );
  }
  ctx.textAlign = 'center';
  // nombre del sistema sobre el límite
  ctx.save();
  ctx.font = '600 14px Oxanium,sans-serif';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
  label(S.name.toUpperCase() + (v.known ? '' : ' · SIN EXPLORAR'), x, y - R * T - 14, oc || 'rgba(210,220,245,.85)');
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.restore();
}
// barra con el sistema actual y botón para volver a la galaxia
let sbKey = '';
function syncSysBar() {
  const b = $('#sysbar');
  if (!b) return;
  const S = sysV() ? camSys() : null,
    k = S ? S.id + '|' + sysKnown(S.id) : '';
  if (k === sbKey) return;
  sbKey = k;
  b.hidden = !S;
  if (S)
    b.innerHTML = `<span><b>${S.name}</b> · ${STARS[S.cls].n}${svOf(S) && sysKnown(S.id) ? ' · <span style="color:#ffc65a">' + svOf(S).n + '</span>' : ''} · ${S.pl.length} cuerpo${S.pl.length > 1 ? 's' : ''}</span><button data-a="galaxy">Vista galáctica</button>`;
}
function sysNavHTML(p) {
  const S = SY(p.sys);
  if (!S || !sysKnown(S.id)) return '';
  return `${svOf(S) && sysKnown(S.id) ? `<div class="svb" title="${svOf(S).x}"><b>${svOf(S).n}</b><span>${svOf(S).d}</span></div>` : ''}<div class="sysnav"><span>Sistema <b>${S.name}</b> · ${STARS[S.cls].n.toLowerCase()}</span><span class="sysb">${S.pl
    .map(id => {
      const q = P(id),
        k = G.known[id],
        o = q.owner === 0 ? 0 : k ? k.o : -2;
      return `<button data-sp="${id}" class="${id === p.id ? 'on' : ''}" title="${q.name}">${ROMAN[q.orb] || '·'}${o >= 0 ? `<i style="background:${col(o)}"></i>` : ''}</button>`;
    })
    .join(
      '',
    )}<button data-a="entersys" data-id="${S.id}" title="Ver el sistema en el mapa">◎</button></span></div>${S.ob && S.ob.length && sysKnown(S.id) ? `<div class="obnav">${S.ob.map((ob, i) => `<button data-ob="${obKey(S.id, i)}" class="${sel && sel.k === 'o' && sel.id === obKey(S.id, i) ? 'on' : ''}" title="${SOBJ[ob.k].n}${ob.o >= 0 ? ' · explotado' : ' · sin explotar'}">${obIcon(ob.k, 18)}<span>${SOBJ[ob.k].n}</span>${ob.o >= 0 ? `<i style="background:${col(ob.o)}"></i>` : ''}</button>`).join('')}</div>` : ''}`;
}
