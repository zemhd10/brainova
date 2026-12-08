#!/usr/bin/env python3
"""Educatips background music + cut whooshes (procedural, royalty-free, deterministic).

Usage: python3 music.py <duration_s> <out.wav> [--cuts 3.9,6.1,...] [--seed N]
Calm "documentary wonder" bed: soft pad chords + gentle plucked arpeggio, 84 bpm,
fade in/out. Whooshes are short filtered-noise sweeps at each cut. Mono 48 kHz.
"""
import sys, wave, numpy as np

SR = 48000


def note(n):  # midi -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)


def main():
    dur = float(sys.argv[1]); out = sys.argv[2]
    cuts = [float(x) for x in sys.argv[sys.argv.index('--cuts') + 1].split(',')] if '--cuts' in sys.argv else []
    seed = int(sys.argv[sys.argv.index('--seed') + 1]) if '--seed' in sys.argv else 1
    rng = np.random.default_rng(seed)
    N = int(dur * SR); t = np.arange(N) / SR; y = np.zeros(N)
    progs = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 60], [55, 59, 62, 67]]  # Am7 Fmaj7 C G
    rot = seed % 4; progs = progs[rot:] + progs[:rot]
    beat = 60 / 84; bar = beat * 4
    # pad
    for k in range(int(dur / bar) + 2):
        ch = progs[k % 4]; s0 = int(k * bar * SR); s1 = min(N, int((k + 1) * bar * SR + SR * .6))
        if s0 >= N: break
        tt = t[s0:s1] - k * bar; env = np.minimum(1, tt / .8) * np.minimum(1, (s1 / SR - k * bar - tt) / .6)
        for m in ch:
            f = note(m); y[s0:s1] += .05 * env * (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * f * 2.003 * tt) + .15 * np.sin(2 * np.pi * f * .5 * tt))
    # pluck arpeggio (8ths)
    step = beat / 2
    for i in range(int(dur / step)):
        ch = progs[int(i * step / bar) % 4]; m = ch[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]] + 12
        s0 = int(i * step * SR); L = int(SR * .9); s1 = min(N, s0 + L)
        tt = t[s0:s1] - i * step; env = np.exp(-tt * 5.5)
        y[s0:s1] += .045 * env * (np.sin(2 * np.pi * note(m) * tt) + .25 * np.sin(2 * np.pi * note(m) * 3 * tt) * np.exp(-tt * 9))
    # soft low pulse on beats
    for i in range(int(dur / beat)):
        s0 = int(i * beat * SR); s1 = min(N, s0 + int(SR * .35)); tt = t[s0:s1] - i * beat
        y[s0:s1] += .05 * np.exp(-tt * 9) * np.sin(2 * np.pi * 55 * tt)
    # whooshes
    for c in cuts:
        s0 = int((c - .35) * SR); L = int(SR * .7)
        if s0 < 0 or s0 + L > N: continue
        nz = rng.standard_normal(L); k = np.linspace(0, 1, L)
        # crude moving-average low-pass with sweeping width
        out_ = np.zeros(L); acc = 0.0
        for j in range(L):
            a = .02 + .25 * np.sin(np.pi * k[j]); acc += a * (nz[j] - acc); out_[j] = acc
        y[s0:s0 + L] += .5 * out_ * np.sin(np.pi * k) ** 2
    fade = np.minimum(1, t / 1.5) * np.minimum(1, (dur - t) / 1.8)
    y *= fade; y /= max(1e-6, np.max(np.abs(y))) / .6
    pcm = (y * 32767).astype('<i2')
    with wave.open(out, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print('music', out, f'{dur:.2f}s', 'cuts', len(cuts))


if __name__ == '__main__':
    main()
