#!/bin/bash
# chain.sh : wait for p01 frames then render p02 (2 procs, RESUME=1)
cd $(dirname $0)
while [ $(ls p01/frames | wc -l) -lt 1354 ]; do sleep 15; done; sleep 3
./run.sh p02 1349
echo chain done
