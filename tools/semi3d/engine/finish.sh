#!/usr/bin/env bash
# finish.sh <slug>   (run inside project dir) -> out/<slug>.mp4 (no captions) + out/<slug>-final.mp4 (captions)
set -e; S="$1"
ffmpeg -v error -y -i mix_raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 2 mix.wav
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i mix.wav -map 0:v:0 -map 1:a:0 -vf "scale=1080:1920:flags=lanczos" -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart out/$S-raw.mp4
python3 /home/claude/brainova/tools/caption_brainova.py out/$S-raw.mp4 work/words.json out/$S.mp4 --crf 20
F=out/$S.mp4
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate -of compact "$F"
echo "--- QA"; ffmpeg -i "$F" -vf "freezedetect=n=0.0005:d=0.4,blackdetect=d=0.05" -an -f null - 2>&1 | grep -E "freeze_start|freeze_duration|black_start" || echo "no freeze/black"
ffmpeg -i "$F" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
ffmpeg -v error -y -i "$F" -vf "fps=1/2,scale=180:-1,tile=8x4" -frames:v 1 out/qa_sheet.jpg; echo "$F"
