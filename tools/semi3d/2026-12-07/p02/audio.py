import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cr = [(t, 'cricket', .25) for t in range(0, 66, 2)]
cues = cr + [(0.0, 'sting', .5)] + [(0.2 + i * 0.4, 'step', .35) for i in range(9)] + [(3.7, 'whoosh', .4), (3.9, 'thud', .6), (4.7, 'pop', .4),
 (6.5, 'whoosh', .4), (6.5, 'sting', .4), (7.5, 'click', .5), (9.7, 'whoosh', .3), (11.8, 'pop', .4), (13.3, 'pop', .4), (15.2, 'whoosh', .3), (15.3, 'heart', .6), (16.7, 'heart', .5), (18.3, 'heart', .5),
 (20.0, 'whoosh', .3), (20.3, 'creak', .25), (22.4, 'pop', .4), (24.7, 'whoosh', .3), (25.0, 'pop', .4), (27.9, 'pop', .4), (30.7, 'whoosh', .4), (30.8, 'wind', .4), (33.9, 'pop', .5), (34.9, 'pop', .5),
 (36.0, 'whoosh', .3), (36.1, 'heart', .7), (38.1, 'sting', .7), (39.2, 'whoosh', .3)] + [(39.5 + i * 0.6, 'step', .3) for i in range(6)] + [
 (43.3, 'whoosh', .3), (46.5, 'pop', .5), (48.0, 'whoosh', .3), (49.4, 'click', .5), (50.8, 'whoosh', .3), (50.9, 'creak', .3), (54.3, 'ting', .4), (56.9, 'pop', .5), (58.2, 'whoosh', .3), (58.3, 'sting', .6),
 (59.6, 'pop', .5), (61.3, 'whoosh', .3), (61.6, 'pop', .4), (64.7, 'pop'), (64.75, 'ting', .5)]
make(66.87, 'mystery', cues, stop=58.2)
