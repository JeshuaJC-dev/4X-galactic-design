// junta en grupos (gm) las naves que van juntas y aparta las estaciones (staDraw)
function groupFleets(SV, gk) {
  const gm = new Map(),
    staDraw = [];
  for (const s of G.ships) {
    if (!visS.has(s.id)) continue;
    if (SV && !inSysV(s, gk)) continue;
    if (isSta(s)) {
      if (SV) staDraw.push(s);
      continue;
    }
    const sy = shSys(s),
      anc = !SV && sy != null ? 'S' + sy : SV && s.at != null ? 'p' + s.at : null;
    const key = (anc || Math.round(s.x) + ',' + Math.round(s.y)) + '|' + s.owner + '|' + (s.fl != null && !s.jn ? 'f' + s.fl : s.grp || 0);
    if (!gm.has(key)) {
      const g = [];
      g.anc = anc;
      gm.set(key, g);
    }
    gm.get(key).push(s);
  }
  return { gm, staDraw };
}
// flotas: reparte las que esperan alrededor de su planeta o estrella y guarda dónde quedan (stacks)
function drawFleets(ids, SV) {
  stacks = [];
  lastPos.clear();
  const gk = glideK(),
    { gm, staDraw } = groupFleets(SV, gk);
  const oi = {},
    on_ = {},
    fo = {},
    sc = Math.min(1.15, Math.max(0.62, 0.45 + cam.z * 0.45));
  for (const arr of gm.values()) if (arr.anc) on_[arr.anc] = (on_[arr.anc] | 0) + 1;
  ctx.font = '700 10px "IBM Plex Sans",sans-serif';
  for (const s of staDraw) drawStation(s, sc);
  for (const arr of gm.values()) {
    const s0 = arr[0],
      best = arr.slice().sort((a, b) => T[b.type].hp - T[a.type].hp)[0];
    let [x, y] = fleetSpot(arr, sc, on_, oi, fo),
      a = 0;
    const [wx, wy] = s2w(x, y);
    for (const s of arr) lastPos.set(s.id, [wx, wy]);
    const fr = gk < 1 && glide.from.get(s0.id);
    if (fr) {
      const wp = (MPATH.get(s0.id) || []).filter(Boolean),
        pts = [[fr[0], fr[1]], ...wp.slice(0, -1), [wx, wy]],
        q = lerpPath(pts, gk);
      [x, y] = w2s(q[0], q[1]);
      const q2 = lerpPath(pts, Math.min(1, gk + 0.02)),
        dx_ = q2[0] - q[0],
        dy_ = q2[1] - q[1];
      if (Math.hypot(dx_, dy_) > 1e-4) a = Math.atan2(dy_ * tlt(), dx_);
    }
    const dsh = arr.find(s => s.dest != null);
    if (!fr && dsh) {
      const nx = routeOf(dsh).pts.find(q => q && Math.hypot(q[0] - dsh.x, q[1] - dsh.y) > 0.3);
      if (nx) a = Math.atan2((nx[1] - dsh.y) * tlt(), nx[0] - dsh.x);
    } else if (!fr && s0.ang != null) a = Math.atan2(Math.sin(s0.ang) * tlt(), Math.cos(s0.ang));
    const on = arr.some(s => ids.has(s.id));
    const c_ = col(s0.owner),
      spImg = tintedShip(best.type, c_, s0.owner);
    drawFleetShip({ x, y, a, sc, s0, best, on, c_, spImg, move: dsh || fr });
    if (arr.length > 1) drawFleetCount(arr.length, x, y, sc, c_);
    if (SV || on || cam.z >= 1.1) drawFleetTag(arr, x, y, sc);
    if (arr.some(s => s.adm)) {
      ctx.font = '700 11px "IBM Plex Sans",sans-serif';
      ctx.textAlign = 'center';
      label('★', x - 11 * sc, y - 9 * sc, '#f4c14e');
      ctx.font = '700 10px "IBM Plex Sans",sans-serif';
    }
    stacks.push({ x, y, ids: arr.map(s => s.id), owner: s0.owner });
  }
}
// estación: hexágono abajo a la izquierda del planeta, con un punto por nivel
function drawStation(s, sc) {
  const p = P(s.at),
    [px, py] = w2s(p.x, p.y),
    rr = pr(p) + 9 * sc,
    x = px - rr * 0.75,
    y = py + rr * 0.75,
    c_ = col(s.owner);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc * 1.15, sc * 1.15);
  ctx.fillStyle = '#0a1020';
  ctx.strokeStyle = c_;
  ctx.lineWidth = 2;
  ctx.fill(SP.est);
  ctx.stroke(SP.est);
  ctx.fillStyle = c_;
  for (let i = 0; i < (s.slv || 1); i++) {
    ctx.beginPath();
    ctx.arc(-3.2 + i * 3.2, 0, 1.3, 0, 7);
    ctx.fill();
  }
  ctx.restore();
  if (s.hp < s.mhp * 0.99) {
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fillRect(x - 9, y + 10 * sc, 18, 3);
    ctx.fillStyle = s.hp < s.mhp * 0.4 ? '#ff7b6b' : '#7be08f';
    ctx.fillRect(x - 9, y + 10 * sc, (18 * s.hp) / s.mhp, 3);
  }
}
// dónde se dibuja una flota: en corro alrededor de su planeta o estrella o, si viaja, en su sitio, separada de las que coinciden
function fleetSpot(arr, sc, on_, oi, fo) {
  const s0 = arr[0];
  let x, y;
  if (arr.anc) {
    const A = arr.anc[0] === 'p' ? P(+arr.anc.slice(1)) : SY(+arr.anc.slice(1)),
      i = (oi[arr.anc] = (oi[arr.anc] ?? -1) + 1),
      [px, py] = w2s(A.x, A.y),
      rr = (arr.anc[0] === 'p' ? pr(A) : starPx(A) + 6) + 11 * sc + 5,
      an = -Math.PI / 4 + i * Math.min(1.15, (2 * Math.PI) / on_[arr.anc]);
    x = px + Math.cos(an) * rr;
    y = py + Math.sin(an) * rr;
  } else {
    [x, y] = w2s(s0.x, s0.y);
    const fk = Math.round(s0.x / 6) + ',' + Math.round(s0.y / 6),
      j = (fo[fk] = (fo[fk] ?? -1) + 1);
    if (j) {
      const aj = j * 2.1;
      x += Math.cos(aj) * 16 * sc * Math.ceil(j / 3);
      y += Math.sin(aj) * 16 * sc * Math.ceil(j / 3);
    }
  }
  return [x, y];
}
// la nave que representa a la flota, con su círculo de selección y su estela
function drawFleetShip({ x, y, a, sc, s0, best, on, c_, spImg, move }) {
  ctx.save();
  ctx.translate(x, y);
  if (on) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 15 * sc, 0, 7);
    ctx.stroke();
  }
  ctx.rotate(a);
  if (UOPT.fx === 'alta' && move && !isSta(best)) drawEngine(best, s0, c_, sc);
  if (spImg) {
    const q = shipSprite(best.type, c_, s0.owner, (SHIPSZ[best.type] || 30) * sc);
    ctx.drawImage(q.c, -q.s / 2, -q.s / 2, q.s, q.s);
  } else {
    ctx.scale(sc, sc);
    ctx.fillStyle = c_;
    ctx.fill(SP[best.type]);
    ctx.lineWidth = 1.3 / sc;
    ctx.strokeStyle = 'rgba(4,6,14,.95)';
    ctx.stroke(SP[best.type]);
  }
  ctx.restore();
}
// estela de los motores
function drawEngine(best, s0, c_, sc) {
  const fl = (SHIPSZ[best.type] || 30) * sc * 0.42,
    tm = performance.now() * 0.012,
    pul = 0.85 + 0.2 * Math.sin(tm + s0.id);
  const eg = ctx.createLinearGradient(-fl * 0.4, 0, -fl * 2.4 * pul, 0);
  eg.addColorStop(0, 'rgba(255,255,255,.9)');
  eg.addColorStop(0.35, rgba(c_, 0.75));
  eg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = eg;
  ctx.beginPath();
  ctx.moveTo(-fl * 0.35, -fl * 0.24);
  ctx.lineTo(-fl * 2.4 * pul, 0);
  ctx.lineTo(-fl * 0.35, fl * 0.24);
  ctx.closePath();
  ctx.fill();
  for (let k = 0; k < 3; k++) {
    const ph = (tm * 0.18 + k * 0.33 + s0.id * 0.17) % 1,
      px = -fl * (0.6 + ph * 2.1),
      py = Math.sin(k * 2.4 + s0.id) * fl * 0.18;
    ctx.fillStyle = rgba(c_, (1 - ph) * 0.75);
    ctx.beginPath();
    ctx.arc(px, py, Math.max(0.8, (1.6 - ph) * sc), 0, 7);
    ctx.fill();
  }
}
// cuántas naves lleva la flota
function drawFleetCount(n, x, y, sc, c_) {
  const bx = x + 11 * sc,
    by = y - 10 * sc;
  ctx.fillStyle = '#04060e';
  ctx.beginPath();
  ctx.arc(bx, by, 7.5, 0, 7);
  ctx.fill();
  ctx.strokeStyle = c_;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(n, bx, by + 0.5);
  ctx.textBaseline = 'alphabetic';
}
// etiqueta de clase bajo la flota: qué naves son y si son de guerra, tropas o civiles
function drawFleetTag(arr, x, y, sc) {
  const ct = compTxt(arr),
    fN = arr[0].fl != null && !arr[0].jn ? fltOf(arr[0].fl) : null;
  ctx.font = '700 9.5px "IBM Plex Sans",sans-serif';
  const tw = ctx.measureText(ct.t).width + 8,
    tx = x + (arr.length > 1 ? 20 : 14) * sc,
    ty = y + (arr.length > 1 ? 4 : 0);
  ctx.fillStyle = 'rgba(4,8,18,.82)';
  ctx.fillRect(tx, ty - 6, tw, 12);
  ctx.fillStyle = ROLEC[ct.r];
  ctx.fillRect(tx, ty - 6, 2, 12);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(ct.t, tx + 5, ty + 0.5);
  if (fN) {
    ctx.textBaseline = 'alphabetic';
    ctx.font = '700 11px "IBM Plex Sans",sans-serif';
    label(tr(fN.n), tx + tw + 5, ty + 4, '#e8f4ff');
  }
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 10px "IBM Plex Sans",sans-serif';
}
