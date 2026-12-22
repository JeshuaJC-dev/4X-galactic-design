#!/bin/bash
# Genera ../../menu3d.js, la portada en 3D. DEPS=carpeta con three y esbuild (npm i three@0.180.0 esbuild) ./construir.sh [piezas]
# «piezas» rehace también piezas.glb con Blender (BLENDER=ruta del programa). Si cambia la colocación de piezas o la cámara, repite visibles.cjs.
cd "$(dirname "$0")" || exit 1; : "${DEPS:?Falta DEPS: carpeta con three y esbuild instalados}"
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}";AQUI="$(cygpath -m "$PWD" 2>/dev/null||echo "$PWD")"
[ "$1" = piezas ] && "$B" -b --factory-startup -P "$AQUI/piezas.py" -- "$AQUI/piezas.glb" | grep -iE "^\w*error|traceback"
NODE_PATH="$DEPS/node_modules" "$DEPS/node_modules/.bin/esbuild" main.js --bundle --minify --loader:.glb=binary --loader:.webp=dataurl --format=iife --charset=utf8 --legal-comments=inline --outfile=../../menu3d.js --log-level=warning && ls -la ../../menu3d.js
