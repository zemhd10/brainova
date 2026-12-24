#!/usr/bin/env python3
"""Synth music bed + SFX stems.  make(dur, style, cues, stop=None, outdir='.')
style: 'mystery' | 'fact' | 'sea' ; cues: [(sec, name, gain?)] ; stop: sec where music cuts to a drone (sting)."""
import numpy as np, wave, os
SR = 48000
rng = np.random.default_rng(7)

def env(n, a=0.01, r=0.2):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR)); na = min(na, n); nr = min(nr, n)
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def tone(f, d, kind='sine', a=0.01, r=0.3, vib=0):
    t = np.arange(int(d * SR)) / SR; ph = 2 * np.pi * f * t + (vib * np.sin(2 * np.pi * 5 * t) if vib else 0)
    if kind == 'sine': x = np.sin(ph)
    elif kind == 'tri': x = 2 / np.pi * np.arcsin(np.sin(ph))
    elif kind == 'saw': x = 2 * ((f * t) % 1) - 1
    elif kind == 'sq': x = np.sign(np.sin(ph)) * 0.6
    return x * env(len(t), a, r)
def noise(d, a=0.005, r=0.2): return rng.standard_normal(int(d * SR)) * env(int(d * SR), a, r)
def lp(x, k=0.05):
    y = np.zeros_like(x); acc = 0.0
    # one-pole lowpass via cumulative filter (vectorised approximation)
    from math import exp
    a = k; y = np.empty_like(x); s = 0.0
    for i in range(0, len(x), 1):
        s += a * (x[i] - s); y[i] = s
    return y
def lpf(x, k):  # fast lowpass using FFT
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fr / k) ** 2); return np.fft.irfft(X, len(x))
def hpf(x, k):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X *= (fr / k) ** 2 / (1 + (fr / k) ** 2); return np.fft.irfft(X, len(x))
def ad(*xs):
    n = max(len(x) for x in xs); o = np.zeros(n)
    for x in xs: o[:len(x)] += x
    return o
def put(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x));
    if i < len(buf) and j > i: buf[i:j] += x[: j - i] * g

def sfx(name):
    if name == 'whoosh': x = noise(0.6, 0.25, 0.3); x = lpf(x, 1800) * np.linspace(0.3, 1, len(x)) ; return x * 0.9
    if name == 'buzz':
        out = []
        for k in range(2): out.append(tone(165, 0.32, 'sq', 0.005, 0.03) * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * np.arange(int(0.32 * SR)) / SR))); out.append(np.zeros(int(0.12 * SR)))
        return lpf(np.concatenate(out), 900) * 0.9
    if name == 'ring':
        out = []
        for k in range(3): out += [tone(880, 0.12, 'sine', 0.005, 0.05) + tone(1320, 0.12, 'sine', 0.005, 0.05) * 0.5, tone(660, 0.12, 'sine', 0.005, 0.05), np.zeros(int(0.08 * SR))]
        return np.concatenate(out) * 0.45
    if name == 'pop': return ad(tone(700, 0.09, 'sine', 0.002, 0.07), tone(1400, 0.06, 'sine', 0.002, 0.05) * 0.4) * 0.8
    if name == 'click': return hpf(noise(0.04, 0.001, 0.03), 2000) * 0.8
    if name == 'ting': return ad(tone(1760, 0.9, 'sine', 0.002, 0.8), tone(2640, 0.6, 'sine', 0.002, 0.5) * 0.3) * 0.5
    if name == 'sting':
        t = np.arange(int(2.2 * SR)) / SR; x = np.sin(2 * np.pi * (55 - 10 * t) * t) * np.exp(-t * 1.4); x += lpf(noise(2.2, 0.002, 1.5), 300) * 0.4
        return ad(x, tone(233, 1.6, 'saw', 0.01, 1.2) * 0.12)
    if name == 'thud': t = np.arange(int(0.4 * SR)) / SR; return ad(np.sin(2 * np.pi * (90 - 60 * t) * t) * np.exp(-t * 12), lpf(noise(0.15, 0.001, 0.1), 600) * 0.3)
    if name == 'knock': return np.concatenate([sfx('thud') * 0.7, np.zeros(int(0.15 * SR)), sfx('thud') * 0.7, np.zeros(int(0.15 * SR)), sfx('thud') * 0.7])
    if name == 'rattle': return np.concatenate([ad(hpf(noise(0.07, 0.001, 0.05), 900) * 0.7, sfx('thud')[:int(0.07 * SR)] * 0.4) for _ in range(5)])
    if name == 'creak': t = np.arange(int(1.1 * SR)) / SR; f = 300 + 120 * np.sin(2 * np.pi * 1.3 * t); return lpf(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.1, 0.4), 1500) * 0.25
    if name == 'step': return lpf(noise(0.08, 0.002, 0.06), 700) * 0.6
    if name == 'laugh': return np.concatenate([tone(300 + 20 * k, 0.09, 'tri', 0.01, 0.04) * 0.4 for k in range(4)])
    if name == 'off': return ad(sfx('click'), np.concatenate([np.zeros(int(0.02 * SR)), lpf(noise(0.3, 0.001, 0.25), 200) * 0.4]))
    if name == 'waves': x = lpf(noise(4.0, 1.0, 1.5), 500) * (0.6 + 0.4 * np.sin(np.linspace(0, np.pi, int(4 * SR)))); return x * 0.6
    if name == 'splash': return lpf(noise(0.8, 0.005, 0.6), 2500) * 0.8
    if name == 'wind': return lpf(noise(3.0, 0.8, 1.0), 400) * 0.7
    if name == 'gull': t = np.arange(int(0.5 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(1200 - 500 * t + 80 * np.sin(2 * np.pi * 9 * t)) / SR) * env(len(t), 0.02, 0.2) * 0.25
    if name == 'shutter': return np.concatenate([sfx('click'), np.zeros(int(0.06 * SR)), sfx('click') * 0.7])
    if name == 'bubble': return ad(*[tone(400 + 300 * k, 0.12, 'sine', 0.002, 0.1) * 0.3 for k in range(2)])
    if name == 'heart': return np.concatenate([sfx('thud') * 0.8, np.zeros(int(0.12 * SR)), sfx('thud') * 0.5])
    if name == 'cricket': t = np.arange(int(1.2 * SR)) / SR; return np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 28 * t) > 0.3) * (t % 0.4 < 0.22) * 0.12
    if name == 'kent': t = np.arange(int(0.7 * SR)) / SR; return ad(np.sin(2 * np.pi * 330 * t) * np.exp(-t * 9), np.sin(2 * np.pi * 495 * t) * np.exp(-t * 14) * 0.5, lpf(noise(0.06, 0.001, 0.05), 1500) * 0.6) * 0.9
    if name == 'horn': t = np.arange(int(1.6 * SR)) / SR; e = np.minimum(1, t * 8) * np.minimum(1, (1.6 - t) * 4); return lpf(ad(np.sign(np.sin(2 * np.pi * 110 * t)) * 0.5, np.sign(np.sin(2 * np.pi * 138.6 * t)) * 0.4), 900) * e * 0.8
    if name == 'buzzer': t = np.arange(int(0.9 * SR)) / SR; e = np.minimum(1, t * 30) * np.minimum(1, (0.9 - t) * 30); return lpf(np.sign(np.sin(2 * np.pi * 120 * t)) * 0.6 + rng.standard_normal(len(t)) * 0.08, 1400) * e * 0.7
    if name == 'static': return hpf(noise(1.5, 0.05, 0.3), 1200) * 0.25
    if name == 'thunder': t = np.arange(int(2.8 * SR)) / SR; x = lpf(noise(2.8, 0.03, 2.0), 260) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.7 * t) ** 2); return ad(x * 1.2, sfx('thud') * 0.8)
    if name == 'rain': x = hpf(lpf(noise(4.0, 0.6, 0.8), 5000), 700); return x * 0.35
    if name == 'sneeze':  # 25 Des 2026: "ha-" (napas naik) lalu "CHIH" (desis), kartun
        t = np.arange(int(0.32 * SR)) / SR; ha = lpf(noise(0.32, 0.15, 0.05), 900) * 0.35 + np.sin(2 * np.pi * np.cumsum(220 + 260 * t / 0.32) / SR) * env(len(t), 0.2, 0.05) * 0.12
        ch = hpf(noise(0.4, 0.004, 0.3), 2500) * 0.9; return np.concatenate([ha, np.zeros(int(0.06 * SR)), ch])
    if name == 'type': return np.concatenate([np.concatenate([sfx('click') * 0.5, np.zeros(int(0.09 * SR))]) for _ in range(8)])
    raise KeyError(name)

def music(dur, style, stop=None):
    n = int(dur * SR); m = np.zeros(n)
    if style == 'mystery':
        bpm = 84; beat = 60 / bpm; chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [146.8, 174.6, 220], [164.8, 207.7, 246.9]]
        t = 0; k = 0
        while t < dur:
            ch = chords[k % 4]
            for f in ch: put(m, tone(f, beat * 4 + 0.6, 'tri', 0.8, 1.0) * 0.10, t)
            put(m, tone(ch[0] / 2, beat * 4, 'sine', 0.05, 0.4) * 0.22, t)
            for b in range(8):  # ticking clock
                put(m, hpf(noise(0.03, 0.001, 0.02), 4000) * (0.25 if b % 2 == 0 else 0.12), t + b * beat / 2)
            for b in range(4): put(m, tone([ch[2] * 2, ch[1] * 2, ch[0] * 2, ch[1] * 2][b], 0.5, 'sine', 0.005, 0.45) * 0.07, t + b * beat + beat * 0.5)
            t += beat * 4; k += 1
    elif style in ('fact', 'sea'):
        bpm = 100; beat = 60 / bpm; chords = [[196, 246.9, 293.7], [164.8, 196, 246.9], [130.8, 164.8, 196], [146.8, 185, 220]]
        if style == 'sea': chords = [[146.8, 174.6, 220], [130.8, 164.8, 196], [116.5, 146.8, 174.6], [130.8, 164.8, 196]]
        t = 0; k = 0
        while t < dur:
            ch = chords[k % 4]
            for f in ch: put(m, tone(f, beat * 4 + 0.4, 'sine', 0.4, 0.8) * 0.09, t)
            put(m, tone(ch[0] / 2, beat * 2, 'tri', 0.01, 0.6) * 0.2, t); put(m, tone(ch[0] / 2, beat * 2, 'tri', 0.01, 0.6) * 0.16, t + beat * 2)
            for b in range(8): put(m, tone(ch[b % 3] * 2, 0.22, 'tri', 0.003, 0.2) * 0.07, t + b * beat / 2)
            for b in range(4): put(m, hpf(noise(0.04, 0.001, 0.03), 5000) * 0.12, t + b * beat + beat / 2)
            put(m, sfx('thud')[: int(0.3 * SR)] * 0.25, t); put(m, sfx('thud')[: int(0.3 * SR)] * 0.25, t + beat * 2)
            t += beat * 4; k += 1
    if stop is not None:
        i = int(stop * SR); fade = int(0.08 * SR)
        m[i:i + fade] *= np.linspace(1, 0, min(fade, n - i)); m[i + fade:] = 0
        d = dur - stop; put(m, (tone(55, d, 'saw', 0.5, 1.0) * 0.06 + tone(82.4, d, 'sine', 0.5, 1.0) * 0.12) if d > 0.2 else np.zeros(1), stop)
        m[i:] = lpf(m[i:], 600) if n - i > 100 else m[i:]
    # gentle global fade-in/out
    m[: int(0.3 * SR)] *= np.linspace(0, 1, int(0.3 * SR)); m[-int(0.6 * SR):] *= np.linspace(1, 0, int(0.6 * SR))
    return m

def wav(path, x):
    x = np.clip(x, -1, 1); y = (np.stack([x, x], 1) * 32000).astype(np.int16)
    with wave.open(path, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())

def make(dur, style, cues, stop=None, outdir='.'):
    m = music(dur, style, stop); s = np.zeros(int(dur * SR))
    for c in cues:
        t, name = c[0], c[1]; g = c[2] if len(c) > 2 else 1.0
        put(s, sfx(name), t, g)
    pk = max(1e-6, np.abs(m).max()); m = m / pk * 0.6
    wav(os.path.join(outdir, 'music.wav'), m); wav(os.path.join(outdir, 'sfx.wav'), s / max(1e-6, np.abs(s).max()) * 0.8)
    print('stems ok', dur, style, len(cues), 'cues')
