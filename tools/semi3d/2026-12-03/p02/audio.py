import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
waves = [(t, 'waves', .3) for t in (0.0, 3.8, 7.6)] + [(t, 'waves', .3) for t in (33.1, 35.5)] + [(t, 'waves', .2) for t in (45.0, 48.8)] + [(t, 'gull', .3) for t in (16.5, 17.4, 50.2, 58.5)]
cues = waves + [(0.1, 'sting', .5), (0.25, 'pop', .5), (2.0, 'whoosh', .4), (2.05, 'pop', .4), (4.7, 'whoosh', .4), (4.9, 'pop', .5), (7.9, 'splash', .4), (8.2, 'step', .5), (8.6, 'step', .5),
 (9.4, 'whoosh', .3), (9.7, 'pop', .4), (11.5, 'whoosh', .3), (12.8, 'pop', .4), (14.1, 'heart', .5), (14.15, 'pop', .5), (16.0, 'whoosh', .5), (16.0, 'ting', .4), (17.2, 'pop', .4),
 (20.2, 'whoosh', .3), (20.35, 'ting', .5), (23.4, 'whoosh', .3), (23.5, 'pop', .4), (25.4, 'sting', .4), (25.5, 'pop', .4)] + [(28.0 + i * 0.75, 'ting', .25) for i in range(10)] + [
 (30.7, 'whoosh', .4), (30.8, 'pop', .4)] + [(33.2 + i * 0.28, 'step', .5) for i in range(9)] + [(35.9, 'whoosh', .6), (37.8, 'splash', .3), (38.5, 'sting', .6), (40.1, 'pop', .5),
 (41.2, 'wind', .3), (44.6, 'whoosh', .3), (45.1, 'whoosh', .3), (46.8, 'pop', .5), (49.1, 'whoosh', .3), (49.2, 'pop', .4), (50.0, 'creak', .4), (51.7, 'whoosh', .3), (51.9, 'pop', .5),
 (53.8, 'pop', .4), (56.7, 'sting', .7), (56.75, 'pop', .5), (58.1, 'whoosh', .3), (58.2, 'pop', .5), (59.5, 'heart', .5), (61.85, 'pop'), (61.9, 'ting', .5)]
make(64.53, 'mystery', cues, stop=56.7)
