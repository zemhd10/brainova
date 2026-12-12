#!/bin/bash
# chain.sh : wait for p01 frames, then render p02 and p03 (2 procs each, RESUME=1)
cd $(dirname $0)
while [ $(ls p01/frames | wc -l) -lt 1542 ]; do sleep 20; done; sleep 5
./run.sh p02 1631
[ -f p03/story.js ] && ./run.sh p03 1459
echo chain done
