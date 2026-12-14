import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .3), (2.4, 'ting', .35), (4.8, 'pop', .3), (7.1, 'wind', .25), (10.2, 'whoosh', .25), (12.0, 'whoosh', .3), (12.1, 'pop', .3),
 (15.7, 'type', .25), (18.7, 'ting', .3), (20.9, 'whoosh', .25), (23.3, 'pop', .3), (23.6, 'pop', .3), (23.9, 'pop', .3), (24.2, 'pop', .3), (26.3, 'thud', .55),
 (27.6, 'whoosh', .3), (30.3, 'pop', .3), (33.0, 'pop', .3), (34.2, 'pop', .3), (35.9, 'whoosh', .25), (38.4, 'ting', .35), (41.4, 'sting', .25), (44.0, 'ting', .4)]
make(44.98, 'mystery', cues)
