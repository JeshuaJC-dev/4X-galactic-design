// Lo que comparten las pruebas: leer el código de src/ y abrir el navegador.
const fs = require('fs'), path = require('path'), SRC = path.join(__dirname, '..', 'src');
const orden = Object.values(JSON.parse(fs.readFileSync(path.join(SRC, 'orden.json'), 'utf8'))).flat();
const lee = f => fs.readFileSync(path.join(SRC, f), 'utf8');
// src('deudas.js') da un archivo; src('logic') o src('meta'), todos los de esa carpeta en su orden
const src = f => f.endsWith('.js') ? lee(f) : orden.filter(x => x.startsWith(f + '/')).map(lee).join('\n');
// Edge ya instalado o, con CANAL=chrome, Chrome
const abre = async (opciones = {}) => {
  const b = await require('playwright-core').chromium.launch({ channel: process.env.CANAL || 'msedge', ...opciones });
  // los servidores de GitHub no tienen tarjeta gráfica: allí cualquier clic puede tardar más de los 30 s normales
  if (process.env.CI) for (const k of ['newPage', 'newContext']) { const f = b[k].bind(b); b[k] = async o => { const p = await f(o); p.setDefaultTimeout(120000); return p; }; }
  return b;
};
module.exports = { src, abre, orden };
