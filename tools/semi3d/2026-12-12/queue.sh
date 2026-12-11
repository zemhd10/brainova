#!/bin/bash
# queue.sh p01 p02 p03 : render each (2 procs, RESUME=1) one after another
cd $(dirname $0)
declare -A N=([p01]=1586 [p02]=1526 [p03]=1248)
for p in "$@"; do ./run.sh $p ${N[$p]}; done
echo queue done
