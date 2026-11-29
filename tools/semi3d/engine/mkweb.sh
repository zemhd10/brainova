#!/bin/bash
# mkweb.sh <proj> <world>
P=$1; mkdir -p $P/web $P/stills $P/frames $P/out
for f in main.js three.module.js paint.js motion.js chars.js props2d.js slib.js wkit.js index.html; do ln -sf ~/bv/engine/$f $P/web/$f; done
for f in world_kos.js world_sea.js world_lake.js; do [ -f ~/bv/engine/$f ] && ln -sf ~/bv/engine/$f $P/web/$f; done
ln -sf ~/bv/engine/$2 $P/web/world.js; ln -sf ../story.js $P/web/story.js
ln -sfn ~/shorts/kit/node_modules $P/node_modules
