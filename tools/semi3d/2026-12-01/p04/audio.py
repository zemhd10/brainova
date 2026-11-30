import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'pop', .6)] + [(0.3 + i * 0.6, 'step', .4) for i in range(6)] + [(4.3, 'whoosh', .4), (5.0, 'pop'), (5.1, 'gull', .5), (6.0, 'ting', .6), (7.7, 'whoosh', .4),
 (12.8, 'whoosh', .5)] + [(13.0 + i * 0.35, 'step', .35) for i in range(6)] + [(15.2, 'pop', .5), (16.3, 'rattle', .6), (16.7, 'thud', .5), (17.85, 'whoosh', .4), (18.2, 'ting', .5),
 (20.6, 'click', .6), (22.2, 'thud', .4), (23.65, 'whoosh', .4), (24.0, 'pop', .6), (25.4, 'whoosh', .4), (25.7, 'thud', .5), (26.9, 'thud', .5), (28.7, 'click'), (28.9, 'rattle', .5), (29.0, 'pop', .7),
 (30.4, 'whoosh', .3), (32.0, 'pop', .6), (33.4, 'ting', .5), (35.2, 'whoosh', .4), (35.4, 'pop'), (38.9, 'pop', .6), (41.4, 'thud', .5), (43.5, 'whoosh', .4), (44.0, 'gull', .4),
 (45.7, 'whoosh', .4), (47.7, 'pop', .6), (48.5, 'pop', .6), (49.55, 'ting', .5)]
make(50.26, 'fact', cues)
