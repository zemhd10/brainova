import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'bubble', .3), (2.1, 'sting', .3), (2.2, 'buzz', .2), (5.2, 'bubble', .3), (6.75, 'thud', .35), (6.8, 'heart', .3), (8.5, 'pop', .3), (9.6, 'click', .3),
 (10.5, 'ting', .3), (12.2, 'whoosh', .3), (16.8, 'pop', .3), (17.2, 'splash', .2), (18.6, 'click', .3), (19.5, 'heart', .25), (21.6, 'whoosh', .3), (23.1, 'sting', .3),
 (24.3, 'pop', .3), (27.9, 'heart', .35), (28.9, 'whoosh', .35), (30.7, 'whoosh', .3), (33.6, 'ting', .35), (34.5, 'pop', .3), (36.1, 'bubble', .3), (37.7, 'whoosh', .3),
 (38.0, 'pop', .3), (38.3, 'pop', .3), (38.6, 'pop', .3), (40.2, 'ting', .35)]
make(41.01, 'fact', cues)
