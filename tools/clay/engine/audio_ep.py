#!/usr/bin/env python3
"""Music + SFX stems for a director episode.  python3 audio_ep.py <project_dir>
Reads <project>/web/cues.js (frame cues) and <project>/sound.json:
{
  "music":   [{"at": "s1", "style": "mystery"}, {"at": "s9", "style": "drone"}, {"at": "rantang", "style": "fact"}, {"at": "end", "style": "none"}],
  "ambient": {"type": "cricket", "until": "s8"},            # cricket | wind | none
  "sfx":     [{"at": "tok1", "sfx": "tok"}, {"at": "s5", "sfx": "steps", "n": 6, "gain": 0.5}, {"at": "s9", "sfx": "lampsoff", "n": 5, "until": "s10"}]
}
music styles: mystery, fact, sea (sfxlib loops), drone (tense hum), none (silence).
sfx: any sfxlib name (whoosh thud step sting pop ting laugh click off creak knock wind shutter splash ring heart ...)
     plus garuk (srek srek), dengung (listrik korslet), daun (daun berdesir), kretek (api berderak), kerikil (tik di genteng), napas (napas berat), tok (kentongan), clank (metal), snore, scrape, peluit (priiit), siul (fiuuu), isak (isak tangis jauh), kuku (klik gunting kuku), ketuk (kuku mengetuk tanah, jauh), senandung (nenek bersenandung lirih), tetes (plik tetesan), krek (leher berbunyi), hop (soft thud), steps (n steps), lampsoff (n clicks spread to "until"), doorcreak.
Writes <project>/music.wav and <project>/sfx.wav; then mix with tools/semi3d/engine/mix.py voice.wav music.wav sfx.wav.
"""
import sys, os, re, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.realpath(__file__)), '..', '..', 'semi3d', 'engine'))
import numpy as np
from sfxlib import music, sfx, put, tone, noise, lpf, hpf, wav, SR

P = sys.argv[1] if len(sys.argv) > 1 else '.'
src = open(os.path.join(P, 'web', 'cues.js')).read()
CUE = {k: v / 30 for k, v in json.loads(re.search(r'CUE = (\{.*?\});', src).group(1)).items()}
DUR = int(re.search(r'TOTAL = (\d+)', src).group(1)) / 30
CUE['end'] = DUR; CUE['start'] = 0
SND = json.load(open(os.path.join(P, 'sound.json')))
N = int(DUR * SR)
T = lambda v: float(v) if isinstance(v, (int, float)) else CUE[v]

def seg(style, a, b, fade=0.4):
    if b - a < 0.3 or style == 'none': return np.zeros(int(max(0, b - a) * SR))
    if style == 'drone':
        t = np.arange(int((b - a) * SR)) / SR
        m = (np.sin(2 * np.pi * 55 * t) * 0.5 + np.sin(2 * np.pi * 82.4 * t) * 0.3 + lpf(noise(b - a, 0.5, 0.5), 200) * 0.4) * np.minimum(1, t / 1.5) * 0.35
    else: m = music(b - a + 0.5, style)[: int((b - a) * SR)]
    f = min(int(fade * SR), len(m) // 2)
    if f: m[:f] *= np.linspace(0, 1, f); m[-f:] *= np.linspace(1, 0, f)
    return m
def cricket(d):
    out = np.zeros(int(d * SR)); t = 0.0; r = np.random.default_rng(3)
    while t < d - 0.3:
        for k in range(3): put(out, tone(4300, 0.035, 'sine', 0.004, 0.02) * 0.5, t + k * 0.06)
        t += 0.55 + r.random() * 0.5
    return out
def tok():
    t = np.arange(int(0.35 * SR)) / SR
    return (np.sin(2 * np.pi * 540 * t) * np.exp(-t * 28) + 0.5 * np.sin(2 * np.pi * 1180 * t) * np.exp(-t * 40) + hpf(noise(0.35, 0.0005, 0.02), 1500) * 0.4) * 0.9
def clank():
    t = np.arange(int(0.5 * SR)) / SR
    return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((1320, 9), (1980, 12), (2710, 16))) * 0.3
def snore():
    t = np.arange(int(1.1 * SR)) / SR
    return lpf(noise(1.1, 0.25, 0.4), 260) * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * t)) * np.sin(np.pi * t / 1.1) * 1.6
def scrape():   # "sret": gesekan kasar badan ke dinding (noise pita tengah, naik-turun)
    d = 0.7; t = np.arange(int(d * SR)) / SR
    x = hpf(lpf(noise(d, 0.06, 0.3), 2600), 350) * (0.75 + 0.25 * np.sin(2 * np.pi * 38 * t)) * np.sin(np.pi * np.minimum(1, t / d)) ** 0.7
    return x * 1.4
def peluit():   # "priiit": peluit tukang parkir (nada tinggi bergetar cepat, ujung dipotong)
    d = 0.55; t = np.arange(int(d * SR)) / SR
    f = 2900 + 140 * np.sin(2 * np.pi * 32 * t); ph = 2 * np.cumsum(f) * np.pi / SR
    env = np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.03)
    return (np.sin(ph) * 0.6 + np.sin(2 * ph) * 0.12 + hpf(noise(d, 0.0, 0.05), 3000) * 0.3) * env * 0.7
def siul():     # "fiuuu~": siulan manusia, nada naik-turun pelan
    d = 0.9; t = np.arange(int(d * SR)) / SR
    f = 1250 + 380 * np.sin(np.pi * t / d) + 25 * np.sin(2 * np.pi * 6 * t); ph = 2 * np.cumsum(f) * np.pi / SR
    return np.sin(ph) * np.sin(np.pi * t / d) ** 0.6 * 0.5
def kerikil():   # "tik": kerikil kecil jatuh di genteng (klik keramik + pantulan kecil)
    t = np.arange(int(0.3 * SR)) / SR
    hit = lambda a: np.sin(2 * np.pi * 2350 * t) * np.exp(-t * 70) * a + np.sin(2 * np.pi * 3650 * t) * np.exp(-t * 95) * a * 0.5
    x = hit(1.0) + hpf(noise(0.3, 0.0005, 0.01), 2500) * 0.5
    b = int(0.075 * SR); x[b:] += hit(0.35)[: len(x) - b]
    return x * 0.8
def napas():    # napas berat makhluk besar: tarik (naik) lalu hembus (turun), pita rendah-tengah
    d = 1.6; t = np.arange(int(d * SR)) / SR
    env = np.where(t < 0.7, np.sin(np.pi * t / 1.4) ** 2, np.sin(np.pi * (t - 0.7) / 1.8 + np.pi / 2) ** 2 * 1.1)
    return hpf(lpf(noise(d, 0.05, 0.2), 1100), 120) * env * 1.6
def isak():     # isak tangis perempuan dari kejauhan: 3 sedu pendek lalu rintih bergetar, pita vokal, teredam
    d = 1.9; t = np.arange(int(d * SR)) / SR; x = np.zeros_like(t)
    for k, t0 in enumerate([0.0, 0.28, 0.52]):
        n = int(0.16 * SR); i0 = int(t0 * SR); tt = np.arange(n) / SR
        ph = 2 * np.pi * np.cumsum(520 - 120 * tt / 0.16) / SR
        b = (np.sin(ph) * 0.5 + np.sin(2 * ph) * 0.25 + np.sin(3 * ph) * 0.12) * np.sin(np.pi * tt / 0.16) ** 1.5
        x[i0:i0 + n] += (b + hpf(lpf(noise(0.16, 0.005, 0.05), 2200), 600)[:n] * 0.35) * (1 - 0.15 * k)
    i0 = int(0.85 * SR); n = len(t) - i0; tt = np.arange(n) / SR; D = n / SR
    ph = 2 * np.pi * np.cumsum(460 + 50 * np.sin(np.pi * tt / D) + 18 * np.sin(2 * np.pi * 5.5 * tt)) / SR
    x[i0:] += (np.sin(ph) * 0.5 + np.sin(2 * ph) * 0.22 + np.sin(3 * ph) * 0.1) * np.sin(np.pi * tt / D) ** 0.8 * 0.8 + hpf(lpf(noise(D, 0.05, 0.3), 1800), 500)[:n] * 0.15
    return lpf(x, 1600) * 0.6
def tetes():    # "plik": satu tetes air jatuh (nada naik cepat + gema pendek), sejak ep20
    t = np.arange(int(0.6 * SR)) / SR
    ph = 2 * np.pi * np.cumsum(700 + 1500 * np.minimum(t, 0.05) / 0.05) / SR
    x = np.sin(ph) * np.exp(-t * 28)
    b = int(0.13 * SR); x[b:] += x[: len(x) - b] * 0.3
    return x * 0.6
def krek():     # "krek": leher berbunyi (2 retakan pendek kering), sejak ep20
    t = np.arange(int(0.35 * SR)) / SR; x = np.zeros_like(t)
    for t0, a in [(0.0, 1.0), (0.11, 0.7)]:
        i0 = int(t0 * SR); n = int(0.05 * SR); x[i0:i0 + n] += hpf(noise(0.05, 0.0005, 0.03), 900)[:n] * a
    return lpf(x, 3500) * 0.9
def kretek():   # "kretek-kretek": api berderak (letupan kecil acak + desis api rendah), sejak ep21
    d = 1.8; t = np.arange(int(d * SR)) / SR; r = np.random.default_rng(21)
    x = lpf(noise(d, 0.2, 0.4), 900) * 0.25 * np.sin(np.pi * t / d) ** 0.5
    for t0 in np.sort(r.random(26) * (d - 0.05)):
        n = int(0.012 * SR); i0 = int(t0 * SR); x[i0:i0 + n] += hpf(noise(0.012, 0.0005, 0.004), 1200)[:n] * (0.5 + r.random() * 0.8)
    return x * 0.8
def garuk():    # "srek srek": pemukul menggaruk kain, 4 gesekan pendek bolak-balik (periode 0,25 dtk), sejak ep22
    x = np.zeros(int(1.0 * SR))
    for k in range(4):
        n = int(0.19 * SR); i0 = int(k * 0.25 * SR); b = hpf(lpf(noise(0.19, 0.04, 0.1), 3400 if k % 2 else 2600), 700)[:n]
        x[i0:i0 + n] += b * (1.0 if k % 2 else 0.8)
    return x * 1.1
def dengung():  # dengung listrik lampu/HP korslet: 100 Hz + harmonik, putus-putus, sejak ep22
    d = 0.6; t = np.arange(int(d * SR)) / SR
    g = (np.sin(2 * np.pi * 9 * t) + np.sin(2 * np.pi * 14.3 * t + 1) > -0.2).astype(float)
    g = np.convolve(g, np.ones(200) / 200, 'same')
    return lpf(np.sign(np.sin(2 * np.pi * 100 * t)) * 0.4 + np.sin(2 * np.pi * 2000 * t) * 0.06, 2400) * g * np.minimum(1, (d - t) / 0.05)
def daun():     # daun beringin berdesir: desis pita tinggi naik-turun pelan, sejak ep22
    d = 2.2; t = np.arange(int(d * SR)) / SR
    return hpf(lpf(noise(d, 0.5, 0.9), 5200), 1500) * (0.55 + 0.45 * np.sin(2 * np.pi * 2.3 * t + 0.6) * np.sin(2 * np.pi * 0.7 * t)) * 0.5
def kuku():      # "tik": gunting kuku menjepit (klik logam kering: tekan + patah), sejak ep24
    t = np.arange(int(0.18 * SR)) / SR
    x = (np.sin(2 * np.pi * 4200 * t) * 0.6 + np.sin(2 * np.pi * 6100 * t) * 0.35) * np.exp(-t * 160) + hpf(noise(0.18, 0.0003, 0.006), 4000) * 0.7
    b = int(0.018 * SR); x[b:] += (np.sin(2 * np.pi * 2900 * t) * np.exp(-t * 220))[: len(x) - b] * 0.5
    return x * 0.75
def ketuk():     # "tik…": kuku panjang mengetuk tanah dari kejauhan (klik tumpul teredam + gema), sejak ep24
    t = np.arange(int(0.6 * SR)) / SR
    hit = lambda a: (np.sin(2 * np.pi * 1700 * t) * np.exp(-t * 90) + np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 120) * 0.4) * a
    x = lpf(hit(1.0) + hpf(noise(0.6, 0.0005, 0.01), 1800) * 0.3, 3500)
    for d, a in [(0.13, 0.35), (0.27, 0.15)]: b = int(d * SR); x[b:] += x[: len(x) - b] * a
    return x * 0.7
def senandung():   # senandung nenek-nenek lirih dari kejauhan: 5 nada pelan bervibrato, suara "hmm" teredam, sejak ep23
    notes = [(294, 0.55), (330, 0.45), (294, 0.5), (262, 0.6), (247, 0.9)]; d = sum(n[1] for n in notes); x = np.zeros(int(d * SR)); t0 = 0.0
    for f0, nd in notes:
        n = int(nd * SR); tt = np.arange(n) / SR
        ph = 2 * np.pi * np.cumsum(f0 * (1 + 0.012 * np.sin(2 * np.pi * 5.2 * tt))) / SR
        env = np.minimum(1, tt / 0.08) * np.minimum(1, (nd - tt) / 0.12)
        x[int(t0 * SR):int(t0 * SR) + n] += (np.sin(ph) * 0.55 + np.sin(2 * ph) * 0.3 + np.sin(3 * ph) * 0.12 + np.sin(4 * ph) * 0.05) * env; t0 += nd
    x = lpf(x, 900) + hpf(lpf(noise(d, 0.3, 0.5), 1500), 400) * 0.05
    b = int(0.21 * SR); x[b:] += x[:len(x) - b] * 0.35
    return x * 0.6
CUSTOM = {'kuku': kuku, 'ketuk': ketuk, 'garuk': garuk, 'dengung': dengung, 'daun': daun, 'kretek': kretek, 'kerikil': kerikil, 'napas': napas, 'tok': tok, 'clank': clank, 'snore': snore, 'scrape': scrape, 'peluit': peluit, 'siul': siul, 'isak': isak, 'tetes': tetes, 'krek': krek, 'senandung': senandung}

m = np.zeros(N); s = np.zeros(N)
mus = sorted(SND.get('music', []), key=lambda x: T(x['at']))
for i, sec in enumerate(mus):
    a = T(sec['at']); b = T(mus[i + 1]['at']) if i + 1 < len(mus) else DUR
    put(m, seg(sec['style'], a, b), a)
amb = SND.get('ambient') or {}
if amb.get('type') == 'cricket': put(s, cricket(T(amb.get('until', 'end'))), 0, amb.get('gain', 0.2))
if amb.get('type') == 'wind': put(s, sfx('wind'), 0, amb.get('gain', 0.3))
for e in SND.get('sfx', []):
    t0, g, name = T(e['at']) + e.get('offset', 0), e.get('gain', 0.8), e['sfx']
    if name == 'steps':
        for k in range(e.get('n', 6)): put(s, sfx('step'), t0 + k * e.get('every', 0.45), g)
    elif name == 'hop':
        for k in range(e.get('n', 1)): put(s, sfx('thud'), t0 + k * e.get('every', 0.47), g * 0.6)
    elif name == 'lampsoff':
        t1 = T(e.get('until', 'end')); n = e.get('n', 5)
        for k in range(n): put(s, sfx('off'), t0 + 0.3 + k * (t1 - t0 - 0.8) / max(1, n), g)
    elif name == 'doorcreak': put(s, sfx('creak'), t0, g)
    elif name in CUSTOM: put(s, CUSTOM[name](), t0, g)
    else: put(s, sfx(name), t0, g)
# duck: [{"at": cue, "until": cue|detik, "offset": dtk, "db": -12}] — musik & SFX diturunkan supaya bisikan VO terdengar (VO tidak disentuh), sejak ep22
for e in SND.get('duck', []):
    a0, b0 = T(e['at']) + e.get('offset', 0), T(e['until']) + e.get('offset2', 0); tt = np.arange(N) / SR; r0 = 0.25
    k = np.clip(np.minimum((tt - (a0 - r0)) / r0, ((b0 + r0) - tt) / r0), 0, 1); gk = 10 ** (e.get('db', -12) * k / 20); m[:N] *= gk[: len(m)]; s[:N] *= gk[: len(s)]
m = m / max(1e-6, np.abs(m).max()) * 0.6
wav(os.path.join(P, 'music.wav'), m); wav(os.path.join(P, 'sfx.wav'), s / max(1e-6, np.abs(s).max()) * 0.8)
print('stems ok', round(DUR, 2), 's')
