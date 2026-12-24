/* ---------- partidas guardadas y copias ---------- */
function applyLoaded(g) {
  civicDraft = null;
  G = g;
  initMeta();
  for (const s of G.ships) if (s.cap === undefined) s.cap = null;
  save();
  genBg();
  const h = home();
  startCam(h);
  sel = { k: 'p', id: h.id };
  view = 'sel';
  outl = !mobile();
  clearDigest();
  document.querySelectorAll('.ov').forEach(o => (o.hidden = true));
  evActive = false;
  evFold = false;
  $('#evdock').hidden = true;
  $('#toasts').innerHTML = '';
  updVis();
  render();
  if (G.over) showEnd();
  else showEvent();
}
function openSaves(msg, cls) {
  setAuto(false);
  const fmtD = ts =>
    ts ? new Date(ts).toLocaleString('es-ES', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
  const iron = isIron();
  const slots = [1, 2, 3]
    .map(i => {
      const info = slotInfo(i),
        r = info && RACES[info.race];
      return `<div class="slot"><div class="si"><b>Ranura ${i}${r ? ` · <span style="color:${r.col}">${r.emp}</span>` : ' · vacía'}</b><small>${info ? `Turno ${info.t} · ${info.pl} planeta${info.pl === 1 ? '' : 's'}${info.over ? ' · terminada' : ''}${info.at ? ' · ' + fmtD(info.at) : ''}` : 'Sin partida guardada'}</small></div><div class="btns">${G && !iron ? `<button data-ssave="${i}">Guardar</button>` : ''}${info ? `<button class="pri" data-sload="${i}">Cargar</button><button data-sdel="${i}">Borrar</button>` : ''}</div></div>`;
    })
    .join('');
  $('#saveb').innerHTML =
    `<h2>Partidas guardadas</h2>${iron ? '<p class="res" style="margin-bottom:10px">⛨ Modo hierro activo: un solo guardado automático por turno, sin ranuras, exportación ni deshacer.</p>' : '<p>Tu partida actual se guarda sola en cada turno. Usa las ranuras locales o guarda un archivo <b>.json</b> en tu nube (Drive, OneDrive, iCloud…).</p>'}
 ${msg ? `<p class="res ${cls || ''}" style="margin-bottom:10px">${msg}</p>` : ''}
 <div class="slots">${slots}</div>
 <h3 style="margin-top:4px">Archivo JSON (copia en la nube)</h3>
 <p class="note" style="margin:0 0 8px">Descarga tu partida como archivo <code>.json</code> para guardarla en Google Drive, OneDrive, iCloud o llevarla a otro dispositivo, y cárgala de nuevo cuando quieras.</p>
 <div class="btns" style="margin-bottom:12px">${G && !iron ? '<button class="pri" data-sjson>Descargar .json</button>' : ''}<button data-sfile>Cargar archivo .json</button><input type="file" id="savefile" accept=".json,application/json,.txt" hidden></div>
 <h3 style="margin-top:4px">Texto rápido (portapapeles)</h3>
 <textarea class="savetx" id="savetx" placeholder="${iron ? 'Pega aquí un código IV2: o JSON para importar otra partida (exportación desactivada en Modo hierro).' : 'Pulsa «Generar texto» para exportar la partida actual, o pega aquí un código IV2: o JSON para importarlo.'}" spellcheck="false"></textarea>
 <div class="btns">${G && !iron ? '<button data-sexp>Generar y copiar texto</button>' : ''}<button data-simp>Importar texto</button><button data-close>Cerrar</button></div>`;
  $('#savec').hidden = false;
}
$('#savec').addEventListener('click', e => {
  const c = e.target.closest('[data-close]');
  if (c) {
    $('#savec').hidden = true;
    return;
  }
  const sv = e.target.closest('[data-ssave]');
  if (sv) {
    const i = +sv.dataset.ssave;
    if (saveSlot(i)) openSaves(`Partida guardada en la ranura ${i}.`, 'good');
    else openSaves('No se pudo guardar (almacenamiento lleno).', 'bad');
    return;
  }
  const ld = e.target.closest('[data-sload]');
  if (ld) {
    const g = loadSlot(+ld.dataset.sload);
    if (g) applyLoaded(g);
    else openSaves('No se pudo cargar esa ranura.', 'bad');
    return;
  }
  const dl = e.target.closest('[data-sdel]');
  if (dl) {
    const i = +dl.dataset.sdel;
    delSlot(i);
    openSaves(`Ranura ${i} borrada.`);
    return;
  }
  if (e.target.closest('[data-sjson]')) {
    const json = exportJson();
    if (!json) return;
    const seed = ((G.opt && G.opt.seed) || 'GAL').replace(/[^A-Za-z0-9_-]/g, '');
    const fname = `imperios-vacio-T${G.turn}-${seed}.json`;
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' }),
      url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    openSaves(`Archivo ${fname} descargado: ya puedes subirlo a tu nube.`, 'good');
    return;
  }
  if (e.target.closest('[data-sfile]')) {
    const fi = $('#savefile');
    if (fi) {
      fi.value = '';
      fi.click();
    }
    return;
  }
  if (e.target.closest('[data-sexp]')) {
    const txt = exportSave(),
      ta = $('#savetx');
    ta.value = txt;
    ta.focus();
    ta.select();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
    const note = $('#saveb .res');
    if (note) {
      note.className = 'res good';
      note.textContent = 'Texto generado y copiado al portapapeles.';
    } else {
      const p = document.createElement('p');
      p.className = 'res good';
      p.style.marginBottom = '10px';
      p.textContent = 'Texto generado y copiado al portapapeles.';
      $('#saveb .slots').before(p);
    }
    return;
  }
  if (e.target.closest('[data-simp]')) {
    const g = importSave($('#savetx').value);
    if (g) applyLoaded(g);
    else openSaves('El texto no corresponde a una partida válida.', 'bad');
  }
});
$('#savec').addEventListener('change', e => {
  if (e.target.id !== 'savefile') return;
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    const g = importSave(rd.result);
    if (g) applyLoaded(g);
    else openSaves('El archivo seleccionado no es una partida válida de Imperios del Vacío.', 'bad');
  };
  rd.onerror = () => openSaves('No se pudo leer el archivo seleccionado.', 'bad');
  rd.readAsText(f);
});
$('#endb').onclick = () => {
  if (G) nextTurn();
};
