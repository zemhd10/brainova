#!/bin/bash
cd $(dirname $0)
while pgrep -f "queue.sh p02" > /dev/null || pgrep -f "run.sh p0" > /dev/null; do sleep 10; done
for pn in "$@"; do P=${pn%:*}; N=${pn#*:}; ./run.sh $P $N; done
echo queue2 done
