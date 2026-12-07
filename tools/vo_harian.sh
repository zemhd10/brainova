#!/usr/bin/env bash
# VO harian Brainova (Gemini TTS) — dijalankan oleh tugas terjadwal di claude.ai/code
# (environment Default, yang punya network secret Gemini).
# Pemakaian: bash tools/vo_harian.sh [YYYY-MM-DD]   (default: tanggal tayang besok, WIB)
set -euo pipefail
cd "$(dirname "$0")/.."
# Mode khusus: `bash tools/vo_harian.sh --hanya educatips` -> hanya VO Educatips, tanpa menunggu naskah Brainova.
vo_educatips() {
  if ls educatips/naskah/ep[0-9][0-9]-*.md >/dev/null 2>&1; then
    set +e
    VO_POLA='^ep\d{2}-' python3 tools/vo_gemini.py educatips/naskah educatips/vo
    echo "Educatips VO selesai dengan kode $?"
    echo "$(TZ=Asia/Jakarta date '+%F %H:%M') WIB" >> educatips/vo/status.txt
    git add educatips/vo 2>/dev/null || true
    set -e
  fi
}
if [ "${1:-}" = "--hanya" ] && [ "${2:-}" = "educatips" ]; then
  git pull -q --ff-only origin main || true
  vo_educatips; exit 0
fi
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

# ---- Kampungeri: antrean episode (kampungeri/naskah/epNN-*.md) -> kampungeri/vo/epNN-*.wav ----
# Hanya naskah yang belum punya VO yang dibuat; kegagalan Kampungeri tidak menggagalkan VO Brainova.
if ls kampungeri/naskah/ep[0-9][0-9]-*.md >/dev/null 2>&1; then
  set +e
  VO_POLA='^ep\d{2}-' python3 tools/vo_gemini.py kampungeri/naskah kampungeri/vo
  echo "Kampungeri VO selesai dengan kode $?"
  echo "$(TZ=Asia/Jakarta date '+%F %H:%M') WIB" >> kampungeri/vo/status.txt
  git add kampungeri/vo 2>/dev/null || true   # ikut ter-commit bersama vo/[tanggal]/ oleh tugas VO harian
  set -e
fi
# ---- Educatips: antrean episode (educatips/naskah/epNN-*.md) -> educatips/vo/epNN-*.wav (suara Sadaltager, EN) ----
vo_educatips
exit $HASIL
