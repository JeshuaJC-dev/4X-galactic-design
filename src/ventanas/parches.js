/* ---------- web instalable: solo cuando se sirve por http(s), no al abrir el archivo directamente ---------- */
if (/^https?:$/.test(location.protocol)) {
  for (const [rel, href] of [
    ['manifest', 'manifest.webmanifest'],
    ['apple-touch-icon', 'iconos/apple-touch-icon.png'],
    ['icon', 'iconos/icono-192.png'],
  ]) {
    const l = document.createElement('link');
    l.rel = rel;
    l.href = href;
    document.head.appendChild(l);
  }
  if ('serviceWorker' in navigator && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname))
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
/* ---------- notas de parche ---------- */
const PATKEY = 'imperios-vacio-parche';
const patTx = o => o[LANG] || o.es;
function fmtDate(d) {
  try {
    return new Date(d + 'T12:00:00').toLocaleDateString(LANG, { day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) {
    return d;
  }
}
function openPatches() {
  $('#patb').innerHTML = PATCHES.map(
    (p, i) =>
      `<div class="patv${i ? '' : ' cur'}"><h3>${tr('Versión {0}').replace('{0}', p.v)} · ${escH(patTx(p.t))}</h3><p class="pd">${fmtDate(p.d)}</p><ul>${p.i.map(x => `<li>${escH(patTx(x))}</li>`).join('')}</ul></div>`,
  ).join('');
  $('#patb').setAttribute('data-notr', '');
  $('#patc').hidden = false;
  try {
    localStorage.setItem(PATKEY, PATCHES[0].v);
  } catch (e) {}
  patBadge();
}
function patBadge() {
  let seen = '';
  try {
    seen = localStorage.getItem(PATKEY) || '';
  } catch (e) {}
  const d = $('#tpatchd');
  if (!d) return;
  const nv = seen !== PATCHES[0].v;
  d.textContent = nv ? tr('Versión {0}').replace('{0}', PATCHES[0].v) + ' · ★' : tr('Versión {0}').replace('{0}', PATCHES[0].v);
  d.className = nv ? 'new' : '';
}
$('#tpatch').onclick = openPatches;
patBadge();
startI18n();
showTitle();
try {
  if (sessionStorage.getItem('imperios-vacio-reabrir') != null) {
    sessionStorage.removeItem('imperios-vacio-reabrir');
    openOpts();
  }
} catch (e) {}
