#!/bin/bash
cd /home/claude/brainova/tools/semi3d/2026-12-25
while kill -0 1278 2>/dev/null; do sleep 10; done
echo "p01 render done $(date)" 
bash run.sh p02 1160 > p02_run.log 2>&1 &
python3 ../engine/scan_flicker.py p01/frames p01/flicker_sheet.jpg > p01/scan.log 2>&1
bash fin.sh p01 bersin-kena-matahari
wait; echo "all done $(date)"
