#!/usr/bin/env python3
"""Pasang caption gaya Brainova ke video.

Pemakaian:
  python3 caption_brainova.py VIDEO.mp4 words.json OUTPUT.mp4 [--font "Luckiest Guy"] [--fontsdir DIR]

words.json: daftar {"w": kata, "s": detik_mulai, "e": detik_selesai}
            (output timing.py dari skill stickman-world-short-v2).
Warna: kata yang sedang diucapkan VO menyala kuning, lalu pindah ke kata berikutnya (gaya karaoke).
"""
import argparse, json, os, re, subprocess, sys

YELLOW = "&H1AE8FF&"   # #FFE81A dalam urutan BGR
WHITE = "&HFFFFFF&"


def clean(word):
    """Huruf kapital, buang tanda baca di tepi, angka seperti 3.00 / 500.000 tetap utuh."""
    w = word.strip()
    w = w.replace("*", "")
    w = re.sub(r"^[\"'“‘(\[]+", "", w)
    w = re.sub(r"[\"'”’)\],;:!?…]+$", "", w)
    w = re.sub(r"\.+$", "", w)                  # titik akhir kalimat ("3.00." -> "3.00")
    return w.upper(), False


def ends_sentence(word):
    return bool(re.search(r"[.!?…][\"'”’)]*\*?$", word.strip()))


def ends_clause(word):
    return bool(re.search(r"[,;:][\"'”’)]*\*?$", word.strip()))


def chunk(words, max_words=3, max_chars=16, gap=0.35):
    out, cur = [], []
    for i, w in enumerate(words):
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


def build_ass(words, font, duration=None):
    """Gaya karaoke: kata yang sedang diucapkan VO berwarna kuning, kata lain putih."""
    warnings = []
    chunks = chunk(words)
    lines = []
    pop = "{\\fscx112\\fscy112\\t(0,90,\\fscx100\\fscy100)}"
    for n, c in enumerate(chunks):
        pairs = [(w, clean(w["w"])[0]) for w in c]
        pairs = [(w, fix_brand(t, warnings)) for w, t in pairs if t]
        if not pairs:
            continue
        nxt_start = chunks[n + 1][0]["s"] if n + 1 < len(chunks) else None
        end = pairs[-1][0]["e"] + 0.25
        if nxt_start is not None:
            end = min(end, nxt_start) if nxt_start - pairs[-1][0]["e"] > 0.6 else nxt_start
        if duration:
            end = min(end, duration)
        end = max(end, pairs[0][0]["s"] + 0.3)
        for i, (w, _) in enumerate(pairs):
            s0 = w["s"]
            s1 = pairs[i + 1][0]["s"] if i + 1 < len(pairs) else end
            if s1 <= s0:
                continue
            text = " ".join(f"{{\\c{YELLOW if j == i else WHITE}}}{t}" for j, (_, t) in enumerate(pairs))
            lines.append(f"Dialogue: 0,{ts(s0)},{ts(s1)},Cap,,0,0,0,,{pop if i == 0 else ''}{text}")
    header = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,{font},84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,7,3,2,130,130,400,1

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
    ap.add_argument("--fontsdir", default=os.path.expanduser("~/.fonts"))
    ap.add_argument("--crf", default="18")
    a = ap.parse_args()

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
    print(f"OK: {n} baris caption (per kata) -> {a.output}")
    for w in warnings:
        print("PERINGATAN:", w)


if __name__ == "__main__":
    main()
