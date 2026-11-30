#!/bin/bash
cd $(dirname $0)
cd p02; (SC=0.8333 RESUME=1 node ../../engine/render.mjs frames "1040-1256" > ra.log 2>&1) & (SC=0.8333 RESUME=1 node ../../engine/render.mjs frames "1785-1962" > rb.log 2>&1) & wait; cd ..
(cd p02 && python3 ../../engine/scan_flicker.py frames flicker_sheet.jpg > scan.log 2>&1)
./fin.sh p02 bayanganku-telat-part2
echo redo done
