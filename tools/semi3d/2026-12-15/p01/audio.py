import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'pop', .3), (3.15, 'whoosh', .25), (3.7, 'laugh', .35), (6.2, 'whoosh', .25), (6.7, 'click', .35), (8.95, 'whoosh', .25), (12.0, 'ting', .4),
 (13.4, 'pop', .3), (15.3, 'bubble', .35), (19.8, 'click', .3), (21.6, 'whoosh', .3), (22.3, 'pop', .3), (24.8, 'click', .35), (26.0, 'whoosh', .2),
 (28.3, 'pop', .3), (32.2, 'pop', .25), (34.5, 'ting', .3), (34.9, 'laugh', .35), (36.4, 'pop', .4), (38.2, 'whoosh', .3), (38.9, 'pop', .3), (40.4, 'ting', .4),
 (41.9, 'pop', .3), (44.1, 'ting', .4)]
make(45.12, 'fact', cues)
