# Kampungeri ep01 stems: music.wav + sfx.wav, timed from web/cues.js (re-run after cues change).
import sys, os, re, json; sys.path.insert(0, '/home/claude/brainova/tools/semi3d/engine')
import numpy as np
from sfxlib import music, sfx, put, tone, noise, lpf, hpf, wav, SR
src = open('web/cues.js').read()
C = {k: v / 30 for k, v in json.loads(re.search(r'CUE = (\{.*?\});', src).group(1)).items()}
DUR = int(re.search(r'TOTAL = (\d+)', src).group(1)) / 30
N = int(DUR * SR)

def seg(style, a, b, fade=0.4):
    m = music(b - a + 0.5, style)[: int((b - a) * SR)]; f = int(fade * SR)
    m[:f] *= np.linspace(0, 1, f); m[-f:] *= np.linspace(1, 0, f); return m
def drone(d):
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * 55 * t) * 0.5 + np.sin(2 * np.pi * 82.4 * t) * 0.3 + lpf(noise(d, 0.5, 0.5), 200) * 0.4) * np.minimum(1, t / 1.5)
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

m = np.zeros(N); s = np.zeros(N)
put(m, seg('mystery', 0, C['tok1']), 0)                              # pantangan: misterius
put(m, drone(C['rantang'] - C['s9']) * 0.35, C['s9'])                # gelap: dengung tegang
put(m, seg('fact', C['rantang'], DUR), C['rantang'])                 # arisan: ceria
put(s, cricket(C['s8']), 0, 0.2)                                     # jangkrik berhenti saat "Hening"
for i, k in enumerate(('tok1', 'tok2', 'tok3')): put(s, tok(), C[k], 1.0)
put(s, sfx('whoosh'), C['s2'], 0.3); put(s, sfx('whoosh'), C['s5'], 0.25)
for i in range(6): put(s, sfx('step'), C['s5'] + 0.3 + i * 0.45, 0.5)
for i in range(5): put(s, sfx('off'), C['s9'] + 0.33 + i * (C['s10'] - C['s9'] - 0.8) / 5, 0.8)    # lampu padam satu per satu
for i in range(5): put(s, sfx('thud'), C['s10'] + (i * 14 + 13) / 30, 0.35)                      # lompatan Poci
put(s, sfx('whoosh'), C['melayang'], 0.5); put(s, sfx('wind'), C['melayang'], 0.25)
for i in range(4): put(s, sfx('thud'), C['besar'] + i * 0.5, 0.9)                                # langkah Gendu
put(s, clank(), C['rantang'] + 0.5, 0.9); put(s, sfx('pop'), C['senyum'], 0.6)
put(s, sfx('ting'), C['s13'], 0.5); put(s, sfx('shutter'), C['halaman'], 0.4)
put(s, sfx('sting'), C['bimo'], 1.0); put(s, sfx('thud'), C['s15'] + 0.6, 0.5)
put(s, sfx('click'), C['follow'] + 0.4, 0.8); put(s, sfx('laugh'), C['s16'] + 0.3, 0.7)
m = m / max(1e-6, np.abs(m).max()) * 0.6
wav('music.wav', m); wav('sfx.wav', s / max(1e-6, np.abs(s).max()) * 0.8); print('stems ok', round(DUR, 2))
