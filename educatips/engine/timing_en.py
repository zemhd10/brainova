#!/usr/bin/env python3
"""Educatips: word timings for an ENGLISH voiceover -> words.json + phrases.json.

Usage: python3 educatips/engine/timing_en.py vo.wav vo.txt --out <proyek>/work

Wraps tools/semi3d/engine/timing.py (whisper if available, else silence-align) and fixes
English-specific issues: thousands separators ("24,348" must not split a phrase), numbers are
counted by their spoken syllables, em dashes become phrase breaks, ellipses count as pauses.
The words in words.json keep their on-screen spelling (e.g. "24,348").
"""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools", "semi3d", "engine"))
import timing  # noqa: E402

try:
    from num2words import num2words
except Exception:  # pip install num2words (optional)
    num2words = None

PROTECT = "⁣"  # invisible separator used in place of the thousands comma during alignment
DECIMAL = "\u2024"  # one-dot leader used in place of a decimal point ("2.3") so phrases do not split there

_base_syll = timing.syll


def spoken(tok):
    core = re.sub(r"[^\d.]", "", tok.replace(PROTECT, "").replace(DECIMAL, ".").rstrip("."))
    if not core or not re.search(r"\d", core):
        return None
    try:
        n = float(core) if "." in core else int(core)
    except ValueError:
        return None
    if num2words:
        return num2words(n)
    return " ".join(["x"] * max(2, int(len(core) * 1.5)))


def syll(w):
    sp = spoken(w)
    if sp:
        return sum(_base_syll(x) for x in re.split(r"[\s-]+", sp) if x)
    return _base_syll(w)


timing.syll = syll


def prep(text):
    t = text.replace("\n", " ")
    t = re.sub(r"(\d),(\d{3})", lambda m: m.group(1) + PROTECT + m.group(2), t)
    t = re.sub(r"(\d),(\d{3})", lambda m: m.group(1) + PROTECT + m.group(2), t)
    t = re.sub(r"(\d)\.(\d)", lambda m: m.group(1) + DECIMAL + m.group(2), t)
    t = t.replace("…", "...")
    t = re.sub(r"\s*[—–]\s*", ", ", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    out = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else "."
    if out in args:
        args.remove(out)
    os.makedirs(out, exist_ok=True)
    audio = args[0]
    script = prep(open(args[1], encoding="utf-8").read())
    words = timing.whisper_words(audio)
    segs, D = timing.speech_segments(audio)
    if words:
        src = "whisper"
        phr = []
    else:
        words, phr, cost = timing.align(script, segs)
        src = f"silence-align (cost {cost:.2f})"
    for w in words:
        w["w"] = w["w"].replace(PROTECT, ",").replace(DECIMAL, ".")
    for p in phr:
        p["text"] = p["text"].replace(PROTECT, ",").replace(DECIMAL, ".")
    json.dump(words, open(os.path.join(out, "words.json"), "w"), indent=1)
    json.dump({"duration": D, "frames30": int(round(D * 30)), "source": src, "segments": segs, "phrases": phr},
              open(os.path.join(out, "phrases.json"), "w"), indent=1)
    print(f"source={src} duration={D:.2f}s words={len(words)}")
    for p in phr:
        print(f"{p['s']:6.2f}-{p['e']:6.2f}  {p['text']}")


if __name__ == "__main__":
    main()
