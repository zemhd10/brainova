#!/bin/bash
# queue.sh p02 p03 : wait for running renders, then render each (2 procs) and finish it
cd $(dirname $0)
declare -A N=([p01]=1806 [p02]=1862 [p03]=1433)
declare -A SL=([p01]=driver-menuju-lokasi-part1 [p02]=driver-menuju-lokasi-part2 [p03]=suara-sendiri-di-rekaman)
for p in "$@"; do
  while pgrep -f "render.mjs frames" > /dev/null; do sleep 10; done
  ./run.sh $p ${N[$p]}
done
echo queue done
