// obras y mundos especiales sobre el disco del planeta: anillo por fases, ciudad, vergel, hábitat y megaproyectos
function wcRing(x, y, r, a0, a1, w, c, dash) {
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.setLineDash(dash || []);
  ctx.beginPath();
  ctx.ellipse(x, y, r * 1.62, r * 0.5, -0.32, a0, a1);
  ctx.stroke();
  ctx.setLineDash([]);
}
function drawHabitat(x, y, r, front) {
  const a = front ? 0 : Math.PI;
  ctx.save();
  if (!front) ctx.globalAlpha *= 0.6;
  wcRing(x, y, r, a, a + Math.PI, Math.max(2, r * 0.22), '#26384f');
  wcRing(x, y, r, a, a + Math.PI, Math.max(1, r * 0.07), '#4fd8ef');
  wcRing(x, y, r * 1.06, a, a + Math.PI, Math.max(1, r * 0.05), '#ffe2a0', [r * 0.05 + 1, r * 0.13 + 1]);
  ctx.restore();
}
function drawWorld(p, x, y, r) {
  const t = performance.now(),
    c = p.wc && WCLS[p.wc].col;
  if (p.wc === 'ciudad') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.clip();
    ctx.fillStyle = 'rgba(28,30,48,.62)';
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const q = Math.max(2.6, r * 0.16);
    ctx.strokeStyle = 'rgba(255,198,90,.34)';
    ctx.lineWidth = Math.max(0.5, r * 0.025);
    ctx.beginPath();
    for (let i = -6; i <= 6; i++) {
      ctx.moveTo(x + i * q - r * 0.3, y - r);
      ctx.lineTo(x + i * q + r * 0.3, y + r);
      ctx.moveTo(x - r, y + i * q);
      ctx.lineTo(x + r, y + i * q);
    }
    ctx.stroke();
    for (let i = 0; i < 46; i++) {
      const u = ((i * 73 + p.id * 31) % 97) / 97,
        v = ((i * 41 + p.id * 17) % 89) / 89,
        k = Math.max(0.9, r * (i % 7 ? 0.045 : 0.085));
      ctx.fillStyle = i % 5 ? 'rgba(255,214,130,.9)' : 'rgba(140,232,255,.9)';
      ctx.fillRect(x - r + u * 2 * r, y - r + v * 2 * r, k, k);
    }
    ctx.restore();
  }
  if (p.wc === 'ciudad' || p.wc === 'vergel') {
    ctx.save();
    ctx.strokeStyle = rgba(c, 0.75);
    ctx.shadowColor = c;
    ctx.shadowBlur = r * 0.6;
    ctx.lineWidth = Math.max(1.3, r * 0.09);
    ctx.beginPath();
    ctx.arc(x, y, r + 1.5, 0, 7);
    ctx.stroke();
    ctx.restore();
  }
  if (p.wc === 'vergel' && r > 6)
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + t / 9000,
        q = r * (1.18 + 0.1 * Math.sin(t / 900 + i));
      ctx.fillStyle = rgba(i % 2 ? '#d8ffb0' : '#7be08f', 0.75);
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * q, y + Math.sin(a) * q, Math.max(0.8, r * 0.045), 0, 7);
      ctx.fill();
    }
  if (p.wc === 'habitat') drawHabitat(x, y, r, true);
  const m = p.wk;
  if (m) {
    const cc = WCLS[m.k].col,
      f = phaseOf(m),
      R = r * 1.34 + 3,
      g = 0.14;
    ctx.save();
    ctx.lineWidth = Math.max(1.6, r * 0.12);
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 2 + g / 2,
        b = a + Math.PI / 2 - g;
      ctx.strokeStyle = i < f ? cc : i === f ? rgba(cc, 0.45 + 0.3 * Math.sin(t / 300)) : 'rgba(150,170,205,.25)';
      ctx.setLineDash(i < f ? [] : [3, 3]);
      ctx.beginPath();
      ctx.arc(x, y, R, a, b);
      ctx.stroke();
      if (i < f) {
        ctx.setLineDash([]);
        ctx.lineWidth = 1;
        for (let k = 0; k < 5; k++) {
          const q = a + ((b - a) * k) / 4;
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(q) * (R - r * 0.12), y + Math.sin(q) * (R - r * 0.12));
          ctx.lineTo(x + Math.cos(q) * (R + r * 0.14), y + Math.sin(q) * (R + r * 0.14));
          ctx.stroke();
        }
        ctx.lineWidth = Math.max(1.6, r * 0.12);
      }
    }
    ctx.setLineDash([]);
    for (let i = 0; i < 3; i++) {
      const a = t / 1400 + i * 2.1;
      ctx.fillStyle = '#fff';
      ctx.fillRect(x + Math.cos(a) * (R + r * 0.24) - 1, y + Math.sin(a) * (R + r * 0.24) - 1, 2, 2);
    }
    ctx.restore();
  }
}
