> [!info] Copia de `ROADMAP.md`
> Esta nota se genera sola desde el proyecto. Edita el original, no esta copia.

# Hoja de ruta: Imperios del Vacío

> **Norte del proyecto (Rumbo 2.0):** Toda la fantasía, identidad imperial y profundidad estratégica de un Gran 4X espacial estilo *Stellaris*, comprimida en campañas de **4 a 6 horas (~240–320 turnos en 3 Eras)** jugables al instante en el navegador y diseñadas para fluir con comodidad en **segunda pantalla** mientras trabajas o estudias. Primero 1 jugador impecable; después, multijugador sobre un motor determinista ya preparado.

Marca con `[x]` lo que vayas terminando. Cada idea marca su esfuerzo aproximado: **S** (unas horas), **M** (un día) o **L** (varios días).

## Rumbo 2.0 · Plan Maestro hacia Gran Estrategia de Navegador

### Fase 1 · Interfaz de Gran Estrategia 2.0 y Modo «Segunda Pantalla»
- [x] **Arquitectura UI de dos niveles (`#cmd` + `#side`)**: separar el inspector contextual de mapa (`#side`, 392 px) de las **Ventanas Amplias de Mando (`#cmd`, ~1040 px)** para Imperio y Sectores, Ciencia, Doctrinas y Gobierno, Diplomacia y Consejo, Mercado, Diseñador, Diario y Victoria. (M)
- [x] **Gobernadores planetarios automáticos (`p.gov`)**: delegación por colonia y global según especialización (`SPECS`), despeje de obstáculos, estudio de biosferas, edificios únicos y respeto estricto de una **reserva mínima de créditos** (`f.govRes`), con opción de auto-gobernar nuevas colonias. (M)
- [x] **Comercio mensual automático y Mercado vivo con la IA**: órdenes por turno de compra/venta en el Mercado Galáctico con **precio límite**, **tope/suelo de almacén** y protección de reserva; compras y ventas de los imperios de la IA conectadas a la oferta y demanda real del mercado. (M)
- [x] **Bandeja superior de notificaciones discretas (`#notifs`) y Resumen de segunda pantalla (`#digest`)**: píldoras de aviso no intrusivas bajo `#top`, perfil de pausa inteligente para estudio/trabajo y tarjeta *«Informe de mando»* al pausar tras varios turnos en segundo plano. (M)
- [x] **Universo 100 % original por defecto**: `DEFOPT.legend = 'off'` como ajuste opcional (*«Guiños sci-fi (homenajes)»*), garantizando una identidad propia limpia para publicar y competir. (S)

### Fase 2 · Ciencia Estilo *Stellaris* (3 Ramas en Paralelo + Cartas Tecnológicas)
- [x] **Investigación simultánea en las 3 disciplinas (*Física, Ingeniería y Sociedad*)**: producción diferenciada por disciplina según planetas, edificios y rasgos, equilibrada con **Dispersión del Imperio** (*Tamaño del imperio*) para que imperios compactos (*Tall*) y expansivos (*Wide*) compitan de igual a igual. (L)
- [x] **Sistema de Cartas Tecnológicas (~75–90 tecnologías en 5 Eras)**: sorteo ponderado de 3–4 cartas por rama con rarezas (*Estándar, Clave, Rara violeta, Peligrosa roja*), iconos propios y grafo/catálogo de prerrequisitos consultable. (L)

Implementado con 75 cartas (25 por disciplina), cinco eras, ofertas ponderadas persistentes, catálogo de prerrequisitos y automatización que reserva las tecnologías peligrosas para una decisión manual. Los ocho niveles existentes se obtienen mediante hitos de descubrimientos y se conservan al migrar guardados. La calibración global de especies y victorias sigue en la Fase 6.

### Fase 3 · Identidad de Imperio: Éticas, Autoridad, Cívicos y Facciones
- [x] **Sistema de Éticas (3 puntos) y Conciencia Gestalt**: ejes *Militarista/Pacifista*, *Xenófilo/Xenófobo*, *Materialista/Espiritualista*, *Igualitario/Autoritario* (normal/fanático) y *Gestalt* (Colmena/Máquina). (L)
- [x] **5 Autoridades y ~16 Cívicos**: gobiernos *Democrático, Oligárquico, Imperial, Corporativo (Megacorp con sucursales comerciales)* y *Gestalt*, con 2 cívicos iniciales y un 3.º desbloqueable. (L)
- [x] **Facciones políticas internas y Consejo de Líderes**: facciones con apoyo demográfico y demandas que generan Cohesión o inestabilidad; Científicos y Gobernadores con nivel y rasgos junto a los Almirantes. (L)

Implementado con ocho éticas, tres puntos de elección, cinco autoridades, conciencia individual/colmena/máquina y 16 cívicos. El tercer cívico se habilita con 15 niveles tecnológicos. Las facciones calculan su apoyo usando población, orientación del imperio, laboratorios, minas e impuestos. La demografía individual por especie corresponde a la Fase 4. Científicos y gobernadores civiles pueden reclutarse, asignarse y destituirse, y comparten el panel con los almirantes. Las sucursales corporativas funcionan mientras se mantienen comercio y paz.

### Fase 4 · Planetas Vivos, Poblaciones Mixtas y Mundos Especiales
- [ ] **Demografía multi-especie (`p.pops`) y Derechos de Especie**: convivencia de varias especies por conquista, refugiados o pactos de migración (cada una con su habitabilidad climática y rasgos) y políticas de ciudadanía/residencia/servidumbre. (L)
- [ ] **Transformación planetaria y Megaestructuras visibles por fases**: *Mundo Ciudad (Ecumenópolis)*, *Mundo Gaia*, *Hábitats Orbitales* y megaproyectos dibujados por etapas en el sistema (`drawSysIn`). (L)

### Fase 5 · Guerra Estratégica, Federaciones y Gestor de Flotas
- [ ] **Gestor de Flotas (`Fleet Manager`)**: plantillas de armada completa con límite de mando y botón global *Reforzar todas las armadas* repartido entre astilleros de la red logística. (L)
- [ ] **Reclamaciones múltiples, *Casus Belli* y Agotamiento de Guerra (`0–100 %`)**: desgaste bélico gradual y **Paz por *Status Quo*** conservando sistemas reclamados y ocupados. (L)
- [ ] **Federaciones multilaterales con niveles (`1–5`)**: *Unión Galáctica, Alianza Marcial, Liga Comercial* y *Red Científica* con leyes internas, experiencia y flota federal. (L)

### Fase 6 · Precursores, Situaciones, Ritmo 4–6 h y Base Multijugador
- [ ] **4 Civilizaciones Precursores originales, barra de Situaciones y Crisis de Mitad de Partida**: Primer Contacto por fases, situaciones de déficit/rebelión y *Gran Kan Pirata / Despertar Autómata*. (L)
- [ ] **Calibración de campaña de 4–6 horas (~240–300 turnos)**: ajuste integral con `tests/equilibrio.js` para que la conquista sea viable y la victoria por puntos no la decida siempre la misma estrategia o especie. (M)
- [ ] **Motor determinista basado en comandos (`dispatch`)**: encapsular todas las órdenes en acciones serializables y PRNG en `G.rng`, dejando `logic + meta` listos para servidor autoritativo multijugador. (M)

---

## Lo que ya existe

- [x] Galaxia aleatoria de 54 planetas con niebla de guerra.
- [x] 12 especies con temperatura ideal, tolerancia y rasgos.
- [x] Economía: impuestos, población, minas, fábricas, laboratorios, defensas, astilleros y mineral por planeta; importación de mineral.
- [x] Ciencia: tres disciplinas simultáneas, 75 cartas en cinco eras y ocho niveles por rama; desbloquea crucero, destructor y acorazado.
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
- [x] **Formas de ganar** (simplificadas en la 0.9.2 a **conquista** y **puntos**, como en la gran estrategia clásica; el límite de turnos se elige al empezar: 100, 200, 300, 400 o sin límite). Historial de la versión anterior: (M)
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
- [x] **Modo hierro** (un solo guardado, sin deshacer). (S) — Configurable en Nueva partida (`opt.iron`): bloquea guardar en ranuras, exportar la partida y deshacer movimientos, y muestra el indicador `⛨ HIERRO` en el resumen.

## 2. Galaxia y planetas

- [x] **Tipos de planeta** según temperatura y tamaño: helado, tundra, oceánico, continental, árido, volcánico, yermo y gigante gaseoso. Cada tipo con su sprite y modificadores (oceánico +crecimiento, volcánico +minería, gaseoso no habitable pero reposta combustible en órbita). (M)
- [x] **Rasgos de planeta**: anillos, lunas ricas, campo magnético, ruinas antiguas, geotermia activa, atmósfera tóxica, fauna peligrosa y mundo hogar abandonado. Los rasgos ocultos se descubren al visitar el planeta. (M)
- [x] **Terraformación**: proyecto planetario (320 cr + 180 min) que mueve la temperatura 5° por turno hacia la ideal y purifica atmósferas tóxicas. Requiere Biología 3. (S)
- [x] **Niebla de exploración espacial**: los sistemas sin escanear ocultan su tipo, sprite, habitabilidad, recursos, rasgos y agujeros de gusano hasta entrar en el alcance de tus sensores; descubrir mundos habitables lanza aviso y pulso en el mapa. (S)
- [x] **Red de rutas estelares (hipervías)**: modo de galaxia opcional (`Espacio libre` o `Rutas estelares`) que conecta los planetas en una red con cuellos de botella estratégicos y enrutamiento multi-salto. (M)
- [ ] **Elementos del mapa**: descartados por diseño (*nebulosas*, *campos de asteroides*, *agujeros negros* y *estrellas de neutrones* retirados); se mantienen los *Agujeros de gusano* (salto en 1 turno).
- [x] **Especialización de planetas**: elegir un enfoque (minero, industrial, científico, fortaleza, astillero) que da bonos y muestra su icono propio en el mapa. (S)
- [x] **Felicidad o estabilidad** por planeta: depende de impuestos, guerra, defensas, enfoque *Fortaleza* y edictos; alta estabilidad da +10 % producción, baja penaliza −20 % y por debajo del 25 % provoca disturbios. (M)
- [x] **Edictos de imperio**: 4 políticas activables con Cohesión (*Sobrecarga Industrial*, *Fomento Científico*, *Ley Marcial* y *Flota de Emergencia*) con coste de mantenimiento y compensaciones claras. (S)
- [x] **Excavaciones arqueológicas**: proyectos de 4 turnos en planetas propios con *Ruinas antiguas* o *Mundo hogar abandonado* que otorgan Reliquias permanentes del imperio. (M)
- [x] **Biosferas y obstáculos**: vida nativa con ventajas y desventajas que se puede estudiar, aprovechar o erradicar, y obstáculos que restan población y espacio de construcción hasta despejarlos con la ciencia necesaria. (M)
- [x] **Puntuación ampliada**: economía, reliquias, amenazas abatidas (Crisis y leviatanes) y el 10 % de la puntuación de tus socios, además de planetas, población, ciencia, flota y objetivos. Tras ganar puedes seguir jugando. (S)
- [x] **Red comercial interna**: los planetas envían su comercio a la capital o a una Lonja; las naves hostiles cortan las rutas. Lente *Comercio*. (M)
- [x] **Edificios únicos** por planeta con espacios limitados (centro de investigación, bolsa de comercio, escudo planetario, ascensor orbital). (M) — 6 edificios únicos (`UBLD`: *Foro cívico*, *Centro de investigación*, *Bolsa de comercio*, *Escudo planetario*, *Ascensor orbital* y *Arcología biosférica*) con 1–3 ranuras según población (1 base, 2 a 80k, 3 a 180k), demolición para liberar ranuras y uso por la IA.

## 3. Especies y población

- [ ] **Más especies** (8–10 en total) y algunas desbloqueables. (S por especie) — Hecho: 12 especies (Jesuitas, Ondari, Grakk, Syllar, Varuun y Myrr añadidas). Faltan las desbloqueables.
- [ ] **Rasgos más variados**: acuáticos, litófagos (comen mineral), nómadas (naves más baratas), longevos, telepáticos (ven más lejos). (M)
- [ ] **Poblaciones mixtas**: al conquistar un planeta conservas a sus habitantes; cada especie habita mejor su clima. (L)
- [x] **Especies nativas primitivas** en algunos planetas: integrarlas, protegerlas o explotarlas. (M) — Civilizaciones preespaciales (`p.prim`) con 3 políticas (*Proteger*, *Integrar* en 4 turnos y *Explotar* con impacto diplomático).
- [x] **Crear tu propia especie** con puntos de rasgos. (M) — Creador de imperio propio en Nueva partida (nombre, color, clima ideal, tolerancia y sistema de puntos equilibrado).

## 4. Ciencia

- [ ] **Árbol de ciencia con dependencias** en lugar de ramas lineales, con tecnologías que desbloquean edificios, módulos y decisiones. Mostrarlo como un grafo. (L)
- [x] **Tecnologías raras** que solo salen de anomalías o ruinas. (S) — 6 tecnologías raras (`RTECH`: *Propulsión de antimateria*, *Nanomáquinas de casco*, *Cañones de plasma oscuro*, *Computación cuántica*, *Extractores de fase* y *Escudos de punto cero*) descubribles en ruinas y excavaciones, visibles en el panel *Ciencia*.
- [x] **Robo de tecnología** mediante espías. (M) — Operación *Robar ciencia* en Espionaje (120–240 de investigación con riesgo de ser descubierto).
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
- [x] **Alianzas y pactos defensivos** con el jugador: comparten visión, se defienden y forman bloques o coaliciones. (M) — Alianzas militares (+15 cr/t, sensores, fronteras y llamada a las armas) y pactos defensivos con dilema de llamada defensiva (`def_call`).
- [x] **Acuerdos de investigación**, de fronteras abiertas, garantías de independencia y pactos de no agresión. (S) — Fronteras abiertas (`dopen`), garantías de independencia (`dguar`) e intercambio científico (`scioffer`); quedan los pactos de no agresión como acuerdo directo.
- [x] **Diplomacia emergente y memoria diplomática**: sanciones y embargos, reclamaciones territoriales, tratados de paz con condiciones, confianza/rivalidad con consecuencias por incumplir tratados y dilemas triangulares (p. ej. mantener o romper comercio con el enemigo de un socio). (L) — Embargos (`demb`), reclamación fronteriza (`dclaim`), paz con reparaciones/cesión/vasallaje, confianza global/bilateral (`trust`/`globalTrust`), memoria diplomática (`addMem`) y presión comercial triangular (`tri_trade`).
- [x] **Comercio de recursos** (mineral por créditos, tecnologías) y dependencia económica. (M) — Compra/venta bilateral de 150 mineral y acuerdos de intercambio científico con imperios en paz en Diplomacia (mejoran relación y confianza).
- [x] **Consejo galáctico**: votaciones periódicas ponderadas por peso diplomático sobre 6 leyes galácticas (desarme, red científica, libre comercio, protección planetaria, defensa mutua y movilización), accesible en la pestaña *Consejo* de Diplomacia. (L)
- [x] **Espionaje**: agentes que roban ciencia, sabotean astilleros o incitan revueltas. (L) — 4 operaciones en Diplomacia (`SPY_OPS`): *Red de espías*, *Robar ciencia*, *Sabotear defensas* (incluye Puerta Estelar) y *Sembrar discordia* entre rivales.
- [x] **IA más lista**: defender planetas amenazados, retirarse si pierde, reunir flotas antes de atacar, usar cargueros, elegir mejores planetas y tener objetivos y prioridades coherentes según su personalidad (no solo reacciones numéricas aisladas). (L) — Defiende planetas amenazados, reúne flotas, asedia e invade, nombra almirantes, usa cargueros para abastecer astilleros y adapta su investigación, colonización, edificios únicos y trato a nativos según su personalidad.
- [ ] **Retratos animados o expresiones** del líder según su opinión de ti. (S con imágenes)

## 7. Sucesos y narrativa

- [x] **Cadenas de sucesos** de varias partes repartidas en el tiempo (p. ej. una señal precursora que lleva a un mundo oculto en tres pasos). (M) — 3 cadenas de 3 pasos (*Señal precursora*, *Flotilla errante* y *Ecos de la colmena*) con decisiones y recompensas finales.
- [ ] **Motor de eventos modular basado en datos**: sistema declarativo con condiciones de aparición (especie, tecnología, recursos, estado de guerra), efectos inmediatos y diferidos, etiquetas/banderas que disparen consecuencias futuras y límites de frecuencia para evitar repeticiones. (M)
- [ ] **Más sucesos con consecuencias reconocibles**: pasar primero a 40–60 eventos bien diferenciados y escalar progresivamente hacia un catálogo amplio (~180 orientativos entre anomalías, imperio, diplomacia, cadenas, crisis y específicos de especie) que afecten a economía, estabilidad, diplomacia, ciencia y situaciones futuras. (L)
- [x] **Piratas**: facción hostil que aparece a mitad de partida, ataca rutas comerciales y tiene una base que se puede destruir. (M) — Base pirata destruible (+400 cr y +100 ciencia), corsarios saqueadores y opción de pagar peaje por 15 turnos de tregua.
- [x] **Crisis final**: amenaza galáctica configurable (*Enjambre del Abismo* o *Flota Autónoma Antigua*) con Nexo destruible, oleadas, respuesta diplomática común (+25 opinión), IA aliada contra el Nexo y Reliquia exclusiva *Núcleo de la Crisis*. (L)
- [x] **Crisis con dilemas y secuelas persistentes**: opciones de cooperación, oportunismo o traición durante la crisis y consecuencias duraderas en la galaxia tras superarla. (M) — Suceso de secuela permanente al destruir el Nexo (`crisis_after`): elegir entre *Era de Reconstrucción* (+15 % ingresos y +15 opinión global) o *Hegemonía Bélica* (+12 % ataque naval y −10 % coste de naves).
- [x] **Monstruos espaciales** que vagan por el mapa y protegen botines. (M) — 1–3 Leviatanes del vacío según tamaño de galaxia custodiando mundos ricos (+300 cr y +140 ciencia al abatirlos).
- [ ] **Precursores**: una historia oculta que se va descubriendo con anomalías y excavaciones, con decisiones sobre cómo usar el legado encontrado y consecuencias para otros imperios. (M)

### Catálogo de ideas de sucesos por implementar (inspiración 4X)

1. **Anomalías de exploración (al visitar sistemas y planetas por primera vez)**
   - *Cápsula de estasis orbital*: rescatar al pasajero (da un almirante veterano o +ciencia) o desguazar la cápsula (+créditos y cristal).
   - *Eco gravitatorio*: estudiar una distorsión orbital (+ciencia Física o tecnología rara) o aprovecharla como atajo (+velocidad temporal).
   - *Cementerio de sondas*: recuperar cartas estelares (revela sistemas vecinos) o extraer aleaciones (+mineral).
   - *Fábrica orbital automatizada*: reactivarla para botar una fragata/crucero gratis o desmantelarla por mineral y cristal.
   - *Archivo genético extinto*: clonar especies útiles (+crecimiento en tu capital) o vender muestras (+créditos).
   - *Monolito resonante*: sintonizarlo (+cohesión e investigación Sociedad) o sellarlo por seguridad.
   - *Lluvia de meteoritos ricos*: riesgo de dañar el explorador a cambio de aumentar permanentemente la veta de mineral/cristal.

2. **Sucesos de colonia (en planetas propios tras colonizar o crecer)**
   - *Bóveda subterránea sellada*: abrirla (puede liberar drones defensivos o dar reliquia/tecnología rara) o dejarla cerrada (+estabilidad).
   - *Equipo de terraformación abandonado*: activarlo (cambia el clima hacia tu ideal gratis, con riesgo de tormenta tóxica) o reciclarlo (+mineral).
   - *Bosques o esporas migratorias*: estudiar su comportamiento (+ciencia) o despejar terreno (+espacio/crecimiento, −estabilidad).
   - *Fiebre de cristal*: descubrimiento de una sub-veta (+cristal y +impuestos temporales, −estabilidad por minería ilegal).
   - *Culto estelar / movimiento autonomista*: negociar concesiones (−impuestos, +estabilidad) o reprimirlo (+ley marcial, −población).
   - *Tormentas magnéticas cíclicas*: adaptar la red (+ciencia Física) o blindar las colonias (−créditos, +defensas).
   - *Huellas gigantescas / fauna subterránea*: contenerla en reserva (+ciencia) o cazarla (+mineral/estabilidad).

3. **Sucesos de imperio y política interna**
   - *Huelga en los astilleros*: subir salarios (−créditos, +velocidad de construcción) o imponer turnos dobles (−estabilidad).
   - *Cisma académico*: elegir entre financiar Física, Ingeniería o Sociedad con un bono temporal.
   - *Refugiados de un mundo en guerra*: acogerlos (+población en una colonia, −estabilidad temporal) o rechazarlos (+cohesión, −opinión con pacifistas).
   - *Corrupción en la Lonja comercial*: purgar a los mercaderes (−comercio temporal, +cohesión) o tolerarlo (+créditos rápidos, −estabilidad).
   - *Generación de pioneros*: reducir el coste del siguiente colonizador o acelerar el crecimiento global 5 turnos.

4. **Sucesos diplomáticos y galácticos**
   - *Incidente fronterizo*: disculparse (−créditos, +opinión) o exigir reparaciones (+cohesión, −opinión y posible *casus belli*).
   - *Contrabandistas interimperiales*: perseguirlos junto al vecino (+opinión y confianza) o cobrarles peaje secreto (+créditos, riesgo de ser descubierto).
   - *Cumbre científica neutral*: patrocinar un simposio (−créditos, +investigación y +opinión con imperios científicos).
   - *Desertores enemigos*: acoger una nave dañada de un rival en guerra (ganas nave y mapa, −opinión) o devolverla (+opinión y confianza).

5. **Crisis de mitad de partida y Precursores (cadenas largas)**
   - *Señor de la Guerra Pirata*: si los piratas sobreviven mucho tiempo, un caudillo los unifica con flotas más fuertes y pide tributo galáctico o exige una coalición.
   - *Plaga de nanorreplicantes*: una excavación falla y libera enjambres que consumen mineral de los sistemas cercanos hasta destruir su nodo origen.
   - *Legado de los Precursores (3 civilizaciones antiguas)*: encontrar 4 pistas en anomalías/excavaciones revela su mundo natal oculto con un edificio único o reliquia exclusiva.

## 8. Interfaz y comodidad

- [x] **Avance automático**: los turnos pasan solos (1 turno cada 2 s, 1 s o 0,5 s) y se detienen con sucesos, combates o avisos nuevos, elegibles en sus opciones. Las naves se deslizan entre turnos. Tecla Espacio. (S)
- [x] **Tutorial guiado** en las primeras partidas (resaltar botones paso a paso). (M) — 10 pasos que avanzan solos al hacer lo que piden; se puede saltar y repetir desde Ayuda.
- [x] **Web instalable**: manifiesto, iconos y service worker para instalarlo y jugar sin conexión; flujo de GitHub Actions para publicarlo en GitHub Pages (hay que activar Pages en el repositorio).
- [x] **Exploración automática** para exploradores. (S) — Busca planetas sin visitar, evita mundos hostiles conocidos y reposta en planetas propios o gigantes gaseosos.
- [x] **Rutas de carguero repetitivas** (llevar mineral de A a B cada vez). (M) — Panel *Ruta automática de mineral* en cada carguero (origen, destino, invertir y cancelar); carga y descarga mineral automáticamente en cada viaje y se detiene si alguno de los planetas deja de ser tuyo.
- [x] **Colonización automática** opcional. (S) — Botón *Colonización automática* en cada colonizador: carga colonos en el planeta propio más cercano, busca mundos habitables libres conocidos y funda colonias automáticamente.
- [x] **Vista de lista de planetas** ordenable por población, producción o habitabilidad. (S) — En el panel Imperio, ordenable por población, habitabilidad, ingresos, ciencia, minería o nombre.
- [x] **Fronteras territoriales en el mapa**: zonas de influencia translúcidas y bordes coloreados por imperio en la vista Política para leer el control galáctico de un vistazo. (S)
- [x] **Outliner plegable con flotas agrupadas e insignias**: secciones plegables, agrupación de naves de guerra por flota/órbita e indicadores rápidos en planetas (cola, terraformación, mejoras). (S)
- [x] **Ajuste de desbordamientos del HUD**: barra superior compactada sin recortes con cifras altas y altura dinámica del panel lateral para no solaparse con los avisos de `#br`. (S)
- [x] **Nuevas lentes de mapa y buscador rápido**: lentes *Diplo* y *Rasgos* (`1`–`5`) y buscador galáctico rápido (`Ctrl+F` o `/`) para saltar a cualquier planeta, rasgo, enfoque o flota. (S)
- [x] **Diario de situaciones y proyectos**: pestaña dedicada en Registro con la cadena de sucesos activa, votaciones del Consejo, terraformaciones, Puerta Estelar, amenazas localizadas e informes de batalla recientes. (S)
- [x] **Historial deshacer** del último movimiento dentro del turno. (S) — Pila de hasta 15 órdenes de movimiento del turno en curso, accesible con `Ctrl+Z` o el botón *Deshacer mov.* en el panel de nave/flota (se limpia al pasar de turno).
- [x] **Línea de tiempo de sucesos** filtrable en el registro. (S) — Pestaña *Historial* del Diario ampliada a 180 entradas con filtros por categoría (*Todo*, *Avisos*, *Combate*, *Diplomacia*, *Imperio*) y buscador por texto o turno.
- [x] **Accesibilidad**: tamaño de texto ajustable, modo de alto contraste, colores para daltónicos en las facciones. (S) — Nueva pestaña *Accesibilidad* en Opciones: tamaño de texto (*Normal*, *Grande*, *Muy grande*), modo de alto contraste (`data-hc`) y paleta Okabe-Ito para daltónicos en todas las facciones (`UOPT.cb`).
- [x] **Idiomas**: interfaz en español, inglés, portugués, francés y alemán (`src/i18n.js`), elegible en Opciones; notas de parche traducidas en el menú.
- [ ] **Idiomas (2.ª parte)**: traducir sucesos, cadenas, objetivos, registro, ayuda, nombres de especies y tecnologías. (M)

## 9. Audio, imagen y sensaciones

- [x] **Rediseño visual estilo Stellaris**: paleta cian oscuro/obsidiana con bordes metálicos y acentos dorados, barra vertical izquierda de mando (`#rail`) con avisos, escudo del imperio en cabecera, encabezado del outliner (`Resumen del imperio`), marcos con emblema para retratos de especie y banners 16:9 a sangre para anomalías y sucesos. (M)
- [x] **Imágenes propias**: ver `ASSETS.md`. (M para integrarlas) — Todas las ilustraciones base integradas en WebP e incrustadas en `index.html` por `build.py`: portada, 5 recursos, 8 tipos de planeta, 8 naves base + 6 únicas, los 12 retratos de especies y las 11 escenas 16:9 de anomalías (incluidos `especie-grakk` y `evento-socorro`).
- [x] **Música ambiental** por fases (paz, guerra, crisis) y efectos de sonido (clic, fin de turno, alerta, batalla, colonización). Con control de volumen. (M) — Efectos de sonido y música ambiental sintetizados con Web Audio API, botones en la barra superior (`#bmus`, `#bsfx`) y volúmenes independientes en Opciones › Sonido (`musV`, `sfxV`). Queda opcionalmente diferenciar pistas por fase (paz/guerra/crisis).
- [x] **Animaciones**: naves que se desplazan suavemente al pasar el turno, disparos/chispas en batallas y pulso expansivo al colonizar o completar terraformaciones. (M)
- [x] **Partículas y brillo** en motores y batallas. (S) — Estelas luminosas y partículas iónicas en los motores de las naves en movimiento, y destellos aditivos con chispas con estela en los combates (con efectos altos).

## 10. Rejugabilidad y progresión

- [x] **Logros** (ganar con cada especie, ganar sin guerras, conquistar 10 planetas en un turno...). (S) — 25 logros guardados en el navegador, con aviso y pantalla propia en el menú principal.
- [ ] **Desbloqueos** entre partidas: especies, rasgos, sucesos o galaxias nuevas al lograr cosas. (M)
- [x] **Desafíos semanales** con una semilla fija y reglas especiales; puntuación local para comparar. (M) — Semilla y especie según la semana ISO, siete reglas que rotan; guarda partidas jugadas, mejor puntuación y si lo ganaste.
- [x] **Escenarios** predefinidos (galaxia en guerra, último bastión, carrera científica). (M) — Selector de escenario en Nueva partida (`SCENARIOS`: *Partida libre*, *Galaxia en guerra*, *Último bastión* con Crisis en turno 12 y *Carrera científica* a nivel 3).

## 11. Técnico

- [ ] **Separar en módulos ES y desacoplar datos de contenido**: separar progresivamente los datos (eventos, especies, edificios, naves, tecnologías) de las reglas del motor y valorar un bundler ligero (esbuild) en lugar de `build.py` solo cuando el tamaño lo justifique. (M)
- [x] **Pruebas automáticas**: simular 200 turnos con Playwright y comprobar que no hay errores ni bloqueos. (S) — Ver `tests/`.
- [x] **Equilibrado**: script que juega muchas partidas IA contra IA y mide qué especie gana más. (M) — `tests/equilibrio.js`. Con 1.200 partidas en galaxia media (6 imperios), las victorias por especie pasaron de 7,5–31,5 % a 12,8–18,4 % (lo justo sería 16,7 %), y los huecos iniciales quedaron igualados. Cambios: mundos natales mejor repartidos y lejos del centro, al menos 4 planetas buenos en la zona de cada uno, y ajustes de tolerancia y rasgos de las especies.
- [ ] **Métricas avanzadas de simulación**: ampliar `tests/equilibrio.js` para detectar estrategias dominantes, frecuencia de guerras/alianzas, partidas estancadas y repetición excesiva de eventos. (S)
- [x] **Ritmo de la victoria científica**: Puerta Estelar ajustada a 3.000 cr, 1.200 min y 14 turnos; las IAs hostiles reaccionan enviando sus flotas a destruir Puertas Estelares rivales y defienden la suya propia. (S)
- [x] **Rendimiento** en galaxias grandes: dibujar solo lo visible, cachear el fondo. (S) — Recorte de vista (*culling*) en nebulosas, elementos galácticos, planetas de sistema y territorio cacheado en lienzo aparte (`ensureTerr`).
- [ ] **Publicación en GitHub Pages** para que cualquiera juegue desde una dirección fija. (S)
- [ ] **Pruebas con jugadores externos**: validar la experiencia individual con personas fuera del desarrollo (dónde abandonan, qué sistemas confunden y qué mecánicas enganchan más) antes de plantear multijugador o cambios de plataforma. (M)
- [x] **Versión instalable (PWA)** para jugar sin conexión desde el móvil. (S) — `manifest.webmanifest`, `sw.js` e iconos en `iconos/`.
- [ ] **Multijugador por turnos** (solo tras validar el modo individual): servidor autoritativo con validación de acciones, persistencia centralizada, sincronización de turnos y protección frente a trampas (sin confiar el estado a `localStorage`). (L)
- [ ] **Evaluación de plataformas futuras (Roblox / Unity)**: decisión de producto posterior a validar la versión web, no un destino obligatorio. Ambas implican reescritura/rediseño (Luau y UX móvil en Roblox; proyecto independiente en Unity), no migración directa del código JS.

## Orden de ejecución actual (Rumbo 2.0)

Seguir secuencialmente las **Fases 1 → 6** del bloque superior *Rumbo 2.0*:
1. **Fase 1:** UI de Gran Estrategia 2.0 (`#cmd` amplio), Gobernadores planetarios, Comercio mensual automático con IA viva en el mercado, Bandeja de notificaciones `#notifs` + Informe de segunda pantalla `#digest` y universo original por defecto.
2. **Fase 2:** Investigación en paralelo de las 3 ramas + Cartas tecnológicas + Dispersión imperial.
3. **Fase 3:** Éticas, Autoridades (incluida Megacorp y Colmena), Cívicos, Facciones internas y Líderes.
4. **Fase 4:** Poblaciones multi-especie (`p.pops`), migración, derechos y mundos especiales (Ecumenópolis, Gaia, Hábitats y megaestructuras visibles).
5. **Fase 5:** Gestor de Flotas completas, *Casus Belli*, reclamaciones múltiples, Agotamiento de Guerra (*Status Quo*) y Federaciones con niveles.
6. **Fase 6:** Precursores originales, Situaciones con barra de progreso, Crisis de mitad de partida, equilibrado matemático a 4–6 h y motor determinista por comandos para el futuro multijugador.
