> [!info] Copia de `README.md`
> Esta nota se genera sola desde el proyecto. Edita el original, no esta copia.

# Imperios del Vacío

Juego de estrategia espacial por turnos (4X) para un jugador, que se juega en el navegador. Sin dependencias ni servidor: todo el juego es un único `index.html`.

- Eliges una de 12 especies, cada una con su temperatura ideal y sus rasgos.
- Colonizas planetas según su temperatura, gestionas economía (impuestos, minas, fábricas, laboratorios), eliges tu camino en un árbol de 75 tecnologías y construyes 7 tipos de nave.
- Te enfrentas a entre 1 y 5 imperios de la IA con personalidad y diplomacia (paz, guerra, comercio, tributos).
- Antes de empezar eliges el tamaño y la forma de la galaxia, el número de rivales, la dificultad y, si quieres, una semilla para repetir la misma galaxia.
- Sucesos con decisiones, anomalías al explorar y objetivos con recompensa.

## Cómo jugar en local

Abre `index.html` en el navegador. La partida se guarda sola en `localStorage`.

## Cómo modificarlo

El código fuente está en `src/` y se junta en `index.html` con:

```
python3 build.py
```

Las batallas en 3D son un archivo aparte (`batalla3d.js`), que solo se descarga al ver una. Su código está en `src/batalla3d/` y se genera con `construir.sh`.

El menú principal en 3D también va aparte (`menu3d.js`, con el código en `src/menu3d/`). Se adapta a la gráfica y, si el equipo no puede con él, se ve una imagen fija.

No edites `index.html` a mano: se sobrescribe al compilar.

En `tests/` hay pruebas automáticas con Playwright que juegan partidas completas y comprueban cada forma de ganar.

## Documentación

- `wiki/`: guía del juego (especies, eventos y reglas).
