/* ---------- minimapa ---------- */
const mini = $('#mini'),
  mctx = mini.getContext('2d');
function drawMini() {
  if (!G || mini.offsetParent === null) return;
  const w = mini.clientWidth,
    h = mini.clientHeight;
  if (!w) return;
  if (mini.width !== Math.round(w * dpr)) {
    mini.width = Math.round(w * dpr);
    mini.height = Math.round(h * dpr);
  }
  mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const k = w / W;
  mctx.fillStyle = '#050811';
  mctx.fillRect(0, 0, w, h);
  ensureSens();
  mctx.globalAlpha = 0.08;
  mctx.drawImage(scv, senB[0] * k, senB[1] * k, senB[2] * k, senB[3] * k);
  mctx.globalAlpha = 1;
  for (const S of G.sys) {
    const v = sysSum(S);
    mctx.fillStyle = v.o >= 0 ? col(v.o) : v.known ? '#8d97b0' : '#3a4460';
    mctx.beginPath();
    mctx.arc(S.x * k, S.y * k, v.o >= 0 ? 3 : 1.9, 0, 7);
    mctx.fill();
  }
  const vw = (cw / cam.z) * k,
    vh = (ch / (cam.z * tlt())) * k;
  mctx.strokeStyle = 'rgba(255,255,255,.75)';
  mctx.lineWidth = 1;
  mctx.strokeRect(cam.x * k - vw / 2, cam.y * k - vh / 2, vw, vh);
}
let mdrag = false;
const mjump = e => {
  if (SYSM != null) {
    SYSM = null;
    cam.z = Math.min(cam.z, 1.1);
  }
  const r = mini.getBoundingClientRect();
  cam.x = ((e.clientX - r.left) / r.width) * W;
  cam.y = ((e.clientY - r.top) / r.height) * H;
  closeCtx();
  draw();
  drawMini();
};
mini.addEventListener('pointerdown', e => {
  if (!G) return;
  mdrag = true;
  mini.setPointerCapture(e.pointerId);
  mjump(e);
});
mini.addEventListener('pointermove', e => {
  if (mdrag) mjump(e);
});
mini.addEventListener('pointerup', () => (mdrag = false));
mini.addEventListener('pointercancel', () => (mdrag = false));
