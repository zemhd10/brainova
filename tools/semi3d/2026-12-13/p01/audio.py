import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'ting', .35), (2.3, 'pop', .3), (3.5, 'ting', .3), (4.4, 'whoosh', .2), (5.3, 'pop', .35), (6.7, 'pop', .3), (8.5, 'pop', .3), (13.5, 'type', .3),
 (15.8, 'whoosh', .3), (18.3, 'ting', .4), (21.6, 'ting', .4), (23.3, 'pop', .3), (24.8, 'whoosh', .2), (25.6, 'pop', .3), (27.0, 'whoosh', .3), (29.1, 'whoosh', .2),
 (30.4, 'type', .3), (32.8, 'ting', .45), (33.0, 'pop', .35), (36.0, 'whoosh', .2), (38.1, 'sting', .5), (38.2, 'heart', .45), (40.9, 'ring', .4),
 (42.8, 'splash', .35), (42.9, 'thud', .35), (44.7, 'heart', .45), (46.4, 'whoosh', .3), (49.2, 'ting', .45), (49.25, 'pop', .4)]
make(51.386, 'mystery', cues, stop=38.1)
