#!/bin/bash
cd $(dirname $0)
while [ $(ls p03/frames | wc -l) -lt 1997 ] || (for pid in $(pgrep -f "render.mjs frames"); do readlink /proc/$pid/cwd; done) | grep -q "/p03$"; do sleep 20; done
cd p03; for f in $(seq 1430 1996); do rm -f frames/f$(printf %04d $f).jpg; done
(SC=0.8333 RESUME=1 node ../../engine/render.mjs frames "1430-1712" > redo_a.log 2>&1) &
(SC=0.8333 RESUME=1 node ../../engine/render.mjs frames "1713-1996" > redo_b.log 2>&1) &
wait; rm -f HOLD; echo redo03 done
