import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .5), (0.3, 'pop', .5), (2.0, 'whoosh', .3)] + [(2.2 + i * 0.55, 'step', .35) for i in range(6)] + [(5.3, 'whoosh', .3), (5.5, 'pop', .5), (5.6, 'buzz', .4), (7.8, 'ring', .3),
 (9.5, 'whoosh', .4), (12.8, 'pop', .4), (15.0, 'whoosh', .3), (15.0, 'heart', .5), (16.35, 'pop', .5), (17.85, 'whoosh', .3), (18.2, 'creak', .3), (19.0, 'thud', .4), (19.8, 'whoosh', .3), (20.0, 'pop', .4),
 (23.3, 'ting', .3), (28.8, 'pop', .5), (28.9, 'sting', .4), (30.45, 'whoosh', .4), (30.7, 'pop', .5), (35.5, 'whoosh', .3), (35.6, 'pop', .5), (37.8, 'whoosh', .4), (39.6, 'pop', .5),
 (43.5, 'whoosh', .4), (43.6, 'pop', .4), (44.6, 'click', .5), (46.0, 'whoosh', .3), (46.1, 'wind', .3), (46.8, 'buzz', .5), (48.0, 'whoosh', .3), (48.1, 'pop', .5), (49.4, 'pop', .4), (51.5, 'pop', .4), (51.6, 'ting', .3),
 (53.2, 'whoosh', .3), (54.8, 'whoosh', .3), (56.5, 'sting', .6), (56.7, 'pop', .4), (59.5, 'whoosh', .4), (59.6, 'pop', .4), (60.0, 'wind', .3), (62.8, 'pop'), (62.85, 'ting', .5)]
make(64.96, 'mystery', cues, stop=56.4)
