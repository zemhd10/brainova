#!/bin/bash
cd $(dirname $0)
declare -A N=([p01]=1968 [p02]=1760 [p03]=1609)
for p in p02 p03; do
  while pgrep -f "render.mjs frames" > /dev/null; do sleep 10; done
  ./run.sh $p ${N[$p]}
done
echo queue done
