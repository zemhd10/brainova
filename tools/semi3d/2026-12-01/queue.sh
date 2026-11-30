#!/bin/bash
# wait for p01 run, then render the remaining projects in order
cd $(dirname $0)
while pgrep -f "run.sh p01" > /dev/null; do sleep 10; done
for pn in "$@"; do P=${pn%:*}; N=${pn#*:}; ./run.sh $P $N; done
echo queue done
