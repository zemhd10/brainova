import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .3), (0.6, 'thud', .3), (2.8, 'whoosh', .2), (5.7, 'pop', .3), (7.8, 'thud', .45), (9.2, 'whoosh', .3), (10.3, 'thud', .35), (12.1, 'whoosh', .3),
 (13.3, 'thud', .3), (15.6, 'pop', .3), (17.0, 'ting', .3), (19.7, 'whoosh', .3), (20.0, 'laugh', .25), (22.3, 'pop', .3), (23.0, 'pop', .3), (24.5, 'whoosh', .3),
 (26.5, 'ting', .3), (27.6, 'ting', .3), (28.1, 'ting', .3), (29.4, 'whoosh', .3), (29.6, 'pop', .35), (31.3, 'wind', .25), (35.8, 'pop', .3), (36.0, 'gull', .2),
 (39.0, 'whoosh', .3), (39.1, 'thud', .3), (41.2, 'ting', .35)]
make(42.17, 'fact', cues)
