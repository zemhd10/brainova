import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Oxford bell: clicks on the dead remote, ting-ting of the bell (2x per second) under the device shots, pops on cards, whooshes on cuts
cues = [(0.3, 'click', .3), (0.9, 'click', .3), (1.5, 'click', .25), (1.75, 'pop', .25), (2.0, 'creak', .15), (2.9, 'pop', .25), (4.1, 'whoosh', .3), (5.9, 'sting', .3), (5.95, 'pop', .3),
 (8.43, 'whoosh', .3), (9.6, 'pop', .25), (10.6, 'thud', .3), (13.23, 'whoosh', .3), (13.4, 'pop', .2), (14.1, 'ting', .3), (15.8, 'whoosh', .3), (16.0, 'pop', .25), (16.3, 'pop', .2),
 (21.4, 'pop', .25), (24.75, 'ting', .3), (26.47, 'whoosh', .3), (26.6, 'pop', .25), (27.5, 'rattle', .2), (29.0, 'sting', .25), (30.4, 'bubble', .25), (32.3, 'ting', .3),
 (34.13, 'whoosh', .3), (35.5, 'pop', .25), (36.1, 'ting', .25), (37.9, 'whoosh', .3), (38.0, 'pop', .25), (40.0, 'sting', .25), (42.7, 'click', .3), (43.7, 'thud', .3),
 (45.33, 'whoosh', .3), (45.4, 'pop', .25), (46.2, 'ting', .3), (47.9, 'pop', .3)]
# soft bell rings while the device is on screen (every 0.5 s), skipped during the humid pause
for t0, t1 in [(15.8, 26.4), (26.5, 30.3), (32.2, 34.1), (45.4, 48.5)]:
    t = -(-t0 * 2 // 1) / 2
    while t < t1: cues.append((round(t, 2), 'ting', .08)); t += 0.5
make(48.617, 'fact', cues)
