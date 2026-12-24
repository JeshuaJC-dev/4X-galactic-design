// objetos espaciales del sistema abierto: dibujo, panel y selección
const OBC = {
  geo: '#c58cff',
  pla: '#a9c4d6',
  ast: '#b9a58a',
  met: '#c9ced8',
  cri: '#7fe3ff',
  com: '#bfe8ff',
  gas: '#5fd6b0',
  pec: '#9aa0ad',
  neg: '#ff9a4a',
};
const YN = { ore: 'mineral', cry: 'cristal', gas: 'gas exótico', mo: 'materia oscura', sci: 'ciencia', cr: 'créditos' };
const yTxt = y =>
  Object.entries(y)
    .map(([k, v]) => `+${v} ${YN[k]}`)
    .join(' · ');
// forma irregular de roca, estable para cada objeto
function rockPath(R_, n, r) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2,
      rr = r * (0.72 + R_() * 0.36);
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  return pts;
}
function fillPoly(pts) {
  ctx.beginPath();
  pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
  ctx.closePath();
}
const obU = () => Math.max(6, cam.z * 0.85);
function drawObs(S) {
  if (!S.ob || !S.ob.length || !sysKnown(S.id)) return;
  const T = tlt(),
    [cx, cy] = w2s(S.x, S.y),
    z = cam.z,
    t = performance.now() / 1000,
    hi = UOPT.fx === 'alta';
  S.ob.forEach((ob, i) => {
    const R_ = seedRng((G.opt.seed || 'x') + '|obd|' + S.id + '|' + i),
      p = obPos(S, ob),
      [x, y] = w2s(p.x, p.y),
      c = OBC[ob.k],
      isS = sel && sel.k === 'o' && sel.id === obKey(S.id, i),
      isH = hov && hov.k === 'ob' && hov.id === obKey(S.id, i),
      u = obU();
    ctx.save();
    if (ob.k === 'ast') {
      // anillo de rocas a lo largo de su órbita, con el yacimiento marcado
      const d = ob.r * z,
        N = hi ? 420 : 200;
      for (let k = 0; k < N; k++) {
        const a = R_() * Math.PI * 2,
          rr = d * (1 + (R_() - 0.5) * 0.12),
          s = 0.8 + R_() * 2;
        ctx.fillStyle = `rgba(${R_() < 0.5 ? '200,180,150' : '160,150,138'},${(0.45 + R_() * 0.5).toFixed(2)})`;
        ctx.fillRect(cx + Math.cos(a) * rr - s / 2, cy + Math.sin(a) * rr * T - s / 2, s, s);
      }
      ctx.translate(x, y);
      for (let k = 0; k < 4; k++) {
        ctx.save();
        ctx.translate((R_() - 0.5) * u * 2.2, (R_() - 0.5) * u * 1.4);
        ctx.fillStyle = k ? '#8d7d6a' : '#b9a58a';
        ctx.strokeStyle = 'rgba(0,0,0,.5)';
        fillPoly(rockPath(R_, 7, u * (k ? 0.45 : 0.8)));
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (ob.k === 'met' || ob.k === 'cri' || ob.k === 'geo') {
      const cz = ob.k !== 'met',
        gv = ob.k === 'geo';
      ctx.translate(x, y);
      ctx.rotate(t * 0.05 * (R_() < 0.5 ? 1 : -1));
      const pts = rockPath(R_, cz ? 6 : 10, u * 1.3);
      if (cz) {
        ctx.shadowColor = c;
        ctx.shadowBlur = hi ? 14 : 6;
      }
      const g = ctx.createLinearGradient(-u, -u, u, u);
      g.addColorStop(0, cz ? (gv ? '#f1dcff' : '#d6f7ff') : '#eef1f6');
      g.addColorStop(0.5, cz ? (gv ? '#9a5ad6' : '#46a9d6') : '#8b93a3');
      g.addColorStop(1, cz ? (gv ? '#2a1440' : '#3b2a7a') : '#3c414c');
      ctx.fillStyle = g;
      fillPoly(pts);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = cz ? (gv ? 'rgba(230,200,255,.7)' : 'rgba(190,240,255,.7)') : 'rgba(255,255,255,.25)';
      ctx.lineWidth = 1;
      ctx.stroke();
      if (cz) {
        ctx.strokeStyle = gv ? 'rgba(240,215,255,.55)' : 'rgba(220,250,255,.55)';
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = R_() * 7;
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * u, Math.sin(a) * u);
        }
        ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(20,22,28,.55)';
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.arc((R_() - 0.5) * u, (R_() - 0.5) * u, u * (0.12 + R_() * 0.15), 0, 7);
          ctx.fill();
        }
      }
    } else if (ob.k === 'pla') {
      ctx.translate(x, y);
      const rr = u * 1.15,
        g = ctx.createRadialGradient(-rr * 0.35, -rr * 0.35, rr * 0.1, 0, 0, rr);
      g.addColorStop(0, '#e6f2fa');
      g.addColorStop(0.6, '#8fa9bd');
      g.addColorStop(1, '#33424f');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rr, 0, 7);
      ctx.fill();
      ctx.fillStyle = 'rgba(40,55,70,.45)';
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.arc((R_() - 0.5) * rr * 1.1, (R_() - 0.5) * rr * 1.1, rr * (0.1 + R_() * 0.14), 0, 7);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(200,230,255,.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, rr, 0, 7);
      ctx.stroke();
    } else if (ob.k === 'com') {
      const ang = Math.atan2(y - cy, x - cx);
      ctx.translate(x, y);
      ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 2; k++) {
        const L = u * (k ? 5 : 8),
          w = u * (k ? 0.9 : 0.6);
        ctx.save();
        ctx.rotate(ang + (k ? 0.18 : 0));
        const g = ctx.createLinearGradient(0, 0, L, 0);
        g.addColorStop(0, k ? 'rgba(140,200,255,.35)' : 'rgba(220,240,255,.55)');
        g.addColorStop(1, 'rgba(140,200,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -w * 0.4);
        ctx.quadraticCurveTo(L * 0.5, -w, L, 0);
        ctx.quadraticCurveTo(L * 0.5, w, 0, w * 0.4);
        ctx.fill();
        ctx.restore();
      }
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, u * 1.2);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.3, 'rgba(190,232,255,.8)');
      g.addColorStop(1, 'rgba(190,232,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, u * 1.2, 0, 7);
      ctx.fill();
    } else if (ob.k === 'gas') {
      ctx.translate(x, y);
      ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < (hi ? 7 : 4); k++) {
        const ox = (R_() - 0.5) * u * 4,
          oy = (R_() - 0.5) * u * 2.6,
          rr = u * (1.6 + R_() * 1.8),
          g = ctx.createRadialGradient(ox, oy, 0, ox, oy, rr),
          pl = 1 + 0.12 * Math.sin(t * 0.6 + k);
        g.addColorStop(0, rgba(k % 2 ? '#5fd6b0' : '#4aa8d8', 0.22 * pl));
        g.addColorStop(1, rgba('#5fd6b0', 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, rr, 0, 7);
        ctx.fill();
      }
    } else if (ob.k === 'pec') {
      ctx.translate(x, y);
      ctx.rotate(R_() * 7 + t * 0.03);
      ctx.fillStyle = '#4b505c';
      ctx.strokeStyle = '#9aa0ad';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(u * 1.6, 0);
      ctx.lineTo(u * 0.4, u * 0.5);
      ctx.lineTo(-u * 0.2, u * 0.2);
      ctx.lineTo(-u * 0.5, u * 0.6);
      ctx.lineTo(-u * 1.4, u * 0.3);
      ctx.lineTo(-u * 1.1, -u * 0.2);
      ctx.lineTo(-u * 0.2, -u * 0.5);
      ctx.lineTo(u * 0.4, -u * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.translate(-u * 2.2, u * 0.4);
      ctx.rotate(0.6);
      ctx.fillRect(-u * 0.4, -u * 0.2, u * 0.8, u * 0.4);
      ctx.strokeRect(-u * 0.4, -u * 0.2, u * 0.8, u * 0.4);
      if (hi && Math.sin(t * 3 + i) > 0.6) {
        ctx.fillStyle = '#ff6a4a';
        ctx.beginPath();
        ctx.arc(u * 1.6, 0, 1.5, 0, 7);
        ctx.fill();
      }
    } else if (ob.k === 'neg') {
      ctx.translate(x, y);
      ctx.scale(1, 0.5);
      ctx.rotate(t * 0.4);
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(0, 0, u * 0.6, 0, 0, u * 2.2);
      g.addColorStop(0, 'rgba(255,170,80,.9)');
      g.addColorStop(0.45, 'rgba(255,110,40,.35)');
      g.addColorStop(1, 'rgba(255,90,30,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, u * 2.2, 0, 7);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x, y, u * 0.7, 0, 7);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,200,140,.8)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
    // estación de extracción y nombre
    if (ob.o >= 0) {
      ctx.save();
      ctx.translate(x + u * 1.7, y - u * 1.3);
      ctx.scale(0.8, 0.8);
      ctx.fillStyle = '#0a1020';
      ctx.strokeStyle = col(ob.o);
      ctx.lineWidth = 2;
      ctx.fill(SP.est);
      ctx.stroke(SP.est);
      ctx.restore();
    }
    if (isS || isH) {
      ctx.strokeStyle = isS ? col(0) : 'rgba(255,255,255,.55)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(x, y, u * 2 + 6, 0, 7);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (ob.o >= 0 || isS || isH) {
      ctx.font = '600 10.5px "IBM Plex Sans",sans-serif';
      ctx.textAlign = 'center';
      label(
        SOBJ[ob.k].n + (ob.o >= 0 ? ' · ' + (ob.o === 0 ? 'tu estación' : RC(ob.o).n) : ''),
        x,
        y + u * 2 + 12,
        ob.o >= 0 ? col(ob.o) : isS || isH ? '#fff' : rgba(c, 0.8),
      );
    }
  });
}
function obIcon(k, s = 56) {
  const c = OBC[k];
  return `<svg width="${s}" height="${s}" viewBox="-14 -14 28 28" aria-hidden="true">${
    {
      ast: `<g fill="${c}" stroke="#000" stroke-opacity=".4"><path d="M-9-2l3-3 4 1 1 4-4 2-4-1z"/><path d="M2 3l3-2 4 1 0 4-4 2-3-2z" opacity=".8"/><path d="M1-8l3-1 2 2-1 3-3 0z" opacity=".7"/></g><ellipse rx="12" ry="5" fill="none" stroke="${c}" stroke-opacity=".35" stroke-dasharray="1 2"/>`,
      met: `<path d="M-8-3l4-6 7 1 5 5-1 7-6 4-7-1-3-5z" fill="#9aa1b0" stroke="#e8ecf3" stroke-opacity=".5"/><circle cx="-2" cy="1" r="2" fill="#555b66"/><circle cx="4" cy="-3" r="1.4" fill="#555b66"/>`,
      cri: `<path d="M0-11l6 5 1 8-7 8-6-6 0-9z" fill="#46a9d6" stroke="#d6f7ff"/><path d="M0-11v21M-6-3l13 5" stroke="#d6f7ff" stroke-opacity=".6"/>`,
      com: `<path d="M-3 0Q4-6 13-9Q6-2 13 7Q4 4-3 0z" fill="#9fd4ff" opacity=".45"/><circle cx="-4" cy="0" r="4" fill="#fff"/>`,
      gas: `<circle cx="-4" cy="-2" r="7" fill="#5fd6b0" opacity=".35"/><circle cx="4" cy="2" r="8" fill="#4aa8d8" opacity=".3"/><circle cx="0" cy="-4" r="5" fill="#5fd6b0" opacity=".35"/>`,
      pec: `<path d="M10 0L3 3-1 1-3 4-9 2-7-1-1-3 3-3z" fill="#4b505c" stroke="#c0c6d2"/><rect x="-13" y="2" width="5" height="3" fill="#4b505c" stroke="#c0c6d2" transform="rotate(30 -10 3)"/>`,
      geo: `<path d="M0-11l6 5 1 8-7 8-6-6 0-9z" fill="#9a5ad6" stroke="#f1dcff"/><path d="M0-11v21M-6-3l13 5" stroke="#f1dcff" stroke-opacity=".6"/>`,
      pla: `<circle r="9" fill="#8fa9bd" stroke="#e6f2fa" stroke-opacity=".5"/><circle cx="-3" cy="-2" r="2" fill="#4a5e70"/><circle cx="3" cy="3" r="1.5" fill="#4a5e70"/>`,
      neg: `<ellipse rx="12" ry="5" fill="none" stroke="#ff9a4a" stroke-width="2.5" opacity=".8"/><circle r="4.5" fill="#000" stroke="#ffc890"/>`,
    }[k]
  }</svg>`;
}
function obHTML(S, i) {
  const ob = S.ob[i],
    O = SOBJ[ob.k],
    w = obWhy(0, S, ob),
    h = obHub(0, S),
    own = ob.o === 0;
  const msg =
    {
      sistema: 'Para construir aquí, el sistema tiene que ser tuyo: coloniza uno de sus planetas o levanta una estación orbital.',
      coste: `Faltan recursos (${OB_COST.cr} cr y ${OB_COST.ore} de mineral${h ? ' en ' + h.name : ''}).`,
      otro: ob.o >= 0 ? `Explotado por ${emp(ob.o)}.` : '',
    }[w] || '';
  return `<div class="hd"><div class="obi">${obIcon(ob.k, 56)}</div><div><h2>${O.n}</h2><p class="sub">Sistema ${S.name} · ${own ? '<span class="good">estación de extracción tuya</span>' : ob.o >= 0 ? dot(ob.o) + emp(ob.o) : 'sin explotar'}</p></div></div>${sysNavHTML(P(S.pl[0]))}
 <p class="note" style="margin:8px 0">${O.d}</p>
 <div class="kv"><div><small>${own ? 'Produce' : 'Producción con estación'}</small><b class="good">${yTxt(obYield(0, ob.k))} /turno</b></div><div><small>Destino</small><b>${ob.k === 'ast' || ob.k === 'met' || ob.k === 'pec' ? (h ? 'mineral a ' + h.name : 'tu planeta principal') : 'tu imperio'}</b></div></div>
 ${own ? `<p class="note">La estación trabaja sola cada turno. Si otro imperio se queda con el sistema, también se quedará con ella. La Ingeniería mejora su rendimiento.</p>` : ob.o >= 0 ? `<p class="note">${msg}</p>` : `<div class="tile" style="margin-top:10px"><b>Estación de extracción</b><small>Una plataforma automática que explota este objeto para siempre.${ob.k === 'pec' ? ' Al montarla, recuperas además 60 de mineral y 60 de ciencia del pecio.' : ''} · ${costH(OB_COST)}</small>${msg ? `<small class="bad">${msg}</small>` : ''}<div class="btns"><button class="pri" data-a="obuild" data-id="${obKey(S.id, i)}" ${w ? 'disabled' : ''}>Construir estación</button></div></div>`}`;
}
