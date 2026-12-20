> [!info] Copia de `ASSETS.md`
> Esta nota se genera sola desde el proyecto. Edita el original, no esta copia.

# Imágenes para el juego

Lista de imágenes a crear (por ejemplo con una IA de imágenes). Guárdalas en `assets/` con estos nombres exactos.

## Reglas generales

- **Mismo estilo en todas.** Empieza cada petición con algo como: *"Ilustración digital semirrealista de ciencia ficción, iluminación desde arriba a la izquierda, colores ricos pero oscuros, sin texto, sin marcas de agua"*.
- **Estilo propio.** No pidas el estilo de ningún juego existente.
- **Formato PNG.** Con fondo transparente donde se indica. Luego se convierten a WebP y se reducen para que el juego cargue rápido (objetivo: menos de 300 KB cada una).
- **Sin texto dentro de las imágenes.**
- El juego no puede cargar imágenes de otras webs: todas tienen que estar dentro del proyecto.

## Primer lote (unas 30 imágenes, el mayor cambio visual)

| Grupo | Imágenes |
|---|---|
| Planetas | Una de cada tipo de la sección A (8) |
| Naves | Los 7 sprites de la sección B |
| Especies | Los 6 retratos de la sección C |
| Sucesos | Las anomalías de la sección G |
| Portada | `portada` |

## A. Planetas (unas 20)

**512×512, fondo transparente, esfera perfecta centrada, vista frontal, luz desde arriba a la izquierda, sin anillos salvo donde se indica.**

| Archivo | Tipo | Temperatura del juego |
|---|---|---|
| `planeta-helado-1..3` | Hielo y nieve, grietas azules | 0–20° |
| `planeta-tundra-1..3` | Roca fría, escarcha, poca vegetación | 20–40° |
| `planeta-oceanico-1..2` | Casi todo agua, islas | 40–60° |
| `planeta-continental-1..3` | Continentes verdes y nubes | 40–60° |
| `planeta-arido-1..3` | Sabana, cañones ocres | 60–80° |
| `planeta-desertico-1..2` | Dunas rojizas | 60–80° |
| `planeta-volcanico-1..3` | Roca negra con ríos de lava | 80–100° |
| `planeta-gaseoso-1..2` | Gigante de gas con bandas (uno con anillos) | No habitable |
| `planeta-yermo` | Roca gris con cráteres | Cualquiera |
| `luna` | 256×256 | — |

## B. Naves (14)

**Sprite del mapa: 256×256, fondo transparente, vista cenital, morro apuntando a la derecha, casco gris claro o blanco sin colores fuertes** (el juego las tiñe con el color de cada imperio).

`nave-explorador` ✓, `nave-colonizador` ✓, `nave-carguero` ✓, `nave-transporte` ✓, `nave-fragata` ✓, `nave-crucero` ✓, `nave-destructor` ✓, `nave-acorazado` ✓

Que se note el tamaño: el explorador pequeño y fino, el acorazado enorme y robusto.

**Ilustración del panel: 768×512, vista 3/4 con fondo espacial.** Mismos nombres con `-arte`.

## C. Especies (12)

**Retrato de especie: 768×768, busto, fondo oscuro liso.**

| Archivo | Descripción |
|---|---|
| `especie-humanos` ✓ | Humanos con uniforme de exploración |
| `especie-kessari` ✓ | Reptiles de desierto, cultura guerrera |
| `especie-vey` ✓ | Insectoides de mundos fríos, colmena |
| `especie-solanos` ✓ | Mercaderes de piel cálida, ropa ornamentada |
| `especie-lumini` ✓ | Seres cristalinos, translúcidos y rosados |
| `especie-tharn` ✓ | Nómadas volcánicos, piel oscura con brillos de lava |
| `especie-jesuitas` ✓ | Eruditos y misioneros con hábito espacial |
| `especie-ondari` ✓ | Anfibios de mundos oceánicos |
| `especie-grakk` ✓ | Gigantes minerales de mundos volcánicos *(cambiar icono/retrato más adelante)* |
| `especie-syllar` ✓ | Mente colectiva telepática bioluminiscente |
| `especie-varuun` ✓ | Nómadas espaciales de flotas generacionales |
| `especie-myrr` ✓ | Red fúngica simbiótica |

**Líderes: 512×512**, uno por especie (`lider-humanos`, `lider-kessari`…), con expresión más seria. Se usan en diplomacia. Más adelante, variantes `-contento` y `-enfadado`.

## D. Construcciones (6)

**384×384, fondo transparente, escena aislada en vista 3/4.**

`edificio-mina`, `edificio-fabrica`, `edificio-laboratorio`, `edificio-defensas`, `edificio-astillero`, `edificio-puerta-estelar`

## E. Recursos (5)

**256×256, fondo transparente, objeto simple.**

`recurso-creditos`, `recurso-mineral`, `recurso-combustible`, `recurso-ciencia`, `recurso-poblacion`

## F. Ramas de ciencia (5)

**640×360, ilustración tipo tarjeta.**

`ciencia-propulsion`, `ciencia-armamento`, `ciencia-blindaje`, `ciencia-industria`, `ciencia-biologia`

## G. Sucesos (unas 20)

**1024×576 (16:9), escena dramática.**

- Anomalías: `evento-ruinas` ✓, `evento-pecio` ✓, `evento-veta-colosal` ✓, `evento-oceano-deuterio` ✓, `evento-biosfera` ✓, `evento-baliza` ✓, `evento-cristales` ✓, `evento-criatura` ✓, `evento-colonia` ✓, `evento-jardin` ✓, `evento-socorro` ✓.
- Sucesos internos: `evento-huelga`, `evento-academia`, `evento-refugiados`, `evento-meteorito`, `evento-edad-de-oro`, `evento-contrabando`.
- Diplomacia y amenazas: `evento-primer-contacto`, `evento-guerra`, `evento-paz`, `evento-piratas`, `evento-crisis`.

## H. Pantallas y fondos (6)

- `portada`: 1920×1080, una flota frente a un planeta y una nebulosa, con espacio a la izquierda para el título.
- `fondo-espacio-1..3`: 2560×1600, nebulosas muy oscuras y de poco contraste (van detrás del mapa).
- `victoria` y `derrota`: 1920×1080.

## Futuras (según la hoja de ruta)

- Elementos del mapa: `mapa-nebulosa`, `mapa-asteroides`, `mapa-agujero-gusano`, `mapa-agujero-negro` (512×512, transparente).
- Piratas y monstruos: `nave-pirata`, `monstruo-vacio` (256×256, transparente).
- Módulos del diseñador de naves: iconos de 128×128 para cada arma, escudo y motor.
- Logros: insignias de 256×256.
