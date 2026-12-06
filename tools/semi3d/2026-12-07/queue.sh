#!/bin/bash
cd $(dirname $0)
declare -A N=([p01]=1814 [p02]=2006 [p03]=1781 [p04]=1977 [p05]=1599)
while pgrep -f "render.mjs frames" > /dev/null; do sleep 15; done
./run.sh p01 1814
for p in p02 p03 p04 p05; do
  while [ ! -f $p/READY ]; do sleep 20; done
  ./run.sh $p ${N[$p]}
  ./run.sh $p ${N[$p]}
done
echo queue done
