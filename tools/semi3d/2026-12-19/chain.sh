#!/bin/bash
cd $(dirname $0)
while pgrep -f "render.mjs frames" > /dev/null; do sleep 10; done
./run.sh p02 1497
echo chain done
