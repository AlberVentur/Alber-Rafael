#!/bin/bash
# Texturas reales (ladrillo, madera, pasto) del repositorio de three.js
mkdir -p tex; B=https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/textures
for f in brick_diffuse.jpg brick_bump.jpg hardwood2_diffuse.jpg hardwood2_bump.jpg terrain/grasslight-big.jpg; do curl -sL -o tex/$(basename $f) $B/$f; done
