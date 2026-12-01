import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .5), (1.2, 'pop', .6), (5.4, 'whoosh', .4), (6.4, 'heart', .6), (8.0, 'whoosh', .4), (8.6, 'pop', .5), (11.1, 'whoosh', .4), (13.6, 'ting', .4),
 (17.4, 'whoosh', .4), (17.8, 'click', .5), (19.7, 'ting', .5), (20.95, 'shutter', .8), (22.5, 'whoosh', .4), (23.4, 'heart', .7), (25.0, 'whoosh', .3), (29.0, 'wind', .3),
 (31.7, 'whoosh', .4), (33.0, 'thud', .4), (36.2, 'wind', .4), (38.0, 'click', .8), (39.2, 'creak', .4), (42.7, 'whoosh', .4), (44.0, 'heart', .5), (45.3, 'wind', .4),
 (47.8, 'sting', .6), (48.9, 'heart', .7), (51.1, 'heart', .5), (53.7, 'whoosh', .4), (56.8, 'sting', .7), (58.8, 'whoosh', .4), (61.0, 'heart', .5), (63.9, 'pop'), (63.95, 'ting', .5)]
make(66.56, 'mystery', cues, stop=58.8)
