/* ---------- megaproyectos: panel del planeta, tarjeta del Diario, galaxia y sistema (reglas en megaproyectos.js) ---------- */
const megImg = (k, s) => ART[`mega-${k}-${s}`] || '';
const megArt = (k, s, cls = '') => `<div class="evban pre ${cls}" style="--c:${MEGAS[k].col}"><img src="${megImg(k, s)}" alt=""></div>`;
const megEvArt = c => {
  const k = c.e.mk || (c.p && (c.p.mega?.k || c.p.megaDone));
  return k ? megArt(k, c.p && c.p.mega ? megStage(c.p) : 2) : ANOMART;
};
const megDots = l => l.map(i => `${dot(i)}${tr(nameOf(i))}`).join(' ');
function megActs(p) {
  const m = p.mega;
  if (p.owner === 0)
    return m.wait
      ? megOpts(p)
          .map(x => sitBtn('megdo', x.l, x.h, x.why, `data-id="${p.id}" data-k="${x.k}"`))
          .join('')
      : '';
  return (
    sitBtn(
      'megact',
      'Entrar como socio',
      `${megCoopN(p)} créditos · un tercio de la ventaja`,
      megCoopWhy(p),
      `data-id="${p.id}" data-k="coop"`,
    ) +
    sitBtn(
      'megact',
      'Sabotear las obras',
      `${MEGA_SAB} créditos · ${Math.round(megSabP(p) * 100)} % de pararlas 5 turnos · 35 % de que te descubran`,
      megSabWhy(p),
      `data-id="${p.id}" data-k="sab"`,
    )
  );
}
function megNow(p) {
  const m = p.mega,
    me = p.owner === 0;
  return megHeld(p)
    ? `<b class="bad">${tr(`Obras paradas: ${m.hold - G.turn} t`)}</b>`
    : m.wait
      ? me
        ? `<b style="color:var(--gold)">${tr('Decide cómo sigue')}</b>`
        : tr('Preparando la fase siguiente')
      : `${tr(`Fase ${m.f + 1} de 4`)} · ${tr(`faltan ${m.left} t`)}`;
}
// ficha de una obra en marcha: la misma en el planeta y en el Diario
function megCard(p, go) {
  const m = p.mega,
    M = MEGAS[m.k],
    me = p.owner === 0,
    ms = m.ms || [],
    V = m.v && (me || ms.includes(0)) ? MEGV[m.k][m.v] : null;
  return `<article class="sitc meg${go ? '' : ' big'}" style="--c:${M.col}" data-sit="meg:${p.id}">${megArt(m.k, megStage(p), m.f + (m.wait ? 1 : 0) < 1 ? 'ini' : '')}<div class="sth"><b>${tr(M.n)}</b>${go ? `<button data-p="${p.id}">${tr(`Ver ${p.name}`)}</button>` : ''}</div>
 <p class="stl"><span>${me ? '' : `${megDots([p.owner])} · `}${megNow(p)}</span><b>${Math.round(megProg(p))} %</b></p>${phaseBar({ t: 4, left: 4 - m.f - (m.wait ? 1 : 0) }, MEGA_PH, M.col)}
 <p class="note">${V ? `<b style="color:${M.col}">${tr(V.n)}</b>: ${tr(V.d)}` : tr(M.d)}${M.uni ? (V ? '. ' : ' ') + tr('Solo habrá una en la galaxia: se la queda quien la termine primero.') : ''}</p>${ms.length ? `<p class="stinf">${tr('Socios')}: ${megDots(ms)}</p>` : ''}<div class="sita">${megActs(p)}</div></article>`;
}
megaHTML = function (p) {
  if (p.megaDone) {
    const k = p.megaDone,
      M = MEGAS[k],
      V = MEGV[k][p.mv || 'a'];
    return `<h3>${tr('Megaproyecto')}</h3><article class="sitc meg big" style="--c:${M.col}">${megArt(k, 4)}<div class="sth"><b>${tr(M.n)}</b><span class="good">${tr('Activo')}</span></div><p class="note"><b style="color:${M.col}">${tr(V.n)}</b>: ${tr(V.d)}</p>${p.brg ? `<p class="stinf">${tr(`Lleva a ${SY(p.brg.a === p.sys ? p.brg.b : p.brg.a).name}`)}</p>` : ''}${(p.ms || []).length ? `<p class="stinf">${tr('Socios')}: ${megDots(p.ms)}</p>` : ''}</article>`;
  }
  if (p.mega && p.mega.f != null) return `<h3>${tr('Megaproyecto')}</h3>${megCard(p)}`;
  if (!p.yard) return '';
  const lv = techSum(0);
  if (lv < MEGA_REQ)
    return `<h3>${tr('Megaproyectos')}</h3><p class="note">${tr(`Se desbloquean al alcanzar ${MEGA_REQ} niveles totales de ciencia (${lv}/${MEGA_REQ}).`)}</p>`;
  const l = Object.keys(MEGAS).filter(
    k => !hasMega(0, k) && !(MEGAS[k].uni && megOwn(k)) && !G.planets.some(q => q.owner === 0 && q.mega && q.mega.k === k),
  );
  if (!l.length) return '';
  const card = k => {
    const M = MEGAS[k],
      w = megaWhy(p, k),
      riv = M.uni ? megAll(k).filter(megSeen) : [];
    return `<div class="mgc" style="--c:${M.col}"><img src="${megImg(k, 4)}" alt=""><div><b>${tr(M.n)}</b><small>${['a', 'b'].map(v => tr(MEGV[k][v].d)).join(` <i>${tr('o bien')}</i> `)}</small><small>4 × ${costH(megCost(k), p)} · ${M.t} t</small>${riv.length ? `<small class="bad">${tr('En obras')}: ${riv.map(q => `${megDots([q.owner])} ${Math.round(megProg(q))} %`).join(' · ')}</small>` : ''}<button class="${w ? '' : 'pri'}" data-a="mega" data-k="${k}" ${w ? 'disabled' : ''}>${tr(w || 'Empezar los cimientos')}</button></div></div>`;
  };
  const a = l.filter(k => !MEGAS[k].uni),
    b = l.filter(k => MEGAS[k].uni);
  return `<h3>${tr('Megaproyectos')}</h3>${a.length ? `<div class="mgl">${a.map(card).join('')}</div>` : ''}${b.length ? `<p class="note">${tr('Obras únicas: solo una de cada en toda la galaxia.')}</p><div class="mgl">${b.map(card).join('')}</div>` : ''}`;
};
function megDo(d) {
  const p = P(+d.id);
  if (d.a === 'megdo') {
    const ok = megaDo(p, d.k);
    if (ok && evActive) showEvent();
    return ok;
  }
  return megaAct(p, d.k);
}
/* mapa: las imágenes se cargan una vez y se dibujan sin animación, así entran en la capa fija de la galaxia */
const megI = {};
function megPic(k, s) {
  const id = k + s;
  let i = megI[id];
  if (!i) {
    i = megI[id] = new Image();
    i.onload = () => {
      galV++;
      draw();
    };
    i.src = megImg(k, s);
  }
  return i.complete && i.naturalWidth ? i : null;
}
const megShown = p =>
  !!(p.mega ? p.mega.f != null : p.megaDone) &&
  (p.owner === 0 || (MEGAS[p.megaDone || p.mega.k].uni ? megSeen(p) || p.owner < 0 : !!G.known[p.id] && inR.has(p.id)));
function megRing(x, y, r, p, c) {
  const n = p.mega ? p.mega.f + (p.mega.wait ? 1 : 1 - p.mega.left / p.mega.t) : 4;
  ctx.lineCap = 'butt';
  for (let i = 0; i < 4; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 2 + 0.09,
      L = Math.PI / 2 - 0.18,
      q = Math.max(0, Math.min(1, n - i));
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(150,170,205,.28)';
    ctx.beginPath();
    ctx.arc(x, y, r, a, a + L);
    ctx.stroke();
    if (q > 0) {
      ctx.strokeStyle = c;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(x, y, r, a, a + L * q);
      ctx.stroke();
    }
  }
}
// galaxia: la obra al lado de su estrella, con un anillo de cuatro tramos mientras se construye
function drawMegGal(S, x, y, r, on) {
  const l = S.pl
    .map(P)
    .filter(megShown)
    .sort((a, b) => (MEGAS[b.megaDone || b.mega.k].uni || 0) - (MEGAS[a.megaDone || a.mega.k].uni || 0));
  if (!l.length) return;
  const zz = Math.max(0.72, Math.min(1.25, cam.z * 1.5));
  l.slice(0, 3).forEach((p, i) => {
    const k = p.megaDone || p.mega.k,
      M = MEGAS[k],
      z = (M.uni ? 54 : 38) * zz,
      X = x - r - 14 - z / 2 - i * (z + 8),
      Y = y - r - z * 0.42,
      im = megPic(k, megStage(p));
    ctx.save();
    ctx.strokeStyle = rgba(M.col, 0.5);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - r * 0.8 - 3, y - r * 0.8 - 2);
    ctx.lineTo(X + z * 0.4, Y + z * 0.4);
    if (!i) ctx.stroke();
    const g = ctx.createRadialGradient(X, Y, 0, X, Y, z * 0.62);
    g.addColorStop(0, rgba(M.col, p.megaDone ? 0.34 : 0.16));
    g.addColorStop(1, rgba(M.col, 0));
    ctx.fillStyle = g;
    ctx.fillRect(X - z, Y - z, 2 * z, 2 * z);
    if (im) {
      ctx.imageSmoothingQuality = 'high';
      if (p.mega && p.mega.f < 1 && !p.mega.wait) ctx.globalAlpha = 0.6;
      ctx.drawImage(im, X - z / 2, Y - z / 2, z, z);
      ctx.globalAlpha = 1;
    }
    if (p.mega) megRing(X, Y, z * 0.58, p, megHeld(p) ? '#ff6b5b' : M.col);
    ctx.restore();
    if ((M.uni || on) && (on || cam.z > 0.5)) {
      ctx.font = '600 11px "IBM Plex Sans",sans-serif';
      label(M.n, X, Y - z * 0.62 - (i % 2 ? 14 : 0), M.col);
    }
  });
}
// el Puente de Luz se ve como un trazo doble entre sus dos sistemas
function drawMegBridges() {
  for (const p of G.planets) {
    if (!p.brg || !megShown(p)) continue;
    const [a, b] = w2s(SY(p.brg.a).x, SY(p.brg.a).y),
      [c, d] = w2s(SY(p.brg.b).x, SY(p.brg.b).y),
      n = Math.hypot(c - a, d - b) || 1,
      k = Math.min(46, n * 0.12),
      mx = (a + c) / 2 - ((d - b) / n) * k,
      my = (b + d) / 2 + ((c - a) / n) * k;
    for (const [w, o] of [
      [7, 0.1],
      [1.8, 0.85],
    ]) {
      ctx.strokeStyle = rgba(MEGAS.puente.col, o);
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.quadraticCurveTo(mx, my, c, d);
      ctx.stroke();
    }
  }
}
// sistema: la Corona rodea la estrella; las demás flotan junto a su planeta
function drawMegSys(S) {
  if (!S) return;
  for (const id of S.pl) {
    const p = P(id);
    if (!megShown(p)) continue;
    const k = p.megaDone || p.mega.k,
      M = MEGAS[k],
      im = megPic(k, megStage(p));
    if (!im) continue;
    const [sx, sy] = w2s(S.x, S.y),
      [px, py] = w2s(p.x, p.y),
      d = Math.hypot(px - sx, py - sy) || 1,
      r = pr(p);
    let x, y, z;
    if (k === 'corona') {
      z = sunR(S) * 10.5;
      x = sx;
      y = sy;
    } else {
      z = Math.max(118, Math.min(240, r * 6));
      x = px + ((px - sx) / d) * (r + z * 0.62);
      y = py + ((py - sy) / d) * (r + z * 0.6) - z * 0.1;
    }
    ctx.save();
    ctx.strokeStyle = rgba(M.col, 0.45);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    if (k !== 'corona') {
      ctx.beginPath();
      ctx.moveTo(px + (x - px) * 0.3, py + (y - py) * 0.3);
      ctx.lineTo(px + (x - px) * 0.62, py + (y - py) * 0.62);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    const g = ctx.createRadialGradient(x, y, 0, x, y, z * 0.6);
    g.addColorStop(0, rgba(M.col, p.megaDone ? 0.2 : 0.1));
    g.addColorStop(1, rgba(M.col, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - z, y - z, 2 * z, 2 * z);
    ctx.imageSmoothingQuality = 'high';
    if (p.mega && p.mega.f < 1 && !p.mega.wait) ctx.globalAlpha = 0.65;
    ctx.drawImage(im, x - z / 2, y - z / 2, z, z);
    ctx.restore();
    ctx.font = '600 11px "IBM Plex Sans",sans-serif';
    ctx.textAlign = 'center';
    label(
      tr(M.n) + (p.mega ? ` · ${Math.round(megProg(p))} %` : ''),
      x,
      k === 'corona' ? y + z * 0.36 + 12 : y > py ? y + z * 0.5 + 12 : y - z * 0.5 - 6,
      M.col,
    );
  }
}
