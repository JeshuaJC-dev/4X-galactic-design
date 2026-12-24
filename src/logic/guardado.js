const SLOTK = i => 'imperios-vacio-slot-' + i;
// Se admiten partidas antiguas que aún no tienen sistemas ni campos opcionales.
function validSave(d) {
  if (!d || !Array.isArray(d.planets) || !d.planets.length || !Array.isArray(d.ships) || !Array.isArray(d.f) || !d.f.length) return false;
  const ids = new Set();
  if (
    !d.planets.every(
      (p, i) =>
        p &&
        p.id === i &&
        Number.isInteger(p.id) &&
        p.id >= 0 &&
        !ids.has(p.id) &&
        ids.add(p.id) &&
        Number.isFinite(p.x) &&
        Number.isFinite(p.y) &&
        Number.isInteger(p.owner) &&
        p.owner >= -1 &&
        p.owner < d.f.length,
    )
  )
    return false;
  if (
    !d.f.every(
      (f, i) =>
        f &&
        f.id === i &&
        f.tech &&
        ['fis', 'ing', 'bio'].every(k => Number.isFinite(f.tech[k]) || Number.isFinite(f.tech.arm) || Number.isFinite(f.tech.prop)) &&
        Number.isFinite(f.cr),
    )
  )
    return false;
  if (d.sys != null) {
    if (
      !Array.isArray(d.sys) ||
      !d.sys.every((q, i) => q && q.id === i && Array.isArray(q.pl) && q.pl.every(id => Number.isInteger(id) && !!d.planets[id]))
    )
      return false;
    if (!d.planets.every(p => Number.isInteger(p.sys) && !!d.sys[p.sys])) return false;
    for (const edges of [d.lanes, d.worms])
      if (
        edges != null &&
        (!Array.isArray(edges) ||
          !edges.every(e => Array.isArray(e) && e.length === 2 && e.every(id => Number.isInteger(id) && !!d.sys[id])))
      )
        return false;
  }
  return d.ships.every(
    v =>
      v &&
      Number.isInteger(v.owner) &&
      v.owner >= -5 &&
      v.owner < d.f.length &&
      Object.hasOwn(T, v.type) &&
      Number.isFinite(v.x) &&
      Number.isFinite(v.y) &&
      (v.at == null || (Number.isInteger(v.at) && !!d.planets[v.at])),
  );
}
const isTuto = () => !!(G && G.opt && G.opt.tuto);
let saveFailed = false;
const lastSavedJson = {};
function save() {
  if (!G) return false;
  const key = isTuto() ? KEY + '-tuto' : KEY;
  try {
    const json = JSON.stringify(G);
    // Otra pestaña puede haber cambiado el guardado desde la última escritura.
    const previous = localStorage.getItem(key),
      trusted = previous != null && previous === lastSavedJson[key];
    try {
      localStorage.setItem(key, json);
    } catch (e) {
      // Si falta espacio, conservar primero el guardado actual y reintentar sin la copia.
      if (!localStorage.getItem(key + '-backup')) throw e;
      localStorage.removeItem(key + '-backup');
      localStorage.setItem(key, json);
    }
    lastSavedJson[key] = json;
    // La copia anterior es opcional cuando el navegador no tiene espacio.
    if (previous && previous !== json) {
      try {
        if (trusted || validSave(JSON.parse(previous))) localStorage.setItem(key + '-backup', previous);
      } catch (e) {}
    }
    if (saveFailed) {
      saveFailed = false;
      if (typeof document !== 'undefined') document.getElementById('save-warning')?.remove();
    }
    return true;
  } catch (e) {
    saveFailed = true;
    if (typeof document !== 'undefined' && !document.getElementById('save-warning')) {
      const box = document.createElement('div');
      box.id = 'save-warning';
      box.setAttribute('role', 'alert');
      box.style.cssText =
        'position:fixed;bottom:12px;left:12px;right:12px;z-index:99999;background:#58252b;color:white;padding:12px;border:2px solid #ff8585;border-radius:8px;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap';
      const label = document.createElement('span');
      label.textContent = 'No se pudo guardar la partida. Descarga una copia JSON desde Partidas guardadas.';
      const button = document.createElement('button');
      button.textContent = 'Partidas guardadas';
      button.onclick = () => openSaves();
      box.append(label, button);
      document.body.appendChild(box);
    }
    return false;
  }
}
function loadGame() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (validSave(d)) return d;
    }
  } catch (e) {}
  try {
    const d = JSON.parse(localStorage.getItem(KEY + '-backup'));
    if (validSave(d)) return d;
  } catch (e) {}
  return null;
}
function slotInfo(i) {
  try {
    const raw = localStorage.getItem(SLOTK(i));
    if (!raw) return null;
    const w = JSON.parse(raw),
      g = w.g || w;
    if (!validSave(g)) return null;
    return { t: g.turn, race: g.f[0].race, pl: g.planets.filter(p => p.owner === 0).length, over: g.over, at: w.at || null };
  } catch (e) {
    return null;
  }
}
function saveSlot(i) {
  if (!G || isTuto()) return false;
  try {
    localStorage.setItem(SLOTK(i), JSON.stringify({ at: Date.now(), g: G }));
    return true;
  } catch (e) {
    return false;
  }
}
function loadSlot(i) {
  try {
    const raw = localStorage.getItem(SLOTK(i));
    if (!raw) return null;
    const w = JSON.parse(raw),
      g = w.g || w;
    return validSave(g) ? g : null;
  } catch (e) {
    return null;
  }
}
function delSlot(i) {
  try {
    localStorage.removeItem(SLOTK(i));
  } catch (e) {}
}
function exportJson() {
  if (!G) return '';
  return JSON.stringify({ juego: 'Imperios del Vacío', version: 2, fecha: new Date().toISOString(), estado: G });
}
function exportSave() {
  if (!G) return '';
  const bytes = new TextEncoder().encode(JSON.stringify(G));
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return 'IV2:' + btoa(bin);
}
function importSave(txt) {
  txt = String(txt || '').trim();
  if (!txt) return null;
  try {
    let j = txt;
    if (txt.startsWith('IV2:')) {
      const bin = atob(txt.slice(4)),
        u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      j = new TextDecoder().decode(u);
    }
    const raw = JSON.parse(j),
      d = raw && raw.estado ? raw.estado : raw;
    return validSave(d) ? d : null;
  } catch (e) {
    return null;
  }
}
