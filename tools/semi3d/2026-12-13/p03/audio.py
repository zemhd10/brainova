import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'pop', .35), (2.75, 'thud', .5), (5.2, 'whoosh', .2), (6.2, 'static', .2), (8.1, 'whoosh', .3), (9.6, 'pop', .3), (10.5, 'pop', .3), (11.4, 'pop', .3),
 (13.9, 'whoosh', .25), (14.9, 'static', .25), (17.0, 'pop', .3), (19.7, 'ting', .35), (21.0, 'pop', .3), (22.9, 'whoosh', .25), (26.5, 'pop', .3), (28.0, 'ting', .35),
 (29.6, 'pop', .3), (29.9, 'pop', .3), (30.7, 'pop', .3), (32.0, 'ting', .4), (33.5, 'whoosh', .2), (35.6, 'whoosh', .25), (39.0, 'pop', .35), (41.4, 'whoosh', .3),
 (42.1, 'pop', .3), (44.7, 'whoosh', .3), (47.6, 'ting', .45)]
make(48.636, 'fact', cues)
