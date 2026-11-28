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
import base64, json, os, re, sys, time, urllib.error, urllib.request
from pathlib import Path

ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"

# ---- Suara per jenis konten ----
PROFIL = {
    "fakta": {   # fakta, sains, sejarah, misteri non-series
        "suara": "Charon",
        "gaya": "pria dewasa, jelas dan meyakinkan, antusias, tempo sedang, "
                "seperti pembawa fakta menarik",
    },
    "cerita": {  # cerita & series
        "suara": "Algieba",
        "gaya": "pria dewasa, tenang, lembut, tempo pelan, seperti sedang bercerita, "
                "sedikit misterius",
    },
}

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
    m = re.search(r"Jenis VO:\s*(fakta|cerita)", md, re.I)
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
    for model in MODEL_LIST:
        for coba in range(2):            # satu kali ulang untuk error sementara
            try:
                return panggil(model, teks, suara, gaya), model
            except urllib.error.HTTPError as e:
                pesan = e.read().decode("utf-8", "replace")[:200]
                galat.append(f"{model}: HTTP {e.code} {pesan}")
                if e.code in (429, 500, 503) and coba == 0:
                    time.sleep(20)
                    continue
                break
            except Exception as e:
                galat.append(f"{model}: {str(e)[:200]}")
                break
    raise RuntimeError(" || ".join(galat))


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    naskah_dir, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
    berkas = sorted(p for p in naskah_dir.glob("*.md") if re.match(r"^\d{2}-", p.name))
    if not berkas:
        sys.exit(f"Tidak ada naskah NN-*.md di {naskah_dir}")
    out_dir.mkdir(parents=True, exist_ok=True)

    gagal = 0
    for p in berkas:
        wav = out_dir / f"{p.stem}.wav"
        if wav.exists() and wav.stat().st_size > 0:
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
        try:
            audio, model = buat_vo(teks, prof["suara"], gaya)
        except RuntimeError as e:
            print(f"[gagal] {p.name}: {e}")
            gagal += 1
            continue
        wav.write_bytes(audio)
        (out_dir / f"{p.stem}.txt").write_text(teks + "\n", encoding="utf-8")
        print(f"[ok] {wav.name}  ({jenis}, suara {prof['suara']}, model {model})")

    status = "SELESAI" if gagal == 0 else f"SELESAI DENGAN {gagal} GAGAL"
    (out_dir / "status.txt").write_text(status + "\n", encoding="utf-8")
    print(status)
    sys.exit(1 if gagal else 0)


if __name__ == "__main__":
    main()
