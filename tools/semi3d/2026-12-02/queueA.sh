#!/bin/bash
cd $(dirname $0)
./run.sh p01 1881
while [ ! -f p02/READY ]; do sleep 20; done
./run.sh p02 2174
echo queueA done
