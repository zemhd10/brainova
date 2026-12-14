#!/usr/bin/env python3
"""Pasang caption gaya Brainova ke video.

Pemakaian:
  python3 caption_brainova.py VIDEO.mp4 words.json OUTPUT.mp4 [--font "Luckiest Guy"] [--fontsdir DIR]

words.json: daftar {"w": kata, "s": detik_mulai, "e": detik_selesai}
            (output timing.py dari skill stickman-world-short-v2).
Warna: kata yang sedang diucapkan VO menyala kuning, lalu pindah ke kata berikutnya (gaya karaoke).
v2: satu baris per potongan + caption ditahan melewati jeda pendek, jadi tidak berkedip.
"""
import argparse, json, os, re, subprocess, sys

YELLOW = "&H1AE8FF&"   # #FFE81A dalam urutan BGR
WHITE = "&HFFFFFF&"


def clean(word):
    """Huruf kapital, buang tanda baca di tepi, angka seperti 3.00 / 500.000 tetap utuh."""
    w = word.strip()
    w = w.replace("*", "")
    w = re.sub(r"^[\"'“‘(\[]+", "", w)
    prev = None
    while prev != w:                            # '"hadir".' -> 'hadir' (kutip + titik dalam urutan apa pun)
        prev = w
        w = re.sub(r"[\"'”’)\],;:!?…]+$", "", w)
        w = re.sub(r"\.+$", "", w)              # titik akhir kalimat ("3.00." -> "3.00")
    return w.upper(), False


def ends_sentence(word):
    return bool(re.search(r"[.!?…][\"'”’)]*\*?$", word.strip()))


def ends_clause(word):
    return bool(re.search(r"[,;:][\"'”’)]*\*?$", word.strip()))


def chunk(words, max_words=3, max_chars=16, gap=0.35, max_line=20):
    out, cur = [], []
    for i, w in enumerate(words):
        # batas keras lebar layar: kata panjang ("MENGUCAPKANNYA") pindah ke baris baru
        # sebelum baris melewati ±20 huruf (lebih dari itu terpotong tepi kiri-kanan 1080 px)
        if cur and len(" ".join(clean(x["w"])[0] for x in cur + [w])) > max_line:
            out.append(cur)
            cur = []
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        text_len = len(" ".join(clean(x["w"])[0] for x in cur))
        hard = (ends_sentence(w["w"]) or ends_clause(w["w"]) or nxt is None
                or (nxt["s"] - w["e"]) > gap)
        soft = len(cur) >= max_words or text_len >= max_chars
        # batas jumlah kata/huruf tidak memotong jadi 1 kata pendek kalau kalimat masih nyambung
        if soft and not hard and len(cur) == 1 and len(clean(w["w"])[0]) <= 6:
            soft = False
        # jangan tinggalkan 1 kata yatim di akhir kalimat ("CUMA BUKA JAM" / "3.00")
        if soft and not hard and nxt is not None and ends_sentence(nxt["w"]) \
                and text_len + 1 + len(clean(nxt["w"])[0]) <= 18:
            soft = False
        brk = hard or soft
        if brk:
            out.append(cur)
            cur = []
    return out


def fix_brand(text, warnings):
    def rep(m):
        if m.group(0) != "BRAINOVA":
            warnings.append(f"ejaan '{m.group(0)}' diperbaiki jadi BRAINOVA")
        return "BRAINOVA"
    return re.sub(r"\bBR[AI]{0,2}N[AO]?VA\b", rep, text)


def ts(t):
    t = max(0.0, t)
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def build_ass(words, font, duration=None, hold=1.0):
    """Satu baris ASS per potongan (tidak ganti event tiap kata, jadi tidak berkedip).
    Kuning dipindah dari kata ke kata dengan \\t berdurasi nol di dalam baris yang sama.
    Caption tetap tampil selama jeda antar-potongan <= `hold` detik, sampai potongan berikutnya muncul."""
    warnings = []
    chunks = chunk(words)
    groups = []
    for c in chunks:
        pairs = [(w, fix_brand(clean(w["w"])[0], warnings)) for w in c]
        pairs = [(w, t) for w, t in pairs if t]
        if pairs:
            groups.append(pairs)
    lines = []
    pop = "{\\fscx104\\fscy104\\t(0,70,\\fscx100\\fscy100)}"
    for n, pairs in enumerate(groups):
        start = pairs[0][0]["s"]
        last_e = pairs[-1][0]["e"]
        nxt = groups[n + 1][0][0]["s"] if n + 1 < len(groups) else None
        if nxt is not None and nxt - last_e <= hold:
            end = nxt                      # tahan sampai potongan berikutnya: tidak ada celah kosong
        else:
            end = last_e + 0.35
            if nxt is not None:
                end = min(end, nxt)
        if duration:
            end = min(end, duration)
        end = max(end, start + 0.3)
        # snap ke grid 1/100 detik yang sama supaya akhir baris = awal baris berikutnya
        s_cs, e_cs = round(start * 100), round(end * 100)
        parts = []
        for i, (w, t) in enumerate(pairs):
            on = max(0, round(w["s"] * 100) - s_cs) * 10            # ms relatif awal baris
            off = (round(pairs[i + 1][0]["s"] * 100) - s_cs) * 10 if i + 1 < len(pairs) else (e_cs - s_cs) * 10 + 1000
            if i == 0:
                tag = f"{{\\c{YELLOW}\\t({off},{off},\\c{WHITE})}}"
            else:
                tag = f"{{\\c{WHITE}\\t({on},{on},\\c{YELLOW})\\t({off},{off},\\c{WHITE})}}"
            parts.append(tag + t)
        lines.append(f"Dialogue: 0,{ts(s_cs / 100)},{ts(e_cs / 100)},Cap,,0,0,0,,{pop}{' '.join(parts)}")
    header = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,{font},84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,7,3,2,90,90,400,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    return header + "\n".join(lines) + "\n", warnings, len(lines)


def probe_duration(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                       capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("words"); ap.add_argument("output")
    ap.add_argument("--font", default="Luckiest Guy")
    # Font ikut repo (tools/fonts/) supaya caption Brainova & Kampung Ngeri selalu sama persis.
    ap.add_argument("--fontsdir", default=None,
                    help="default: tools/fonts di sebelah skrip, lalu ~/.fonts (diunduh otomatis kalau belum ada)")
    ap.add_argument("--crf", default="18")
    ap.add_argument("--allow-fallback", action="store_true",
                    help="izinkan lanjut walau file font tidak ditemukan (JANGAN dipakai untuk produksi)")
    a = ap.parse_args()

    # Wajib: file font harus ada. Tanpa ini libass diam-diam memakai font cadangan yang tipis
    # (kejadian di Kampung Ngeri ep02–ep07).
    key = a.font.lower().replace(" ", "")

    def has_font(d):
        return bool(d) and os.path.isdir(d) and any(
            f.lower().replace(" ", "").replace("-", "").startswith(key) and f.lower().endswith((".ttf", ".otf"))
            for f in os.listdir(d))

    here = os.path.dirname(os.path.abspath(__file__))
    cands = [a.fontsdir] if a.fontsdir else [os.path.join(here, "fonts"), os.path.join(here, "..", "fonts"),
                                             os.path.expanduser("~/.fonts")]
    fontsdir = next((d for d in cands if has_font(d)), None)
    if not fontsdir and not a.fontsdir and key == "luckiestguy":
        d = os.path.expanduser("~/.fonts")
        os.makedirs(d, exist_ok=True)
        subprocess.run(["curl", "-sSfL", "-o", os.path.join(d, "LuckiestGuy-Regular.ttf"),
                        "https://raw.githubusercontent.com/google/fonts/main/apache/luckiestguy/LuckiestGuy-Regular.ttf"])
        fontsdir = d if has_font(d) else None
    if not fontsdir and not a.allow_fallback:
        sys.exit(f"ERROR: font '{a.font}' tidak ditemukan ({', '.join(c for c in cands if c)}). "
                 f"Caption harus memakai font gaya Brainova; jangan lanjut dengan font cadangan.")
    a.fontsdir = fontsdir or (a.fontsdir or "")
    print(f"Font caption: {a.font} dari {a.fontsdir or '(cadangan sistem)'}")

    words = json.load(open(a.words))
    if isinstance(words, dict):
        words = words.get("words", [])
    words = [w for w in words if str(w.get("w", "")).strip()]
    if not words:
        sys.exit("words.json kosong")

    ass, warnings, n = build_ass(words, a.font, probe_duration(a.video))
    ass_path = os.path.splitext(a.output)[0] + ".ass"
    open(ass_path, "w", encoding="utf-8").write(ass)

    esc = ass_path.replace("\\", "/").replace(":", "\\:").replace("'", "\\'")
    vf = f"ass='{esc}'"
    if os.path.isdir(a.fontsdir):
        vf = f"ass='{esc}':fontsdir='{a.fontsdir}'"
    cmd = ["ffmpeg", "-y", "-v", "error", "-i", a.video, "-vf", vf,
           "-c:v", "libx264", "-preset", "veryfast", "-crf", a.crf, "-pix_fmt", "yuv420p",
           "-c:a", "copy", "-movflags", "+faststart", a.output]
    subprocess.run(cmd, check=True)
    print(f"OK: {n} baris caption (1 baris per potongan, tanpa kedip) -> {a.output}")
    for w in warnings:
        print("PERINGATAN:", w)


if __name__ == "__main__":
    main()
