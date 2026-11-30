import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.2, 'ting', .5), (4.3, 'sting', .5), (5.95, 'whoosh', .5), (6.3, 'click'), (8.5, 'pop', .6), (11.27, 'whoosh', .4), (13.0, 'heart', .6),
 (15.3, 'whoosh', .5), (16.0, 'laugh', .6), (18.9, 'click'), (20.4, 'whoosh', .4), (20.95, 'thud', .5), (22.0, 'whoosh', .4), (22.55, 'thud', .4), (23.73, 'ting', .6),
 (25.6, 'whoosh', .4), (25.75, 'pop'), (26.7, 'pop', .7), (28.6, 'pop'), (29.5, 'pop', .7), (30.8, 'whoosh', .4), (34.0, 'heart', .5), (35.9, 'pop', .6),
 (39.0, 'whoosh', .5)] + [(39.3 + i * 0.6, 'step', .5) for i in range(5)] + [(42.7, 'heart', .5), (44.9, 'step', .7), (45.6, 'heart', .6), (47.5, 'wind', .4),
 (51.2, 'heart', .5), (52.4, 'heart', .5), (56.14, 'sting'), (57.4, 'whoosh', .4), (61.1, 'pop'), (61.15, 'ting', .5)]
make(64.02, 'mystery', cues, stop=56.14)
