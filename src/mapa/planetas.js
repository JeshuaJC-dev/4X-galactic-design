// un planeta del sistema abierto: disco, marca del modo de mapa, avisos, selección y nombre
function drawPlanet(p, hi) {
  const [x, y] = w2s(p.x, p.y);
  if (x < -60 || y < -60 || x > cw + 60 || y > ch + 60) return;
  const k = G.known[p.id],
    disc = p.owner === 0 || !!k;
  const isSel = sel && sel.k === 'p' && sel.id === p.id,
    isHov = hov && hov.k === 'p' && hov.id === p.id;
  if (!disc) return drawUnknown(p, x, y, isSel, isHov);
  const r = pr(p),
    o = p.owner === 0 ? 0 : k.o,
    hb = hab(p, 0),
    gas = isGas(p);
  drawPlanetBody(p, x, y, r, o, hi);
  const [lc, lt] = (LENSP[lens] || LENSP.res)({ p, x, y, r, o, k, hb, gas });
  drawPlanetAlerts(p, x, y, r, o);
  if (isSel || isHov) drawPlanetSel(x, y, r, isSel);
  plate(lt, x, y + r + 15, lc, o >= 0 ? col(o) : null, isSel || isHov);
  if (lens === 'res' && !gas) resRow(x, y + r + 36, [['ore', p.dOre]]);
}
// planeta sin explorar
function drawUnknown(p, x, y, isSel, isHov) {
  const r = Math.max(3.5, 5.5 * Math.sqrt(cam.z));
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#2b3754');
  g.addColorStop(1, '#0b1020');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  ctx.strokeStyle = isSel ? '#fff' : isHov ? 'rgba(255,255,255,.65)' : 'rgba(135,160,210,.42)';
  ctx.lineWidth = isSel || isHov ? 1.5 : 1;
  ctx.setLineDash([2.5, 2.5]);
  ctx.beginPath();
  ctx.arc(x, y, r + (isSel || isHov ? 6 : 2.5), 0, 7);
  ctx.stroke();
  ctx.setLineDash([]);
  if (cam.z > 0.72) {
    ctx.font = '700 ' + Math.max(8, Math.round(r * 1.15)) + 'px Oxanium,sans-serif';
    ctx.fillStyle = 'rgba(155,175,215,.7)';
    ctx.fillText('?', x, y + r * 0.42);
  }
  plate(lens === 'hab' ? p.name + ' · ?' : p.name, x, y + r + 15, isSel ? '#d8e2ff' : 'rgba(160,175,205,.7)', null, isSel);
}
// media vuelta del anillo de un planeta: la de detrás se pinta antes que el disco y la de delante, después
function drawRing(x, y, r, front) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.32);
  ctx.strokeStyle = front ? 'rgba(215,225,245,.52)' : 'rgba(215,225,245,.34)';
  ctx.lineWidth = Math.max(1, r * 0.2);
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.55, r * 0.38, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
// disco del planeta con sus anillos, su luz y su escudo
function drawPlanetBody(p, x, y, r, o, hi) {
  const ak = planetArt(p),
    im = ak && IMG[ak],
    rings = (p.feats || []).includes('anillos');
  if (rings) drawRing(x, y, r, false);
  if (p.wc === 'habitat') drawHabitat(x, y, r, false);
  if (im && im.complete && im.naturalWidth) {
    const d = r * 2.227;
    ctx.drawImage(im, x - d / 2, y - d / 2, d, d);
  } else {
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, `hsl(${215 - p.temp * 1.9} 70% 76%)`);
    g.addColorStop(1, `hsl(${215 - p.temp * 1.9} 45% 24%)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  }
  if (hi) drawPlanetLight(p, x, y, r, o);
  if (hasUb(p, 'escudo') && (o === 0 || G.known[p.id])) {
    const pul = 0.55 + 0.25 * Math.sin(performance.now() * 0.004 + p.id);
    ctx.save();
    ctx.strokeStyle = rgba('#7be08f', pul);
    ctx.fillStyle = rgba('#4fd8ef', 0.07);
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(x, y, r + 5.5, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  if (rings) drawRing(x, y, r, true);
}
// luz de la estrella, atmósfera por tipo y luces nocturnas de ciudad en planetas colonizados
function drawPlanetLight(p, x, y, r, o) {
  const S_ = SY(p.sys),
    [sx_, sy_] = w2s(S_.x, S_.y),
    ang = Math.atan2(y - sy_, x - sx_),
    ux = Math.cos(ang),
    uy = Math.sin(ang),
    sc_ = STARS[S_.cls].c,
    atC = ATMOS[p.ptype];
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r + 0.5, 0, 7);
  ctx.clip();
  const lg = ctx.createLinearGradient(x - ux * r, y - uy * r, x + ux * r, y + uy * r);
  lg.addColorStop(0, 'rgba(0,0,0,0)');
  lg.addColorStop(0.45, 'rgba(2,4,12,.15)');
  lg.addColorStop(1, 'rgba(2,4,12,.82)');
  ctx.fillStyle = lg;
  ctx.fillRect(x - r - 1, y - r - 1, 2 * r + 2, 2 * r + 2);
  if (o >= 0 && p.pop >= 20 && r >= 7) {
    const nc = Math.min(18, Math.floor(p.pop / 18));
    for (let ci = 0; ci < nc; ci++) {
      const ca = ang + (ci % 2 ? 1 : -1) * (0.18 + ((ci * 37) % 115) / 100),
        cr = r * (0.28 + ((ci * 53) % 62) / 100),
        lx = x + Math.cos(ca) * cr,
        ly = y + Math.sin(ca) * cr;
      ctx.fillStyle = ci % 4 ? 'rgba(255,212,130,.75)' : 'rgba(130,230,255,.7)';
      ctx.fillRect(lx, ly, Math.max(1, r * 0.07), Math.max(1, r * 0.07));
    }
  }
  ctx.restore();
  ctx.strokeStyle = rgba(sc_, 0.55);
  ctx.lineWidth = Math.max(1, r * 0.09);
  ctx.beginPath();
  ctx.arc(x, y, r + 0.4, ang + Math.PI - 1.25, ang + Math.PI + 1.25);
  ctx.stroke();
  if (atC) {
    ctx.strokeStyle = rgba(atC, 0.38);
    ctx.lineWidth = Math.max(1.2, r * 0.12);
    ctx.beginPath();
    ctx.arc(x, y, r + 1.2, 0, 7);
    ctx.stroke();
  }
}
// lo que añade cada modo de mapa a un planeta: devuelve el color y el texto de su nombre
const LENSP = {
  pol({ p, x, y, r, o, k, hb, gas }) {
    if (o >= 0) {
      ctx.strokeStyle = col(o);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, r + 4, 0, 7);
      ctx.stroke();
      if (p.terra && o === 0) {
        ctx.strokeStyle = '#7be08f';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(x, y, r + 7.5, 0, 7);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (o === 0 && p.spec) specGlyph(p.spec, x - r - 8, y - r - 8);
      else if (p.yard && (o === 0 || (k && k.yard))) {
        ctx.fillStyle = col(o);
        ctx.fillRect(x - r - 9, y - r - 9, 5, 5);
      }
    }
    return [o >= 0 ? col(o) : gas ? '#a8b4d0' : hb >= 0.6 ? '#9fe6b0' : 'rgba(185,195,220,.8)', p.name];
  },
  trade({ p, x, y, r, o }) {
    if (o !== 0) return ['rgba(145,155,180,.45)', p.name];
    let lc = col(0),
      lt = p.name;
    const tn = tradeNet(0),
      rt = tn.routes.find(r => r.src === p),
      hub = tn.hubs.find(h => h.p === p);
    if (hub) {
      ctx.strokeStyle = '#f4c14e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, r + 5, 0, 7);
      ctx.stroke();
      lc = '#f4c14e';
      lt += ` · centro +${fmt(hub.v)}`;
    } else if (rt) {
      lc = rt.cut ? '#ff7b6b' : rt.hub ? 'rgba(220,228,245,.9)' : '#8d97b0';
      lt += rt.cut ? ' · cortada' : rt.hub ? ` · +${rt.v.toFixed(1)}` : ' · sin red';
    }
    return [lc, lt];
  },
  hab({ p, x, y, r, hb, gas }) {
    const hc = gas ? '#5d6882' : habCol(hb);
    ctx.strokeStyle = hc;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, 7);
    ctx.stroke();
    return [hc, p.name + (gas ? ' · gas' : ' · ' + Math.round(hb * 100) + '%')];
  },
  dip({ p, x, y, r, o }) {
    const dc =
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
          : '#434d68';
    if (o >= 0) {
      ctx.strokeStyle = dc;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, r + 4, 0, 7);
      ctx.stroke();
    }
    return [dc, p.name];
  },
  feat({ p, x, y, r }) {
    const kf = knownFeats(p),
      hf = hiddenFeats(p),
      wp = wormPair(p.id),
      badF = kf.find(x => PFEATS[x].bad);
    if (surfKnown(p)) {
      const d = r + 12;
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#05070f';
      if (p.bio) {
        ctx.fillStyle = BIOS[p.bio].col;
        ctx.beginPath();
        ctx.arc(x + d * 0.72, y - d * 0.72, 4.5, 0, 7);
        ctx.fill();
        ctx.stroke();
      }
      if ((p.obs || []).length) {
        ctx.fillStyle = '#ff7b6b';
        ctx.fillRect(x - d * 0.72 - 4, y - d * 0.72 - 4, 8, 8);
        ctx.strokeRect(x - d * 0.72 - 4, y - d * 0.72 - 4, 8, 8);
      }
    }
    const fc = wp != null ? '#b68cff' : badF ? '#ff7b6b' : kf.length ? '#7be08f' : hf.length ? '#f4c14e' : null;
    if (!fc) return ['rgba(145,155,180,.55)', p.name];
    let lt = p.name;
    ctx.strokeStyle = fc;
    ctx.lineWidth = 2.5;
    if (hf.length && !kf.length && wp == null) ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(x, y, r + 5, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
    if (kf.length) lt += ' · ' + PFEATS[badF || kf[0]].n + (kf.length > 1 ? ' +' : '');
    else if (wp != null) lt += ' · gusano';
    else if (hf.length) lt += ' · ?';
    return [fc, lt];
  },
  res({ p, x, y, r, gas }) {
    if (!gas && p.dOre > 0) {
      const w = 1 + Math.min(6, p.dOre / 350);
      ctx.strokeStyle = RESC.ore;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.arc(x, y, r + 3 + w / 2, 0, 7);
      ctx.stroke();
    }
    return ['rgba(220,228,245,.85)', p.name];
  },
};
// avisos sobre un planeta: base pirata, Nexo, asedio, combate terrestre, obras y rasgos legendarios
function drawPlanetAlerts(p, x, y, r, o) {
  if (G.pirates && G.pirates.base === p.id && G.ships.some(s => s.type === 'pbase' && s.at === p.id) && G.known[p.id]) {
    ctx.strokeStyle = col(PIR);
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(x, y, r + 14, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '700 11px "IBM Plex Sans",sans-serif';
    label('Base pirata', x, y - r - 19, col(PIR));
  }
  if (G.crisis && G.crisis.active && G.crisis.p === p.id) {
    ctx.strokeStyle = col(CRI);
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 3]);
    ctx.beginPath();
    ctx.arc(x, y, r + 16, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '700 11.5px "IBM Plex Sans",sans-serif';
    label('Nexo de la Crisis', x, y - r - 21, col(CRI));
  }
  if (o >= 0 && (o === 0 || inR.has(p.id)) && besieged(p)) {
    ctx.strokeStyle = '#ff5a4a';
    ctx.lineWidth = 2;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.arc(x, y, r + 8, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (p.gb && (o === 0 || p.gb.o === 0 || inR.has(p.id))) {
    const ph = (performance.now() / 600) % 1;
    ctx.strokeStyle = rgba(col(p.gb.o), 0.9 - 0.6 * ph);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r + 6 + ph * 10, 0, 7);
    ctx.stroke();
    ctx.font = '700 11px "IBM Plex Sans",sans-serif';
    label('Combate terrestre', x, y - r - 14, '#ffb347');
  }
  if (p.wc || p.wk) drawWorld(p, x, y, r);
  if (typeof LEG_FEATS !== 'undefined' && (p.feats || []).some(fk => LEG_FEATS.has(fk))) {
    ctx.save();
    ctx.strokeStyle = '#f4c14e';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#f4c14e';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(x, y, r + 8.5, 0, 7);
    ctx.stroke();
    ctx.fillStyle = '#f4c14e';
    ctx.font = '700 11px Oxanium,sans-serif';
    ctx.fillText('★', x + r + 8, y - r - 4);
    ctx.restore();
  }
}
// arcos alrededor del planeta elegido o señalado
function drawPlanetSel(x, y, r, isSel) {
  ctx.save();
  const rr = r + 11,
    a0 = isSel ? (performance.now() / 2400) % (Math.PI * 2) : 0;
  ctx.strokeStyle = isSel ? col(0) : 'rgba(255,255,255,.55)';
  ctx.lineWidth = isSel ? 2 : 1.4;
  for (let q = 0; q < 4; q++) {
    const a = a0 + (q * Math.PI) / 2;
    ctx.beginPath();
    ctx.arc(x, y, rr, a - 0.38, a + 0.38);
    ctx.stroke();
  }
  if (isSel) {
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 1;
    for (let q = 0; q < 4; q++) {
      const a = a0 + (q * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * (rr + 2), y + Math.sin(a) * (rr + 2));
      ctx.lineTo(x + Math.cos(a) * (rr + 6), y + Math.sin(a) * (rr + 6));
      ctx.stroke();
    }
  }
  ctx.restore();
}
