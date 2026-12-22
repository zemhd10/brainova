# fixwords.py <proj> [i:s:e ...] : override phrase times, rebuild words.json spreading words by syllables over speech segments only
import json, re, sys
sys.path.insert(0, '../engine'); from timing import syll
p = sys.argv[1]; d = json.load(open(p + '/work/phrases.json'))
for a in sys.argv[2:]:
    i, s, e = a.split(':'); d['phrases'][int(i)]['s'] = float(s); d['phrases'][int(i)]['e'] = float(e)
segs = d['segments']; words = []
for ph in d['phrases']:
    s, e = ph['s'], ph['e']
    parts = [(max(a, s), min(b, e)) for a, b in segs if min(b, e) - max(a, s) > 0.02] or [(s, e)]
    L = sum(b - a for a, b in parts); ws = ph['text'].split(); sy = [syll(w) for w in ws]; T = sum(sy)
    def at(u):  # u in [0, L] speech-time -> real time
        for a, b in parts:
            if u <= b - a + 1e-9: return a + u
            u -= b - a
        return parts[-1][1]
    u = 0
    for w, n in zip(ws, sy):
        d0 = L * n / T; words.append({"w": w, "s": round(at(u + 1e-4), 3), "e": round(at(u + d0), 3)}); u += d0
json.dump(words, open(p + '/work/words.json', 'w'), indent=1); json.dump(d, open(p + '/work/phrases.json', 'w'), indent=1)
for ph in d['phrases']: print('%6.2f-%6.2f f%4d-%4d  %s' % (ph['s'], ph['e'], round(ph['s'] * 30), round(ph['e'] * 30), ph['text']))
