> [!info] Copia de `AGENTS.md`
> Esta nota se genera sola desde el proyecto. Edita el original, no esta copia.

## Coordinación entre agentes

Varios agentes (Claude, Codex, Antigravity) trabajan en este proyecto por turnos. Cada uno solo conoce lo que hizo él, así que `CAMBIOS-IA.md` y el grafo son la memoria compartida.

**Antes de tocar nada:**

1. Lee `CAMBIOS-IA.md` y revisa las entradas recientes de los demás agentes: qué cambiaron, qué dejaron pendiente y qué decisiones tomaron.
2. Contrasta esos cambios con `git status` y `git diff`. Si algo anotado no coincide con el código, o hay cambios sin anotar, dilo antes de seguir.
3. Para entender la estructura, consulta primero `graphify-out/GRAPH_REPORT.md` y `graphify-out/graph.json` antes de explorar archivos a mano.

**Al terminar cada tarea (siempre):**

1. Añade una entrada al principio del historial de `CAMBIOS-IA.md` con fecha, agente, cambios, archivos, pruebas y pendientes. Conserva el historial de los demás agentes.
2. Actualiza el grafo ejecutando `graphify update .` en la raíz del proyecto (no necesita LLM). Si el comando no está en el PATH, usa `C:\Users\Mpvin\AppData\Roaming\uv\tools\graphifyy\Scripts\python.exe -m graphify update .`. Si añadiste o cambiaste documentos o imágenes, pasa `/graphify . --update` desde tu asistente.
3. Si tocaste razas, eventos, reglas, `ROADMAP.md` o los `.md` del proyecto, regenera la guía de Obsidian con `node wiki/_generador/build-wiki.js` (la carpeta `wiki/` se genera sola: no la edites a mano).
4. Anota en la entrada que el grafo (y la guía, si la regeneraste) quedaron actualizados.

# Guía para agentes de IA

Lee esto antes de tocar el código.

## Estructura

| Archivo | Contenido |
|---|---|
| `src/shell.html` | HTML, CSS y ventanas emergentes. Tiene los marcadores `/*ART*/`, `/*LOGIC*/`, `/*META*/` y `/*UI*/` donde se insertan las imágenes y los scripts. |
| `src/logic.js` | Datos y reglas: especies (`RACES`), tipos/rasgos/especializaciones de planeta (`PTYPES`, `PFEATS`, `SPECS`), doctrinas y ascensión (`DOCTRINES`, `ASCENSIONS`), ciencia (`TECH`), naves (`T`), costes (`COST`), generación de galaxia y rutas (`newGame`, `genLanes`, `findPath`), economía (`econ`), movimiento (`move`), combate (`battle`), IA (`ai`), fin de turno (`endTurn`), guardado (`save`/`loadGame`). |
| `src/meta.js` | Diplomacia (`PERS`, `hostile`, `diplo`, `declare`, `makePeace`), Consejo Galáctico (`LAWS`, `dipWeight`, `stepCouncil`), sucesos con decisiones (`EV`, `ANOMK`, `EMPK`, `arrive`, `empireEvent`) y objetivos (`MIS`, `fillMissions`, `checkMissions`). |
| `src/i18n.js` | Idiomas (`LANGS`, `LANG`): diccionario `TRT` (una línea por texto: `español|inglés|portugués|francés|alemán`, con huecos `{0}`), `tr(texto)` y `startI18n()`, que traduce la interfaz al vuelo con un `MutationObserver`. `label`/`plate` del mapa pasan por `tr`. Lo que no esté en el diccionario sale en español; un elemento con `data-notr` no se traduce. |
| `src/parches.js` | Notas de parche (`PATCHES`, la más reciente primero, con el texto en los 5 idiomas). Se ven en el botón «Parches» del menú principal. |
| `src/ui-*.js` | Interfaz, concatenada en orden por build.py: barra superior, lista lateral, panel contextual, avisos, notificaciones, menú contextual, mapa en canvas, minimapa, atajos de teclado. |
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
- Solo hay dos formas de ganar: **conquista** (eliminar o vasallizar a todos los rivales, siempre activa) y **puntos** (mejor puntuación al llegar a `G.opt.limit`). `G.opt.vic` es siempre `{conq:true,score}` (normalízalo con `normVic`); `score:false` es «sin límite de turnos». Las victorias de dominio, ciencia (Puerta Estelar), diplomacia y economía se retiraron en la 0.9.3: `initMeta` limpia `f.gate` de guardados antiguos y devuelve sus créditos; `G.vic.dip` queda sin uso. `G.end`: `{k,o,t}` con el tipo de final, el ganador y el turno. Las reglas de victoria están en `meta.js` (`VIC`, `score`, `checkVictory`).
- `G.hist`: historial por turno `{t:[turnos], d:[por imperio {sc,pl,pop,fl,sci}]}` (`null` cuando el imperio ya no existe); lo rellena `record()` al final de cada turno. `G.moments[]`: momentos clave `{t,m,c}` para la pantalla final; añádelos con `moment(texto,'g'|'r')`.
- `G.known`, `G.visited`, `G.events[]` (cola de sucesos), `G.battles[]` (últimos 25 informes de batalla), `G.missions[]`, `G.stats`, `G.log[]`.

- Flotas y combate: cada nave puede tener `post` (`agr`|`def`|`eva`|`ase`, ver `POSTS`), `xp` (rango con `rankOf(s)`: novata, veterana, élite) y `adm` `{n,t,v}` (almirante, ver `ADMT`). Los planetas guardan `trw` (último aviso de tropas) y `sgOn` (turno en que empezó el asedio). `besieged(p)` dice si está bajo asedio.
- Invasión planetaria (`logic.js`, junto a `troopsNeed`): cada planeta poblado tiene una guarnición `p.gar` (máximo `garMax(p)`, se recupera un 10 %/turno y el asedio la bombardea). Para conquistar uno con 25k o más de población hay que dejarlo sin defensas orbitales ni naves de guerra propias y desembarcar transportes (`landTroops(p,o)`, cada uno aporta `armyStr(o)`); `landWhy(p,o)` dice qué lo impide. El combate terrestre vive en `p.gb` `{o,str,a0,d0,t,r}` y lo resuelve `stepGround()` cada turno (la guarnición pelea con la ventaja `GAR_FORT`) hasta que cae un bando; `conquerPlanet(p,w)` hace el cambio de dueño. La IA desembarca sola en `stepGround`; `reinforce(p)` suma tus transportes a la guarnición de un planeta propio. Las colonias de menos de 25k caen sin tropas al perder sus defensas. La IA guarda su plan de ataque en `G.f[i].war` `{tg,rally,t}`.
- Superficie de los planetas: `p.bio` (clave de `BIOS` o `null`), `p.bioSt` (`nat`|`est`|`con`|`apr`), `p.bioT` (turnos de estudio), `p.obs[]` (claves de `OBST`), `p.clr` `{k,left}` (obstáculo que se está despejando), `p.errT` (turno hasta el que dura el castigo por erradicar) y `p.tcut` (ruta comercial cortada el turno anterior). Se generan en `genSurface` con su propia semilla y `initMeta()` los crea en partidas antiguas.
- Estaciones orbitales: son naves de tipo `est` con `T.est.fixed`, nivel `s.slv` (1–3) y módulos `s.mods[]` (`STAMOD`). Usa `isSta(s)` para excluirlas de lo que mueve naves; `staAt(p)` da la estación de un planeta. Una estación en un sistema libre lo reclama (`unload` impide colonizarlo a otros).
- Movimiento por sistemas (`logic.js`): `s.dest` es siempre el planeta final (y `s.goal` igual). `advance(s)` mueve la nave dentro del sistema a `spd·SLK` hasta el punto de salto (`jumpPt(a,b)`), cruza el hiperespacio a `spd` (entonces `s.sys` es `null`, `s.hop` el sistema al que va y `s.hf` del que sale) y sigue en el siguiente. `shSys(s)` da su sistema. `sysRoute(a,b,o)` calcula la ruta entre sistemas respetando fronteras; `findPath` solo devuelve `[destino]` o `null` y `canReach(s,pid)` dice si una nave puede llegar. Al entrar en un sistema de paso con naves armadas hostiles en órbita, `enterSys` la desvía a combatir allí. `simTrip` simula el viaje sin efectos (turnos y trazado; la interfaz lo guarda en `routeOf`) y `MPATH` guarda el trayecto del último turno para la animación.
- Fronteras: `sysOwnS(sid)` (dueño del planeta más poblado o, sin colonias, de la estación) y `canEnterS`/`canTransitS`. Si cambias dueños de planetas fuera de `endTurn`, haz `OWNV++` para invalidar la caché.
- Vista de mapa (`ui.js`): dos mapas separados. `SYSM` es el sistema abierto (`null` = galaxia, zoom máximo `ZGAL`); `openSys(sid)` abre su mapa propio (zoom ajustado con `sysFit()`·`sysZ`, cámara limitada por `clampSys`) y `leaveSys()` vuelve a la galaxia. Se entra con clic en la estrella, acercando la rueda sobre ella o desde un punto de salto, y se sale con «Vista galáctica», `Esc` o la tecla del mapa (alejar la rueda dentro de un sistema se detiene en su zoom mínimo, no sale). `center(o)` abre el sistema del objeto si ya estás dentro de uno. En el sistema se dibuja `drawSysIn`, sus planetas y sus naves (`inSysV`); en la galaxia, `drawGal`. `hit` devuelve también `{k:'sys'}` y `{k:'jp'}` (punto de salto). Tras crear o cargar una partida llama a `startCam(home())`. El mapa es cenital, con perspectiva opcional: `w2s` comprime el eje y con `tlt()` (1 por defecto; con `UOPT.incl` activo, 0,8 en la galaxia y 0,56 en un sistema); para pasar de pantalla a mundo usa `s2w` y dibuja los círculos del mundo (órbitas, sensores, suministro) como elipses con `tlt()`. La vista de sistema está en `drawSysIn` (plano, órbitas, estrella `sunR`, salidas de ruta) con el cielo en `drawSysSky`; las etiquetas de planetas con dueño usan `plate()`. Con efectos altos, las salidas de ruta del sistema se dibujan con `NEON` (WebGL2 en un lienzo aparte: `NEON.begin()`, `line`/`ring` con modo 0 continuo, 1 discontinuo o 2 con pulsos, y `NEON.flush(ctx)` compone el resultado sobre el mapa); sin WebGL2 o con efectos bajos se usa el dibujo 2D. El cielo de cada sistema (`buildSky`) se genera a la resolución de la pantalla para que se vea nítido. La zona de sensores se pinta en un lienzo propio (`ensureSens`, `scv`) que copian el mapa y el minimapa; `render()` pone `senDirty` y solo se repinta si cambia algún círculo. La vista galáctica mantiene el diseño clásico (territorio en mosaico de `ensureTerr`, rejilla y rutas finas).
- Plantillas de naves (`logic.js`, bloque «plantillas de naves de guerra»): `HULLS` da las ranuras de armas (`w`), defensas (`d`) y auxiliares (`a`) de fragata, crucero, destructor y acorazado; `COMP` los componentes (`m` multiplica daño o casco de su ranura, `c` coste extra, `req` tecnología). Cada imperio guarda `f.tpls[]` `{id,n,h,w,d,a}` (máx. `DSG_MAX`, `saveTpl`/`delTpl`) y cada nave una copia en `s.ds` (con `tid`); `st(type,o,lv,ds)` aplica `dsgMods(ds)`. Sin `ds` la nave usa el diseño estándar de su doctrina táctica (`stdDesign`). Las colas y `p.lastShip` guardan claves `'cru'` o `'cru@3'` (plantilla 3): usa `kType`, `kTpl` y `kName`, y `shipCost`/`unl`/`buildShip`/`queueShip` ya las aceptan. En combate, `mixOf` reparte el ataque por tipo de arma y el casco por tipo de defensa de cada bando y `mixMult` aplica la tabla `wdMult`. `dsOld(s)` marca naves con una versión vieja de su plantilla; modernizarlas (`upgradeShip`) les pone la nueva. La interfaz es `view==='dsg'` (`dsgHTML`, tecla B, borrador en `DSG`); `ctag(type)` y `compTxt` muestran la clase (FRA, CRU, TRO…) con su color de función (guerra, tropas, civil) en listas, fichas y mapa.
- Tipos de sistema: `S.sv` (clave de `SVAR` o `null`) con su modificador para todos los planetas del sistema, que `pm(p,k)` ya aplica; `S.sa` (ángulo) y `S.sh` (tono) personalizan su dibujo (`drawSysVar`, fases `pre` y `post` de `drawSysIn`). Los genera `genObs()` con la semilla `seed|variante|id` (los sistemas natales no tienen tipo) y algunos tipos añaden objetos propios (más asteroides, cometas, pecios…).
- Objetos espaciales (`logic.js`, bloque «objetos espaciales de los sistemas»): cada sistema tiene `S.ob[]` `{k,a,r,o}` (tipos en `SOBJ`: cinturón, asteroide metálico o cristalino, cometa, nube de deuterio, pecio y microagujero negro), generado por `genObs()` con su propia semilla (`seed|objetos|id`) y creado en partidas antiguas por `initMeta()`. `buildOb(o,sid,i)` levanta una estación de extracción (`OB_COST`, exige que el sistema sea suyo según `sysOwnS`); `stepObs()` cobra cada turno `obYield` (el mineral va a `obHub`), traspasa la estación si otro imperio se queda con el sistema y hace que la IA construya las suyas. En la interfaz se dibujan con `drawObs` dentro del sistema; `hit` devuelve `{k:'ob',id:obKey(sid,i)}`, la selección es `sel={k:'o',id}` y el panel `obHTML`. El diseñador de naves dibuja el plano con ranuras (`DSGS` es la ranura elegida, acciones `dsgslot`/`dsgpick`).
- Grupos de flota: `s.grp` agrupa en el mapa las naves que recibieron la misma orden (`orderMove` asigna un número nuevo de `G.gid`); naves sin `grp` forman la guarnición del planeta. El botón «Unir flotas» de la órbita (`mergeorb`) las junta.
- Mercado: panel propio (`view==='mkt'`, tecla M, `marketHTML`). `G.market.h` `{o,c}` guarda los últimos 40 precios de mineral y cristal (`stepMarket`); `MKT_MAX` limita la compra o venta máxima por operación.
- Importación: `buyOre(p,n)` compra mineral (`ORE_P` por unidad) en un planeta propio; la IA la usa cuando le sobra dinero.
- Mantenimiento (no hay combustible ni suministro): las naves no se desgastan lejos de tus planetas; se reparan en órbita de un planeta propio (más con astillero) o con el módulo Muelle. `upkOf(s)` y `upkeep(o)` dan el mantenimiento por turno que cobra `endTurn`. Los campos `fuel`/`dFuel`/`oos` de planetas y naves de partidas antiguas se ignoran.
- Puntuación (`meta.js`): `baseScore(o)` suma planetas, población, ciencia, flota, economía (`f.trd` guarda el comercio del último turno), reliquias, amenazas abatidas (`f.thr`) y objetivos; `score(o)` añade el 10 % de sus socios (`partnersOf(o)`). `G.endless` indica que el jugador siguió jugando tras ganar: `checkVictory` ya solo comprueba la derrota.
- Vasallaje (`meta.js`): `G.dip[i].vas` marca que la IA `i` es estado vasallo del jugador (`isVas`, `vassals()`). Se consigue con `demandVassal` (cuesta `VAS_COH` de cohesión y solo acepta si `vasAccept`: eres mucho más fuerte), con la paz `makePeace(i,'vas')` (`peaceVasOk`) o aceptando el suceso `vasoffer`. Cada turno `stepVassal` cobra `vasTrib(i)` (el `VAS_TRIB` de sus ingresos, guardado en `d.vtr`), lo mete en tus guerras con `vasWars` (marca `vw` en `G.aidip` para firmar la paz cuando tú la firmas) y, si `ratio(i)>.75` y su opinión es negativa, puede independizarse. Un vasallo cuenta como aliado en `allied()` (sensores y fronteras), suma el `VAS_SC` de su puntuación, vota como tú en el Consejo, y no impide la victoria por conquista. `releaseVassal` le da la independencia.
- Red comercial: `tradeNet(o)` devuelve `{routes,hubs,tot,mult,cut}` (se guarda en caché por turno) y `endTurn` suma `tot` a los créditos.
- `G.opt.weekly` es la semana del desafío semanal (`2026-S50`) y `G.weeklyRec` marca que ya se guardó su puntuación.
- Opciones y teclas (`ui.js`): `UOPT` (`imperios-vacio-opciones`: `anim`, `fx`, `incl`, `labels`, `sfxV`, `musV`, `edge`) y `KEYS` (`imperios-vacio-teclas`, por defecto `KDEF` a partir de `KACT`). Usa `kn(acción)` para mostrar la tecla de una acción en textos y `keyAct(tecla)` para resolverla; el panel es `#optc` (`openOpts`, `renderOpts`). `M` (acción `map`) alterna galaxia y sistema con `toggleMap()`; el mercado pasó a `K`. Con `UOPT.fx==='alta'` se dibujan la viñeta del sistema, el neón de las salidas y un bucle ambiental a ~20 fps. `UOPT.incl` activa la perspectiva inclinada.
- Fuera de `G`, en `localStorage`: `imperios-vacio-logros` (logros desbloqueados, `ACH`), `imperios-vacio-semanal` (récord del desafío de la semana, `WEEKLY`) e `imperios-vacio-tutorial` (tutorial visto, `TUTO`).

- UI: el panel del planeta propio tiene pestañas (`plTab`: `res`, `edi`, `ast`, `mas`; botones `data-ptab`). Los `title` de cualquier botón se muestran con el tooltip propio `#tt` (al final de `ui.js`); un elemento con `data-tt="cr|sci|ore|pop|fleet|coh|score"` muestra un desglose calculado al pasar el ratón. `f.rq[]` es la cola de investigación (la siguiente rama arranca sola al terminar la actual).

- Tutorial: botón «Tutorial» del menú → `newTutorial()` (`logic.js`) genera una galaxia fija (`G.opt.tuto`, `G.tuto={target,gas,rich}`) sin piratas, crisis, eventos ni IA, que se guarda en `imperios-vacio-v2-tuto` (la partida real no se toca; `leaveTutorial()` la recarga). Los pasos están en `TUTO` (`ui.js`); un paso con `tab:` abre esa pestaña del planeta.
- Transferencia: `unload(s,p,np,no)` descarga parcial (una colonia nueva exige `COL_MIN` colonos) y `setCargo(s,p,k,to)` ajusta la carga en un planeta propio. La interfaz (`xferHTML`) guarda los deslizadores en `XF[nave]`.
- Cristal (`cry`): mineral estratégico global del imperio (`f.cry`). Vetas en `p.dCry` (los mundos natales 600, ~28 % del resto, gigantes gaseosos 1.500). Las minas extraen `CRY_MINE` (5 %) de su producción en cristal; el módulo de estación `col` (Colector, solo en gigantes gaseosos) da `CRY_COL`/turno. Lo piden cruceros, destructores, acorazados y las estaciones de nivel 3 (campo `cry` en el coste; `canAfford`, `pay` y `buildShip` ya lo descuentan). `buyCry(o,n)` lo importa a `CRY_P` cr. Se genera con su propia semilla (`seed|cristal`) para no cambiar la galaxia de cada semilla.
- Especies: sus rasgos son claves de `TRAITS` en `r.t` (2 a 5, sin repetir efecto; todas salvo los Humanos, `lvl:1`, con algún defecto). `r.b` se calcula con `mixTraits(r.t)`: no lo escribas a mano. `traits(r)` los pinta y `tolOf(r)` da la tolerancia climática con rasgos. El imperio propio usa el mismo catálogo (`TRAITS[k].c` son los puntos, `CUST_MAX` el máximo); los de partidas antiguas solo tienen `b`.

Si cambias la forma de `G`, mantén la compatibilidad con partidas guardadas (mira `initMeta()`), o cambia la clave de guardado.

## Reglas de la casa

- Un solo archivo final, sin dependencias externas salvo Google Fonts. Las imágenes deben ir dentro del proyecto (no se pueden cargar de otras webs).
- Todo el texto del juego se escribe en español. Si añades textos de interfaz, añade también su línea en `TRT` (`src/i18n.js`) con las otras cuatro traducciones; el idioma se elige en Opciones › Juego (`UOPT.lang`) y al cambiarlo la página se recarga.
- Cada versión que se sube a `main` añade una entrada al principio de `PATCHES` (`src/parches.js`) describiendo todos los cambios, en los cinco idiomas.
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
node vasallos.js                                 # exigir vasallaje, paz con vasallaje, tributo y guerras del vasallo
node invasion.js                                 # bombardeo, desembarco de tropas y conquista por combate terrestre
node plantillas.js                               # crear, construir, editar y modernizar una plantilla de nave
node idiomas.js en                               # cambiar de idioma, notas de parche y textos que siguen en español (VER=1 los lista)
node rendimiento.js 200                          # ms por turno, fps del mapa y coste de los paneles en una partida grande
node equilibrio.js 1200 '{"size":"m","rivals":5}' # partidas IA contra IA sin navegador: victorias por especie y por posición inicial
```

Si tocas especies (`RACES`), economía, ciencia o la generación de la galaxia (`placeHomes`, `FAIRGOOD`), vuelve a pasar `equilibrio.js`: con 1.200 partidas el margen de ruido es de ±1–2 puntos.

Los textos con un imperio como sujeto deben concordar: usa `empA(o)` (con artículo), `vb(o,'singular','plural')` y `ag(o)` para el género (los Clanes Tharn son plural y el Gremio Solano, masculino).

Las especies (`RACES`) se identifican por su posición: añade las nuevas siempre al final para no romper partidas guardadas, con su artículo en la lista `art`, su líder en `meta.js` y su emblema en `emblem()`. Efectos disponibles en `b` de `TRAITS`: `lead` (experiencia de líderes civiles), `upk` (mantenimiento de naves, menos de 1 abarata), `tol` (grados de tolerancia, se suma), `tax`, `atk`, `sci`, `grow`, `mine`, `spd`, `scan`, `hp` (casco), `def` (defensas planetarias), `pop` (población máxima), `fac` (fábricas), `ship` (coste de naves, menos de 1 abarata), `trade` (comercio) y `stab` (puntos de estabilidad, se suma).

## Ciencia paralela (Rumbo 2.0, Fase 2)

- `SCI_CARDS` contiene 75 tecnologías en cinco eras. Los identificadores dependen de la posición en `SCI_NAMES`, así que no reordenes sus entradas en versiones con guardados existentes. `SCI_LEVELS` convierte el número de descubrimientos de cada rama en los niveles de `f.tech` que usan los desbloqueos existentes.
- `f.science` guarda `{v:2,done[],active:{fis,ing,bio},bank:{fis,ing,bio},offers:{fis,ing,bio},draw:{fis,ing,bio},auto}`. `initScience` migra los niveles antiguos y su cola sin perder la reserva `f.rp`, que se reparte entre las tres ramas al avanzar turno.
- `scienceProduction`, `empireSprawl` y `scienceCost` calculan producción diferenciada y costes con dispersión. Las ofertas son deterministas por semilla, facción, rama y número de sorteo. No se regeneran al cargar.
- Usa `chooseScience` para elegir cartas y `grantScienceLevel` para recompensas de nivel de sucesos. `stepScience` procesa las tres ramas y `autoScience` hace las elecciones automáticas. El jugador debe aceptar manualmente las tecnologías peligrosas, que restan dos puntos de estabilidad por carta.
- Pruebas específicas con `node tests/ciencia.js` y `node tests/ciencia-ui.js`.

## Identidad política y consejo civil (Fase 3)

- Cada facción guarda en `f.gov` su identidad `{v:1,ethics,authority,gestalt,civics,leaders,branches,reform,serial}`. `initGovernment` migra guardados. Las identidades iniciales del jugador se guardan en `G.opt.identity` y se validan con `validIdentity` antes de aplicarlas.
- `ETHICS`, `AUTHORITIES` y `CIVICS` son catálogos con identificadores estables. Hay tres puntos de ética, un máximo de dos por ética y exclusión de opuestos. Gestalt ocupa los tres puntos y permite Colmena o Máquina. Los dos cívicos iniciales pasan a tres al acumular 15 niveles tecnológicos.
- `governmentBonus` conecta ética, autoridad y cívicos con los cálculos existentes. Las reformas de cívicos cuestan 100 de cohesión y tienen 20 turnos de espera. No alteres identidades de partidas existentes al cambiar los perfiles iniciales `GOV_PROFILES`.
- `factionReport` calcula apoyo ponderado por población, infraestructura e impuestos, y aprobación por una demanda de cada orientación. La cohesión y estabilidad reciben su efecto mediante `factionCohesion` y `factionStability`. Gestalt no tiene facciones políticas. No hay todavía afiliación individual de cada población.
- Los líderes civiles guardan `{id,n,role,target,xp,trait}`. Sus funciones públicas son `recruitCivil`, `assignCivil` y `dismissCivil`. Un científico ocupa una rama y un gobernador civil un planeta propio, con una sola persona por puesto. La gobernación automática de edificios `p.gov` es independiente del gobernador civil. Cada líder cuesta 80 créditos al reclutar y 2 por turno, con nivel máximo 5. Organizador acelera la experiencia un 20 %, Analítico mejora investigación y Mediador mejora estabilidad al gobernar.
- `openBranch` exige autoridad corporativa, comercio y paz con el socio. `branchIncome` suspende el rendimiento si dejan de cumplirse las condiciones, sin borrar la sucursal. `stepGovernment` procesa experiencia y economía civil de jugador e IA.
- Pruebas específicas con `node tests/gobierno.js` y `node tests/gobierno-ui.js`.

## Mecánicas únicas de especie (0.9.4)

- Cada especie de `RACES` tiene `u`, una clave de `UNIQ` (`dipl`, `guer`, `enj`, `grem`, `cri`, `saq`, `mis`, `flo`, `lito`, `tel`, `flota`, `mic`). `RU(o)` da la del imperio, o `null` si no tiene. El imperio propio elige una en el creador (`cust.u`), que cuesta `UNIQ[k].c` puntos. `uniqHTML(r)` la muestra en la elección de especie y en el panel del imperio.
- Enganches: `hab` (Grakk, `LITHO`), `maxPop` (Ondari), `stab` (Vey y `p.mis` de los Jesuitas), `conquerPlanet` (botín de los Kessari y `p.mis`), experiencia en `battle` (Kessari), `unload` (Vey), `mktPrice(k,sell,o)` (Solanos), `econ` (cristal de los Lumini, saqueo de los Tharn y crecimiento con mineral de los Grakk), `obYield` (pecios de los Tharn), `arrive` (anomalías de los Tharn del jugador), `arriveAt` (botín de los Tharn de la IA, una vez por mundo, en `f.saq`), `battle` (+10 % de ataque de los Syllar en sus sistemas), reparación en `endTurn` y `shipCostD` (Varuun), `updVis` (Syllar y primer contacto de los Humanos), `tradeNet` y `diplo` (Humanos y Jesuitas). `stepRaces()` procesa por turno el cristal a investigación de los Lumini, el contacto telepático de los Syllar y la expansión del micelio de los Myrr.
- Una especie nueva necesita su clave `u` y su entrada en `UNIQ` (con traducciones en `TRT`). Pruebas con `node tests/especies.js` y `node tests/imperio-propio.js`; si cambias una mecánica, repite `equilibrio.js`.

## Regímenes (0.9.4)

- Autoridades nuevas en `AUTHORITIES`: `rep` (República), `dic` (Dictadura), `sup` (Supremacía) y `jun` (Junta militar, `coup:true`: no se elige al crear el imperio). Cada autoridad puede llevar `no` (convicción incompatible, que usan `validIdentity` e `identityIssues`), `elec` (celebra elecciones; también `dem`) y `fx` (bonos extra que suma `governmentBonus`). `authFx(k)` los muestra.
- `stepRegime(f)` (dentro de `stepGovernment`) procesa por imperio: elecciones cada `ELEC_EVERY` turnos (`electionCands`, `electRuler`; el jugador recibe el suceso `eleccion` y la IA vota sola), la opresión `g.opp` de la Dictadura, el descontento `g.unrest` que acaba en golpe (suceso `golpe` o, en la IA, Junta militar), disturbios `p.riot` (producción a la mitad, en `stabMult`), rebeliones (`revolt`, nunca en la capital) y la asimilación de los planetas sometidos.
- Estado nuevo en `f.gov`: `ruler {n,k,t,ok,d}`, `next`, `opp`, `pol`, `purge`, `resist`, `unrest`, `since`. En planetas: `p.subj {m:'som'|'asi',t}` (solo bajo Supremacía, lo pone `conquerPlanet` si la especie es distinta) y `p.riot`. Todo es opcional y se crea solo en partidas antiguas.
- Cambia de autoridad siempre con `setAuthority(o,k)`: sustituye los pilares incompatibles y rechaza autoridades incompatibles con las convicciones. Las acciones del jugador pasan por `regimeAction(o,a,arg)` (`pol`, `prop`, `purge`, `demo`, `junelec`, `subj`). El panel es `regimeHTML` en la pestaña Gobierno.
- Pruebas específicas con `node tests/regimenes.js`.
