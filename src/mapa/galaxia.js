/* ---------- sistemas estelares en el mapa ---------- */
const starPx = S => Math.max(3, (2.6 + 2 * STARS[S.cls].r) * Math.sqrt(Math.max(0.45, Math.min(cam.z, ZSYS))));
const lerpPath = (pts, k) => {
  let L = 0;
  const sg = [];
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    sg.push(d);
    L += d;
  }
  if (!L) return pts[pts.length - 1];
  let t = k * L;
  for (let i = 0; i < sg.length; i++) {
    if (t <= sg[i] || i === sg.length - 1) {
      const u = sg[i] ? Math.min(1, t / sg[i]) : 1;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u];
    }
    t -= sg[i];
  }
  return pts[pts.length - 1];
};
// lo que sabes de un sistema: su dueño aparente y si lo has explorado
function sysSum(S) {
  const ps = S.pl.map(P);
  let o = -1,
    bp = -1,
    known = false,
    mine = false;
  for (const p of ps) {
    const k = G.known[p.id],
      ow = p.owner === 0 ? 0 : k ? k.o : -1,
      pop = p.owner === 0 ? p.pop : k ? k.pop : 0;
    if (p.owner === 0 || k) known = true;
    if (ow === 0) mine = true;
    if (ow >= 0 && pop > bp) {
      bp = pop;
      o = ow;
    }
  }
  if (o < 0) {
    const st = G.ships.find(s => isSta(s) && s.at != null && P(s.at).sys === S.id && visS.has(s.id));
    if (st) o = st.owner;
  }
  return { ps, o, known, mine };
}
const relCol = o =>
  o === 0
    ? col(0)
    : o > 0
      ? G.dip[o].met
        ? G.dip[o].state === 'war'
          ? '#ff6b5b'
          : sameFed(0, o)
            ? '#7fa8ff'
            : '#7be08f'
        : '#6d7894'
      : '#ff9340';
// semilla determinista para el cielo de cada sistema
function seedRng(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
let vigC = null,
  vigK = '';
function drawVignette() {
  const k = cw + 'x' + ch;
  if (k !== vigK) {
    vigK = k;
    vigC = document.createElement('canvas');
    vigC.width = Math.ceil(cw / 2);
    vigC.height = Math.ceil(ch / 2);
    const g = vigC.getContext('2d'),
      w = vigC.width,
      h = vigC.height,
      gr = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.55);
    gr.addColorStop(0, 'rgba(2,4,10,0)');
    gr.addColorStop(1, 'rgba(2,4,10,.62)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }
  ctx.drawImage(vigC, 0, 0, cw, ch);
}
function starGlyph(x, y, r, c, dim) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
  g.addColorStop(0, rgba(c, dim ? 0.16 : 0.5));
  g.addColorStop(1, rgba(c, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.4, 0, 7);
  ctx.fill();
  const g2 = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g2.addColorStop(0, '#fff');
  g2.addColorStop(1, dim ? '#4a5470' : c);
  ctx.fillStyle = g2;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
}
function selMarks(x, y, rr, isSel) {
  ctx.save();
  const a0 = isSel ? (performance.now() / 2400) % (Math.PI * 2) : 0;
  ctx.strokeStyle = isSel ? col(0) : 'rgba(255,255,255,.55)';
  ctx.lineWidth = isSel ? 2 : 1.4;
  for (let q = 0; q < 4; q++) {
    const a = a0 + (q * Math.PI) / 2;
    ctx.beginPath();
    ctx.arc(x, y, rr, a - 0.38, a + 0.38);
    ctx.stroke();
  }
  ctx.restore();
}
// vista galáctica: una estrella por sistema, con un punto por cada cuerpo
// top: solo el sistema elegido y el que está bajo el ratón, que van por encima de la capa fija; si no, todos los demás
function drawGal(top) {
  const tn = lens === 'trade' ? tradeNet(0) : null,
    hi = UOPT.fx === 'alta';
  for (const S of G.sys) {
    const selHere = !!sel && sel.k === 'p' && P(sel.id).sys === S.id,
      isHov = !!hov && hov.k === 'sys' && hov.id === S.id;
    if ((selHere || isHov) !== top) continue;
    const [x, y] = w2s(S.x, S.y);
    if (x < -80 || y < -80 || x > cw + 80 || y > ch + 80) continue;
    const v = sysSum(S),
      st = STARS[S.cls],
      r = starPx(S);
    if (hi && v.known) glow(x, y, r * 5.5, st.c, 0.2);
    starGlyph(x, y, r, v.known ? st.c : '#5c6d91', !v.known);
    if (!v.known) {
      ctx.strokeStyle = 'rgba(145,160,192,.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.arc(x, y, r + 6, 0, 7);
      ctx.stroke();
      ctx.setLineDash([]);
      if (selHere || isHov) selMarks(x, y, r + 14, selHere);
      if (cam.z > 0.36 || selHere || isHov) {
        ctx.font = '700 12px Oxanium,sans-serif';
        label('?', x, y + r + 21, selHere ? '#fff' : 'rgba(165,180,210,.78)');
      }
      continue;
    }
    let rc = null,
      rw = 2,
      lt = S.name,
      lc = v.known ? 'rgba(205,214,236,.82)' : 'rgba(145,160,192,.55)';
    if (lens === 'pol' || lens === 'dip') {
      if (v.o >= 0) {
        rc = lens === 'pol' ? col(v.o) : relCol(v.o);
        lc = rc;
      }
    } else if (lens === 'hab') {
      let b = -1;
      for (const p of v.ps) if ((p.owner === 0 || G.known[p.id]) && !isGas(p) && p.owner <= 0) b = Math.max(b, hab(p, 0));
      if (b >= 0) {
        rc = habCol(b);
        lc = rc;
        lt += ' · ' + Math.round(b * 100) + '%';
      }
    } else if (lens === 'res') {
      const o = v.ps.filter(p => (p.owner === 0 || G.known[p.id]) && !isGas(p)).reduce((a, p) => a + Math.max(0, p.dOre), 0);
      if (o > 0) {
        rc = RESC.ore;
        rw = 1 + Math.min(6, o / 700);
        lt += ' · ' + fk(o);
      }
    } else if (lens === 'feat') {
      const w = wormOf(S.id) != null && v.known,
        kf = v.ps.some(p => knownFeats(p).length),
        hf = v.ps.some(p => G.known[p.id] && hiddenFeats(p).length);
      rc = w ? '#b68cff' : kf ? '#7be08f' : hf ? '#f4c14e' : null;
      if (rc) lc = rc;
    } else if (tn) {
      const hb = tn.hubs.filter(h => h.p.sys === S.id);
      if (hb.length) {
        rc = '#f4c14e';
        lc = rc;
        lt += ' · +' + fmt(hb.reduce((a, h) => a + h.v, 0));
      }
    }
    if (rc && lens !== 'pol' && lens !== 'dip') {
      const hr = lens === 'res' ? 22 + rw * 7 : 44,
        gr = ctx.createRadialGradient(x, y, r, x, y, hr);
      gr.addColorStop(0, rgba(rc, 0.42));
      gr.addColorStop(1, rgba(rc, 0));
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.arc(x, y, hr, 0, 7);
      ctx.fill();
    }
    if (rc) {
      ctx.strokeStyle = rc;
      ctx.lineWidth = rw;
      ctx.beginPath();
      ctx.arc(x, y, r + 5 + rw / 2, 0, 7);
      ctx.stroke();
    }
    const n = v.ps.length;
    v.ps.forEach((p, i) => {
      const a = Math.PI * 0.5 + (i - (n - 1) / 2) * 0.48,
        rr = r + 10,
        px = x + Math.cos(a) * rr,
        py = y + Math.sin(a) * rr,
        k = G.known[p.id],
        ow = p.owner === 0 ? 0 : k ? k.o : -2;
      ctx.fillStyle = ow >= 0 ? col(ow) : ow === -1 ? (isGas(p) ? '#8f9bb8' : '#d2dbef') : '#3a4460';
      ctx.beginPath();
      ctx.arc(px, py, ow >= 0 ? 2.7 : 1.9, 0, 7);
      ctx.fill();
      if (sel && sel.k === 'p' && sel.id === p.id) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, 7);
        ctx.stroke();
      }
    });
    if (v.ps.some(p => p.owner === 0 && p.yard)) {
      ctx.fillStyle = col(0);
      ctx.fillRect(x + r + 5, y - r - 9, 5, 5);
    }
    if (v.ps.some(p => p.gb && (p.owner === 0 || p.gb.o === 0 || inR.has(p.id)))) {
      ctx.strokeStyle = '#ffb347';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, r + 15, 0, 7);
      ctx.stroke();
    }
    if (v.ps.some(p => p.owner >= 0 && (p.owner === 0 || inR.has(p.id)) && besieged(p))) {
      ctx.strokeStyle = '#ff5a4a';
      ctx.lineWidth = 2;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.arc(x, y, r + 12, 0, 7);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (maqHeld(S.id) && (v.known || S.id === P(G.mid.p).sys)) {
      const f = () => maqRing(...w2s(S.x, S.y), starPx(S) + 13);
      top ? f() : galAnim.push(f);
    }
    drawMegGal(S, x, y, r, selHere || isHov);
    let tag = null,
      tc = null;
    if (G.crisis && G.crisis.active && G.crisis.p != null && P(G.crisis.p).sys === S.id) {
      tag = 'Nexo de la Crisis';
      tc = col(CRI);
    } else if (
      G.pirates &&
      G.pirates.base != null &&
      P(G.pirates.base).sys === S.id &&
      !midIs('cau') &&
      G.known[G.pirates.base] &&
      G.ships.some(s => s.type === 'pbase' && s.at === G.pirates.base)
    ) {
      tag = 'Base pirata';
      tc = col(PIR);
    } else if (sitTag(S.id)) {
      const q = sitTag(S.id);
      tag = q[0];
      tc = q[1];
    } else if (typeof preTag === 'function') {
      const q = preTag(S.id);
      if (q) {
        tag = q[0];
        tc = q[1];
        {
          const c = tc,
            f = () => {
              const [X, Y] = w2s(S.x, S.y);
              preMark(X, Y - starPx(S) - 47, c);
            };
          top ? f() : galAnim.push(f);
        }
        ctx.font = '700 11px "IBM Plex Sans",sans-serif';
        label(tag, x, y - r - 31, tc);
        tag = null;
      }
    }
    if (tag) {
      ctx.font = '700 11px "IBM Plex Sans",sans-serif';
      label(tag, x, y - r - 16, tc);
    }
    if (selHere || isHov) selMarks(x, y, r + 16, selHere);
    if ((cam.z > 0.5 && (UOPT.labels === 'todas' || v.o >= 0)) || v.mine || selHere || isHov) {
      ctx.font = (selHere ? '600 ' : '') + '12px "IBM Plex Sans",sans-serif';
      label(lt, x, y + r + 24, lc);
    }
  }
}
