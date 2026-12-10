import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
run = [(33.5 + i * 0.3, 'step', .35) for i in range(19)]
cues = run + [(0.0, 'heart', .45), (0.05, 'pop', .3), (3.8, 'knock', .6), (4.7, 'knock', .6), (6.15, 'pop', .35), (8.0, 'ting', .35), (8.8, 'heart', .45),
 (10.6, 'type', .4), (11.3, 'type', .4), (12.15, 'pop', .4), (13.1, 'off', .3), (14.5, 'heart', .45), (17.2, 'pop', .4), (18.1, 'sting', .5), (19.4, 'whoosh', .3),
 (21.4, 'heart', .45), (22.7, 'static', .3), (23.8, 'pop', .35), (25.0, 'whoosh', .3), (26.3, 'pop', .35), (27.4, 'pop', .35), (28.4, 'pop', .4), (30.1, 'ting', .45),
 (31.7, 'wind', .3), (32.0, 'whoosh', .35), (35.6, 'pop', .4), (36.9, 'pop', .4), (38.1, 'ting', .5), (39.4, 'ting', .5), (41.5, 'whoosh', .35), (41.6, 'wind', .2),
 (42.8, 'thud', .4), (44.9, 'pop', .4), (47.2, 'ting', .45), (48.8, 'heart', .5), (51.7, 'sting', .6), (53.0, 'thud', .35), (54.2, 'heart', .5), (57.0, 'pop', .4), (59.8, 'ting', .5), (59.85, 'pop', .4)]
make(62.07, 'mystery', cues, stop=51.7)
