// cielo de cada sistema: nebulosa y estrellas nítidas a la resolución de la pantalla (se genera una vez por sistema y tamaño)
let skyC = null,
  skyK = '';
function buildSky(S) {
  const c = document.createElement('canvas'),
    w = (c.width = Math.round(cw * 1.2 * dpr)),
    h = (c.height = Math.round(ch * 1.2 * dpr)),
    g = c.getContext('2d'),
    R_ = seedRng((G.opt.seed || 'x') + '|cielo|' + S.id),
    hi = UOPT.fx === 'alta';
  const tones = ['40,150,165', '55,95,195', '115,70,185', '30,125,115', '150,60,125', '70,130,210'],
    t1 = tones[Math.floor(R_() * tones.length)],
    t2 = tones[Math.floor(R_() * tones.length)];
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < (hi ? 7 : 3); i++) {
    const x = R_() * w,
      y = R_() * h,
      r = (0.25 + R_() * 0.45) * Math.max(w, h),
      t = i % 2 ? t1 : t2,
      gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${t},${(0.07 + R_() * 0.07).toFixed(3)})`);
    gr.addColorStop(0.6, `rgba(${t},.025)`);
    gr.addColorStop(1, `rgba(${t},0)`);
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const sc = ['255,255,255', '205,222,255', '255,238,210', '255,214,196', '190,206,255'],
    N = Math.round((w * h) / (hi ? 1700 : 3200));
  for (let i = 0; i < N; i++) {
    const x = Math.floor(R_() * w),
      y = Math.floor(R_() * h),
      q = R_(),
      a = (0.25 + R_() * 0.7).toFixed(2),
      cc = sc[i % 5];
    if (q < 0.015 && hi) {
      const r = 3 + R_() * 4 * dpr,
        gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${cc},.9)`);
      gr.addColorStop(0.25, `rgba(${cc},.25)`);
      gr.addColorStop(1, `rgba(${cc},0)`);
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, 2 * r, 2 * r);
    } else {
      g.fillStyle = `rgba(${cc},${a})`;
      const z = q < 0.12 ? 2 : 1;
      g.fillRect(x, y, z, z);
    }
  }
  return c;
}
function drawSysSky(S) {
  const k = S.id + '|' + cw + 'x' + ch + '|' + dpr + '|' + UOPT.fx;
  if (k !== skyK) {
    skyK = k;
    skyC = buildSky(S);
  }
  const ox = Math.max(-cw * 0.1, Math.min(cw * 0.1, -(cam.x - S.x) * cam.z * 0.05)),
    oy = Math.max(-ch * 0.1, Math.min(ch * 0.1, -(cam.y - S.y) * cam.z * 0.05));
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(skyC, Math.round((-cw * 0.1 + ox) * dpr), Math.round((-ch * 0.1 + oy) * dpr));
  ctx.restore();
  const st = STARS[S.cls],
    [x, y] = w2s(S.x, S.y),
    R = Math.max(cw, ch) * 0.8,
    gr = ctx.createRadialGradient(x, y, 0, x, y, R);
  gr.addColorStop(0, rgba(st.c, 0.08));
  gr.addColorStop(0.5, rgba(st.c, 0.02));
  gr.addColorStop(1, rgba(st.c, 0));
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, cw, ch);
}
