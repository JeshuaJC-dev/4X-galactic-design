# Hoja de ruta: Imperios del Vacío

Ideas para convertir el prototipo en un juego completo. Están agrupadas por tema y ordenadas por prioridad dentro de cada grupo. Cada idea marca su esfuerzo aproximado: **S** (unas horas), **M** (un día) o **L** (varios días).

Marca con `[x]` lo que vayas terminando.

## Lo que ya existe

- [x] Galaxia aleatoria de 54 planetas con niebla de guerra.
- [x] 12 especies con temperatura ideal, tolerancia y rasgos.
- [x] Economía: impuestos, población, minas, fábricas, laboratorios, defensas, astilleros y mineral por planeta; importación de mineral.
- [x] Ciencia: 5 ramas de 6 niveles; desbloquea crucero, destructor y acorazado.
- [x] 7 tipos de nave, flotas, reparación en planetas propios. El combustible y el suministro se retiraron: solo queda el **mantenimiento** por turno.
- [x] **Tipos de sistema**: estrella binaria, púlsar, nebulosa interior, tormentas iónicas, sistema metálico, disco protoplanetario, fulguraciones, nube de cometas y megaestructura en ruinas, cada uno con su aspecto y su efecto.
- [x] **Objetos espaciales explotables**: cinturones, asteroides, cometas, nubes de deuterio, pecios y microagujeros negros en los sistemas, con estaciones de extracción.
- [x] **Diseñador de naves**: plantillas con casco, armas, defensas y auxiliares; etiquetas de clase y función en listas y mapa.
- [x] **Invasión planetaria**: guarnición en cada planeta, bombardeo con naves en asedio, desembarco de transportes de tropas y combate terrestre de varios turnos.
- [x] **Estados vasallos**: exige vasallaje a un rival mucho más débil (cohesión), imponlo en un tratado de paz o acepta su juramento. Pagan tributo, luchan en tus guerras y se independizan si se hacen fuertes y te guardan rencor.
- [x] Combate automático y conquista de planetas.
- [x] 3 imperios de IA que colonizan, investigan y atacan.
- [x] Diplomacia con el jugador: líderes con personalidad, opinión, paz y guerra, comercio, tributos, regalos.
- [x] 11 anomalías y 6 sucesos internos con decisiones; 12 tipos de objetivos con recompensa.
- [x] Interfaz de 4X: barra de recursos, lista lateral, avisos, minimapa, vistas del mapa, clic derecho, atajos, móvil.

## 1. El bucle de partida (prioridad máxima)

Lo que hace que una partida tenga principio, nudo y final.

- [x] **Pantalla de inicio** con imagen de portada, "Continuar", "Nueva partida", "Cómo jugar" y créditos. (S) — La portada se dibuja con código hasta que exista `assets/portada`.
- [x] **Opciones de partida**: tamaño de galaxia (pequeña 30, media 54, grande 90 planetas), número de rivales (1–5), dificultad (la IA recibe bonos o penalizaciones), semilla para repetir una galaxia, forma de la galaxia (disco, espiral, anillo, cúmulos). (M)
- [x] **Varias formas de ganar**, elegibles al empezar: (M)
  - Conquista: eliminar a todos los rivales (ya existe).
  - Dominio: controlar el 60 % de los planetas.
  - Científica: completar todas las ramas y construir un megaproyecto ("Puerta Estelar") en 10 turnos.
  - Económica: acumular una cantidad de créditos o mantener comercio con todos.
  - Por puntos: la mejor puntuación en el turno 200 (límite elegible: 100, 200 o 300).
  - Diplomática (añadida): paz, comercio y opinión amistosa con todos los supervivientes durante 20 turnos.
  - Las IAs también pueden ganar por dominio, ciencia (construyen su propia Puerta Estelar) o puntos.
- [x] **Puntuación** visible en todo momento (planetas, población, ciencia, flota, objetivos). (S)
- [x] **Pantalla final con gráficas**: evolución de planetas, población, flota y ciencia de cada imperio turno a turno, y un resumen de momentos clave. Guardar un historial ligero por turno en `G.hist`. (M) — También se pueden consultar durante la partida desde el panel de victoria.
- [x] **Varias ranuras de guardado** y exportar o importar la partida como archivo `.json` (para copia en la nube) o como texto. (S) — 3 ranuras locales, descarga/carga directa de archivo `.json` y texto `IV2:...` accesibles desde la barra superior y la pantalla de inicio.
- [ ] **Modo hierro** (un solo guardado, sin deshacer). (S)

## 2. Galaxia y planetas

- [x] **Tipos de planeta** según temperatura y tamaño: helado, tundra, oceánico, continental, árido, volcánico, yermo y gigante gaseoso. Cada tipo con su sprite y modificadores (oceánico +crecimiento, volcánico +minería, gaseoso no habitable pero reposta combustible en órbita). (M)
- [x] **Rasgos de planeta**: anillos, lunas ricas, campo magnético, ruinas antiguas, geotermia activa, atmósfera tóxica, fauna peligrosa y mundo hogar abandonado. Los rasgos ocultos se descubren al visitar el planeta. (M)
- [x] **Terraformación**: proyecto planetario (320 cr + 180 min) que mueve la temperatura 5° por turno hacia la ideal y purifica atmósferas tóxicas. Requiere Biología 3. (S)
- [x] **Niebla de exploración espacial**: los sistemas sin escanear ocultan su tipo, sprite, habitabilidad, recursos, rasgos y agujeros de gusano hasta entrar en el alcance de tus sensores; descubrir mundos habitables lanza aviso y pulso en el mapa. (S)
- [x] **Red de rutas estelares (hipervías)**: modo de galaxia opcional (`Espacio libre` o `Rutas estelares`) que conecta los planetas en una red con cuellos de botella estratégicos y enrutamiento multi-salto. (M)
- [ ] **Elementos del mapa**: (L) — *Nebulosas* (reducen sensores enemigos a la mitad) y *Agujeros de gusano* (salto en 1 turno) ya implementados; quedan:
  - Campos de asteroides: frenan a las flotas, pero se pueden minar.
  - Agujeros negros: impiden pasar y dan investigación si los estudias.
  - Estrellas de neutrones: dañan a las naves que se quedan cerca.
- [x] **Especialización de planetas**: elegir un enfoque (minero, industrial, científico, fortaleza, astillero) que da bonos y muestra su icono propio en el mapa. (S)
- [x] **Felicidad o estabilidad** por planeta: depende de impuestos, guerra, defensas, enfoque *Fortaleza* y edictos; alta estabilidad da +10 % producción, baja penaliza −20 % y por debajo del 25 % provoca disturbios. (M)
- [x] **Edictos de imperio**: 4 políticas activables con Cohesión (*Sobrecarga Industrial*, *Fomento Científico*, *Ley Marcial* y *Flota de Emergencia*) con coste de mantenimiento y compensaciones claras. (S)
- [x] **Excavaciones arqueológicas**: proyectos de 4 turnos en planetas propios con *Ruinas antiguas* o *Mundo hogar abandonado* que otorgan Reliquias permanentes del imperio. (M)
- [x] **Biosferas y obstáculos**: vida nativa con ventajas y desventajas que se puede estudiar, aprovechar o erradicar, y obstáculos que restan población y espacio de construcción hasta despejarlos con la ciencia necesaria. (M)
- [x] **Puntuación ampliada**: economía, reliquias, amenazas abatidas (Crisis y leviatanes) y el 10 % de la puntuación de tus socios, además de planetas, población, ciencia, flota y objetivos. Tras ganar puedes seguir jugando. (S)
- [x] **Red comercial interna**: los planetas envían su comercio a la capital o a una Lonja; las naves hostiles cortan las rutas. Lente *Comercio*. (M)
- [ ] **Edificios únicos** por planeta con espacios limitados (centro de investigación, bolsa de comercio, escudo planetario, ascensor orbital). (M)

## 3. Especies y población

- [ ] **Más especies** (8–10 en total) y algunas desbloqueables. (S por especie) — Hecho: 12 especies (Jesuitas, Ondari, Grakk, Syllar, Varuun y Myrr añadidas). Faltan las desbloqueables.
- [ ] **Rasgos más variados**: acuáticos, litófagos (comen mineral), nómadas (naves más baratas), longevos, telepáticos (ven más lejos). (M)
- [ ] **Poblaciones mixtas**: al conquistar un planeta conservas a sus habitantes; cada especie habita mejor su clima. (L)
- [ ] **Especies nativas primitivas** en algunos planetas: integrarlas, protegerlas o explotarlas. (M)
- [ ] **Crear tu propia especie** con puntos de rasgos. (M)

## 4. Ciencia

- [ ] **Árbol de ciencia con dependencias** en lugar de ramas lineales, con tecnologías que desbloquean edificios, módulos y decisiones. Mostrarlo como un grafo. (L)
- [ ] **Tecnologías raras** que solo salen de anomalías o ruinas. (S)
- [ ] **Robo de tecnología** mediante espías. (M)
- [x] **Doctrinas y Sendas de Ascensión**: recurso de Cohesión para desbloquear 4 árboles de Doctrinas (*Expansión*, *Supremacía*, *Prosperidad*, *Descubrimiento*, 12 rasgos) que culminan al 4.º rasgo en una Senda de Ascensión única por partida (*Sintética*, *Biológica* o *Energética*). (L)
- [x] **Megaproyectos**: Puerta Estelar (victoria científica) más 3 megaproyectos de partida tardía desbloqueados a 15 niveles de ciencia: *Matriz de Sensores* (revela toda la galaxia), *Megaastillero* (2 naves/turno y −15 % coste) y *Recolector Estelar* (+90 cr y +40 combustible/turno). (M)
- [ ] **Megaproyectos multifase y visibles en el mapa**: proyectos en varias etapas con decisiones, cambios visibles en el mapa galáctico y competencia o cooperación entre imperios. (M)

## 5. Naves y combate

- [x] **Diseñador táctico ligero de flotas**: doctrina de armamento (*Láser*, *Cinética*, *Misiles*) y defensa (*Escudos*, *Blindaje*, *Punto de defensa*) con ventajas cruzadas en combate, visible en Ciencia, Diplomacia e Informes de batalla. (M) — El diseñador completo por módulos queda como expansión futura.
- [x] **Mejorar naves antiguas** en un astillero pagando la diferencia. (S) — Cada nave guarda los niveles de tecnología con los que se construyó (`lv`); en cualquier astillero propio puedes modernizar una nave o toda la flota en órbita.
- [x] **Experiencia de flota**: veterana, élite; y almirantes con rasgos. (M) — Las naves ganan experiencia al sobrevivir a combates (veterana +10 % de ataque, élite +20 % y menos daño). Almirantes *Ofensivo*, *Tenaz* o *Logístico* (150 cr, uno más por cada 6 planetas) que se pierden si cae su nave.
- [x] **Posturas de flota**: agresiva, defensiva, evasiva o bloqueo (impide colonizar y comerciar). (M) — *Agresiva*, *Defensiva* (−20 % daño recibido, −10 % ataque), *Evasiva* (se retira ante un enemigo 1,3 veces más fuerte) y *Asedio* (bloquea el planeta: mitad de minería e ingresos, pierde población y edificios).
- [x] **Informe de batalla**: ventana con las fuerzas, los daños ronda a ronda y lo que se perdió. (M) — Accesible desde el aviso tras combatir, las notificaciones y el Registro (se guardan las últimas 25 batallas).
- [x] **Combate visible**: animación corta de disparos, chispas y onda expansiva sobre el mapa al resolver batallas. (M)
- [x] **Invasión terrestre**: tropas que hay que desembarcar para conquistar un planeta con población. (M) — Nave *Transporte de tropas*; un planeta con 25k o más de población necesita de 1 a 3 transportes en órbita para ocuparlo.
- [x] **Asedio y bombardeo orbital**: reducir defensas, población o edificios. (S) — Postura *Asedio*, con aro rojo en el mapa y aviso en el panel del planeta.
- [x] **Estaciones espaciales** y minas espaciales para defender puntos clave. (M) — Estaciones orbitales de 3 niveles con módulos (*Baterías*, *Muelle*, *Radar*, *Lonja*) en planetas propios o como puesto avanzado en sistemas libres, que quedan reclamados. Faltan las minas espaciales.
- [x] **Colas de construcción** en astilleros y "repetir último pedido". (S) — Hasta 8 naves en cola por astillero, botón «Repetir último» y vaciado rápido.
- [x] **Reforzar flotas**: botón *Reforzar* en naves y flotas de guerra para poner en cola automáticamente el reemplazo en el astillero propio más cercano. (S) — Plantillas de composición completa quedan como mejora futura.

## 6. Diplomacia e IA

- [x] **Diplomacia entre IAs**: alianzas, guerras y paces entre ellas, no solo con el jugador. (M) — Matriz `G.aidip` con guerras, paces, alianzas con bono comercial, reacción coordinada ante Puertas Estelares y relaciones visibles en el panel Diplomacia.
- [ ] **Alianzas y pactos defensivos** con el jugador: comparten visión, se defienden y forman bloques o coaliciones. (M)
- [ ] **Acuerdos de investigación**, de fronteras abiertas, garantías de independencia y pactos de no agresión. (S)
- [ ] **Diplomacia emergente y memoria diplomática**: sanciones y embargos, reclamaciones territoriales, tratados de paz con condiciones, confianza/rivalidad con consecuencias por incumplir tratados y dilemas triangulares (p. ej. mantener o romper comercio con el enemigo de un socio). (L)
- [ ] **Comercio de recursos** (mineral por créditos, tecnologías) y dependencia económica. (M)
- [x] **Consejo galáctico**: votaciones periódicas ponderadas por peso diplomático sobre 6 leyes galácticas (desarme, red científica, libre comercio, protección planetaria, defensa mutua y movilización), accesible en la pestaña *Consejo* de Diplomacia. (L)
- [ ] **Espionaje**: agentes que roban ciencia, sabotean astilleros o incitan revueltas. (L)
- [ ] **IA más lista**: defender planetas amenazados, retirarse si pierde, reunir flotas antes de atacar, usar cargueros, elegir mejores planetas y tener objetivos y prioridades coherentes según su personalidad (no solo reacciones numéricas aisladas). (L) — Hecho: defiende planetas con naves enemigas en camino, reúne la flota en un planeta propio y ataca solo con ventaja (1,3×), asedia y trae tropas, usa la postura evasiva, va a repostar y nombra almirantes. Falta: cargueros y objetivos/prioridades por personalidad.
- [ ] **Retratos animados o expresiones** del líder según su opinión de ti. (S con imágenes)

## 7. Sucesos y narrativa

- [x] **Cadenas de sucesos** de varias partes repartidas en el tiempo (p. ej. una señal precursora que lleva a un mundo oculto en tres pasos). (M) — 3 cadenas de 3 pasos (*Señal precursora*, *Flotilla errante* y *Ecos de la colmena*) con decisiones y recompensas finales.
- [ ] **Motor de eventos modular basado en datos**: sistema declarativo con condiciones de aparición (especie, tecnología, recursos, estado de guerra), efectos inmediatos y diferidos, etiquetas/banderas que disparen consecuencias futuras y límites de frecuencia para evitar repeticiones. (M)
- [ ] **Más sucesos con consecuencias reconocibles**: pasar primero a 40–60 eventos bien diferenciados y escalar progresivamente hacia un catálogo amplio (~180 orientativos entre anomalías, imperio, diplomacia, cadenas, crisis y específicos de especie) que afecten a economía, estabilidad, diplomacia, ciencia y situaciones futuras. (L)
- [x] **Piratas**: facción hostil que aparece a mitad de partida, ataca rutas comerciales y tiene una base que se puede destruir. (M) — Base pirata destruible (+400 cr y +100 ciencia), corsarios saqueadores y opción de pagar peaje por 15 turnos de tregua.
- [x] **Crisis final**: amenaza galáctica configurable (*Enjambre del Abismo* o *Flota Autónoma Antigua*) con Nexo destruible, oleadas, respuesta diplomática común (+25 opinión), IA aliada contra el Nexo y Reliquia exclusiva *Núcleo de la Crisis*. (L)
- [ ] **Crisis con dilemas y secuelas persistentes**: opciones de cooperación, oportunismo o traición durante la crisis y consecuencias duraderas en la galaxia tras superarla. (M)
- [x] **Monstruos espaciales** que vagan por el mapa y protegen botines. (M) — 1–3 Leviatanes del vacío según tamaño de galaxia custodiando mundos ricos (+300 cr y +140 ciencia al abatirlos).
- [ ] **Precursores**: una historia oculta que se va descubriendo con anomalías y excavaciones, con decisiones sobre cómo usar el legado encontrado y consecuencias para otros imperios. (M)

## 8. Interfaz y comodidad

- [x] **Avance automático**: los turnos pasan solos (1 turno cada 2 s, 1 s o 0,5 s) y se detienen con sucesos, combates o avisos nuevos, elegibles en sus opciones. Las naves se deslizan entre turnos. Tecla Espacio. (S)
- [x] **Tutorial guiado** en las primeras partidas (resaltar botones paso a paso). (M) — 10 pasos que avanzan solos al hacer lo que piden; se puede saltar y repetir desde Ayuda.
- [x] **Web instalable**: manifiesto, iconos y service worker para instalarlo y jugar sin conexión; flujo de GitHub Actions para publicarlo en GitHub Pages (hay que activar Pages en el repositorio).
- [x] **Exploración automática** para exploradores. (S) — Busca planetas sin visitar, evita mundos hostiles conocidos y reposta en planetas propios o gigantes gaseosos.
- [ ] **Rutas de carguero repetitivas** (llevar mineral de A a B cada vez). (M)
- [ ] **Colonización automática** opcional. (S)
- [x] **Vista de lista de planetas** ordenable por población, producción o habitabilidad. (S) — En el panel Imperio, ordenable por población, habitabilidad, ingresos, ciencia, minería o nombre.
- [x] **Fronteras territoriales en el mapa**: zonas de influencia translúcidas y bordes coloreados por imperio en la vista Política para leer el control galáctico de un vistazo. (S)
- [x] **Outliner plegable con flotas agrupadas e insignias**: secciones plegables, agrupación de naves de guerra por flota/órbita e indicadores rápidos en planetas (cola, terraformación, mejoras). (S)
- [x] **Ajuste de desbordamientos del HUD**: barra superior compactada sin recortes con cifras altas y altura dinámica del panel lateral para no solaparse con los avisos de `#br`. (S)
- [x] **Nuevas lentes de mapa y buscador rápido**: lentes *Diplo* y *Rasgos* (`1`–`5`) y buscador galáctico rápido (`Ctrl+F` o `/`) para saltar a cualquier planeta, rasgo, enfoque o flota. (S)
- [x] **Diario de situaciones y proyectos**: pestaña dedicada en Registro con la cadena de sucesos activa, votaciones del Consejo, terraformaciones, Puerta Estelar, amenazas localizadas e informes de batalla recientes. (S)
- [ ] **Historial deshacer** del último movimiento dentro del turno. (S)
- [ ] **Línea de tiempo de sucesos** filtrable en el registro. (S)
- [ ] **Accesibilidad**: tamaño de texto ajustable, modo de alto contraste, colores para daltónicos en las facciones. (S) — Las gráficas ya distinguen cada imperio con un trazo propio y etiquetas, pero los colores de facción siguen siendo difíciles de separar para daltónicos (cian/verde y rosa/cian).
- [x] **Idiomas**: interfaz en español, inglés, portugués, francés y alemán (`src/i18n.js`), elegible en Opciones; notas de parche traducidas en el menú.
- [ ] **Idiomas (2.ª parte)**: traducir sucesos, cadenas, objetivos, registro, ayuda, nombres de especies y tecnologías. (M)

## 9. Audio, imagen y sensaciones

- [x] **Rediseño visual estilo Stellaris**: paleta cian oscuro/obsidiana con bordes metálicos y acentos dorados, barra vertical izquierda de mando (`#rail`) con avisos, escudo del imperio en cabecera, encabezado del outliner (`Resumen del imperio`), marcos con emblema para retratos de especie y banners 16:9 a sangre para anomalías y sucesos. (M)
- [ ] **Imágenes propias**: ver `ASSETS.md`. (M para integrarlas) — Integrados **43 recursos en WebP** (662 KB totales) e incrustados en `index.html` por `build.py`: portada, 5 recursos, 8 tipos de planeta, las **8 naves** (`explorador`, `colonizador`, `carguero`, `transporte`, `fragata`, `crucero`, `destructor` y `acorazado`), 11 de 12 retratos de especies (solo falta `grakk`) y 10 de 11 escenas 16:9 de anomalías (solo falta `socorro`).
- [ ] **Música ambiental** por fases (paz, guerra, crisis) y efectos de sonido (clic, fin de turno, alerta, batalla, colonización). Con control de volumen. (M) — Efectos de sonido sintetizados con Web Audio API (clic, turno, construcción, colonización/ciencia, batalla, alerta) y botón de silencio en la barra superior ya integrados; queda la música ambiental.
- [x] **Animaciones**: naves que se desplazan suavemente al pasar el turno, disparos/chispas en batallas y pulso expansivo al colonizar o completar terraformaciones. (M)
- [ ] **Partículas y brillo** en motores y batallas. (S)

## 10. Rejugabilidad y progresión

- [x] **Logros** (ganar con cada especie, ganar sin guerras, conquistar 10 planetas en un turno...). (S) — 25 logros guardados en el navegador, con aviso y pantalla propia en el menú principal.
- [ ] **Desbloqueos** entre partidas: especies, rasgos, sucesos o galaxias nuevas al lograr cosas. (M)
- [x] **Desafíos semanales** con una semilla fija y reglas especiales; puntuación local para comparar. (M) — Semilla y especie según la semana ISO, siete reglas que rotan; guarda partidas jugadas, mejor puntuación y si lo ganaste.
- [ ] **Escenarios** predefinidos (galaxia en guerra, último bastión, carrera científica). (M)

## 11. Técnico

- [ ] **Separar en módulos ES y desacoplar datos de contenido**: separar progresivamente los datos (eventos, especies, edificios, naves, tecnologías) de las reglas del motor y valorar un bundler ligero (esbuild) en lugar de `build.py` solo cuando el tamaño lo justifique. (M)
- [x] **Pruebas automáticas**: simular 200 turnos con Playwright y comprobar que no hay errores ni bloqueos. (S) — Ver `tests/`.
- [x] **Equilibrado**: script que juega muchas partidas IA contra IA y mide qué especie gana más. (M) — `tests/equilibrio.js`. Con 1.200 partidas en galaxia media (6 imperios), las victorias por especie pasaron de 7,5–31,5 % a 12,8–18,4 % (lo justo sería 16,7 %), y los huecos iniciales quedaron igualados. Cambios: mundos natales mejor repartidos y lejos del centro, al menos 4 planetas buenos en la zona de cada uno, y ajustes de tolerancia y rasgos de las especies.
- [ ] **Métricas avanzadas de simulación**: ampliar `tests/equilibrio.js` para detectar estrategias dominantes, frecuencia de guerras/alianzas, partidas estancadas y repetición excesiva de eventos. (S)
- [x] **Ritmo de la victoria científica**: Puerta Estelar ajustada a 3.000 cr, 1.200 min y 14 turnos; las IAs hostiles reaccionan enviando sus flotas a destruir Puertas Estelares rivales y defienden la suya propia. (S)
- [ ] **Rendimiento** en galaxias grandes: dibujar solo lo visible, cachear el fondo. (S)
- [ ] **Publicación en GitHub Pages** para que cualquiera juegue desde una dirección fija. (S)
- [ ] **Pruebas con jugadores externos**: validar la experiencia individual con personas fuera del desarrollo (dónde abandonan, qué sistemas confunden y qué mecánicas enganchan más) antes de plantear multijugador o cambios de plataforma. (M)
- [ ] **Versión instalable (PWA)** para jugar sin conexión desde el móvil. (S)
- [ ] **Multijugador por turnos** (solo tras validar el modo individual): servidor autoritativo con validación de acciones, persistencia centralizada, sincronización de turnos y protección frente a trampas (sin confiar el estado a `localStorage`). (L)
- [ ] **Evaluación de plataformas futuras (Roblox / Unity)**: decisión de producto posterior a validar la versión web, no un destino obligatorio. Ambas implican reescritura/rediseño (Luau y UX móvil en Roblox; proyecto independiente en Unity), no migración directa del código JS.

## Orden recomendado

1. **Consolidación, IA y diplomacia emergente:** prioridades por personalidad en la IA (y uso de cargueros), alianzas/pactos defensivos, tratados de paz con condiciones, sanciones y memoria diplomática.
2. **Motor de eventos modular y narrativa:** separar los datos de eventos con condiciones, efectos diferidos y etiquetas; ampliar primero a 40–60 eventos de alto impacto y desarrollar la historia de Precursores.
3. **Profundidad de partida tardía y economía:** edificios únicos planetarios, megaproyectos multifase visibles en el mapa y secuelas persistentes de la crisis.
4. **Métricas de simulación y arte restante:** ampliar `tests/equilibrio.js` (estrategias dominantes, ritmo de guerras, repetición de eventos) y cerrar los 2 recursos pendientes de `ASSETS.md` (`grakk` y `socorro`).
5. **Publicación y validación con jugadores reales:** activar GitHub Pages, recoger datos y comentarios de jugadores externos y pulir claridad/ritmo antes de decidir si abordar multijugador u otras plataformas.
