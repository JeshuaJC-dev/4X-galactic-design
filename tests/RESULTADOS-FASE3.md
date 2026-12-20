# Verificación de Fase 3

Fecha de ejecución 2026-12-20.

## Funcionalidad verificada

- Ocho éticas, tres puntos, máximo dos por orientación, exclusión de opuestos y conciencia individual, Colmena o Máquina.
- Cinco autoridades, 16 cívicos, dos espacios iniciales y tercero con 15 niveles tecnológicos. Reformas por 100 de cohesión y espera de 20 turnos.
- Facciones con apoyo ponderado por población, infraestructura e impuestos, demandas y efectos sobre cohesión y estabilidad.
- Científicos y gobernadores civiles con nivel, experiencia, rasgos, reclutamiento por 80 créditos, mantenimiento de 2 por turno y reasignación sin perder experiencia. Almirantes en el mismo panel.
- Sucursales corporativas por 180 créditos, rendimiento del 5 % para la corporación y un 2 % adicional para el socio. Actividad suspendida sin comercio o en guerra.
- Migración de guardados anteriores con perfiles por especie y persistencia de la identidad y los líderes.

## Pruebas

Pasaron `gobierno.js`, `gobierno-ui.js`, `ciencia.js`, `ciencia-ui.js`, `victorias.js`, `plantillas.js`, `invasion.js`, `vasallos.js`, `guardados.js`, `cache.js` e `idiomas.js en pt fr de`. Se comprobaron los cinco idiomas y los tamaños 1440 × 900 y 390 × 844.

Las partidas de 100 turnos en escritorio y 50 en móvil terminaron sin errores del navegador. La sintaxis de todos los JavaScript y la compilación con `python build.py` son correctas.

Una primera tanda con muchos navegadores simultáneos agotó tiempos de espera. Las pruebas afectadas pasaron al repetirse con menor concurrencia. La verificación automática ejecuta ahora las pruebas de navegador en secuencia.

## Simulaciones de equilibrio

Se ejecutaron ocho lotes independientes de 150 partidas, con galaxia media y cinco rivales. Se conservan las salidas en `equilibrio-fase3-1.txt` a `equilibrio-fase3-8.txt`. El lote inicial se descartó al detectar que la primera posición no recibía gestión civil de la IA. La decisión civil reside ahora en `governmentAI`, llamada por `ai` para cualquier posición, y tiene una prueba de regresión.

Las 1.200 partidas del lote corregido terminaron sin errores. El escenario es guerra total entre IAs, con diplomacia, victoria económica y sucesos del jugador desactivados. Los resultados no representan todas las estrategias de una campaña humana y no bastan para dar el equilibrio por cerrado.

| Final | Partidas | Proporción |
|---|---:|---:|
| Ciencia | 1023 | 85.2 % |
| Puntos | 156 | 13.0 % |
| Dominio | 21 | 1.8 % |
| Conquista | 0 | 0.0 % |

## Resultados por especie

La proporción de victorias se calcula sobre las partidas en las que participó cada especie.

| Especie | Participaciones | Victorias | Proporción |
|---|---:|---:|---:|
| Humanos | 592 | 66 | 11.1 % |
| Kessari | 628 | 30 | 4.8 % |
| Vey | 613 | 29 | 4.7 % |
| Solanos | 588 | 49 | 8.3 % |
| Lumini | 596 | 337 | 56.5 % |
| Tharn | 617 | 16 | 2.6 % |
| Jesuitas | 590 | 118 | 20.0 % |
| Ondari | 609 | 132 | 21.7 % |
| Grakk | 591 | 7 | 1.2 % |
| Syllar | 566 | 306 | 54.1 % |
| Varuun | 593 | 40 | 6.7 % |
| Myrr | 617 | 70 | 11.3 % |

## Límites y decisiones

El apoyo político se calcula de forma agregada con la población y la infraestructura de las colonias. La afiliación individual y la demografía de varias especies siguen en la Fase 4. Las sucursales son acuerdos por imperio asociado y se comprueban funcionalmente fuera de este escenario de guerra total. Los rasgos de los líderes tienen efectos según su puesto. La calibración conjunta de especies, victorias y duración de campaña sigue en la Fase 6.
