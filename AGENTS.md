# Guía para agentes de IA

Lee esto antes de tocar el código.

## Estructura

| Archivo | Contenido |
|---|---|
| `src/shell.html` | HTML, CSS y ventanas emergentes. Tiene los marcadores `/*ART*/`, `/*LOGIC*/`, `/*META*/` y `/*UI*/` donde se insertan las imágenes y los scripts. |
| `src/logic.js` | Datos y reglas: especies (`RACES`), tipos/rasgos/especializaciones de planeta (`PTYPES`, `PFEATS`, `SPECS`), doctrinas y ascensión (`DOCTRINES`, `ASCENSIONS`), ciencia (`TECH`), naves (`T`), costes (`COST`), generación de galaxia y rutas (`newGame`, `genLanes`, `findPath`), economía (`econ`), movimiento (`move`), combate (`battle`), IA (`ai`), fin de turno (`endTurn`), guardado (`save`/`loadGame`). |
| `src/meta.js` | Diplomacia (`PERS`, `hostile`, `diplo`, `declare`, `makePeace`), Consejo Galáctico (`LAWS`, `dipWeight`, `stepCouncil`), sucesos con decisiones (`EV`, `ANOMK`, `EMPK`, `arrive`, `empireEvent`) y objetivos (`MIS`, `fillMissions`, `checkMissions`). |
| `src/ui.js` | Interfaz: barra superior, lista lateral, panel contextual, avisos, notificaciones, menú contextual, mapa en canvas, minimapa, atajos de teclado. |
| `manifest.webmanifest`, `sw.js`, `iconos/` | Web instalable: solo se cargan cuando el juego se sirve por http(s) y no en localhost. Si cambias qué archivos hay, sube la versión de `CACHE` en `sw.js`. `.github/workflows/pages.yml` publica en GitHub Pages. |
| `build.py` | Incrusta `assets/*.webp` (o `.png`) en `ART` y concatena `src/` en `index.html`. Ejecútalo tras cada cambio. Usa `node tests/optimizar-assets.js` tras añadir nuevos PNG en `assets/`. |

El número de rivales es variable (1–5): recorre siempre `G.f` o usa `rivals()`, nunca supongas 3.

Los tres scripts comparten un mismo bloque `{ ... }`, así que se ven entre sí. El orden es logic → meta → ui.

## Estado del juego

Todo vive en el objeto global `G` (se guarda entero en `localStorage` con la clave `imperios-vacio-v2`):

- `G.sys[]`: estrellas `{id,name,x,y,cls,pl:[ids],wa}`. `cls` es la clase de `STARS` (decide la temperatura de sus órbitas), `pl` sus cuerpos y `wa` el ángulo de su agujero de gusano. El interior de cada sistema está dentro del propio mapa: los planetas orbitan a `ORB0 + orb·ORBD` unidades de su estrella y los puntos de salto están a `RJ`. `G.lanes` y `G.worms` unen **sistemas**, no planetas. Las partidas anteriores se convierten con `convertSys()` (un sistema por planeta).
- `G.planets[]`: `{id,name,sys,orb,x,y,temp,size,ptype,feats,spec,terra,exc,excDone,mega,megaDone,queue,lastShip,owner,pop,mines,fac,labs,def,yard,tax,ore,fuel,dOre,dFuel,built}`. `owner` es -1 si está libre; 0 es el jugador. `ptype` es el tipo de planeta (`PTYPES`), `feats` sus rasgos (`PFEATS`), `spec` su especialización (`SPECS` o `null`), `terra` si está terraformando, `exc`/`excDone` las excavaciones arqueológicas, `mega`/`megaDone` los megaproyectos (`MEGAS`) y `queue`/`lastShip` la cola del astillero (`built` es contador de naves botadas este turno).
- `G.ships[]`: `{id,owner,type,lv:{fis,ing},x,y,at,sys,hop,hf,dest,goal,hp,mhp,fuel,cargo:{pop,ore},name,cap,hold,auto}`. `lv` guarda los niveles tecnológicos con los que se construyó o modernizó la nave (`shSt(s)`), `goal` el destino final en navegación por rutas estelares y `auto` activa la exploración automática en exploradores.
- `G.f[]`: facciones `{id,race,cr,alive,tech:{fis,ing,bio},res,rp,coh,doc,asc,edicts,relics,loadout}`. La 0 es el jugador. `tech` tiene 3 ramas (`fis` Física, `ing` Ingeniería, `bio` Sociedad) hasta `MAXL = 8` (24 niveles). `coh` es la Cohesión acumulada, `doc[]` los rasgos de Doctrina adoptados, `asc` la Senda de Ascensión, `edicts[]` los Edictos activos (`EDICTS`), `relics[]` las Reliquias (`RELICS`) y `loadout` la doctrina táctica `{w,d}` (`LOAD_W`/`LOAD_D`).
- `G.opt`: opciones de partida `{size:'s'|'m'|'l',shape,lanes:'libre'|'rutas',crisis:'on'|'off',rivals,diff,seed}`. `G.W`, `G.H`: tamaño del mapa (las variables globales `W` y `H` se copian de aquí al cargar). `G.lanes[]` guarda aristas `[a,b]` de hipervías entre sistemas (cuando `lanes==='rutas'`), `G.nebs[]` nebulosas `{x,y,r}` y `G.worms[]` pares `[a,b]` de sistemas unidos por agujeros de gusano.
- `G.dip[1..n]`: relación del jugador con cada IA `{met,state:'paz'|'war',op,trade,since,truce,fear,ask}`. `G.aidip['a-b']`: diplomacia entre IAs (`paz`|`war`|`ali`). `G.council`: estado del Consejo Galáctico `{founded,laws[],vote,next}`.
- `G.pirates`: estado de los piratas (`owner = -2`, base destruible `pbase` y corsarios `pir`). Los monstruos espaciales usan `owner = -3` (`mon`). `G.crisis`: Crisis Galáctica (`owner = -4`, `cri_q` Nexo y `cri_s` Vanguardias, `{active,defeated,k,p,nextWave}`). `G.chains`: cadena de sucesos activa (`prec`|`merc`|`eco`) y completadas.
- `G.opt.vic` (formas de ganar activas) y `G.opt.limit` (turno final de la victoria por puntos). `G.vic.dip`: turnos seguidos cumpliendo la victoria diplomática. `G.f[i].gate`: Puerta Estelar en construcción `{p,left}`. `G.end`: `{k,o,t}` con el tipo de final, el ganador y el turno. Las reglas de victoria están en `meta.js` (`VIC`, `score`, `checkVictory`).
- `G.hist`: historial por turno `{t:[turnos], d:[por imperio {sc,pl,pop,fl,sci}]}` (`null` cuando el imperio ya no existe); lo rellena `record()` al final de cada turno. `G.moments[]`: momentos clave `{t,m,c}` para la pantalla final; añádelos con `moment(texto,'g'|'r')`.
- `G.known`, `G.visited`, `G.events[]` (cola de sucesos), `G.battles[]` (últimos 25 informes de batalla), `G.missions[]`, `G.stats`, `G.log[]`.

- Flotas y combate: cada nave puede tener `post` (`agr`|`def`|`eva`|`ase`, ver `POSTS`), `xp` (rango con `rankOf(s)`: novata, veterana, élite) y `adm` `{n,t,v}` (almirante, ver `ADMT`). Los planetas guardan `trw` (último aviso de tropas) y `sgOn` (turno en que empezó el asedio). Para ocupar un planeta poblado hacen falta `troopsNeed(p)` transportes (`tro`) en órbita; `besieged(p)` dice si está bajo asedio. La IA guarda su plan de ataque en `G.f[i].war` `{tg,rally,t}`.
- Superficie de los planetas: `p.bio` (clave de `BIOS` o `null`), `p.bioSt` (`nat`|`est`|`con`|`apr`), `p.bioT` (turnos de estudio), `p.obs[]` (claves de `OBST`), `p.clr` `{k,left}` (obstáculo que se está despejando), `p.errT` (turno hasta el que dura el castigo por erradicar) y `p.tcut` (ruta comercial cortada el turno anterior). Se generan en `genSurface` con su propia semilla y `initMeta()` los crea en partidas antiguas.
- Estaciones orbitales: son naves de tipo `est` con `T.est.fixed`, nivel `s.slv` (1–3) y módulos `s.mods[]` (`STAMOD`). Usa `isSta(s)` para excluirlas de lo que mueve naves; `staAt(p)` da la estación de un planeta. Una estación en un sistema libre lo reclama (`unload` impide colonizarlo a otros).
- Movimiento por sistemas (`logic.js`): `s.dest` es siempre el planeta final (y `s.goal` igual). `advance(s)` mueve la nave dentro del sistema a `spd·SLK` hasta el punto de salto (`jumpPt(a,b)`), cruza el hiperespacio a `spd` (entonces `s.sys` es `null`, `s.hop` el sistema al que va y `s.hf` del que sale) y sigue en el siguiente. `shSys(s)` da su sistema. `sysRoute(a,b,o)` calcula la ruta entre sistemas respetando fronteras; `findPath` solo devuelve `[destino]` o `null` y `canReach(s,pid)` dice si una nave puede llegar. Al entrar en un sistema de paso con naves armadas hostiles en órbita, `enterSys` la desvía a combatir allí. `simTrip` simula el viaje sin efectos (turnos y trazado; la interfaz lo guarda en `routeOf`) y `MPATH` guarda el trayecto del último turno para la animación.
- Fronteras: `sysOwnS(sid)` (dueño del planeta más poblado o, sin colonias, de la estación) y `canEnterS`/`canTransitS`. Si cambias dueños de planetas fuera de `endTurn`, haz `OWNV++` para invalidar la caché.
- Vista de mapa (`ui.js`): dos mapas separados. `SYSM` es el sistema abierto (`null` = galaxia, zoom máximo `ZGAL`); `openSys(sid)` abre su mapa propio (zoom ajustado con `sysFit()`·`sysZ`, cámara limitada por `clampSys`) y `leaveSys()` vuelve a la galaxia. Se entra con clic en la estrella, acercando la rueda sobre ella o desde un punto de salto, y se sale con «Vista galáctica», `Esc` o alejando. `center(o)` abre el sistema del objeto si ya estás dentro de uno. En el sistema se dibuja `drawSysIn`, sus planetas y sus naves (`inSysV`); en la galaxia, `drawGal`. `hit` devuelve también `{k:'sys'}` y `{k:'jp'}` (punto de salto). Tras crear o cargar una partida llama a `startCam(home())`.
- Grupos de flota: `s.grp` agrupa en el mapa las naves que recibieron la misma orden (`orderMove` asigna un número nuevo de `G.gid`); naves sin `grp` forman la guarnición del planeta. El botón «Unir flotas» de la órbita (`mergeorb`) las junta.
- Mercado: panel propio (`view==='mkt'`, tecla M, `marketHTML`). `G.market.h` `{o,c}` guarda los últimos 40 precios de mineral y cristal (`stepMarket`); `MKT_MAX` limita la compra o venta máxima por operación.
- Importación: `buyOre(p,n)` compra mineral (`ORE_P` por unidad) en un planeta propio; la IA la usa cuando le sobra dinero.
- Suministro y mantenimiento (no hay combustible): `supplied(s)` dice si una nave está abastecida (cerca de un planeta o estación propia, radio `supR(o)`, o en órbita de un gigante gaseoso); fuera pierde un 5 % de casco por turno hasta el 25 % y `s.oos` marca que ya se avisó. `upkOf(s)` y `upkeep(o)` dan el mantenimiento por turno que cobra `endTurn`. Los campos `fuel`/`dFuel` de planetas y naves de partidas antiguas se ignoran.
- Puntuación (`meta.js`): `baseScore(o)` suma planetas, población, ciencia, flota, economía (`f.trd` guarda el comercio del último turno), reliquias, amenazas abatidas (`f.thr`) y objetivos; `score(o)` añade el 10 % de sus socios (`partnersOf(o)`). `G.endless` indica que el jugador siguió jugando tras ganar: `checkVictory` ya solo comprueba la derrota.
- Red comercial: `tradeNet(o)` devuelve `{routes,hubs,tot,mult,cut}` (se guarda en caché por turno) y `endTurn` suma `tot` a los créditos.
- `G.opt.weekly` es la semana del desafío semanal (`2026-S50`) y `G.weeklyRec` marca que ya se guardó su puntuación.
- Fuera de `G`, en `localStorage`: `imperios-vacio-logros` (logros desbloqueados, `ACH`), `imperios-vacio-semanal` (récord del desafío de la semana, `WEEKLY`) e `imperios-vacio-tutorial` (tutorial visto, `TUTO`).

- UI: el panel del planeta propio tiene pestañas (`plTab`: `res`, `edi`, `ast`, `mas`; botones `data-ptab`). Los `title` de cualquier botón se muestran con el tooltip propio `#tt` (al final de `ui.js`); un elemento con `data-tt="cr|sci|ore|pop|fleet|coh|score"` muestra un desglose calculado al pasar el ratón. `f.rq[]` es la cola de investigación (la siguiente rama arranca sola al terminar la actual).

- Tutorial: botón «Tutorial» del menú → `newTutorial()` (`logic.js`) genera una galaxia fija (`G.opt.tuto`, `G.tuto={target,gas,rich}`) sin piratas, crisis, eventos ni IA, que se guarda en `imperios-vacio-v2-tuto` (la partida real no se toca; `leaveTutorial()` la recarga). Los pasos están en `TUTO` (`ui.js`); un paso con `tab:` abre esa pestaña del planeta.
- Transferencia: `unload(s,p,np,no)` descarga parcial (una colonia nueva exige `COL_MIN` colonos) y `setCargo(s,p,k,to)` ajusta la carga en un planeta propio. La interfaz (`xferHTML`) guarda los deslizadores en `XF[nave]`.
- Cristal (`cry`): mineral estratégico global del imperio (`f.cry`). Vetas en `p.dCry` (los mundos natales 600, ~28 % del resto, gigantes gaseosos 1.500). Las minas extraen `CRY_MINE` (5 %) de su producción en cristal; el módulo de estación `col` (Colector, solo en gigantes gaseosos) da `CRY_COL`/turno. Lo piden cruceros, destructores, acorazados y las estaciones de nivel 3 (campo `cry` en el coste; `canAfford`, `pay` y `buildShip` ya lo descuentan). `buyCry(o,n)` lo importa a `CRY_P` cr. Se genera con su propia semilla (`seed|cristal`) para no cambiar la galaxia de cada semilla.
- Especies: toda especie salvo los Humanos (`lvl:1`, «sencilla») tiene al menos una debilidad en `b`; `traits(r)` pinta buffs en verde y debuffs en rojo.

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

Las especies (`RACES`) se identifican por su posición: añade las nuevas siempre al final para no romper partidas guardadas, con su artículo en la lista `art`, su líder en `meta.js` y su emblema en `emblem()`. Rasgos disponibles en `b`: `tax`, `atk`, `sci`, `grow`, `mine`, `spd`, `scan`, `hp` (casco), `def` (defensas planetarias), `pop` (población máxima), `fac` (fábricas), `ship` (coste de naves, menos de 1 abarata), `trade` (comercio) y `stab` (puntos de estabilidad, se suma).
