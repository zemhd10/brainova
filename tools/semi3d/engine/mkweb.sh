#!/bin/bash
# mkweb.sh <proj> <world>   (links every engine *.js except world_* + index.html; world as world.js)
P=$1; mkdir -p $P/web $P/stills $P/frames $P/out
for f in ~/bv/engine/*.js index.html; do b=$(basename $f); case $b in world_*) ;; *) ln -sf ~/bv/engine/$b $P/web/$b;; esac; done
for f in ~/bv/engine/world_*.js; do ln -sf $f $P/web/$(basename $f); done
ln -sf ~/bv/engine/$2 $P/web/world.js; ln -sf ../story.js $P/web/story.js
ln -sfn ~/shorts/kit/node_modules $P/node_modules
