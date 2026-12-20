# Verificación de Fase 2

Fecha de ejecución 2026-12-20.

## Pruebas funcionales

- `node tests/ciencia.js` verifica las 75 tecnologías, progresión completa, prerrequisitos, tres ramas simultáneas, reservas, migración y dispersión.
- `node tests/ciencia-ui.js` verifica selección real de cartas, avance de turno, persistencia al recargar, catálogo y textos en los cinco idiomas. Incluye escritorio 1440 × 900 y móvil 390 × 844.
- Pasaron las pruebas existentes de victorias, plantillas, invasión, vasallaje, guardados y caché sin conexión.
- Pasaron `tests/idiomas.js en pt fr de`, una partida de 100 turnos en escritorio y otra de 50 turnos en móvil, sin errores del navegador.
- Comprobación sintáctica de todos los JavaScript y compilación con `python build.py` correctas.

## Simulaciones de equilibrio

Se ejecutaron cuatro procesos independientes de `node tests/equilibrio.js 300`, con galaxia media y cinco rivales. Cada lote cubre las cuatro formas de galaxia. Los resultados sin resumir se conservan en `equilibrio-fase2-1.txt` a `equilibrio-fase2-4.txt`.

Las 1.200 partidas terminaron sin errores. Es una simulación de guerra total entre IAs, con diplomacia, economía como victoria y sucesos del jugador desactivados. Mide las condiciones de ese escenario, no todas las formas de jugar una campaña humana.

| Final | Partidas | Proporción |
|---|---:|---:|
| Ciencia | 889 | 74.1 % |
| Puntos | 288 | 24.0 % |
| Dominio | 23 | 1.9 % |
| Conquista | 0 | 0.0 % |

## Resultados por especie

La proporción de victorias se calcula sobre las partidas en las que participó cada especie.

| Especie | Participaciones | Victorias | Proporción |
|---|---:|---:|---:|
| Humanos | 624 | 52 | 8.3 % |
| Kessari | 623 | 20 | 3.2 % |
| Vey | 581 | 59 | 10.2 % |
| Solanos | 590 | 48 | 8.1 % |
| Lumini | 582 | 258 | 44.3 % |
| Tharn | 572 | 20 | 3.5 % |
| Jesuitas | 571 | 127 | 22.2 % |
| Ondari | 591 | 112 | 19.0 % |
| Grakk | 619 | 14 | 2.3 % |
| Syllar | 642 | 371 | 57.8 % |
| Varuun | 589 | 40 | 6.8 % |
| Myrr | 616 | 79 | 12.8 % |

## Pendientes de equilibrio

La victoria científica sigue teniendo mucho peso. Lumini y Syllar presentan una ventaja marcada en estas simulaciones. La dispersión limita el rendimiento científico de la expansión, pero estos resultados no demuestran una igualdad entre especies ni entre todas las estrategias de tamaño. La calibración conjunta de costes, ventajas raciales, condiciones de victoria y duración de campaña continúa en la Fase 6.

## Decisiones de implementación

Se mantienen los ocho niveles por rama para conservar los desbloqueos y guardados anteriores. Los hitos requieren 3, 6, 9, 12, 15, 18, 21 y 25 descubrimientos. Las ofertas se sortean con semilla y se conservan al cargar. La automatización del jugador espera una elección manual para las tecnologías peligrosas, que restan dos puntos de estabilidad por carta.
