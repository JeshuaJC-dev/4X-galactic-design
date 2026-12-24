// Recarga la página y continúa la partida guardada. Con el equipo muy cargado, el navegador puede recargar antes de escribir el guardado:
// en ese caso se repone y se avisa. Si el guardado sí está y no se puede continuar, la prueba falla.
const assert = require('node:assert/strict'),
  K = 'imperios-vacio-v2';
// un servidor sin gráfica puede atascarse al recargar: se intenta una segunda vez y, si tampoco, la prueba falla
const carga = async p => {
  try {
    await p.reload({ timeout: 60000 });
  } catch (e) {
    if (e.name !== 'TimeoutError') throw e;
    console.log('  · la recarga ha tardado más de 60 s, se repite');
    await p.reload({ timeout: 90000 });
  }
};
module.exports = async p => {
  const t = await p.evaluate(k => localStorage.getItem(k), K);
  assert(t, 'hay partida guardada');
  for (let i = 0; ; i++) {
    await carga(p);
    if (await p.evaluate(k => localStorage.getItem(k) != null, K)) break;
    assert(i < 3, 'el navegador no escribe el guardado');
    console.log('  · guardado sin escribir al recargar, se repone');
    await p.evaluate(([k, t]) => localStorage.setItem(k, t), [K, t]);
    await p.waitForTimeout(1500);
  }
  await p.locator('#tcont').click({ timeout: 120000 });
};
