import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.0, 'pop', .35), (0.1, 'buzz', .25), (0.7, 'pop', .35), (4.0, 'ting', .4), (4.3, 'laugh', .3), (6.4, 'whoosh', .3), (6.5, 'pop', .4), (10.8, 'whoosh', .3),
 (13.6, 'whoosh', .25), (15.8, 'buzz', .25), (17.7, 'whoosh', .3), (18.0, 'ting', .4), (19.5, 'pop', .4), (22.0, 'pop', .35), (23.3, 'thud', .35), (26.2, 'whoosh', .3),
 (26.3, 'pop', .35), (28.4, 'pop', .4), (29.0, 'ting', .4), (31.6, 'whoosh', .3), (33.3, 'pop', .4), (33.4, 'laugh', .25), (36.0, 'whoosh', .3), (38.9, 'sting', .5),
 (39.0, 'ting', .45), (41.4, 'pop', .4), (43.0, 'pop', .4), (45.5, 'ting', .5), (45.55, 'pop', .4)]
make(47.78, 'fact', cues)
