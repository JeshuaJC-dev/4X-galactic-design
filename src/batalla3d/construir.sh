#!/bin/bash
# Genera ../../batalla3d.js. DEPS=carpeta con three y esbuild (npm i three@0.180.0 esbuild) ./construir.sh [modelo] [especies] [legendarias]
# «modelo» rehace las naves comunes con Blender y «especies» las de cada especie, en naves3d/ (BLENDER=ruta del programa).
# ESP="vey gra" limita las especies que se rehacen.
cd "$(dirname "$0")" || exit 1; : "${DEPS:?Falta DEPS: carpeta con three y esbuild instalados}"
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}";T=$(mktemp -d);W="$(cygpath -m "$T" 2>/dev/null||echo "$T")"
case " $* " in *" modelo "*)"$B" -b --factory-startup -P naves.py -- "$W/n.glb" | grep -iE "^\w*error|traceback";node empacar.cjs "$W/n.glb" naves.bin;;esac
una(){ "$B" -b --factory-startup -P especies.py -- $1 "$W/$1.glb" | grep -iE "^\w*error|traceback";node empacar.cjs "$W/$1.glb" ../../naves3d/$1.js $1; }
case " $* " in *" legendarias "*)"$B" -b --factory-startup -P legendarias.py -- "$W/leg.glb" | grep -iE "^\w*error|traceback";node empacar.cjs "$W/leg.glb" ../../naves3d/leg.js leg;;esac
case " $* " in *" especies "*)mkdir -p ../../naves3d;i=0;for k in ${ESP:-vey sol lum tha jes ond gra syl var myr};do una $k & i=$((i+1));[ $((i%5)) = 0 ]&&wait;done;wait;;esac
NODE_PATH="$DEPS/node_modules" "$DEPS/node_modules/.bin/esbuild" main.js --bundle --minify --loader:.bin=binary --loader:.webp=dataurl --format=iife --charset=utf8 --legal-comments=inline --outfile=../../batalla3d.js --log-level=warning && ls -la ../../batalla3d.js
