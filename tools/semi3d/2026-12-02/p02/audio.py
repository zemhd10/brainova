import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.05, 'buzz', .35), (0.1, 'sting', .5), (1.4, 'pop', .5), (4.0, 'wind', .3), (5.7, 'whoosh', .4), (5.8, 'pop', .5), (8.0, 'click', .8), (8.4, 'click', .8), (8.8, 'click', .8),
 (9.8, 'heart', .7), (10.7, 'heart', .7), (11.8, 'whoosh', .4), (13.5, 'ting', .5), (15.9, 'click', .7), (16.0, 'whoosh', .3), (16.8, 'pop', .5), (18.2, 'ting', .5),
 (20.0, 'buzz', .45), (23.2, 'pop', .5), (24.0, 'off', .8), (25.8, 'sting', .5), (29.0, 'thud', .5), (29.9, 'ting', .5), (31.1, 'whoosh', .3), (36.7, 'pop', .5), (37.2, 'thud', .4),
 (38.9, 'type', .5), (40.6, 'whoosh', .4), (42.7, 'pop', .6), (44.2, 'click', .8), (44.8, 'click', .8), (45.9, 'pop', .6), (47.7, 'wind', .4), (49.0, 'thud', .5), (49.1, 'ting', .5),
 (50.5, 'rattle', .4), (51.5, 'creak', .3), (52.7, 'sting', .5), (55.3, 'type', .5), (56.5, 'off', .6), (58.0, 'whoosh', .4), (60.6, 'buzz', .4), (62.9, 'sting', .7), (64.9, 'whoosh', .4),
 (70.0, 'pop'), (70.05, 'ting', .5)]
make(72.47, 'mystery', cues, stop=64.9)
