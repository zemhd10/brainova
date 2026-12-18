import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .3), (3.4, 'pop', .25), (5.0, 'thud', .35), (6.8, 'whoosh', .3), (8.4, 'pop', .3), (8.7, 'ting', .3), (9.63, 'whoosh', .3), (9.9, 'step', .25), (10.5, 'step', .25), (11.1, 'step', .25),
 (11.57, 'whoosh', .3), (11.8, 'ting', .3), (12.6, 'knock', .2), (13.4, 'knock', .2), (14.2, 'knock', .2), (15.73, 'whoosh', .3), (16.5, 'bubble', .25), (18.7, 'ting', .35),
 (19.7, 'whoosh', .3), (19.9, 'pop', .25), (22.1, 'pop', .3), (24.13, 'pop', .3), (25.2, 'click', .2), (25.5, 'click', .2), (25.8, 'click', .2), (26.1, 'click', .2),
 (27.17, 'whoosh', .3), (27.3, 'pop', .25), (31.4, 'ting', .35), (33.3, 'whoosh', .3), (33.6, 'pop', .25), (34.1, 'pop', .25), (34.6, 'pop', .25), (35.8, 'whoosh', .3), (36.0, 'waves', .2),
 (38.33, 'whoosh', .3), (38.5, 'pop', .25), (40.1, 'whoosh', .3), (40.5, 'sting', .3), (42.23, 'whoosh', .3), (43.4, 'ting', .3), (47.77, 'whoosh', .3), (48.0, 'ting', .35)]
make(49.89, 'mystery', cues)
