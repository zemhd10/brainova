#!/bin/bash
# render queue after p01: p02, p03, then p04/p05 once READY exists
cd $(dirname $0)
declare -A N=([p01]=2048 [p02]=1936 [p03]=1799 [p04]=1949 [p05]=1626)
while pgrep -f "render.mjs frames" > /dev/null; do sleep 15; done
./run.sh p01 2048   # resume pass to fill any gaps
for p in p02 p03 p04 p05; do
  while [ ! -f $p/READY ]; do sleep 20; done
  ./run.sh $p ${N[$p]}
  ./run.sh $p ${N[$p]}   # gap fill (no-op when complete)
done
echo queue done
