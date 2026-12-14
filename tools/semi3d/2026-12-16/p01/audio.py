import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'ting', .3), (1.7, 'whoosh', .2), (4.9, 'pop', .3), (6.3, 'pop', .3), (8.1, 'whoosh', .3), (8.2, 'ting', .3), (11.0, 'click', .3), (13.9, 'whoosh', .25),
 (14.8, 'ting', .25), (17.5, 'pop', .3), (20.6, 'pop', .3), (21.7, 'ting', .35), (25.1, 'whoosh', .3), (25.2, 'waves', .35), (26.7, 'splash', .35), (27.7, 'whoosh', .25), (29.5, 'pop', .3),
 (31.9, 'whoosh', .3), (33.3, 'click', .3), (35.0, 'ting', .35), (37.7, 'whoosh', .3), (39.7, 'ting', .3), (41.8, 'pop', .3)]
make(44.09, 'fact', cues)
