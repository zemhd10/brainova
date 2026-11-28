#!/usr/bin/env bash
# VO harian Brainova (Gemini TTS) — dijalankan oleh tugas terjadwal di claude.ai/code
# (environment Default, yang punya network secret Gemini).
# Pemakaian: bash tools/vo_harian.sh [YYYY-MM-DD]   (default: tanggal tayang besok, WIB)
set -euo pipefail
cd "$(dirname "$0")/.."
TANGGAL="${1:-$(TZ=Asia/Jakarta date -d tomorrow +%F)}"
NASKAH="naskah/$TANGGAL"
OUT="vo/$TANGGAL"

# tunggu naskah sampai 60 menit (tugas naskah jam 05.40 mungkin belum push)
for i in $(seq 1 12); do
  git pull -q --ff-only origin main || true
  if ls "$NASKAH"/[0-9][0-9]-*.md >/dev/null 2>&1; then break; fi
  echo "Naskah $NASKAH belum ada, cek lagi 5 menit lagi ($i/12)"; sleep 300
done
ls "$NASKAH"/[0-9][0-9]-*.md >/dev/null 2>&1 || { echo "Naskah $NASKAH tidak ditemukan."; exit 1; }

set +e
python3 tools/vo_gemini.py "$NASKAH" "$OUT"
HASIL=$?
set -e
echo "$(TZ=Asia/Jakarta date '+%F %H:%M') WIB" >> "$OUT/status.txt"
exit $HASIL
