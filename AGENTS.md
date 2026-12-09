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

Los tres scripts comparten un mismo bloque `{ ... }`, así que se ven entre sí. El orden es logic → meta → ui.

## Estado del juego

Todo vive en el objeto global `G` (se guarda entero en `localStorage` con la clave `imperios-vacio-v2`):

- `G.planets[]`: `{id,name,x,y,temp,size,owner,pop,mines,fac,labs,def,yard,tax,ore,fuel,dOre,dFuel,built}`. `owner` es -1 si está libre; 0 es el jugador.
- `G.ships[]`: `{id,owner,type,x,y,at,dest,hp,mhp,fuel,cargo:{pop,ore},name,cap,hold}`.
- `G.f[]`: facciones `{id,race,cr,alive,tech:{prop,arm,def,ind,bio},res,rp}`. La 0 es el jugador.
- `G.dip[1..3]`: relación del jugador con cada IA `{met,state:'paz'|'war',op,trade,since,truce,fear,ask}`.
- `G.known`, `G.visited`, `G.events[]` (cola de sucesos), `G.missions[]`, `G.stats`, `G.log[]`.

Si cambias la forma de `G`, mantén la compatibilidad con partidas guardadas (mira `initMeta()`), o cambia la clave de guardado.

## Reglas de la casa

- Un solo archivo final, sin dependencias externas salvo Google Fonts. Las imágenes deben ir dentro del proyecto (no se pueden cargar de otras webs).
- Todo el texto del juego está en español.
- El juego es original: no copies nombres, arte ni mecánicas exclusivas de otros juegos.
- Prueba en escritorio y en móvil (el diseño cambia por debajo de 760 px).

## Ideas pendientes

Ver la hoja de ruta en el historial de la conversación original: imágenes propias (planetas, naves, especies, sucesos), más victorias (científica, económica, por puntos), opciones de partida, tipos de planeta, nebulosas y agujeros de gusano, piratas y una crisis final, diseñador de naves, combate visible, sonido, pantalla final con gráficas, logros.
