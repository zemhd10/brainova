#!/bin/bash
# mkclay.sh <project_dir> <world.js>   e.g.  bash tools/clay/engine/mkclay.sh ~/shorts/kg-ep01 world_ronda.js
# Shared files come from tools/semi3d/engine (three.module.js: npm pack three@0.160.0 there first).
set -e; P=$1; W=${2:-world_ronda.js}; C="$(cd "$(dirname "$0")" && pwd)"; S="$C/../../semi3d/engine"
mkdir -p $P/web $P/frames $P/stills $P/out $P/work
for f in three.module.js paint.js motion.js chars.js props2d.js slib.js wkit.js index.html; do ln -sf $S/$f $P/web/$f; done
for f in clay.js cast.js cast_hantu.js props_clay.js marks.js director.js world_studio.js world_ronda.js world_kampung.js; do ln -sf $C/$f $P/web/$f; done
ln -sf $C/main_clay.js $P/web/main.js; ln -sf $C/story_ep.js $P/web/story_ep.js; ln -sf $C/$W $P/web/world.js; ln -sf ../story.js $P/web/story.js; ln -sf ../episode.js $P/web/episode.js
cp $C/render.mjs $P/render.mjs
echo "cues: python3 $C/cues.py work/script.txt work/anchors.json [work/words.json] > $P/web/cues.js"
echo "ready: $P  (story.js in the project; render: CHROME_PATH=/usr/bin/google-chrome SC=1 W=1080 H=1920 RESUME=1 node render.mjs frames 0-N)"
