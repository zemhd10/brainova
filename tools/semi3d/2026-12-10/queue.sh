#!/bin/bash
cd $(dirname $0)
declare -A N=([p01]=1674 [p02]=1732 [p03]=1445)
for p in "$@"; do
  while pgrep -f "render.mjs frames" > /dev/null; do sleep 10; done
  ./run.sh $p ${N[$p]}
done
echo queue done
