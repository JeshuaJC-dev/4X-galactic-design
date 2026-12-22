> [!info] Copia de `CAMBIOS-IA.md`
> Esta nota se genera sola desde el proyecto. Edita el original, no esta copia.

# Registro compartido de agentes

Codex, Claude y Antigravity consultan este archivo antes de modificar el proyecto.

## Cómo actualizarlo

- Añade una entrada al principio de «Historial» al terminar una tarea.
- Indica fecha, agente, resumen, archivos afectados y pruebas realizadas.
- Anota tareas pendientes, decisiones relevantes y limitaciones.
- Conserva las entradas anteriores y los cambios de otros agentes.
- Revisa el archivo de nuevo antes de escribir para incorporar entradas recientes.
- Evita registrar secretos o datos personales. No hace falta anotar cada edición pequeña.

## Historial

### 2026-12-22 · Claude — rasgos de especie con nombre

**Cambios**
- Catálogo `TRAITS` con 16 ventajas y 10 defectos. Cada especie tiene de 2 a 5 (`r.t`) y `r.b` se calcula con `mixTraits`. Efectos nuevos: experiencia de líderes civiles (`lead`), mantenimiento de naves (`upk`) y tolerancia al clima (`tol`).
- Tarjetas de especie y panel del imperio con una etiqueta por rasgo, verde o roja. El creador de imperio propio usa los mismos rasgos por puntos, 5 como máximo.
- Descripciones de especie ajustadas a sus rasgos y traducidas por primera vez, igual que varios nombres de estadísticas que seguían en español.
- `placeHomes` usa `tolOf`: el reparto de planetas buenos cerca del mundo natal tiene en cuenta los rasgos de clima (cambia algo la galaxia de una misma semilla; las partidas guardadas no se ven afectadas).
- Partidas guardadas: las especies del catálogo pasan a los rasgos nuevos; los imperios propios antiguos conservan sus porcentajes.
- La guía muestra los rasgos y la mecánica única.

**Archivos**
`src/logic.js`, `src/ui-inicio.js`, `src/shell.html`, `src/i18n.js`, `src/parches.js`, `tests/especies.js`, `tests/imperio-propio.js`, `tests/regimenes.js`, `wiki/_generador/build-wiki.js`, `AGENTS.md`, `index.html`, `wiki/`.

**Pruebas**
- Se midió el valor de cada rasgo repartiéndolos al azar (400 partidas) y con eso se fijaron valores y costes. Lo que más vale: crecimiento, comercio y fábricas. Lo que apenas se nota en la IA: minería, sensores, velocidad, tolerancia y líderes.
- Equilibrio, 600 partidas (m, 6 imperios): entre el 13,7 % (Kessari y Jesuitas) y el 21,3 % (Humanos). Ruido de ±2 puntos.
- `tests/regimenes.js` falló al principio: su colonia de prueba quedaba con 24 de estabilidad (umbral de rebelión, 20) porque los Humanos toleran mejor el clima. Se le suben los impuestos en la prueba; la regla no cambia.
- Todas las suites pasan. Grafo y guía actualizados.

**Pendientes**
- Los rasgos que la IA apenas aprovecha pueden valer más o menos en manos de un jugador. Más adelante, varias especies en un mismo planeta.

### 2026-12-22 · Claude — zona de sensores más ligera

- `ensureSens()` (`src/ui-mapa.js`) pinta la zona de sensores en un lienzo aparte, quitando círculos repetidos, y solo cuando cambia; el mapa y el minimapa la copian con transparencia. `render()` marca `senDirty`. Mismo aspecto: con el mismo guardado, la captura apenas difiere de la versión anterior.
- Comparación con el mismo guardado y 340 naves propias (1920 × 1080, Intel UHD, efectos altos, tres pasadas): antes 33, 20 y 20 fps; ahora 36, 32 y 37.
- `tests/rendimiento.js` usa ahora azar fijo. Las cifras anteriores a este cambio no son comparables: cada pasada jugaba una partida distinta.
- Archivos: `src/ui-mapa.js`, `src/ui-paneles.js`, `src/parches.js`, `tests/rendimiento.js`, `AGENTS.md`, `index.html`, `wiki/`.
- Pruebas: `jugar.js`, `invasion.js`, `guardados.js`, `victorias.js` y `plantillas.js`. Grafo y guía actualizados.
- Pendiente: dibujo de muchas flotas en la galaxia (lo siguiente que más pesa) y cálculos repetidos del turno (`sysOwnS`, `besieged`, `sysSum`).

### 2026-12-21 · Claude — medición de rendimiento

- Nuevo `tests/rendimiento.js`: juega una partida grande (la IA lleva también al jugador) sobre una copia temporal instrumentada y mide turno, mapa y paneles. `PERFIL=1` lista las funciones más costosas, pero distorsiona los fps. No se ha cambiado el juego.
- Resultados (i5-12450H, gráfica integrada Intel UHD, 1920 × 1080, sin ventana; galaxia grande, 6 imperios, turno 201, 954 naves, 339 del jugador):
  - Turno completo: 39 ms de media al principio y 124 ms al final (reglas 80, paneles 31, guardado 9, resto mapa y animación). Con la CPU 4 veces más lenta, 543 ms.
  - Galaxia completa con efectos altos: 8–21 fps. Al quitar la zona de sensores sube a 43–52 fps. `draw` la pinta como un único trazo con una elipse por planeta y nave propios (361). El neón y el territorio apenas influyen.
  - Vista de sistema: 74 fps.
- Pendiente: aligerar la zona de sensores (descartar círculos contenidos en otros o repetidos y guardarla en un lienzo por turno) y revisar `sysOwnS`, `besieged` y `sysSum`.
- Grafo y guía actualizados.

### 2026-12-21 · Claude — pulido de especies e imperio propio

**Cambios**
- Imperio propio: puede elegir una mecánica única (opcional) por 1 o 2 puntos (`UNIQ[k].c`, `cust.u`).
- Syllar: +10 % de ataque en sus propios sistemas, también para la IA, que no aprovechaba la Telepatía. Tharn de la IA: 75 % de probabilidad de 15 créditos la primera vez que llegan a un mundo libre (la IA no resuelve anomalías).
- Solanos: además del mercado, sus rutas comerciales rinden un 20 % más (sumado al multiplicador de `tradeNet`).
- Ajustes: Ondari +15 % de población (antes 25), Vey hasta 10k colonos extra (antes 15), Myrr −5 % de ingresos (antes −10) y micelio con habitabilidad mínima del 30 % y 60 % de probabilidad.
- Corregido: el micelio podía colonizar en un sistema perteneciente a otro imperio, y el contacto telepático no aplicaba el +20 de opinión de los Humanos.

**Archivos**
`src/logic.js`, `src/ui-inicio.js`, `src/i18n.js`, `src/parches.js`, `tests/especies.js`, `tests/imperio-propio.js` (nuevo), `AGENTS.md`, `index.html`, `wiki/`.

**Pruebas**
- Equilibrio, 600 partidas (m, 6 imperios): entre el 13,3 % (Jesuitas y Myrr) y el 21,5 % (Tharn). Ruido de ±2 puntos por especie.
- Todas las suites pasan, `jugar.js` 120 turnos y los cuatro idiomas sin errores. Lanzar muchas suites de navegador a la vez agota sus tiempos de espera: mejor dos o tres en paralelo.
- `equilibrio.js` repartido en 10 procesos de 60 partidas tarda unos 5 minutos.
- Grafo y guía actualizados.

**Pendientes**
- Rasgos con nombre en lugar de porcentajes sueltos y, más adelante, varias especies en un mismo planeta.

### 2026-12-21 · Claude — mecánicas únicas por especie

**Cambios** (petición del usuario: que la especie importe más allá de porcentajes pequeños)
- Una mecánica única por especie (`UNIQ`, `RACES[i].u`, `RU(o)`): Humanos Diplomáticos (+20 de opinión en el primer contacto y comercio con socios ×2), Kessari Sangre guerrera (experiencia ×2 y botín de 4 cr por cada k de población al conquistar), Vey Enjambre (+15k colonos al fundar y −10 de estabilidad por encima del 90 % de población), Solanos Gremio mercante (mercado ±15 %), Lumini Cristalinos (cristal ×2 y hasta 4 de cristal sobrante por turno pasan a 16 de investigación), Tharn Saqueadores (anomalías 75 % frente a 45 %, pecios ×2 y saqueo de los planetas que asedian), Jesuitas Misiones (+0,5 de opinión por turno y +15 de estabilidad durante 25 turnos en los planetas conquistados), Ondari Ciudades flotantes (+25 % de población en mundos oceánicos y continentales), Grakk Litófagos (habitabilidad mínima del 45 % en mundos áridos, volcánicos y yermos, y +20 % de crecimiento comiendo mineral), Syllar Telepatía (flotas visibles al doble de alcance y contacto con todos), Varuun Flota hogar (reparación del 10 % en cualquier lugar y colonizadores a mitad de precio) y Myrr Micelio (los planetas con 50k o más colonizan los mundos libres de su sistema).
- Se muestran en un recuadro dorado en la tarjeta de especie y en el panel del imperio. 18 textos traducidos, línea en las notas 0.9.4 y sección nueva en `AGENTS.md`.
- Ajustes: Kessari +8 % de casco; Jesuitas impuestos 1,05 → 1,08 y ataque 0,85 → 0,9.

**Archivos**
`src/logic.js`, `src/meta.js`, `src/ui-inicio.js`, `src/ui-paneles.js`, `src/shell.html`, `src/i18n.js`, `src/parches.js`, `tests/especies.js` (nuevo), `AGENTS.md`, `index.html`, `wiki/`.

**Pruebas**
- `especies.js` (nuevo), `regimenes.js`, `gobierno.js`, `jugar.js` 80 turnos e `idiomas.js en` sin errores. Tarjetas de especie revisadas a 1157 px.
- Equilibrio con 600 partidas (m, 6 imperios). La primera versión salió descompensada (Ondari 29 %, Grakk 27 %, Kessari 8 %). Tras los ajustes, las victorias por especie van del 11,2 % (Myrr) al 24,1 % (Ondari); antes del cambio iban del 13,0 % al 24,5 %. Humanos 18,6 %, Kessari 12,6 %, Vey 20,4 %, Solanos 15,4 %, Lumini 13,5 %, Tharn 15,6 %, Jesuitas 16,7 %, Grakk 19,8 %, Syllar 16,6 %, Varuun 16,1 %.
- Con las mecánicas, la simulación tarda unos 12 minutos en lugar de 8: hay partidas más largas o más planetas, pero no se ha medido.

**Pendientes**
- Ondari (24 %) sigue algo alto y Myrr (11 %) algo bajo. Si se ajustan, bajar Ciudades flotantes a +15 % o facilitar el micelio (más probabilidad u habitabilidad mínima del 30 %).
- Las especies propias no tienen mecánica única; podrían elegir una en el creador de imperio.
- La IA no aprovecha la Telepatía de los Syllar ni el mercado más barato de los Solanos más allá de su uso habitual.

### 2026-12-21 · Claude — nombres claros para las convicciones

- A petición del usuario («si uno es xenófobo, pon xenófobo»), las convicciones pasan a llamarse Belicista/Pacifista, Xenófilo/Xenófobo, Laico/Religioso e Igualitario/Autoritario (antes Marcial/Conciliador, Cosmopolita/Aislacionista, Racionalista/Místico, Comunal/Jerárquico). Solo cambian los nombres visibles (`ETHICS[k].n`) y sus traducciones; los identificadores (`mil`, `pac`, `xen`, `ais`, `mat`, `esp`, `igu`, `aut`) y los guardados no cambian.
- Descripciones de seis convicciones reescritas para que reflejen el nombre; frases de incompatibilidad de Asamblea, Dinastía y Supremacía actualizadas en los cinco idiomas. Línea añadida a las notas 0.9.4.
- Se evitó copiar el juego de nombres de otro juego: Laico/Religioso en vez de un par materialista/espiritualista.
- Pruebas: gobierno-ui (5 idiomas), gobierno, regimenes e idiomas en sin errores. Grafo y guía actualizados.

### 2026-12-21 · Claude — regímenes políticos (República, Dictadura, Supremacía, Junta militar)

**Cambios** (petición del usuario: elecciones y dictaduras con nombres reales, sin referencias nazis)
- `AUTHORITIES` gana `rep` República (+3 % impuestos, elecciones), `dic` Dictadura (+15 % fábricas, +12 % minas, −3 % crecimiento, sin facciones, opresión), `sup` Supremacía (+3 % ataque, +5 % cohesión en guerra, incompatible con Cosmopolita) y `jun` Junta militar (+8 % ataque, +3 % defensas, −5 % impuestos; solo por golpe). Propiedades `no`, `elec`, `fx`; `validIdentity` e `identityIssues` usan `no` en vez de casos fijos. La Asamblea también celebra elecciones.
- **Elecciones** cada 20 turnos: candidatos de las tres facciones con más apoyo, voto ponderado por apoyo y demanda cumplida; el gobernante da +8 % a la prioridad de su convicción (+5 estabilidad si es Conciliador) y su gestión pesa en la reelección. Suceso `eleccion` con campaña (100 cr, +20 puntos), dejar votar o suspenderlas (pasa a Dictadura).
- **Dictadura**: opresión que sube cada turno; estabilidad −0,3 por punto por encima de 30; disturbios (producción a la mitad 5 turnos) por encima de 40 en planetas con estabilidad < 35; rebelión (planeta libre y despoblado, nunca la capital) por encima de 70 con estabilidad < 20. Acciones: policía secreta, propaganda, purga y transición a la República.
- **Supremacía**: los planetas conquistados a otras especies quedan sometidos (+25 % producción, −20 estabilidad, disturbios y rebeliones) o en asimilación (−25 %, −5, 25 turnos). La opinión de las IA conocidas baja 2 cada 10 turnos.
- **Golpe de Estado**: con estabilidad media < 35 durante 8 turnos (regímenes civiles), 12 %/turno; suceso `golpe` (aceptar la Junta o resistir con 100 de cohesión). La Junta puede convocar elecciones tras 30 turnos.
- IA: perfiles por defecto (`defaultIdentity`) usan ahora República, Dictadura y Supremacía según sus convicciones (Grakk Dictadura, Varuun Supremacía, Kessari Dinastía, etc.); gestiona opresión, sometidos y elecciones. Las identidades de partidas guardadas no cambian.
- Interfaz: sección «Régimen» en Gobierno (`regimeHTML`), autoridades en 4×2 en la creación, emblemas nuevos, ~75 textos traducidos, notas 0.9.4 retituladas «Regímenes políticos», sección nueva en `AGENTS.md`.

**Archivos**
`src/logic.js`, `src/meta.js`, `src/ui-paneles.js`, `src/ui-acciones.js`, `src/ui-inicio.js`, `src/shell.html`, `src/i18n.js`, `src/parches.js`, `tests/regimenes.js` (nuevo), `AGENTS.md`, `index.html`, `wiki/`.

**Pruebas**
- `regimenes.js` (nuevo), `gobierno.js`, `gobierno-ui.js` (5 idiomas), `ciencia.js`, `victorias.js`, `idiomas.js en/de` (los 2 textos de siempre), `jugar.js` 120–150 turnos sin errores. Paneles revisados a 1440 × 900.
- Equilibrio, 600 partidas (m, 6 imperios) frente a 600 de la versión anterior: victorias por especie entre 13,0 % (Grakk) y 24,5 % (Humanos); antes 11,0–24,8 %. Tras la primera versión Grakk caía al 4,5 % y Varuun subía al 24 %; se suavizaron Dictadura (crecimiento −3 %, opresión +0,3/turno, castigo solo por encima de 30) y Supremacía (sin +5 % ataque extra, cohesión en guerra +5 %).
- El hueco 0 del simulador gana ~5 % también en la versión anterior: es una peculiaridad del simulador, no de este cambio. En el simulador el imperio 0 no resuelve sus sucesos de elecciones ni golpes.
- En 24 partidas IA no hubo golpes ni rebeliones de la IA (mantiene la opresión ~53 con propaganda): el drama recae sobre todo en el jugador.

**Pendientes**
- Que el usuario lo juegue. Posibles ampliaciones: golpes y rebeliones más frecuentes en la IA, planetas rebeldes que formen un imperio nuevo, reacción diplomática a las dictaduras de la IA.

### 2026-12-21 · Claude — nueva partida en tres pasos

**Cambios**
- La ventana `#racec` es ahora un asistente: 1 Imperio (especie y creador propio), 2 Galaxia (escenario, opciones, límite de turnos y semilla), 3 Identidad política. Barra de pasos `#nsteps` con resumen de cada paso y salto libre (`data-nstep`), pie fijo con Volver, Anterior (`#bprev`), Siguiente (`#bnext`) y Fundar imperio (`#bfound`, visible en todos los pasos y destacado en el último). Cabecera y pie fijos; solo se desplaza `#nbody`.
- `setupStep`, `renderSteps` y `goStep` en `ui-inicio.js`; `openSetup` vuelve siempre al paso 1. Textos nuevos en `TRT`: Galaxia, Anterior, Siguiente, Pasos. Línea añadida a las notas 0.9.4.
- Pruebas que rellenan la semilla o la identidad pasan antes por su paso (`jugar.js`, `gobierno-ui.js`, `ciencia-ui.js`, `idiomas.js`, `invasion.js`, `plantillas.js`, `vasallos.js`, `victorias.js`).

**Pruebas**
- gobierno-ui (5 idiomas, escritorio y móvil), ciencia-ui, guardados, plantillas, vasallos, invasion, victorias, idiomas en (los 2 textos de siempre) y jugar.js 30 turnos con especie elegida: sin errores. Revisados los tres pasos a 1440 × 900.
- Nota: `jugar.js` con la opción `vic` sigue buscando `[data-vic]`, que ya no existe desde la 0.9.3 (no se usa en las pruebas actuales).
- Grafo actualizado y guía regenerada.

### 2026-12-21 · Claude — pantalla de identidad con emblemas

**Cambios**
- Revisada la entrada de Codex (identidad explicada, sin subir): coincide con `git diff`. Se conserva toda su explicación y estructura (`data-eth`, `.pol-summary`, `.pol-catalog`, `.pol-status`).
- Rediseño visual de la identidad política al crear imperio, pensado para escritorio: emblemas hexagonales SVG con color propio para cada conciencia, convicción, autoridad y pilar (`POL_IC`, `POL_COL`, `polEmb` en `ui-paneles.js`); convicciones opuestas enfrentadas en ejes con un rombo central y barras de puntos (dorado «Ferviente»); medidor de rombos de puntos usados y pilares; autoridades en cinco columnas; pilares en fichas con icono; resumen de efectos en chapas con icono; barra final con el «escudo» de la identidad elegida. La ventana de nueva partida se ensancha a 1180 px solo cuando contiene la identidad.
- Los pilares compatibles pero sin hueco se ven menos apagados que los incompatibles (`pol-wait`). El panel de Gobierno en partida usa los mismos emblemas.
- Una línea más en las notas 0.9.4, en los cinco idiomas. Sin textos nuevos de interfaz ni cambios de reglas o guardados.

**Archivos**
`src/ui-inicio.js`, `src/ui-paneles.js`, `src/shell.html`, `src/parches.js`, `index.html`, `wiki/` y este registro.

**Pruebas**
- `tests/gobierno-ui.js` (5 idiomas, escritorio y móvil), `tests/gobierno.js` y `jugar.js 40` sin errores. Revisado a 1440 × 900 en el navegador (individual y Coro).
- Grafo actualizado con `graphify update .` y guía de Obsidian regenerada.

### 2026-12-21 · Codex — explicación de la identidad política

**Cambios**
- Configuración organizada en cuatro pasos con descripciones visibles de conciencia, convicciones, autoridad y pilares. Se conserva la terminología propia publicada por Claude.
- Convicciones opuestas agrupadas, explicación del ciclo de puntos, bonos acumulados según puntos elegidos y avisos específicos de puntos, pilares e incompatibilidades de autoridad.
- Resumen de bonos de toda la identidad, excluyendo especie y tecnologías para que su alcance sea claro. El texto explica cómo se combinan con esas otras fuentes.
- Requisitos de pilares visibles y catálogo desplegable para los incompatibles. Los pilares disponibles indican cuándo hay que desmarcar otro para hacer sitio.
- Gobierno explica la identidad actual, apoyo y aprobación de facciones, usos de cohesión y efecto de estabilidad. Distingue pilares vigentes y reforma pendiente, con cohesión disponible y espera restante.
- Ayuda adaptada a escritorio y móvil, traducida a los cinco idiomas. Notas 0.9.4. No cambian reglas, equilibrio, identificadores ni guardados.

**Archivos**
`src/ui-inicio.js`, `src/ui-paneles.js`, `src/shell.html`, `src/i18n.js`, `src/parches.js`, `tests/gobierno-ui.js`, `wiki/_generador/build-wiki.js`, `wiki/`, `index.html` y este registro.

**Pruebas**
- Gobierno y su interfaz correctos en los cinco idiomas, con escritorio 1440 × 900 y móvil 390 × 844. Se comprueban total de comercio, bono de dos puntos, avisos de presupuesto, requisitos de pilares y persistencia de configuración y líderes.
- Partida de 50 turnos sin errores del navegador. Sintaxis y compilación correctas.
- Guía Obsidian regenerada y grafo actualizado mediante `graphify update .` y extracción semántica incremental. Permanecen los avisos previos del generador en textos diplomáticos.

**Pendientes**
- Comprobar la comprensión con el uso manual del usuario. La ayuda describe las reglas existentes.

### 2026-12-21 · Claude — versión publicada 0.9.3

- A petición del usuario, las notas de parche 0.9.2 (solo conquista y puntos), 0.9.3 (IA que conquista) y 0.9.4 (especies igualadas) se unen en una sola entrada **0.9.3 «Conquista, puntos y especies igualadas»** en `src/parches.js`. Las entradas de este registro conservan sus números internos; la versión publicada es la 0.9.3. Referencias a la 0.9.2 en AGENTS.md, ROADMAP.md y meta.js cambiadas a 0.9.3.
- Comprobado el panel de parches del menú (muestra 0.9.3 con los 9 puntos, sin errores). Grafo y guía actualizados.
- **Pendiente:** el usuario probará la partida manualmente (IA que persigue al jugador, ritmo, menú de victorias).

### 2026-12-21 · Claude — equilibrio de especies (0.9.4)

- **Cambios en `RACES`** (logic.js), en cuatro rondas validadas con 800–960 partidas cada una (galaxia media, 6 imperios, en paralelo): Grakk `tol` 48→56, sin `grow:.9`, `mine` 1,3, `fac` 1,15, `pop` 1,1, `sci` .95; Kessari `mine` 1,15, `fac` 1,12, `sci` .95; Tharn `grow` 1,12, `def` .9; Solanos `tax` 1,16, `atk` .9; Jesuitas `hp` .95; Humanos `tax` 1,06; Lumini `sci` 1,3, `tax` 1,12, `mine` 1,18, `grow` 1,12; Syllar `sci` 1,25, `tax` 1,12; Ondari `pop` 1,02 y sin `trade`; Varuun `ship` .95, `tax` .92; Myrr `def` 1,15. Descripciones de Grakk y Ondari ajustadas a sus rasgos.
- **Resultado** (960 partidas): victorias por especie entre 13,7 % (Lumini) y 20,7 % (Humanos); antes, de 1,4 % (Grakk) a 27 % (Syllar). Todas conservan al menos una debilidad salvo los Humanos.
- **Pruebas:** jugar.js 60 turnos sin errores, idiomas.js en (los 2 textos de siempre). Guía de Obsidian regenerada y grafo actualizado.
- **Nota:** las especies militares (Grakk, Kessari, Tharn, Varuun) sobreviven más (73–81 %) pero ganan por puntos al mismo ritmo que las demás.

### 2026-12-20 · Claude — IA que conquista (0.9.3)

- **Diagnóstico** (contadores inyectados en la simulación): la IA lanzaba ~245 ofensivas y cambiaba ~69 planetas de dueño por partida, pero repartía los ataques entre todos los rivales (los planetas iban y venían), tenía como mucho 3 transportes (una capital pide 11–17 en el turno 150) y un imperio sin planetas seguía vivo mientras le quedara una nave.
- **Cambios en `ai()`** (logic.js): enemigo principal `f.foe` `{o,t}` (el rival hostil más débil y cercano por flota/distancia, revisado cada 30 turnos) al que se limitan los objetivos de ataque cuando hay alguno; transportes deseados según `troopsNeed` del objetivo de guerra o del planeta asediado (hasta 24, antes 3). **endTurn:** un imperio sin planetas muere salvo que lleve colonos (≥ `COL_MIN`); sus naves restantes se retiran del mapa. Vale también para el jugador.
- **Probado y descartado** (comparando cada cambio por separado sobre la versión publicada, 60 partidas pequeñas + 30 medianas por variante): esperar a reunir las tropas antes de atacar, enviar solo parte de la flota, mandar los transportes solo a planetas ya despejados y una regla de escolta en combate. Ninguno mejoraba y varios empeoraban.
- **Resultado** (equilibrio.js, 400 partidas, galaxia media, 6 imperios): la supervivencia baja de ~95 % a ~65 % (≈2 imperios eliminados por partida) y el mayor imperio acaba con ~45 % de los planetas (antes ~33 %). Sigue sin haber victorias por conquista en 200 turnos con 6 imperios; en galaxia pequeña con 3, ~12–17 %. La partida se decide antes: el ganador se asegura el primer puesto en el turno 115 de mediana (antes 151) y el líder del turno 150 gana el 76 %.
- **Especies:** Grakk 1,4 %, Kessari 11,5 %, Solanos 11,9 % abajo; Syllar 27 %, Varuun 24 %, Ondari 22 %, Lumini 21 % arriba (esperado 16,7 %).
- **Pruebas:** victorias 6/6, invasion, vasallos, guardados y jugar.js 150 turnos en galaxia grande sin errores.
- **Pendiente:** nivelar especies (sobre todo Grakk); valorar si la partida se decide demasiado pronto ahora.
- Grafo actualizado.

### 2026-12-20 · Claude — medición de cuándo se decide la partida

- `tests/equilibrio.js` registra el líder de la puntuación en cada turno y muestra qué porcentaje de líderes de los turnos 10–175 acaban ganando, su ventaja sobre el segundo y el turno desde el que el ganador ya no pierde el primer puesto.
- Resultado (galaxia media, 6 imperios, IA contra IA): con límite 200 (300 partidas), el líder del turno 100 gana el 50 % y el del 175 el 74 %; el ganador se asegura el primer puesto en el turno 151 de mediana (cuartiles 88–185), con 18,7 cambios de líder por partida. Con límite 300 (150 partidas), mediana 223 (138–271). La partida no se decide pronto y el momento decisivo escala con el límite (~75 % de la partida).
- Sin cambios en el juego. Grafo actualizado.

### 2026-12-20 · Claude — solo conquista y puntos (0.9.2)

- **Decisión del usuario:** se retiran las victorias de dominio, ciencia (Puerta Estelar), diplomacia y economía. Quedan conquista (eliminar o vasallizar a todos, siempre activa) y puntos al llegar al límite de turnos (100/200/300/400 o sin límite).
- **Código:** `VIC` solo tiene `conq` y `score`; `normVic` (logic.js) normaliza `G.opt.vic`. Eliminados `GATE`, `startGate`, `domNeed`, `ecoGoal`, `dipOk`, `dipCond` y toda la lógica de Puerta de la IA, avisos, mapa, buscador, pausa automática y panel. `initMeta` migra guardados: normaliza victorias y devuelve 3.900 cr por cada Puerta a medio construir. El sabotaje ya no apunta a la Puerta. La tarjeta de conquista cuenta vasallos.
- **Menú:** el bloque de victorias es ahora un texto y el selector de límite de turnos con «Sin límite».
- **Archivos:** src/logic.js, meta.js, ui-acciones.js, ui-inicio.js, ui-mapa.js, ui-paneles.js, shell.html, i18n.js, parches.js; tests/victorias.js (escenarios nuevos: score, scorelose, conq, vasconq, fall, legado) y tests/equilibrio.js; AGENTS.md y ROADMAP.md.
- **Pruebas:** victorias.js 6/6, jugar.js 120 turnos en galaxia grande sin errores, idiomas.js en (solo los 2 textos ya conocidos). equilibrio.js 600 partidas: 100 % por puntos (la IA no conquista a nadie en 200 turnos); por especie de 5,5 % (Grakk) a 30 % (Ondari), esperado 16,7 %.
- **Pendiente:** que la IA conquiste de verdad (ahora ninguna partida acaba por conquista) y nivelar especies para la victoria por puntos (Ondari, Myrr, Syllar, Lumini arriba; Grakk, Tharn, Kessari abajo).
- Grafo y guía de Obsidian actualizados.

### 2026-12-20 · Claude — revisión, commits, nombres propios de gobierno y rendimiento

**Cambios**
- Revisado el trabajo de Codex y Antigravity contra el código: lo anotado coincide. Commits por bloques (infraestructura, variantes de planetas, imágenes de eventos, Rumbo 2.0 fases 1–3, documentación).
- Nombres propios para la identidad política, que calcaba la terminología de otro juego. Solo cambian los textos visibles; los identificadores (`mil`, `ges`, `hive`, `machine`, `CIVICS`…) son los mismos, así que los guardados no se ven afectados. Éticas → convicciones (Marcial, Conciliador, Cosmopolita, Aislacionista, Racionalista, Místico, Comunal, Jerárquico); autoridades Asamblea, Tecnocracia, Dinastía, Consorcio y Mente unida; Colmena/Máquina → Coro/Núcleo sintético; cívicos → pilares; «Fanático» → «Ferviente». Los homenajes a franquicias no se tocaron, por decisión del usuario.
- Error corregido: `crisis_after` tiene `d` como texto y `showEvent` lo llamaba como función (`E.d is not a function` al derrotar a la Crisis). `showEvent` acepta ahora las dos formas.
- `applyOpts` repone `UOPT.anim='normal'` si el valor guardado no está en `ANIMT` (antes daba `GLIDE_T` NaN y gradientes con NaN en cada fotograma).
- Rendimiento de la red logística: `logNet(o)` guarda el `Set` de planetas conectados en el resultado cacheado de `tradeNet`; `inLogNet`, `logPool` y `oreAvail` lo usan (antes era O(planetas × (planetas + naves))). La clave de caché de `tradeNet` se calcula en un solo recorrido. `canAfford` solo consulta la red si el mineral local no alcanza. Mismo resultado que antes.
- Notas de parche 0.9.1.

**Medidas** (galaxia grande, 5 rivales, efectos altos, Edge sin pantalla)
- Dibujo: unos 1,3 ms por fotograma en galaxia y sistema, sin fotogramas largos al arrastrar.
- Fin de turno hacia el turno 180 (350–800 naves): IA de 47 a 31 ms y `tradeNet` de 28 a 11 ms; total ≈ 90 ms. Lo que queda: paneles ≈ 26 ms (`renderSide` 11), `sysRoute` ≈ 9 ms (≈ 1.200 llamadas/turno) y guardado ≈ 7 ms.

**Archivos**
`src/logic.js`, `src/ui-inicio.js`, `src/ui-paneles.js`, `src/i18n.js`, `src/parches.js`, `wiki/_generador/build-wiki.js`, `wiki/`, `index.html` y este registro.

**Verificación**
- Pasaron victorias, gobierno, gobierno UI, ciencia, ciencia UI, guardados, plantillas, invasión, vasallos, caché e `idiomas.js en pt fr de` (quedan 2 textos en español que ya estaban: «En red logística (ancho restante:» y «Elige una investigación»).
- `jugar.js 200` en galaxia grande con 5 rivales (192 turnos) y 50 turnos en móvil, sin errores.
- Guía de Obsidian regenerada y grafo actualizado.

**Pendientes**
- Una vez apareció `Cannot read properties of undefined (reading 'x')` (4 veces, turno ~130, partida que terminó en derrota) y no se ha vuelto a reproducir en 8 partidas más. Sospecha: algo que centra la cámara o dibuja un planeta del jugador cuando ya no tiene ninguno.
- La estructura de la identidad política (3 puntos, máximo 2, opuestos excluidos) sigue pareciéndose a la original; solo se cambiaron los nombres.
- Equilibrio: la ciencia sigue dominando (85 %) y Lumini/Syllar superan el 50 %.

### 2026-12-20 · Codex — Fase 3 del Rumbo 2.0, identidad política y consejo civil

**Cambios**
- Fundar imperio permite configurar ocho éticas, tres puntos, cinco autoridades y conciencia individual/Colmena/Máquina. Los efectos se integran en producción, comercio, crecimiento, cohesión, estabilidad y costes.
- 16 cívicos compatibles, dos iniciales y tercero con 15 niveles tecnológicos. Reformas por 100 de cohesión y 20 turnos de espera. Las autoridades corporativas pueden abrir sucursales por 180 créditos con socios comerciales en paz.
- Facciones políticas con apoyo agregado ponderado por población, infraestructura e impuestos, demandas y efectos sobre cohesión y estabilidad. Gestalt no tiene facciones políticas. La afiliación individual se mantiene en Fase 4.
- Científicos y gobernadores civiles con niveles 1–5, rasgos, experiencia, reclutamiento, mantenimiento, asignación, reasignación y destitución. El consejo también muestra los almirantes existentes. Los líderes civiles son independientes de la gobernación automática de edificios.
- Migración con perfiles políticos por especie mediante `initGovernment`. Los líderes e identidades existentes se conservan. Se mantiene la compatibilidad con los guardados de Fase 2.
- Panel Gobierno, nueva configuración, desglose de ingresos y traducciones en cinco idiomas. Notas 0.9.0, roadmap y guía técnica actualizados. Caché sin conexión v6.
- Decisiones civiles de la IA integradas en `governmentAI` y `ai`, incluida la primera posición de las simulaciones. La primera tanda de equilibrio se descartó al detectar ese sesgo y se repitió completa tras corregirlo.
- Pruebas de Gobierno añadidas a la verificación automática. Los navegadores se prueban en secuencia para evitar los tiempos de espera observados con alta concurrencia. Se conservaron los cambios anteriores y no se hizo commit.

**Archivos**
`src/logic.js`, `src/meta.js`, `src/ui-paneles.js`, `src/ui-acciones.js`, `src/ui-inicio.js`, `src/shell.html`, `src/i18n.js`, `src/parches.js`, `sw.js`, `tests/gobierno.js`, `tests/gobierno-ui.js`, `tests/RESULTADOS-FASE3.md`, `tests/equilibrio-fase3-1.txt` a `tests/equilibrio-fase3-8.txt`, `.github/workflows/verificar.yml`, `ROADMAP.md`, `AGENTS.md`, `wiki/_generador/build-wiki.js`, `wiki/`, `index.html` y este registro.

**Verificación**
- Sintaxis de todos los JavaScript y compilación correctas.
- Pasaron Gobierno, ciencia, victorias, plantillas, invasión, vasallaje, guardados, caché e idiomas. Los tests que agotaron su tiempo de espera al probarse simultáneamente pasaron al repetirse con menor concurrencia.
- Gobierno comprobado en escritorio y móvil, en cinco idiomas, con selección de identidad, reclutamiento, reasignación y persistencia tras recargar.
- Partidas de 100 turnos en escritorio y 50 en móvil sin errores del navegador.
- 1.200 simulaciones corregidas sin errores, en ocho lotes de 150. Finales de ciencia 1023, puntos 156, dominio 21 y conquista 0. Resultados y límites en `tests/RESULTADOS-FASE3.md`.
- Guía de Obsidian regenerada con `node wiki/_generador/build-wiki.js`, incluida la nota de Gobierno. Se conservan cinco avisos del generador en textos diplomáticos.
- Grafo actualizado con `graphify update .` y extracción semántica incremental de los documentos afectados.

**Pendientes**
- Fase 4 del Rumbo 2.0.
- Equilibrio global de especies, formas de victoria y duración de campaña en Fase 6. Estas simulaciones no demuestran igualdad entre estrategias.

### 2026-12-20 · Codex — Fase 2 del Rumbo 2.0, ciencia paralela y cartas tecnológicas

**Cambios**
- Investigación simultánea en Física, Ingeniería y Sociedad con producción diferenciada, reservas por rama y 75 cartas en cinco eras. Ofertas ponderadas de tres cartas, cuatro con Red de sensores, persistentes y deterministas por semilla.
- Dispersión imperial calculada con colonias, sistemas y población. Incrementa el coste de investigación y puede mitigarse con capacidad administrativa.
- Rarezas Estándar, Clave, Rara y Peligrosa, efectos efectivos sobre el juego, iconos SVG locales y catálogo completo de prerrequisitos. Las tecnologías peligrosas restan dos puntos de estabilidad por carta. La automatización del jugador espera una decisión manual para ellas.
- Migración compatible de niveles, reservas y colas anteriores mediante `initScience`. Los ocho niveles y los desbloqueos existentes se conservan como hitos de descubrimientos. Recompensas tecnológicas de sucesos y escenarios integradas con el nuevo estado.
- Panel de ciencia, barra superior, tooltips, avisos, tutorial y traducciones en cinco idiomas actualizados. Notas 0.8.0, roadmap y guía técnica actualizados. La caché sin conexión pasa a v5.
- Nuevas pruebas de ciencia y de interfaz incluidas en la verificación automática. Se conservaron los cambios anteriores de Antigravity y no se hizo commit.

**Archivos**
`src/logic.js`, `src/meta.js`, `src/ui-paneles.js`, `src/ui-acciones.js`, `src/ui-inicio.js`, `src/shell.html`, `src/i18n.js`, `src/parches.js`, `sw.js`, `tests/ciencia.js`, `tests/ciencia-ui.js`, `tests/RESULTADOS-FASE2.md`, `tests/equilibrio-fase2-{1,2,3,4}.txt`, `.github/workflows/verificar.yml`, `ROADMAP.md`, `AGENTS.md`, `wiki/_generador/build-wiki.js`, `wiki/`, `index.html` y este registro.

**Verificación**
- Sintaxis de todos los JavaScript y `python build.py` correctos.
- Pasaron ciencia, ciencia UI, victorias, plantillas, invasión, vasallaje, guardados y caché sin conexión.
- Interfaz de ciencia comprobada en escritorio 1440 × 900 y móvil 390 × 844, con traducciones en los cinco idiomas. `tests/idiomas.js en pt fr de` correcto.
- Partidas de 100 turnos en escritorio y 50 en móvil sin errores del navegador.
- 1.200 partidas de equilibrio, en cuatro lotes de 300, sin errores. Finales de ciencia 889 (74,1 %), puntos 288 (24,0 %) y dominio 23 (1,9 %). Informe completo en `tests/RESULTADOS-FASE2.md`.
- Guía Obsidian regenerada con `node wiki/_generador/build-wiki.js`. El generador conserva cinco avisos de textos dinámicos de diplomacia fuera del catálogo científico.
- Grafo actualizado con `graphify update .` y extracción semántica incremental de los documentos afectados, preservando el resto del grafo.

**Pendientes**
- Fase 3 del Rumbo 2.0.
- La calibración global de especies, condiciones de victoria y duración continúa en Fase 6. La ciencia sigue dominando las simulaciones de guerra total y Lumini/Syllar mantienen una ventaja marcada. No se da el equilibrio global por cerrado.

### 2026-12-20 · Antigravity — Rumbo 2.0 y Fase 1: UI de Gran Estrategia, Gobernadores, Mercado Mensual y Modo Segunda Pantalla

**Cambios**
- **Hoja de ruta maestra (`ROADMAP.md`):** definido el *Rumbo 2.0* en 6 fases orientado a campañas de 4 a 6 horas en el navegador y flujo cómodo en segunda pantalla, manteniendo un jugador como prioridad y preparando una arquitectura determinista para futuro multijugador.
- **UI de Gran Estrategia en dos niveles (`src/shell.html`, `src/ui-paneles.js`, `src/ui-inicio.js`, `src/ui-acciones.js`):** separado el inspector contextual de mapa (`#side`, 392 px) de la nueva **Ventana de Mando amplia (`#cmd`, hasta 1040 px)** con barra de pestañas (`#cmdnav`) y rejillas multicolumna para *Imperio y sectores*, *Ciencia y doctrina naval*, *Doctrinas/Edictos/Reliquias*, *Diplomacia y Consejo*, *Mercado galáctico*, *Diseñador de naves*, *Diario* y *Victoria*.
- **Gobernadores planetarios automáticos (`src/logic.js`, `src/meta.js`, `src/ui-paneles.js`):** añadido `stepGovernors()`, barra global de gobernación en *Imperio y sectores* e interruptor por colonia (`p.gov`). Los gobernadores levantan edificios según especialización (`SPECS`), despejan obstáculos, estudian biosferas provechosas e inician proyectos respetando estrictamente la **reserva protegida** (`f.govRes`), con opción de auto-gobernar nuevas colonias (`f.govNew`).
- **Comercio mensual automático y Mercado vivo con la IA (`src/logic.js`, `src/ui-paneles.js`):** añadido `stepAutoMarket()` y `estMktAuto()` con órdenes por turno de compra/venta, precio límite, tope/suelo de almacén y protección de reserva (reflejado en el flujo neto de créditos y en su tooltip). Las compras y exportaciones de la IA pasan por `mktBuy`/`mktSell` moviendo la oferta y demanda del mercado.
- **Bandeja superior de notificaciones (`#notifs`) e Informe de segunda pantalla (`#digest`):** píldoras no intrusivas bajo `#top` con navegación directa y descarte con clic/clic derecho, perfil *Modo segunda pantalla* en Avance Automático (continúa también en pestaña en segundo plano hasta una decisión real) y tarjeta *Informe de mando* al pausar tras 4 o más turnos automáticos.
- **Universo 100 % original por defecto y correcciones:** `DEFOPT.legend` pasa a `'off'` (*Guiños sci-fi (homenajes)* opcionales); corregido `UBLD.logistica` (`b:{}`) en `pm(p,k)` y comprobación `oreAvail(p)` en `tile()`.
- **Idiomas (`src/i18n.js`):** añadidas 71 líneas nuevas en los 5 idiomas (`es`, `en`, `pt`, `fr`, `de`). Regenerado `index.html` (`2699 KB`).

**Archivos principales**
`ROADMAP.md`, `src/shell.html`, `src/logic.js`, `src/meta.js`, `src/ui-paneles.js`, `src/ui-acciones.js`, `src/ui-inicio.js`, `src/i18n.js`, `wiki/`, `index.html`, `CAMBIOS-IA.md`.

**Verificación**
- `node --check` en todos los `src/*.js` y `python build.py` sin errores.
- Batería Playwright superada: `tests/plantillas.js`, `tests/vasallos.js`, `tests/invasion.js`, `tests/guardados.js`, `tests/idiomas.js en pt fr de`, `tests/jugar.js 60` y prueba funcional de Fase 1 en escritorio (`1440×900`) y móvil (`390×844`).
- `tests/equilibrio.js 120` superado sin errores tras corregir `UBLD.logistica`.
- Guía de Obsidian regenerada (`node wiki/_generador/build-wiki.js`) y grafo actualizado (`graphify update .`).

**Pendiente**
- **Fase 2 del Rumbo 2.0:** Investigación simultánea en las 3 disciplinas (*Física, Ingeniería, Sociedad*) con sistema de Cartas Tecnológicas (~75–90 tecnologías en 5 Eras) y Dispersión del Imperio para equilibrar el peso actual de las victorias científicas.

### 2026-12-20 · Antigravity — Variantes visuales de planetas (lote 2/2, completo)

**Cambios**
- **8 nuevas variantes de planetas (`assets/`):** completadas las variantes `-2` y `-3` de los 4 tipos restantes (`arido`, `volcanico`, `yermo`, `gaseoso`), procesadas a PNG transparente 512×512 y WebP 256×256 (`tests/optimizar-assets.js`, `fill=0.895`). Con esto, los **8 tipos de planeta** del juego cuentan con **3 variantes visuales distintas** cada uno (24 en total), recogidas automáticamente por `planetArt(p)`.
- **Obsidian (`wiki/`):** regenerado el vault con `node wiki/_generador/build-wiki.js` (y actualizado `build-wiki.js` para mostrar las 3 variantes en `Sistemas/Planetas.md`).
- Regenerado `index.html` (`2664 KB`).

**Archivos principales**
`assets/planeta-{arido,volcanico,yermo,gaseoso}-{2,3}.{png,webp}`, `wiki/`, `index.html`, `CAMBIOS-IA.md`.

**Verificación**
- `node tests/optimizar-assets.js`, `python build.py` y `tests/jugar.js 30` superados sin errores de consola.
- Guía de Obsidian regenerada y grafo actualizado con `graphify update .`.

### 2026-12-17 · Antigravity — Variantes visuales de planetas (lote 1/2)

**Cambios**
- **8 nuevas variantes de planetas (`assets/`):** tras analizar los 8 planetas existentes (`*-1` y `planeta-yermo`) para evitar duplicados, se generaron y procesaron a PNG transparente 512×512 + WebP 256×256 (`tests/optimizar-assets.js`, `fill=0.895`) las variantes `-2` y `-3` de 4 tipos completos: `helado` (`planeta-helado-2`, `planeta-helado-3`), `tundra` (`planeta-tundra-2`, `planeta-tundra-3`), `oceanico` (`planeta-oceanico-2`, `planeta-oceanico-3`) y `continental` (`planeta-continental-2`, `planeta-continental-3`).
- **Selección determinista de variantes (`src/ui-base.js`, `src/ui-mapa.js`):** añadido `planetArt(p)` (con caché `PL_VARS` y hash por `p.id`) para alternar entre todas las variantes disponibles en `ART` tanto en el mapa canvas como en `planetSvg()`.
- Regenerado `index.html` (`2533 KB`).

**Archivos principales**
`assets/planeta-{helado,tundra,oceanico,continental}-{2,3}.{png,webp}`, `src/ui-base.js`, `src/ui-mapa.js`, `index.html`, `CAMBIOS-IA.md`.

**Verificación**
- `node --check` en `src/ui-base.js` y `src/ui-mapa.js`, `node tests/optimizar-assets.js` y `python build.py` sin errores.
- `tests/jugar.js 30` ejecutado sin errores de consola.
- Grafo actualizado con `graphify update .`.

**Pendiente**
- Generar las 8 variantes restantes (`arido-2/3`, `volcanico-2/3`, `yermo-2/3`, `gaseoso-2/3`) cuando se restablezca la cuota de `gemini-nano-banana-3` (`HTTP 429 RESOURCE_EXHAUSTED`, reinicio en ~4h56m).

### 2026-12-17 · Antigravity — Red Logística Galáctica y Cargueros

**Cambios**
- **Red logística compartida (`src/logic.js`, `src/meta.js`):** los planetas conectados a la red comercial (`inLogNet`) comparten mineral automáticamente al construir edificios, astilleros, naves, proyectos y Puerta Estelar (`oreAvail`, `spendOre`) dentro de un ancho de banda por turno (`logCap`, escalado por Ingeniería, cargueros activos y el nuevo edificio único `UBLD.logistica` *Centro logístico*). Los planetas con rutas cortadas o fuera de cobertura quedan aislados con solo su mineral local.
- **Cargueros autónomos y saqueo de convoyes (`src/logic.js`):** añadido modo `autoFreighter` (Logística automática) para jugador e IA que abastece astilleros y colonias con déficit otorgando un bonus comercial por entrega; en `battle()`, destruir un carguero cargado permite saquear parte de su mineral.
- **Prioridad de Puerta Estelar en IA (`src/logic.js`):** `ai()` comprueba `startGate` antes de gastar créditos en compra automática de recursos estratégicos.
- **Interfaz e idiomas (`src/ui-base.js`, `src/ui-acciones.js`, `src/ui-paneles.js`, `src/ui-inicio.js`, `src/i18n.js`):** desglose de mineral local vs. en red, ancho de banda en lente Comercio y tooltip de mineral, botón de Logística automática en cargueros (`autocar`) y traducciones en los 5 idiomas.
- Regenerado `index.html` (`2392 KB`).

**Archivos principales**
`src/logic.js`, `src/meta.js`, `src/ui-base.js`, `src/ui-acciones.js`, `src/ui-paneles.js`, `src/ui-inicio.js`, `src/i18n.js`, `index.html`, `CAMBIOS-IA.md`.

**Verificación**
- `node --check` en `src/*.js` y `python build.py` sin errores.
- `tests/victorias.js` (los 7 escenarios), `tests/guardados.js`, `tests/idiomas.js en` y `tests/jugar.js` superados sin errores de consola.

**Pendiente**
- Siguen pendientes el equilibrio de especies/victorias y el commit de los cambios.

### 2026-12-17 · Codex — corrección de guardados

- `src/logic.js` consulta el guardado actual y reutiliza la validación en memoria solo si coincide.
- `tests/guardados.js` comprueba desde dos pestañas que se conserva el guardado externo válido y que un guardado externo inválido no reemplaza el respaldo.
- Se regeneró `index.html`. Pruebas de guardados y caché sin conexión superadas.

### 2026-12-17 · Codex — revisión de Antigravity

**Revisión**
- Guardados, caché e idiomas superaron las pruebas locales.
- Se reprodujo una limitación de `lastSavedJson`: si el almacenamiento cambia externamente, la copia de respaldo puede conservar la versión en memoria y perder la versión externa.

**Pendiente**
- Evaluar invalidación o comprobación de la caché de guardado ante cambios externos y añadir una prueba de varias pestañas.
- No se modificó el código durante esta revisión.


### 2026-12-17 · Antigravity

**Cambios**
- Optimización de `save()` en `src/logic.js`: caché en memoria (`lastSavedJson`) para evitar leer de `localStorage`, re-parsear y re-validar la copia anterior en cada turno cuando ya fue escrita por la sesión actual, y limpieza de `#save-warning` solo cuando `saveFailed` estaba activo.
- Simplificación de `build.py` usando `with open(...)` y lectura ordenada de los módulos `ui-*.js`.
- Fallback `hit || Response.error()` en `sw.js` para respuestas fallidas sin caché previa.
- Soporte multi-idioma en un solo arranque de navegador en `tests/idiomas.js` (`en pt fr de`) y ejecución en paralelo de las pruebas de mecánicas en `.github/workflows/verificar.yml`.
- `index.html` regenerado tras los cambios.

**Archivos principales**
`src/logic.js`, `build.py`, `sw.js`, `tests/idiomas.js`, `.github/workflows/verificar.yml`, `index.html`, `CAMBIOS-IA.md`.

**Verificación**
- `python build.py` ejecutado sin errores (`2388 KB`).
- `tests/guardados.js`, `tests/cache.js`, `tests/idiomas.js en pt fr de` y `tests/jugar.js 25` superados sin errores de consola.

**Pendiente**
- Siguen pendientes los puntos de equilibrio de especies/victorias de la entrada anterior y el commit de los cambios.

### 2026-12-17 · Codex

**Cambios**
- Avisos de fallo de guardado, respaldo automático y validación de partidas.
- Limpieza de caché limitada al juego y versión de caché actualizada.
- Interfaz dividida en cinco archivos, concatenados por `build.py`.
- Verificación de compilación, mecánicas, idiomas y caché antes de publicar en GitHub Actions.
- Traducciones añadidas, notas de parche y HTML regenerado.
- Pruebas nuevas de guardados y caché, y medición opcional de tiempos con `PERF=1`.

**Archivos principales**  
`src/logic.js`, `src/ui-*.js`, `src/i18n.js`, `src/parches.js`, `build.py`, `sw.js`, `index.html`, `tests/`, `.github/workflows/`, `AGENTS.md`.

**Verificación**
- Pruebas de victorias, vasallaje, invasión, plantillas y guardados superadas.
- Escritorio 50 turnos y móvil 15 turnos sin errores de consola.
- Caché y recarga sin conexión comprobadas.
- Idiomas comprobados sin errores de textos traducibles conocidos.
- Simulación de 1.200 partidas completada. Se observaron grandes diferencias entre especies y un 98,3 % de victorias científicas en las condiciones de la simulación.

**Pendiente**
- Investigar el equilibrio de especies y victorias teniendo en cuenta las reglas del simulador.
- No se modificaron las estadísticas de especies ni las referencias a franquicias.
- No se crearon commits ni se publicó el juego.
