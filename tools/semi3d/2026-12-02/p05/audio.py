import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.05, 'sting', .5), (0.3, 'buzz', .3), (4.9, 'whoosh', .4), (5.1, 'off', .5), (7.75, 'whoosh', .4), (7.95, 'pop', .6), (10.0, 'whoosh', .4), (10.2, 'pop', .5),
 (12.5, 'whoosh', .3), (13.0, 'ting', .6), (16.3, 'whoosh', .4), (18.55, 'pop', .6), (20.2, 'type', .4)] + [(t, 'pop', .6) for t in (21.5, 22.5, 23.3, 24.1, 24.73, 25.57)] + [
 (26.7, 'type', .4), (28.6, 'ting', .7), (30.0, 'whoosh', .5), (30.3, 'ting', .4), (32.3, 'pop', .6), (34.2, 'whoosh', .4), (36.0, 'bubble', .5),
 (39.0, 'whoosh', .4)] + [(t, 'click', .6) for t in (39.5, 40.1, 40.67, 41.2, 41.73)] + [(42.8, 'off', .6), (44.0, 'whoosh', .5), (44.25, 'pop', .6), (47.0, 'sting', .4),
 (49.25, 'thud', .7), (51.1, 'whoosh', .4), (51.4, 'pop', .6), (55.8, 'pop'), (55.85, 'ting', .5)]
make(56.85, 'mystery', cues)
