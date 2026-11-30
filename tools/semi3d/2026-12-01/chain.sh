#!/bin/bash
cd $(dirname $0)
while pgrep -f "fin.sh p05" > /dev/null; do sleep 5; done
./fin.sh p01 bayanganku-telat-part1
while pgrep -f "queue3.sh" > /dev/null; do sleep 5; done
(cd p02 && python3 ../../engine/scan_flicker.py frames flicker_sheet.jpg > scan.log 2>&1)
./fin.sh p02 bayanganku-telat-part2
echo chain done
