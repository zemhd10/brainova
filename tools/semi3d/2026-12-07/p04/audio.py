import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
waves = [(t, 'waves', .3) for t in (0, 3.8, 7.6, 11.4, 15.2, 19, 22.8, 26.6, 30.4, 34.2, 38, 41.8, 45.6, 49.4, 53.2, 57, 60.8)]
cues = waves + [(t, 'wind', .25) for t in (2.0, 12.0, 24.0, 33.0)] + [(0.05, 'sting', .5), (0.4, 'whoosh', .4), (0.5, 'pop', .4), (4.67, 'whoosh', .3), (5.0, 'pop', .4), (8.3, 'whoosh', .3), (10.4, 'pop', .5), (11.4, 'pop', .4),
 (13.0, 'whoosh', .4), (13.0, 'sting', .4), (14.3, 'horn', .7), (15.2, 'horn', .7), (16.1, 'horn', .7), (17.3, 'whoosh', .3), (17.7, 'heart', .6), (19.5, 'pop', .4), (21.3, 'whoosh', .3), (21.6, 'creak', .3), (23.6, 'pop', .4),
 (25.3, 'whoosh', .3), (25.7, 'pop', .4), (29.5, 'pop', .4), (30.8, 'whoosh', .3), (31.3, 'pop', .5), (33.2, 'whoosh', .3), (33.3, 'ting', .3), (33.5, 'tick', .0), (36.5, 'whoosh', .4), (36.7, 'horn', .9), (37.6, 'horn', .9),
 (38.2, 'thud', .5), (39.3, 'whoosh', .3), (39.6, 'pop', .4)] + [(39.4 + i * 0.5, 'step', .3) for i in range(6)] + [(43.3, 'whoosh', .3), (45.3, 'pop', .4), (47.0, 'whoosh', .3), (49.3, 'pop', .5), (50.8, 'whoosh', .4), (50.8, 'sting', .5),
 (52.8, 'whoosh', .3), (53.5, 'wind', .3), (57.0, 'heart', .6), (57.0, 'pop', .4), (58.2, 'pop', .4), (59.3, 'whoosh', .3), (59.4, 'pop', .4), (63.2, 'whoosh', .3), (63.3, 'pop'), (63.35, 'ting', .5)]
cues = [c for c in cues if c[1] != 'tick']
make(65.91, 'sea', cues, stop=50.8)
