#!/bin/bash
# chain.sh : wait for 2026-12-15/p02 frames, then render p01 and p02 here (2 procs each, RESUME=1)
cd $(dirname $0)
while [ $(ls ../2026-12-15/p02/frames 2>/dev/null | wc -l) -lt 1349 ]; do sleep 15; done; sleep 3
./run.sh p01 1323
./run.sh p02 1265
echo chain done
