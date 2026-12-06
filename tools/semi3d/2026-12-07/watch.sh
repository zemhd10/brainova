#!/bin/bash
cd $(dirname $0)
declare -A N=([p01]=1814 [p02]=2006 [p03]=1781 [p04]=1977 [p05]=1599)
declare -A SL=([p01]=buku-ronda-part1 [p02]=buku-ronda-part2 [p03]=pinjaman-laut-part1 [p04]=pinjaman-laut-part2 [p05]=radio-buzzer-uvb76)
done_=()
while [ ${#done_[@]} -lt 5 ]; do
  for p in p01 p02 p03 p04 p05; do
    [[ " ${done_[*]} " == *" $p "* ]] && continue
    [ -f $p/HOLD ] && continue
    c=$(ls $p/frames 2>/dev/null | wc -l)
    if [ "$c" -ge "${N[$p]}" ] && ! (for pid in $(pgrep -f "render.mjs frames"); do readlink /proc/$pid/cwd; done) | grep -q "/$p$" ; then
      sleep 5
      (cd $p && python3 ../../engine/scan_flicker.py frames flicker_sheet.jpg > scan.log 2>&1)
      ./fin.sh $p ${SL[$p]}
      echo "$(date +%H:%M) $p finished: $(tail -1 $p/finish.log)"; done_+=($p)
    fi
  done
  sleep 30
done
echo all finished
