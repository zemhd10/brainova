import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Bersin kena matahari: steps out of the arcade, glare shimmer, sneezes, board pops, ACHOO letters + burst, stamp, tunnel whoosh + whiteout + sneeze
steps = lambda a, b, dt=0.36, g=.16: [(a + i * dt, 'step', g) for i in range(int((b - a) / dt) + 1)]
cues = [*steps(0.7, 3.1), (2.65, 'whoosh', .2), (2.9, 'ting', .12), (4.0, 'sneeze', .45), (4.3, 'pop', .2), (7.75, 'ting', .2), (8.3, 'pop', .18),
 (10.0, 'whoosh', .3), (10.75, 'pop', .25), (13.35, 'whoosh', .25), (13.45, 'pop', .2), (15.0, 'pop', .15), (15.5, 'pop', .15), (16.0, 'pop', .15), (16.4, 'ting', .15),
 (17.75, 'whoosh', .3), (19.3, 'pop', .22), (19.55, 'pop', .22), (19.8, 'pop', .22), (20.05, 'pop', .22), (20.3, 'pop', .22), (22.55, 'sneeze', .35), (22.8, 'whoosh', .2), (23.0, 'laugh', .2),
 (24.1, 'whoosh', .3), (24.3, 'pop', .2), (28.95, 'ting', .25), (31.6, 'whoosh', .3), (33.7, 'thud', .15), (35.05, 'whoosh', .3), (35.27, 'thud', .25), (37.95, 'buzz', .12),
 (39.67, 'sting', .3), (41.2, 'whoosh', .3), (41.5, 'wind', .15), (43.75, 'whoosh', .25), (43.85, 'ting', .2), (44.45, 'sneeze', .4), (46.1, 'whoosh', .3), (48.0, 'pop', .25), (48.2, 'ting', .2)]
make(49.99, 'fact', cues)
