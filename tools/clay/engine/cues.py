#!/usr/bin/env python3
"""Scene cues from the VO -> cues.js for story.js.

Usage:  python3 cues.py script.txt anchors.json [work/words.json] [--dur SECONDS] > web/cues.js
anchors.json: [["name", "first words of the cue"], ...] in script order.
With words.json (from tools/semi3d/engine/timing.py) cue times are the VO word starts;
without it they are estimated (2.25 words/s + pauses at punctuation) so the picture can be
blocked out before the VO exists. Output: export const CUE = {name: frame}; export const TOTAL = n;
"""
import json, re, sys

norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
args = [a for a in sys.argv[1:] if not a.startswith("--")]
script = open(args[0], encoding="utf-8").read().split()
anchors = json.load(open(args[1], encoding="utf-8"))
words = json.load(open(args[2])) if len(args) > 2 else None
if words:
    starts = [w["s"] for w in words]; total = float(sys.argv[sys.argv.index("--dur") + 1]) if "--dur" in sys.argv else words[-1]["e"] + 0.6
    toks = [norm(w["w"]) for w in words]
else:
    t, starts = 0.25, []
    for w in script:
        starts.append(t); t += 1 / 2.25 + (0.38 if re.search(r"[.!?]$", w) else 0.16 if re.search(r"[,;:]$", w) else 0)
    total = t + 0.6; toks = [norm(w) for w in script]
cue, pos = {}, 0
for name, text in anchors:
    seq = [norm(w) for w in text.split()]
    for i in range(pos, len(toks) - len(seq) + 1):
        if toks[i:i + len(seq)] == seq:
            cue[name] = round(starts[i] * 30); pos = i + 1; break
    else:
        sys.exit(f"anchor not found after word {pos}: {name} = {text!r}")
print("export const CUE = " + json.dumps(cue) + ";")
print(f"export const TOTAL = {round(total * 30)};")
print(f"export const ESTIMATED = {str(words is None).lower()};")
