# Hoja de ruta: Imperios del Vacío

Ideas para convertir el prototipo en un juego completo. Están agrupadas por tema y ordenadas por prioridad dentro de cada grupo. Cada idea marca su esfuerzo aproximado: **S** (unas horas), **M** (un día) o **L** (varios días).

Marca con `[x]` lo que vayas terminando.

## Lo que ya existe

- [x] Galaxia aleatoria de 54 planetas con niebla de guerra.
- [x] 6 especies con temperatura ideal, tolerancia y rasgos.
- [x] Economía: impuestos, población, minas, fábricas, laboratorios, defensas, astilleros, mineral y combustible por planeta.
- [x] Ciencia: 5 ramas de 6 niveles; desbloquea crucero, destructor y acorazado.
- [x] 7 tipos de nave, flotas, combustible, reparación en planetas propios.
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
- [ ] **Varias ranuras de guardado** y exportar o importar la partida como texto. (S)
- [ ] **Modo hierro** (un solo guardado, sin deshacer). (S)

## 2. Galaxia y planetas

- [ ] **Tipos de planeta** según temperatura y tamaño: helado, tundra, oceánico, continental, árido, desértico, volcánico, yermo y gigante gaseoso. Cada tipo con un modificador (p. ej. oceánico +crecimiento, volcánico +minería, gaseoso no habitable pero con combustible). (M)
- [ ] **Rasgos de planeta**: ruinas, lunas, anillos, atmósfera tóxica, fauna peligrosa, mundo hogar abandonado. Algunos se descubren al explorarlos. (M)
- [ ] **Terraformación**: un edificio caro que mueve la temperatura 5° por turno hacia la ideal. Requiere Biología 3. (S)
- [ ] **Elementos del mapa**: (L)
  - Nebulosas: ocultan naves y reducen los sensores.
  - Campos de asteroides: frenan a las flotas, pero se pueden minar.
  - Agujeros de gusano: conectan dos puntos lejanos.
  - Agujeros negros: impiden pasar y dan investigación si los estudias.
  - Estrellas de neutrones: dañan a las naves que se quedan cerca.
- [ ] **Especialización de planetas**: elegir un enfoque (minero, industrial, científico, fortaleza, astillero) que da bonos y cambia su icono en el mapa. (S)
- [ ] **Felicidad o estabilidad** por planeta: depende de impuestos, guerra, especie y edificios; con estabilidad baja hay revueltas e independencia. (M)
- [ ] **Edificios únicos** por planeta con espacios limitados (centro de investigación, bolsa de comercio, escudo planetario, ascensor orbital). (M)

## 3. Especies y población

- [ ] **Más especies** (8–10 en total) y algunas desbloqueables. (S por especie)
- [ ] **Rasgos más variados**: acuáticos, litófagos (comen mineral), nómadas (naves más baratas), longevos, telepáticos (ven más lejos). (M)
- [ ] **Poblaciones mixtas**: al conquistar un planeta conservas a sus habitantes; cada especie habita mejor su clima. (L)
- [ ] **Especies nativas primitivas** en algunos planetas: integrarlas, protegerlas o explotarlas. (M)
- [ ] **Crear tu propia especie** con puntos de rasgos. (M)

## 4. Ciencia

- [ ] **Árbol de ciencia con dependencias** en lugar de ramas lineales, con tecnologías que desbloquean edificios, módulos y decisiones. Mostrarlo como un grafo. (L)
- [ ] **Tecnologías raras** que solo salen de anomalías o ruinas. (S)
- [ ] **Robo de tecnología** mediante espías. (M)
- [ ] **Megaproyectos**: Puerta Estelar, Anillo Orbital, Escudo Galáctico. Varios turnos de construcción y un efecto enorme. (M) — La Puerta Estelar ya existe como victoria científica.

## 5. Naves y combate

- [ ] **Diseñador de naves** por módulos: casco (tamaño), armas (láser, misiles, cañón de masa), defensa (blindaje, escudos), motor, sensores, bodega. Las armas y escudos tienen ventajas cruzadas (los escudos paran láseres, el blindaje para misiles). (L)
- [ ] **Mejorar naves antiguas** en un astillero pagando la diferencia. (S)
- [ ] **Experiencia de flota**: veterana, élite; y almirantes con rasgos. (M)
- [ ] **Posturas de flota**: agresiva, defensiva, evasiva o bloqueo (impide colonizar y comerciar). (M)
- [ ] **Informe de batalla**: ventana con las fuerzas, los daños ronda a ronda y lo que se perdió. (M)
- [ ] **Combate visible**: animación corta de disparos sobre el mapa al resolver batallas. (M)
- [ ] **Invasión terrestre**: tropas que hay que desembarcar para conquistar un planeta con población. (M)
- [ ] **Asedio y bombardeo orbital**: reducir defensas, población o edificios. (S)
- [ ] **Estaciones espaciales** y minas espaciales para defender puntos clave. (M)
- [ ] **Colas de construcción** en astilleros y "repetir último pedido". (S)

## 6. Diplomacia e IA

- [ ] **Diplomacia entre IAs**: alianzas, guerras y paces entre ellas, no solo con el jugador. (M)
- [ ] **Alianzas** con el jugador: comparten visión y se defienden. (M)
- [ ] **Acuerdos de investigación**, de fronteras abiertas y de no agresión. (S)
- [ ] **Comercio de recursos** (mineral por créditos, tecnologías). (M)
- [ ] **Consejo galáctico**: votaciones periódicas sobre leyes que afectan a todos (prohibir acorazados, impuesto común, embargo a un imperio). (L)
- [ ] **Espionaje**: agentes que roban ciencia, sabotean astilleros o incitan revueltas. (L)
- [ ] **IA más lista**: defender planetas amenazados, retirarse si pierde, reunir flotas antes de atacar, usar cargueros, elegir mejores planetas, priorizar por personalidad. (L)
- [ ] **Retratos animados o expresiones** del líder según su opinión de ti. (S con imágenes)

## 7. Sucesos y narrativa

- [ ] **Cadenas de sucesos** de varias partes repartidas en el tiempo (p. ej. una señal precursora que lleva a un mundo oculto en tres pasos). (M)
- [ ] **Más sucesos**, unos 40 en total, con condiciones (solo en guerra, solo con cierta especie, solo con cierto planeta). (M)
- [ ] **Piratas**: facción hostil que aparece a mitad de partida, ataca rutas comerciales y tiene una base que se puede destruir. (M)
- [ ] **Crisis final** hacia el turno 150: una amenaza externa (enjambre, flota de otra galaxia, plaga de máquinas) que obliga a cooperar. (L)
- [ ] **Monstruos espaciales** que vagan por el mapa y protegen botines. (M)
- [ ] **Precursores**: una historia oculta que se va descubriendo con las anomalías, con recompensa final. (M)

## 8. Interfaz y comodidad

- [x] **Avance automático**: los turnos pasan solos (1 turno cada 2 s, 1 s o 0,5 s) y se detienen con sucesos, combates o avisos nuevos, elegibles en sus opciones. Las naves se deslizan entre turnos. Tecla Espacio. (S)

- [ ] **Tutorial guiado** en las primeras partidas (resaltar botones paso a paso). (M)
- [ ] **Exploración automática** para exploradores. (S)
- [ ] **Rutas de carguero repetitivas** (llevar mineral de A a B cada vez). (M)
- [ ] **Colonización automática** opcional. (S)
- [ ] **Vista de lista de planetas** ordenable por población, producción o habitabilidad. (S)
- [ ] **Historial deshacer** del último movimiento dentro del turno. (S)
- [ ] **Línea de tiempo de sucesos** filtrable en el registro. (S)
- [ ] **Accesibilidad**: tamaño de texto ajustable, modo de alto contraste, colores para daltónicos en las facciones. (S) — Las gráficas ya distinguen cada imperio con un trazo propio y etiquetas, pero los colores de facción siguen siendo difíciles de separar para daltónicos (cian/verde y rosa/cian).
- [ ] **Idiomas**: separar textos en un archivo para traducir al inglés. (M)

## 9. Audio, imagen y sensaciones

- [ ] **Imágenes propias**: ver `ASSETS.md`. (M para integrarlas)
- [ ] **Música ambiental** por fases (paz, guerra, crisis) y efectos de sonido (clic, fin de turno, alerta, batalla, colonización). Con control de volumen. (M)
- [ ] **Animaciones**: naves que se desplazan suavemente al pasar el turno, planetas que giran, pulso en los planetas recién colonizados. (M)
- [ ] **Partículas y brillo** en motores y batallas. (S)

## 10. Rejugabilidad y progresión

- [ ] **Logros** (ganar con cada especie, ganar sin guerras, conquistar 10 planetas en un turno...). (S)
- [ ] **Desbloqueos** entre partidas: especies, rasgos, sucesos o galaxias nuevas al lograr cosas. (M)
- [ ] **Desafíos semanales** con una semilla fija y reglas especiales; puntuación local para comparar. (M)
- [ ] **Escenarios** predefinidos (galaxia en guerra, último bastión, carrera científica). (M)

## 11. Técnico

- [ ] **Separar en módulos ES** y quizá usar un bundler ligero (esbuild) en lugar de `build.py`. (S)
- [x] **Pruebas automáticas**: simular 200 turnos con Playwright y comprobar que no hay errores ni bloqueos. (S) — Ver `tests/`.
- [x] **Equilibrado**: script que juega muchas partidas IA contra IA y mide qué especie gana más. (M) — `tests/equilibrio.js`. Con 1.200 partidas en galaxia media (6 imperios), las victorias por especie pasaron de 7,5–31,5 % a 12,8–18,4 % (lo justo sería 16,7 %), y los huecos iniciales quedaron igualados. Cambios: mundos natales mejor repartidos y lejos del centro, al menos 4 planetas buenos en la zona de cada uno, y ajustes de tolerancia y rasgos de las especies.
- [ ] **Ritmo de la victoria científica**: en partidas IA contra IA, más del 90 % termina con una Puerta Estelar hacia el turno 175. Valorar encarecerla o hacer que la IA reaccione cuando otro imperio la construye. (S)
- [ ] **Rendimiento** en galaxias grandes: dibujar solo lo visible, cachear el fondo. (S)
- [ ] **Publicación en GitHub Pages** para que cualquiera juegue desde una dirección fija. (S)
- [ ] **Versión instalable (PWA)** para jugar sin conexión desde el móvil. (S)
- [ ] **Multijugador por turnos** (más adelante): servidor que guarda la partida y resuelve turnos cuando todos envían órdenes. (L)

## Orden recomendado

1. Pantalla de inicio, opciones de partida, varias victorias y pantalla final con gráficas.
2. Integrar las primeras imágenes (planetas, naves, especies, sucesos).
3. Tipos y rasgos de planeta, especialización y terraformación.
4. Piratas, monstruos y cadenas de sucesos.
5. Informe de batalla, mejoras de naves y mejor IA militar.
6. Sonido y animaciones.
7. Diseñador de naves, consejo galáctico y crisis final.
