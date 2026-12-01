import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .5), (1.2, 'heart', .5), (2.3, 'heart', .5), (3.47, 'whoosh', .4), (4.9, 'sting', .5), (7.45, 'whoosh', .4), (10.37, 'whoosh', .5), (11.9, 'step', .5), (12.5, 'step', .5), (13.1, 'step', .5),
 (16.27, 'whoosh', .4), (19.5, 'wind', .3), (21.77, 'whoosh', .4)] + [(22.5 + i * 0.66, 'knock', .25) for i in range(3)] + [(24.73, 'whoosh', .4), (27.4, 'whoosh', .4),
 (30.5, 'ting', .4), (32.1, 'whoosh', .3), (35.33, 'whoosh', .4), (36.6, 'thud', .4)] + [(37.6 + i * 1.33, 'thud', .45) for i in range(6)] + [(41.2, 'step', .4), (42.0, 'step', .4),
 (43.4, 'whoosh', .4), (45.0, 'wind', .3), (48.6, 'ting', .5), (50.3, 'pop', .4), (52.47, 'whoosh', .4), (52.9, 'ting', .5), (55.95, 'whoosh', .4), (58.2, 'heart', .5),
 (63.1, 'pop'), (63.15, 'ting', .5)]
make(65.64, 'mystery', cues, stop=58.2)
