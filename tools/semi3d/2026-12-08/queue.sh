#!/bin/bash
cd $(dirname $0)
declare -A N=([p01]=1636 [p02]=1774 [p03]=1746 [p04]=1945 [p05]=1453)
for p in p02 p03 p04 p05; do
  while [ ! -f $p/READY ]; do sleep 20; done
  while pgrep -f "render.mjs frames" > /dev/null; do sleep 10; done
  ./run.sh $p ${N[$p]}
done
echo queue done
