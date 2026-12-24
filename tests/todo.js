// Pasa todas las pruebas en varios grupos a la vez.
// node todo.js            todas, en 4 grupos simultáneos
// node todo.js 2/4        solo el segundo de cuatro grupos (así las reparte GitHub)
// node todo.js guerra     solo las que llevan «guerra» en el nombre
// Una prueba nueva se añade a LISTA con lo que tarda en segundos: sirve para equilibrar los grupos.
const { spawn } = require('child_process'),
  CI = !!process.env.CI;
const LISTA = [
  // [segundos, orden, opciones]   pc: solo en un ordenador; env: variables de entorno
  [184, 'federaciones-ui.js'],
  [181, 'flotas-ui.js'],
  [132, 'precursores-ui.js'],
  [132, 'mundos-ui.js'],
  [107, 'victorias.js'],
  [98, 'situaciones-ui.js'],
  [90, 'poblaciones-ui.js'],
  [89, 'deudas-ui.js'],
  [80, 'ciencia-ui.js'],
  [79, 'paneles-ui.js'],
  [70, 'portada.js'],
  [61, 'conquista.js 12', { pc: 1, env: { HILOS: '3' } }],
  [60, 'gobierno-ui.js'],
  [51, 'companias-ui.js'],
  [50, 'lideres-ui.js'],
  [48, 'desembarco-ui.js'],
  [47, 'guerra-ui.js'],
  [45, 'jugar.js 50'],
  [20, 'jugar.js 15 {} "" movil'],
  [34, 'idiomas-paneles.js fr 60', { pc: 1 }],
  [33, 'idiomas-paneles.js en 80', { pc: 1 }],
  [33, 'batalla3d.js', CI ? { env: { SOLO: 'reglas' } } : {}],
  [40, 'idiomas.js en pt fr de'],
  [30, 'plantillas.js'],
  [30, 'megaproyectos-ui.js'],
  [28, 'vasallos.js'],
  [25, 'mundos.js'],
  [24, 'sucesos.js'],
  [24, 'sucesos-ui.js'],
  [20, 'textos-sucesos.js'],
  [20, 'invasion.js'],
  [19, 'deudas.js'],
  [19, 'companias.js'],
  [13, 'situaciones.js'],
  [12, 'federaciones.js'],
  [8, 'mapa.js'],
  [8, 'guardados.js'],
  [7, 'imperio-propio.js'],
  [7, 'desembarco.js'],
  [5, 'guerra.js'],
  [5, 'cache.js'],
  [3, 'precursores.js'],
  [3, 'megaproyectos.js'],
  [2, 'legendarios.js'],
  [1, 'lideres.js'],
  [1, 'flotas.js'],
  [1, 'regimenes.js'],
  [1, 'poblaciones.js'],
  [1, 'gobierno.js'],
  [1, 'especies.js'],
  [1, 'ciencia.js'],
];
const reparte = n => {
  const g = Array.from({ length: n }, () => ({ t: 0, l: [] }));
  for (const p of LISTA.filter(p => !(CI && p[2]?.pc)).sort((a, b) => b[0] - a[0])) {
    const m = g.reduce((a, b) => (b.t < a.t ? b : a));
    m.t += p[0];
    m.l.push(p);
  }
  return g.map(x => x.l);
};
const corre = ([, orden, { env } = {}]) =>
  new Promise(ok => {
    const t = Date.now(),
      p = spawn(
        process.execPath,
        orden.split(' ').map(a => (a === '""' ? '' : a)),
        { cwd: __dirname, env: { ...process.env, ...env } },
      );
    let s = '',
      tarde = false;
    const tope = setTimeout(
      () => {
        tarde = true;
        p.kill();
      },
      CI ? 9e5 : 3e5,
    );
    for (const c of [p.stdout, p.stderr]) c.on('data', d => (s += d));
    p.on('close', r => {
      clearTimeout(tope);
      const bien = r === 0 && !tarde,
        fin = s.trim().split('\n').slice(-25).join('\n') + (tarde ? '\nSe pasó de tiempo.' : '');
      console.log(`${bien ? 'bien ' : 'FALLA'} ${String(Math.round((Date.now() - t) / 1000)).padStart(4)} s  ${orden}`);
      if (!bien) console.log(CI ? `::error title=Falló ${orden}::${fin.replace(/%/g, '%25').replace(/\r?\n/g, '%0A')}` : fin);
      ok(bien ? null : orden);
    });
  });
(async () => {
  const q = process.argv[2] || '',
    m = /^(\d+)\/(\d+)$/.exec(q),
    grupos = m ? [reparte(+m[2])[m[1] - 1]] : q ? [LISTA.filter(p => p[1].includes(q))] : reparte(4),
    mal = [];
  let n = 0;
  await Promise.all(
    grupos.map(async g => {
      for (const p of g) {
        n++;
        const r = await corre(p);
        if (r) mal.push(r);
      }
    }),
  );
  console.log(mal.length ? `\n${mal.length} de ${n} fallan: ${mal.join(', ')}` : `\n${n} pruebas correctas.`);
  process.exitCode = mal.length || !n ? 1 : 0;
})();
