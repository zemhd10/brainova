import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.05, 'buzz', .35), (0.1, 'sting', .5), (1.0, 'pop', .5), (4.6, 'whoosh', .4), (4.7, 'pop', .5), (7.4, 'whoosh', .4), (7.6, 'pop', .6), (10.5, 'whoosh', .3), (10.6, 'click', .6),
 (13.8, 'pop', .5), (14.8, 'pop', .5), (15.6, 'pop', .5), (16.2, 'pop', .5), (17.4, 'whoosh', .4), (20.4, 'pop', .6), (22.2, 'whoosh', .4), (22.3, 'ting', .5), (25.1, 'click', .8), (25.2, 'heart', .5),
 (27.8, 'whoosh', .4), (29.1, 'sting', .5), (30.7, 'buzz', .4), (33.9, 'whoosh', .4), (36.4, 'off', .8), (38.1, 'thud', .7), (38.6, 'rattle', .4), (39.9, 'sting', .6),
 (41.3, 'whoosh', .4)] + [(41.4 + i * 0.3, 'step', .6) for i in range(7)] + [(44.2, 'heart', .5), (47.6, 'click', .8), (47.9, 'click', .8), (48.2, 'click', .8), (49.2, 'buzz', .4),
 (50.8, 'pop', .5), (52.2, 'sting', .6), (53.5, 'heart', .7), (54.8, 'heart', .7), (55.8, 'heart', .7), (56.3, 'whoosh', .4), (60.5, 'pop'), (60.55, 'ting', .5)]
make(62.71, 'mystery', cues, stop=56.3)
