import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .25), (1.0, 'ting', .25), (4.8, 'sting', .25), (6.0, 'click', .3), (7.15, 'whoosh', .3), (9.4, 'pop', .3), (10.0, 'thud', .5), (10.2, 'wind', .3),
 (11.4, 'thud', .35), (15.3, 'whoosh', .3), (15.5, 'thud', .45), (16.5, 'thud', .3), (17.5, 'thud', .25), (19.6, 'wind', .2), (24.1, 'whoosh', .3), (24.3, 'wind', .35),
 (26.8, 'ting', .3), (28.9, 'whoosh', .3), (30.8, 'whoosh', .3), (31.0, 'waves', .2), (33.0, 'creak', .25), (37.2, 'ting', .25), (38.9, 'whoosh', .3),
 (42.7, 'sting', .35), (44.7, 'whoosh', .3), (45.3, 'thud', .4), (46.3, 'ting', .35)]
make(48.49, 'mystery', cues)
