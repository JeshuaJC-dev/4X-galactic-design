# Guía para agentes de IA

Lee esto antes de tocar el código.

## Estructura

| Archivo | Contenido |
|---|---|
| `src/shell.html` | HTML, CSS y ventanas emergentes. Tiene los marcadores `/*LOGIC*/`, `/*META*/` y `/*UI*/` donde se insertan los scripts. |
| `src/logic.js` | Datos y reglas: especies (`RACES`), ciencia (`TECH`), naves (`T`), costes (`COST`), generación de galaxia (`newGame`), economía (`econ`), movimiento (`move`), combate (`battle`), IA (`ai`), fin de turno (`endTurn`), guardado (`save`/`loadGame`). |
| `src/meta.js` | Diplomacia (`PERS`, `hostile`, `diplo`, `declare`, `makePeace`), sucesos con decisiones (`EV`, `ANOMK`, `EMPK`, `arrive`, `empireEvent`) y objetivos (`MIS`, `fillMissions`, `checkMissions`). |
| `src/ui.js` | Interfaz: barra superior, lista lateral, panel contextual, avisos, notificaciones, menú contextual, mapa en canvas, minimapa, atajos de teclado. |
| `build.py` | Concatena todo en `index.html`. Ejecútalo tras cada cambio. |

El número de rivales es variable (1–5): recorre siempre `G.f` o usa `rivals()`, nunca supongas 3.

Los tres scripts comparten un mismo bloque `{ ... }`, así que se ven entre sí. El orden es logic → meta → ui.

## Estado del juego

Todo vive en el objeto global `G` (se guarda entero en `localStorage` con la clave `imperios-vacio-v2`):

- `G.planets[]`: `{id,name,x,y,temp,size,owner,pop,mines,fac,labs,def,yard,tax,ore,fuel,dOre,dFuel,built}`. `owner` es -1 si está libre; 0 es el jugador.
- `G.ships[]`: `{id,owner,type,x,y,at,dest,hp,mhp,fuel,cargo:{pop,ore},name,cap,hold}`.
- `G.f[]`: facciones `{id,race,cr,alive,tech:{prop,arm,def,ind,bio},res,rp}`. La 0 es el jugador.
- `G.opt`: opciones de partida `{size:'s'|'m'|'l',shape,rivals,diff,seed}`. `G.W`, `G.H`: tamaño del mapa (las variables globales `W` y `H` se copian de aquí al cargar).
- `G.dip[1..n]`: relación del jugador con cada IA `{met,state:'paz'|'war',op,trade,since,truce,fear,ask}`.
- `G.opt.vic` (formas de ganar activas) y `G.opt.limit` (turno final de la victoria por puntos). `G.vic.dip`: turnos seguidos cumpliendo la victoria diplomática. `G.f[i].gate`: Puerta Estelar en construcción `{p,left}`. `G.end`: `{k,o,t}` con el tipo de final, el ganador y el turno. Las reglas de victoria están en `meta.js` (`VIC`, `score`, `checkVictory`).
- `G.hist`: historial por turno `{t:[turnos], d:[por imperio {sc,pl,pop,fl,sci}]}` (`null` cuando el imperio ya no existe); lo rellena `record()` al final de cada turno. `G.moments[]`: momentos clave `{t,m,c}` para la pantalla final; añádelos con `moment(texto,'g'|'r')`.
- `G.known`, `G.visited`, `G.events[]` (cola de sucesos), `G.missions[]`, `G.stats`, `G.log[]`.

Si cambias la forma de `G`, mantén la compatibilidad con partidas guardadas (mira `initMeta()`), o cambia la clave de guardado.

## Reglas de la casa

- Un solo archivo final, sin dependencias externas salvo Google Fonts. Las imágenes deben ir dentro del proyecto (no se pueden cargar de otras webs).
- Todo el texto del juego está en español.
- El juego es original: no copies nombres, arte ni mecánicas exclusivas de otros juegos.
- Prueba en escritorio y en móvil (el diseño cambia por debajo de 760 px).

## Ideas pendientes

- `ROADMAP.md`: hoja de ruta completa con prioridades y esfuerzo estimado. Marca con `[x]` lo que termines.
- `ASSETS.md`: lista de imágenes a crear, con tamaños, formato y nombres de archivo. Las imágenes van en `assets/`.

## Cómo probar

Tras `python3 build.py`, abre `index.html`. Para una prueba rápida, juega 50–100 turnos pulsando Intro y resolviendo los sucesos; no debe salir ningún error en la consola del navegador.

Pruebas automáticas con Playwright (usan Edge o, con `CANAL=chrome`, Chrome ya instalados):

```
cd tests && npm install
node jugar.js 200 '{"size":"l","rivals":5}'   # partida automática; falla si hay errores en la consola
node victorias.js                                # comprueba cada forma de ganar y de perder
node equilibrio.js 1200 '{"size":"m","rivals":5}' # partidas IA contra IA sin navegador: victorias por especie y por posición inicial
```

Si tocas especies (`RACES`), economía, ciencia o la generación de la galaxia (`placeHomes`, `FAIRGOOD`), vuelve a pasar `equilibrio.js`: con 1.200 partidas el margen de ruido es de ±1–2 puntos.

Los textos con un imperio como sujeto deben concordar: usa `empA(o)` (con artículo), `vb(o,'singular','plural')` y `ag(o)` para el género (los Clanes Tharn son plural y el Gremio Solano, masculino).
