// Lo que comparten las pruebas: leer el código de src/ y abrir el navegador.
const fs = require('fs'),
  path = require('path'),
  SRC = path.join(__dirname, '..', 'src');
const orden = Object.values(JSON.parse(fs.readFileSync(path.join(SRC, 'orden.json'), 'utf8'))).flat();
const lee = f => fs.readFileSync(path.join(SRC, f), 'utf8');
// src('deudas.js') da un archivo; src('logic') o src('meta'), todos los de esa carpeta en su orden
const src = f =>
  f.endsWith('.js')
    ? lee(f)
    : orden
        .filter(x => x.startsWith(f + '/'))
        .map(lee)
        .join('\n');
// Edge ya instalado o, con CANAL=chrome, Chrome
const abre = async (opciones = {}) => {
  const b = await require('playwright-core').chromium.launch({ channel: process.env.CANAL || 'msedge', ...opciones });
  // los servidores de GitHub no tienen tarjeta gráfica: allí cualquier clic puede tardar más de los 30 s normales
  if (process.env.CI)
    for (const k of ['newPage', 'newContext']) {
      const f = b[k].bind(b);
      b[k] = async o => {
        const p = await f(o);
        p.setDefaultTimeout(120000);
        return p;
      };
    }
  return b;
};
// cambia un trozo del código antes de ejecutarlo; falla si ya no está. «de» es una expresión regular o un texto cuyos espacios dan igual
const cambia = (codigo, de, a) => {
  const partes = typeof de === 'string' && de.match(/[\wáéíóúñ$]+|[^\s\w]/g).map(x => x.replace(/[$()*+.?[\\\]^{|}]/g, '\\$&'));
  const rx = partes ? new RegExp(partes.join('\\s*')) : de;
  if (!rx.test(codigo)) throw new Error('El código ya no contiene: ' + de);
  return codigo.replace(rx, () => a);
};
// recarga la página y pulsa «Continuar». Con el equipo cargado, el navegador puede recargar antes de escribir el guardado: se repone
const continua = async p => {
  const K = 'imperios-vacio-v2',
    t = await p.evaluate(k => localStorage.getItem(k), K);
  if (!t) throw new Error('No hay partida guardada');
  for (let i = 0; ; i++) {
    await p.reload();
    if (await p.locator('#tcont').isVisible()) break;
    if (i > 2) throw new Error('La partida guardada no se carga');
    console.log('  · guardado sin escribir al recargar, se repone');
    await p.evaluate(([k, t]) => localStorage.setItem(k, t), [K, t]);
    await p.waitForTimeout(1500);
  }
  await p.click('#tcont');
};
module.exports = { src, abre, orden, cambia, continua };
