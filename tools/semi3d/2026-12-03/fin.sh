#!/bin/bash
# fin.sh <proj> <slug> : finish (encode+caption+QA) in background-safe way
cd $(dirname $0)/$1 && nice -n 5 bash ../../engine/finish.sh $2 > finish.log 2>&1; echo "finish $1 exit $?" >> finish.log
