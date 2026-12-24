#!/bin/bash
# Genera ../../desembarco3d.js. DEPS=carpeta con three y esbuild (npm i three@0.180.0 esbuild) ./construir.sh [modelo]
# «modelo» rehace tropas, vehículos y edificios con Blender (BLENDER=ruta del programa).
cd "$(dirname "$0")" || exit 1; : "${DEPS:?Falta DEPS: carpeta con three y esbuild instalados}"
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}";T=$(mktemp -d);W="$(cygpath -m "$T" 2>/dev/null||echo "$T")"
case " $* " in *" modelo "*)"$B" -b --factory-startup -P tropas.py -- "$W/t.glb" | grep -iE "^\w*error|traceback";node ../batalla3d/empacar.cjs "$W/t.glb" tropas.bin;;esac
NODE_PATH="$DEPS/node_modules" "$DEPS/node_modules/.bin/esbuild" main.js --bundle --minify --loader:.bin=binary --format=iife --charset=utf8 --legal-comments=inline --outfile=../../desembarco3d.js --log-level=warning && ls -la ../../desembarco3d.js
