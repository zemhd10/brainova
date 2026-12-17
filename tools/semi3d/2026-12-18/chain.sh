#!/bin/bash
cd $(dirname $0)
while pgrep -f "render.mjs frames" > /dev/null; do sleep 10; done
./run.sh p02 1536
echo chain done
