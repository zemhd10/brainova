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
# Antrean uji coba Brainova (uji/naskah/NN-*.md -> uji/vo/), di luar jadwal tayang.
# Diproses di AWAL setiap run dan langsung di-push sendiri, jadi "Run now" tidak perlu menunggu naskah lusa.
vo_uji() {
  git pull -q --ff-only origin main || true
  if ls uji/naskah/[0-9][0-9]-*.md >/dev/null 2>&1; then
    set +e
    python3 tools/vo_gemini.py uji/naskah uji/vo
    echo "Uji VO selesai dengan kode $?"
    git add uji/vo 2>/dev/null
    if ! git diff --cached --quiet; then
      git -c user.name="${GIT_AUTHOR_NAME:-Brainova VO}" -c user.email="${GIT_AUTHOR_EMAIL:-noreply@anthropic.com}" \
        commit -qm "VO uji $(TZ=Asia/Jakarta date '+%F %H:%M')" \
        && { git push -q origin HEAD:main || { git pull -q --rebase origin main && git push -q origin HEAD:main; }; } \
        && echo "VO uji ter-push ke main."
    fi
    set -e
  fi
}
if [ "${1:-}" = "--hanya" ] && [ "${2:-}" = "uji" ]; then
  vo_uji; exit 0
fi
vo_uji
# Sejak 14 Des 2026 Brainova diproduksi H-2: naskah hari ini untuk tayang LUSA.
# Tanpa argumen, VO dibuat untuk LUSA (wajib) dan juga BESOK kalau naskahnya ada tapi VO-nya belum
# (masa transisi / susulan). vo_gemini.py melewati .wav yang sudah ada.
if [ -n "${1:-}" ]; then
  TANGGAL_LIST="$1"; TUNGGU="$1"
else
  BESOK="$(TZ=Asia/Jakarta date -d tomorrow +%F)"
  LUSA="$(TZ=Asia/Jakarta date -d '2 days' +%F)"
  TANGGAL_LIST="$BESOK $LUSA"; TUNGGU="$LUSA"
fi

# tunggu naskah sampai 60 menit (tugas naskah jam 05.40 mungkin belum push)
for i in $(seq 1 12); do
  git pull -q --ff-only origin main || true
  if ls "naskah/$TUNGGU"/[0-9][0-9]-*.md >/dev/null 2>&1; then break; fi
  echo "Naskah naskah/$TUNGGU belum ada, cek lagi 5 menit lagi ($i/12)"; sleep 300
done

HASIL=0; ADA=0
for TANGGAL in $TANGGAL_LIST; do
  NASKAH="naskah/$TANGGAL"; OUT="vo/$TANGGAL"
  if ! ls "$NASKAH"/[0-9][0-9]-*.md >/dev/null 2>&1; then
    echo "Naskah $NASKAH tidak ditemukan, dilewati."; continue
  fi
  ADA=1
  set +e
  python3 tools/vo_gemini.py "$NASKAH" "$OUT"
  KODE=$?
  set -e
  [ $KODE -ne 0 ] && HASIL=$KODE
  echo "$(TZ=Asia/Jakarta date '+%F %H:%M') WIB" >> "$OUT/status.txt"
  git add "$OUT" 2>/dev/null || true
done
[ $ADA -eq 1 ] || { echo "Tidak ada naskah Brainova untuk: $TANGGAL_LIST"; HASIL=1; }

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

# Commit + push sendiri semua VO yang dibuat (semua tanggal), supaya tidak bergantung pada
# instruksi tugas terjadwal yang hanya menyebut satu folder vo/[tanggal]/.
set +e
if ! git diff --cached --quiet; then
  git -c user.name="${GIT_AUTHOR_NAME:-Brainova VO}" -c user.email="${GIT_AUTHOR_EMAIL:-noreply@anthropic.com}" \
    commit -qm "VO harian $(TZ=Asia/Jakarta date +%F): $TANGGAL_LIST" \
    && { git push -q origin HEAD:main || { git pull -q --rebase origin main && git push -q origin HEAD:main; }; } \
    && echo "VO ter-commit dan ter-push ke main."
fi
set -e
exit $HASIL
