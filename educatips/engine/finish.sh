#!/usr/bin/env bash
# Educatips: frames + VO -> final MP4 (1080x1920, 30 fps, music bed, -14 LUFS).
# Usage (from repo root): bash educatips/engine/finish.sh educatips/produksi/epNN educatips/vo/epNN-x.wav out.mp4
# Expects <proyek>/frames/f*.jpg and <proyek>/work/meta.json (written by render.py).
set -euo pipefail
P="$1"; VO="$2"; OUT="$3"
DUR=$(python3 -c "import json;print(json.load(open('$P/work/meta.json'))['duration'])")
CUTS=$(python3 -c "import json;print(','.join(f'{c:.2f}' for c in json.load(open('$P/work/meta.json'))['cuts']))")
SEED=$(basename "$P" | tr -dc '0-9'); SEED=${SEED:-1}
mkdir -p "$P/out"
python3 educatips/engine/music.py "$DUR" "$P/out/music.wav" --cuts "$CUTS" --seed "$SEED"
ffmpeg -v error -y -framerate 30 -i "$P/frames/f%05d.jpg" -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p "$P/out/video.mp4"
# VO at full level, music bed ~-20 dB under it, then loudness-normalise to -14 LUFS
ffmpeg -v error -y -i "$VO" -i "$P/out/music.wav" -filter_complex \
 "[0:a]aresample=48000,apad[v];[1:a]aresample=48000,volume=0.16[m];[v][m]amix=inputs=2:duration=longest:normalize=0,atrim=0:$DUR,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
 -map "[a]" -ar 48000 -ac 2 "$P/out/mix.wav"
ffmpeg -v error -y -i "$P/out/video.mp4" -i "$P/out/mix.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration:stream=width,height -of compact "$OUT"
