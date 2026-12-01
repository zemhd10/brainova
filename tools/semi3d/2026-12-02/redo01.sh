#!/bin/bash
cd $(dirname $0)
while [ $(ls p01/frames | wc -l) -lt 1881 ] || (for pid in $(pgrep -f "render.mjs frames"); do readlink /proc/$pid/cwd; done) | grep -q "/p01$"; do sleep 15; done
cd p01; for f in $(seq 1356 1427); do rm -f frames/f$(printf %04d $f).jpg; done
SC=0.8333 RESUME=1 node ../../engine/render.mjs frames "1356-1427" > redo.log 2>&1; rm -f HOLD; echo redo01 done
