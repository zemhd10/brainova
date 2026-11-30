#!/bin/bash
cd $(dirname $0)
while pgrep -f "run.sh p02" > /dev/null || [ $(ls p02/frames | wc -l) -lt 1963 ]; do sleep 10; done
for r in "812 901" "1257 1347" "1785 1962"; do set -- $r; for i in $(seq $1 $2); do f=p02/frames/f$(printf %04d $i).jpg; [ -f $f ] && mv $f ../trash/p02/; done; done
echo "p02 frames moved: $(ls p02/frames | wc -l)"
while pgrep -f "queue.sh p02" > /dev/null || pgrep -f "queue2.sh" > /dev/null || pgrep -f "run.sh p0" > /dev/null; do sleep 10; done
./run.sh p01 1921; ./run.sh p02 1963
echo queue3 done
