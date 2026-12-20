> [!info] Copia de `IMAGENES-POR-CREAR.md`
> Esta nota se genera sola desde el proyecto. Edita el original, no esta copia.

# Imágenes por crear

Lista práctica, en orden de prioridad, con el nombre exacto de cada archivo, su tamaño y una descripción lista para pegar en tu generador de imágenes. Las especificaciones completas (y las imágenes de fases futuras) están en `ASSETS.md`.

Marca cada casilla cuando tengas la imagen guardada en `assets/`.

## Antes de empezar

**Frase de estilo.** Empieza cada petición con esta frase para que todas las imágenes encajen entre sí:

> Ilustración digital semirrealista de ciencia ficción, estilo propio y original, iluminación desde arriba a la izquierda, colores ricos pero oscuros, sin texto, sin letras, sin marcas de agua.

**Reglas**

- Formato PNG. Donde pone "fondo transparente", sin fondo.
- Nada de texto dentro de la imagen.
- No pidas el estilo de ningún juego, película o artista concreto.
- Guarda cada archivo en `assets/` con el nombre exacto (en minúsculas, sin tildes). Después se convierten a WebP para que pesen menos de 300 KB.
- Cuando tengas un grupo terminado, avísame y lo integro en el juego.

---

## 1. Recursos (5 imágenes) · prioridad alta

Sustituirán a los iconos de la barra superior y de la vista **Recursos** del mapa.

**Tamaño:** 256 × 256 px, fondo transparente, un solo objeto centrado que ocupe el 80 % del lienzo.

**Importante: se verán muy pequeños.** En el mapa miden unos 14 px y en la barra superior 16 px. Por eso deben tener:

- una silueta simple que se reconozca en negro;
- un contorno oscuro marcado;
- el color principal indicado, que es el mismo que usa el juego para ese recurso;
- pocos detalles finos, sin sombras proyectadas ni fondo.

| ✓ | Archivo | Color principal | Descripción para pegar |
|---|---|---|---|
| [x] | `recurso-mineral.png` | Ámbar dorado (#e8c37a) | Un cristal de mineral hexagonal y facetado, de color ámbar dorado con vetas metálicas, visto ligeramente desde arriba, silueta compacta y clara, contorno oscuro grueso, fondo transparente. |
| [x] | `recurso-combustible.png` | Cian celeste (#6fd0ff) | Una gota de combustible líquido brillante de color cian celeste, con un reflejo blanco arriba a la izquierda y un leve resplandor interior, silueta de gota limpia, contorno oscuro grueso, fondo transparente. |
| [x] | `recurso-creditos.png` | Dorado cálido | Una moneda futurista gruesa de metal dorado con un anillo interior grabado y un hueco circular en el centro, vista de frente con un ligero giro, contorno oscuro grueso, fondo transparente. |
| [x] | `recurso-ciencia.png` | Violeta azulado | Un núcleo luminoso rodeado por tres órbitas elípticas entrelazadas, como un átomo estilizado, en violeta azulado con brillo suave, silueta simple, contorno oscuro grueso, fondo transparente. |
| [x] | `recurso-poblacion.png` | Verde suave | Tres siluetas de personas estilizadas de busto, una delante y dos detrás, en verde suave con borde claro, formas redondeadas y sin rasgos faciales, contorno oscuro grueso, fondo transparente. |

---

## 2. Portada (1 imagen)

| ✓ | Archivo | Tamaño | Descripción para pegar |
|---|---|---|---|
| [x] | `portada.png` | 1920 × 1080 | Una flota de naves de casco claro avanzando hacia un gran planeta turquesa con anillos, frente a una nebulosa violeta y azul; el tercio izquierdo de la imagen es espacio oscuro casi vacío para colocar el título encima; composición épica y tranquila. |

---

## 3. Planetas (8 imágenes, una por tipo)

**Tamaño:** 512 × 512 px, fondo transparente, esfera perfecta centrada que ocupe el 90 % del lienzo, vista de frente, luz desde arriba a la izquierda y el lado derecho en sombra. Sin anillos, salvo donde se indica. Más adelante puedes crear variantes (`-2`, `-3`).

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [x] | `planeta-helado-1.png` | Planeta cubierto de hielo y nieve, con grietas profundas de color azul brillante y casquetes blancos. |
| [x] | `planeta-tundra-1.png` | Planeta de roca fría gris azulada con escarcha, manchas de musgo verde apagado y nubes finas. |
| [x] | `planeta-oceanico-1.png` | Planeta casi todo océano azul profundo, con pequeños archipiélagos verdes y remolinos de nubes blancas. |
| [x] | `planeta-continental-1.png` | Planeta con continentes verdes y marrones, mares azules y nubes blancas, aspecto acogedor. |
| [x] | `planeta-arido-1.png` | Planeta de sabana ocre y cañones rojizos, con pocas nubes y algún lago seco. |
| [x] | `planeta-volcanico-1.png` | Planeta de roca negra con ríos de lava naranja incandescente y columnas de humo. |
| [x] | `planeta-gaseoso-1.png` | Gigante gaseoso con bandas horizontales de tonos crema, ocre y marrón, y una gran tormenta ovalada. |
| [x] | `planeta-yermo.png` | Planeta de roca gris sin atmósfera, lleno de cráteres de distintos tamaños. |

---

## 4. Naves (8 imágenes)

**Tamaño:** 256 × 256 px, fondo transparente, vista cenital (desde arriba), **morro apuntando a la derecha**. Casco gris claro o blanco sin colores fuertes, porque el juego las tiñe con el color de cada imperio. Que se note el tamaño relativo: el explorador pequeño y fino, el acorazado enorme.

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [x] | `nave-explorador.png` | Nave diminuta y estilizada en forma de flecha, con alas finas, una antena larga y un único motor. |
| [x] | `nave-colonizador.png` | Nave redondeada y abultada, con módulos habitables en forma de cápsula y paneles solares plegados. |
| [x] | `nave-carguero.png` | Nave rectangular y robusta, con contenedores de carga a los lados y dos motores grandes detrás. |
| [x] | `nave-transporte.png` | Nave de transporte de tropas, ancha y blindada, con compuertas de desembarco a los lados y dos motores cortos. |
| [x] | `nave-fragata.png` | Nave de guerra ligera en forma de punta de lanza, con dos alas cortas y un cañón delantero. |
| [x] | `nave-crucero.png` | Nave de guerra mediana y alargada, con torretas en el lomo y tres motores. |
| [x] | `nave-destructor.png` | Nave de guerra grande y angulosa, con alas en flecha, varias torretas y un casco escalonado. |
| [x] | `nave-acorazado.png` | Nave colosal y maciza, con un casco blindado en capas, muchas torretas y una batería de motores. |

---

## 5. Especies (12 imágenes)

**Tamaño:** 768 × 768 px, retrato de busto, fondo oscuro liso. Serán los retratos de cada especie en la elección de especie y en diplomacia.

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [x] | `especie-humanos.png` | Persona humana con uniforme de exploración azul oscuro con detalles cian, mirada decidida. |
| [x] | `especie-kessari.png` | Reptil humanoide de escamas rojizas y cresta ósea, con armadura ceremonial de guerrero del desierto. |
| [x] | `especie-vey.png` | Insectoide de caparazón violeta con antenas y ojos compuestos, en un ambiente frío y escarchado. |
| [x] | `especie-solanos.png` | Humanoide de piel dorada cálida con ropa ornamentada de mercader y joyas geométricas. |
| [x] | `especie-lumini.png` | Ser cristalino, translúcido y rosado, con luz interior y facetas como de gema, de aspecto sereno. |
| [x] | `especie-tharn.png` | Humanoide de piel oscura con grietas que brillan como lava, con ropa nómada de viaje y gafas protectoras. |
| [x] | `especie-jesuitas.png` | Erudito y misionero humano con hábito espacial oscuro de ribete marfil y broche geométrico de astrolabio. |
| [x] | `especie-ondari.png` | Anfibio humanoide de mundos oceánicos, piel azul cobalto y crestas finas, con túnica elegante de mercader. |
| [x] | `especie-grakk.png` | Gigante mineral de mundos volcánicos, rostro y hombros de placas de roca bronce y vetas metálicas, ojos ámbar. *(Pendiente: cambiar el icono/retrato de esta especie más adelante).* |
| [x] | `especie-syllar.png` | Ser telepático de mente colectiva, piel azul pizarra con filamentos neuronales bioluminiscentes verde lima. |
| [x] | `especie-varuun.png` | Nómada espacial curtido de flotas generacionales, implantes de astillero en la sien y traje de vuelo con ribete turquesa. |
| [x] | `especie-myrr.png` | Ser fúngico simbiótico con placas de hongo carmesí en cabeza y hombros y filamentos de micelio pálido. |

---

## 6. Anomalías (11 imágenes)

**Tamaño:** 1024 × 576 px (16:9), escena dramática a pantalla completa. Aparecen en la ventana de cada suceso.

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [x] | `evento-ruinas.png` | Ruinas de una civilización extinta en un planeta polvoriento, con una cámara sellada que emite una luz tenue. |
| [x] | `evento-pecio.png` | Un viejo buque de guerra a la deriva, sin luces, orbitando un planeta, con el casco casi entero. |
| [x] | `evento-veta-colosal.png` | Un cañón gigantesco que deja al descubierto una veta de metal brillante en el núcleo de un planeta. |
| [x] | `evento-oceano-deuterio.png` | Un mar subterráneo de combustible azul luminoso bajo una corteza helada agrietada. |
| [x] | `evento-biosfera.png` | Vida microbiana bioluminiscente que cubre rocas y charcas de un planeta extraño. |
| [x] | `evento-baliza.png` | Una baliza antigua y solitaria en una superficie rocosa, que proyecta un mapa estelar holográfico. |
| [x] | `evento-cristales.png` | Un campo de cristales enormes que vibran y emiten ondas de luz. |
| [x] | `evento-criatura.png` | Una criatura colosal dormida en órbita de un planeta, con minerales incrustados que brillan en su piel. |
| [x] | `evento-colonia.png` | Un asentamiento humilde construido con restos de una antigua nave colonia, con luces cálidas al anochecer. |
| [x] | `evento-jardin.png` | Un planeta exuberante con máquinas antiguas gigantes que regulan su atmósfera. |
| [x] | `evento-socorro.png` | Una nave civil averiada que lanza destellos de emergencia cerca de un planeta. |

---

---

## 7. Mundos legendarios — Eventos (10 imágenes) · nuevos

**Tamaño:** 1024 × 576 px (16:9), escena dramática a pantalla completa. Aparecen en el banner de cada evento o cadena de los Mundos legendarios (ya enlazados en `EVART` en `src/ui.js`; mientras falten, el juego muestra el planeta o el icono por defecto).

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [x] | `evento-viltrum.png` | Guerreros humanoides de uniforme blanco y plata flotando en órbita sobre un planeta majestuoso con anillos de luz dorada, estelas sónicas en la atmósfera, escala épica. |
| [x] | `evento-cyberpunk.png` | Megaciudad futurista lluviosa de noche con rascacielos gigantescos, hologramas cian y magenta, vehículos voladores y neones reflejados en las calles húmedas. |
| [x] | `evento-paradis.png` | Una ciudad costera rodeada por tres murallas gigantescas concéntricas vistas desde lo alto al atardecer, con nubes de vapor elevándose tras el horizonte marino. |
| [x] | `evento-kyber.png` | Una colosal estación esférica metálica en construcción en órbita, con un enorme plato cóncavo iluminado por un haz verde esmeralda de energía cristalina. |
| [x] | `evento-halo.png` | Un inmenso anillo artificial flotando en el espacio profundo junto a un planeta azul, con océanos, montañas y estructuras metálicas brillando en su cara interior. |
| [x] | `evento-arrakis.png` | Un desierto infinito de dunas doradas bajo un sol abrasador, con polvo brillante flotando en el aire y la silueta colosal de una criatura serpenteante emergiendo de la arena. |
| [x] | `evento-vegeta.png` | Un planeta rocoso rojizo de gravedad extrema con cráteres profundos y cápsulas esféricas brillantes despegando hacia el espacio entre relámpagos de energía. |
| [x] | `evento-cadia.png` | Un mundo fortaleza cubierto de bastiones colosales, baterías antiaéreas disparando hacia un cielo violeta tormentoso y murallas de acero intactas bajo asedio. |
| [x] | `evento-pandora.png` | Una selva alienígena nocturna bioluminiscente con árboles gigantescos de raíces luminosas, montañas flotantes entre la niebla y vetas de cristal brillante. |
| [x] | `evento-ciudadela.png` | Una gigantesca estación espacial elegante de brazos simétricos abiertos en torno a un núcleo iluminado, con decenas de naves de distintas especies acercándose en paz. |

---

## 8. Mundos legendarios — Naves únicas (6 imágenes) · nuevos

**Tamaño:** 256 × 256 px, fondo transparente, vista cenital (desde arriba), **morro apuntando a la derecha**. Casco gris claro/blanco para que el juego las tiña con el color del imperio (ya enlazadas en `SHIPART` en `src/ui.js`; mientras falten, se muestran con su silueta SVG).

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [x] | `nave-viltrumita.png` | Formación cerrada en V de tres guerreros voladores estilizados con estelas brillantes detrás, silueta aerodinámica y limpia, vista cenital apuntando a la derecha, fondo transparente. |
| [x] | `nave-ciberpunk.png` | Nave de asalto angular y agresiva de líneas ciberpunk, placas blindadas oscuras con rendijas de luz, compuertas de desembarco y propulsores traseros, vista cenital apuntando a la derecha, fondo transparente. |
| [x] | `nave-titan.png` | Enorme barcaza de asedio blindada y maciza con aspecto colosal y pesados cañones frontales, vista cenital apuntando a la derecha, fondo transparente. |
| [x] | `nave-saiyajin.png` | Cápsula espacial esférica y compacta con ventanilla frontal y una estela de propulsión intensa detrás, vista cenital apuntando a la derecha, fondo transparente. |
| [x] | `nave-kyber.png` | Estación de combate esférica gigantesca con placa metálica detallada y un gran foco cóncavo hacia la derecha, vista cenital, fondo transparente. |
| [x] | `nave-centinela.png` | Nave ancestral elegante en forma de anillo metálico con núcleo flotante luminoso y aletas geométricas hacia la derecha, vista cenital, fondo transparente. |

---

## 9. Novedades de la versión 0.8 (opcionales)

El juego ya muestra iconos y gráficos propios en estas mecánicas, pero puedes crear ilustraciones dedicadas si quieres ampliar la galería:

### Secuelas de la Crisis (1 imagen, 1024 × 576 px, 16:9)

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [ ] | `evento-crisis-secuela.png` | Restos gigantescos de una flota alienígena flotando en órbita sobre un planeta iluminado, mientras naves constructoras reparan estaciones espaciales bajo un cielo estrellado sereno. |

### Edificios únicos planetarios (6 imágenes, 256 × 256 px, fondo transparente o tarjeta oscura)

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [ ] | `edificio-foro.png` | Gran cúpula cívica futurista iluminada con luz dorada cálida y pilares geométricos rodeando una plaza orbital. |
| [ ] | `edificio-centro.png` | Observatorio científico futurista con cúpulas de cristal violeta, antenas de largo alcance y haces holográficos de datos. |
| [ ] | `edificio-bolsa.png` | Complejo de torres comerciales espaciales con anillos de atraque iluminados en cian y líneas de tráfico orbital. |
| [ ] | `edificio-escudo.png` | Generador de escudo planetario hexagonal blindado proyectando una cúpula de energía verde translúcida hacia el cielo. |
| [ ] | `edificio-ascensor.png` | Base colosal de un ascensor orbital anclada al suelo con un cable luminoso elevándose verticalmente hacia el espacio. |
| [ ] | `edificio-arcologia.png` | Enorme pirámide ecológica biosférica con terrazas verdes, cascadas interiores y cúpula de cristal turquesa. |

### Especies nativas primitivas (1 imagen, 1024 × 576 px, 16:9)

| ✓ | Archivo | Descripción para pegar |
|---|---|---|
| [ ] | `evento-nativos.png` | Una tribu alienígena primitiva contemplando con asombro desde una colina boscosa una nave exploradora aterrizada en la distancia al amanecer. |

---

## Después

Cuando termines estos lotes, siguen (detalles en `ASSETS.md`): variantes de planetas, ilustraciones de nave para el panel (`-arte`), retratos de líderes, construcciones, ramas de ciencia, sucesos internos y de diplomacia, fondos del mapa y las pantallas de victoria y derrota.
