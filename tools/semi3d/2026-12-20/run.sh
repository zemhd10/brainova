#!/bin/bash
# run.sh <proj> <N>  : render frames 0..N-1 with 2 parallel processes (RESUME=1)
cd $(dirname $0)/$1; N=$2; H=$((N/2))
(SC=0.8333 RESUME=1 node ../../engine/render.mjs frames "0-$((H-1))" > render_a.log 2>&1) &
(SC=0.8333 RESUME=1 node ../../engine/render.mjs frames "$H-$((N-1))" > render_b.log 2>&1) &
wait; echo "render $1 done"
