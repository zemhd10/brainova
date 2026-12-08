#!/usr/bin/env python3
"""VO Brainova dengan Gemini TTS — versi cloud (dan laptop).

Membaca naskah per video (NN-judul.md) dari folder naskah, membuat VO dengan
suara sesuai jenis konten, lalu menyimpan NN-judul.wav + NN-judul.txt ke folder output.

Pemakaian:
    python3 vo_gemini.py naskah/2026-11-30 vo/2026-11-30

API key:
  - Di cloud Claude: disimpan sebagai *network secret* environment untuk host
    generativelanguage.googleapis.com (header x-goog-api-key). Skrip tidak perlu key.
  - Di laptop: set environment variable GEMINI_API_KEY.
"""
import base64, io, json, os, re, shutil, subprocess, sys, time, urllib.error, urllib.request, wave
from pathlib import Path

ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"

# ---- Suara per jenis konten ----
PROFIL = {
    "fakta": {   # fakta, sains, sejarah, misteri non-series
        "suara": "Charon",
        "gaya": "pria dewasa, jelas dan meyakinkan, antusias, tempo sedang, "
                "seperti pembawa fakta menarik",
    },
    "horor": {   # Kampungeri: horor-komedi kampung (dongeng di pos ronda)
        "suara": "Enceladus",
        "cadangan": "Algieba",
        "gaya": "pria dewasa, suara hangat dan sedikit berbisik seperti mendongeng horor di pos ronda, "
                "tegang di bagian seram lalu jenaka di bagian lucu, tempo sedang dan mengalir (jangan lambat)",
    },
    "educatips": {  # Educatips: channel edukasi berbahasa Inggris (penonton luar negeri)
        "suara": "Sadaltager",
        "cadangan": "Iapetus",
        "gaya": "adult male documentary narrator, calm and curious, warm but authoritative, clear American English, "
                "slight emphasis on numbers, short pause before each surprising fact",
        "kps": 2.6,
        "tempo": "Read in English at a natural Shorts narration pace, about 2.6 words per second; keep pauses short. ",
    },
    "cerita": {  # cerita & series
        "suara": "Algieba",
        "gaya": "pria dewasa, tenang, lembut, seperti sedang bercerita, sedikit misterius, "
                "tempo sedang dan mengalir (jangan lambat)",
    },
}

MAKS_DETIK = 66          # batas durasi VO Shorts Brainova
KATA_PER_DETIK = 2.2     # tempo target untuk menghitung durasi ideal
MAKS_PERCEPAT = 1.08     # percepatan maksimal ffmpeg atempo (di atas ini terdengar terlalu cepat)
TEMPO_INSTRUKSI = ("Bacakan dengan tempo normal pembawa konten Shorts, sekitar 2,2 kata per detik; "
                   "jeda singkat saja. ")

MODEL_LIST = [
    "gemini-3.8-flash-tts",
    "gemini-3.8-flash-lite-tts",
    "gemini-3.1-flash-tts-preview",
    "gemini-2.5-flash-preview-tts",
]


def bagian(md, judul):
    m = re.search(rf"^##\s+{re.escape(judul)}[^\n]*\n(.*?)(?=^##\s|\Z)", md, re.S | re.M)
    return m.group(1).strip() if m else ""


def bersihkan(teks):
    teks = re.sub(r"\*\*?|__", "", teks)
    teks = re.sub(r"[ \t]+", " ", teks)
    return teks.strip()


def jenis_vo(md):
    m = re.search(r"Jenis VO:\s*(fakta|cerita|horor|educatips)", md, re.I)
    if m:
        return m.group(1).lower()
    fmt = re.search(r"Format:\s*([^|\n]+)", md)
    if fmt and re.search(r"cerita|series", fmt.group(1), re.I):
        return "cerita"
    return "fakta"


def panggil(model, teks, suara, gaya):
    body = {
        "model": model,
        "input": [{
            "type": "user_input",
            "content": [{
                "type": "text",
                "text": teks,
                "annotations": [{"type": "speech_metadata", "style": gaya}],
            }],
        }],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"voice": suara}]},
    }
    headers = {"Content-Type": "application/json"}
    if os.environ.get("GEMINI_API_KEY"):
        headers["x-goog-api-key"] = os.environ["GEMINI_API_KEY"]
    req = urllib.request.Request(ENDPOINT, data=json.dumps(body).encode(), headers=headers)
    with urllib.request.urlopen(req, timeout=300) as r:
        res = json.loads(r.read())
    audio = [c["data"] for s in res.get("steps", []) if s.get("type") == "model_output"
             for c in s.get("content", []) if c.get("type") == "audio" and c.get("data")]
    if not audio:
        raise RuntimeError("respons tanpa audio")
    return base64.b64decode(audio[-1])


def buat_vo(teks, suara, gaya):
    galat = []
    for urutan, model in enumerate(MODEL_LIST):
        percobaan = 3 if urutan == 0 else 2      # model utama diusahakan dulu supaya suara konsisten
        for coba in range(percobaan):
            try:
                return panggil(model, teks, suara, gaya), model
            except urllib.error.HTTPError as e:
                pesan = e.read().decode("utf-8", "replace")[:200]
                galat.append(f"{model}: HTTP {e.code} {pesan}")
                if e.code in (429, 500, 502, 503, 504) and coba < percobaan - 1:
                    time.sleep(30 * (coba + 1))
                    continue
                break
            except Exception as e:
                galat.append(f"{model}: {str(e)[:200]}")
                if coba < percobaan - 1:
                    time.sleep(15)
                    continue
                break
    raise RuntimeError(" || ".join(galat))


def durasi(wav_bytes):
    with wave.open(io.BytesIO(wav_bytes)) as w:
        return w.getnframes() / float(w.getframerate())


def percepat(wav_bytes, faktor):
    """Percepat tanpa mengubah nada suara (ffmpeg atempo)."""
    if faktor <= 1.0 or not shutil.which("ffmpeg"):
        return wav_bytes
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        masuk, keluar = os.path.join(d, "in.wav"), os.path.join(d, "out.wav")
        open(masuk, "wb").write(wav_bytes)
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", masuk, "-af", f"atempo={faktor:.3f}",
                            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le", keluar], capture_output=True)
        if r.returncode == 0 and os.path.exists(keluar):
            return open(keluar, "rb").read()
    return wav_bytes


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    naskah_dir, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
    pola = os.environ.get("VO_POLA", r"^\d{2}-")   # Kampungeri: VO_POLA='^ep\d{2}-'
    berkas = sorted(p for p in naskah_dir.glob("*.md") if re.match(pola, p.name))
    if not berkas:
        sys.exit(f"Tidak ada naskah NN-*.md di {naskah_dir}")
    out_dir.mkdir(parents=True, exist_ok=True)

    gagal = 0
    for p in berkas:
        wav = out_dir / f"{p.stem}.wav"
        if wav.exists() and wav.stat().st_size > 0 and os.environ.get("VO_ULANG") != "1":
            print(f"[sudah ada] {wav.name}")
            continue
        md = p.read_text(encoding="utf-8")
        teks = bersihkan(bagian(md, "Naskah VO"))
        if not teks:
            print(f"[gagal] {p.name}: bagian 'Naskah VO' tidak ditemukan")
            gagal += 1
            continue
        jenis = jenis_vo(md)
        prof = PROFIL[jenis]
        arahan = bersihkan(bagian(md, "Arahan suara")).replace("\n", " ")
        gaya = prof["gaya"] + (f". Arahan: {arahan}" if arahan else "")
        teks_tts = teks
        if jenis == "educatips":   # pelafalan nama channel: "Edu-ka-tips" (caption tetap "Educatips" dari .txt)
            teks_tts = re.sub(r"\bEducatips\b", "Edu-ka-tips", teks)
            gaya += (' Pronounce the channel name "Edu-ka-tips" as three clear syllable groups: '
                     '"EH-doo" + "kah" + "tips" (Edu-ka-tips), never "educate tips".')
        tempo = prof.get("tempo", TEMPO_INSTRUKSI)
        target = min(MAKS_DETIK, max(len(teks.split()) / prof.get("kps", KATA_PER_DETIK), 20))
        try:
            try:
                audio, model = buat_vo(teks_tts, prof["suara"], tempo + gaya)
            except RuntimeError:
                if not prof.get("cadangan"):
                    raise
                print(f"[cadangan] {p.name}: suara {prof['suara']} gagal, pakai {prof['cadangan']}")
                prof = {**prof, "suara": prof["cadangan"]}
                audio, model = buat_vo(teks_tts, prof["suara"], tempo + gaya)
            dur = durasi(audio)
            if dur > target * MAKS_PERCEPAT:        # terlalu lambat: buat ulang sekali, lebih cepat
                print(f"[ulang] {p.name}: {dur:.0f} dtk, target {target:.0f} dtk")
                audio2, model2 = buat_vo(teks_tts, prof["suara"],
                                         ("Slightly brisk, compact delivery, no long pauses. " if jenis == "educatips" else "Tempo agak cepat dan padat, tanpa jeda panjang. ") + tempo + gaya)
                if durasi(audio2) < dur:
                    audio, model, dur = audio2, model2, durasi(audio2)
        except RuntimeError as e:
            print(f"[gagal] {p.name}: {e}")
            gagal += 1
            continue
        if dur > target:
            faktor = min(dur / target, MAKS_PERCEPAT)
            audio = percepat(audio, faktor)
            print(f"[tempo] {p.name}: {dur:.0f} dtk dipercepat x{faktor:.2f} -> {durasi(audio):.0f} dtk")
            dur = durasi(audio)
        if dur > MAKS_DETIK:
            print(f"[peringatan] {p.name}: masih {dur:.0f} dtk (> {MAKS_DETIK}); naskah mungkin terlalu panjang")
        wav.write_bytes(audio)
        (out_dir / f"{p.stem}.txt").write_text(teks + "\n", encoding="utf-8")
        print(f"[ok] {wav.name}  ({jenis}, suara {prof['suara']}, model {model}, {dur:.0f} dtk)")

    status = "SELESAI" if gagal == 0 else f"SELESAI DENGAN {gagal} GAGAL"
    (out_dir / "status.txt").write_text(status + "\n", encoding="utf-8")
    print(status)
    sys.exit(1 if gagal else 0)


if __name__ == "__main__":
    main()
