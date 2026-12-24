/* ---------- menú principal ---------- */
function titleArt() {
  const b = $('#tart');
  if (b.dataset.ok) return;
  b.dataset.ok = 1;
  const im = ART['portada-ruina'] || ART.portada;
  if (im) {
    b.innerHTML = `<img class="tcover" src="${im}" alt="">`;
    return;
  }
  let st = '';
  for (let i = 0; i < 300; i++)
    st += `<circle cx="${(Math.random() * 1700) | 0}" cy="${(Math.random() * 900) | 0}" r="${(Math.random() * 1.3 + 0.2).toFixed(2)}" opacity="${(Math.random() * 0.6 + 0.25).toFixed(2)}"/>`;
  const fl = [
    ['aco', 930, 560, 3.4],
    ['des', 1060, 470, 2.3],
    ['cru', 1010, 660, 2.1],
    ['fra', 1150, 560, 1.6],
    ['fra', 1120, 720, 1.4],
    ['exp', 1240, 640, 1.2],
  ]
    .map(
      ([t, x, y, k]) =>
        `<g transform="translate(${x} ${y}) rotate(196) scale(${k})"><path d="M-9 0H-26" stroke="#9fe9ff" stroke-width="${(3 / k).toFixed(2)}" opacity=".5" stroke-linecap="round"/><path d="${SHIP[t]}" fill="#c9d6ec" stroke="#04060e" stroke-width="${(1.2 / k).toFixed(2)}"/></g>`,
    )
    .join('');
  b.innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice"><defs>
 <radialGradient id="tn1"><stop offset="0" stop-color="#5a3cb0" stop-opacity=".55"/><stop offset="1" stop-color="#5a3cb0" stop-opacity="0"/></radialGradient>
 <radialGradient id="tn2"><stop offset="0" stop-color="#1e7fa0" stop-opacity=".5"/><stop offset="1" stop-color="#1e7fa0" stop-opacity="0"/></radialGradient>
 <radialGradient id="tn3"><stop offset="0" stop-color="#a0326e" stop-opacity=".35"/><stop offset="1" stop-color="#a0326e" stop-opacity="0"/></radialGradient>
 <radialGradient id="tpl" cx=".32" cy=".3" r=".8"><stop offset="0" stop-color="#9fe3d8"/><stop offset=".45" stop-color="#2f7c8c"/><stop offset="1" stop-color="#0b1a33"/></radialGradient>
 <linearGradient id="tsh" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stop-color="#03050c" stop-opacity="0"/><stop offset=".85" stop-color="#03050c" stop-opacity=".92"/></linearGradient>
 <radialGradient id="tat" r=".5"><stop offset=".86" stop-color="#7fe6ff" stop-opacity="0"/><stop offset=".93" stop-color="#7fe6ff" stop-opacity=".35"/><stop offset="1" stop-color="#7fe6ff" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="1150" cy="260" rx="620" ry="380" fill="url(#tn1)"/><ellipse cx="620" cy="760" rx="700" ry="330" fill="url(#tn2)"/><ellipse cx="1450" cy="760" rx="420" ry="300" fill="url(#tn3)"/>
 <g class="tstars" fill="#e4ecff">${st}</g>
 <circle cx="1290" cy="300" r="300" fill="url(#tat)"/>
 <ellipse cx="1290" cy="300" rx="420" ry="70" fill="none" stroke="#bcd7e6" stroke-opacity=".22" stroke-width="16" transform="rotate(-14 1290 300)"/>
 <circle cx="1290" cy="300" r="250" fill="url(#tpl)"/><circle cx="1290" cy="300" r="250" fill="url(#tsh)"/>
 <path d="M870 300a420 70 0 0 0 840 0" fill="none" stroke="#bcd7e6" stroke-opacity=".32" stroke-width="16" transform="rotate(-14 1290 300)"/>
 <circle cx="880" cy="150" r="26" fill="#6d7690"/><circle cx="888" cy="158" r="26" fill="#03050c" opacity=".55"/>
 <g class="tfleet">${fl}</g></svg>`;
}
function showTitle() {
  setAuto(false);
  clearDigest();
  evActive = false;
  evFold = false;
  $('#evdock').hidden = true;
  document.querySelectorAll('.ov').forEach(o => (o.hidden = true));
  titleArt();
  $('#tcont').hidden = !G;
  if (G) $('#tcontd').textContent = `${emp(0)} · turno ${G.turn}${G.over ? ' · partida terminada' : ''}`;
  const wk = weekly(),
    got = achGot();
  $('#tweekd').textContent = wk.r.n + (wk.rec && wk.rec.best ? ` · tu mejor: ${wk.rec.best} pts` : '');
  $('#tachd').textContent = `${ACH.filter(a => got[a.k]).length} / ${ACH.length}`;
  $('#tnew').classList.toggle('pri', !G);
  $('#titlec').hidden = false;
  (G ? $('#tcont') : $('#tnew')).focus();
}
