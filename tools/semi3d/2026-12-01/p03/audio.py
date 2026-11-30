import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.2, 'ting', .5), (6.0, 'whoosh', .5), (7.0, 'sting', .5), (8.8, 'ting', .7), (11.9, 'pop', .6), (13.4, 'whoosh', .4), (14.0, 'pop', .5),
 (17.2, 'whoosh', .3), (19.1, 'whoosh', .4), (20.8, 'pop', .6), (24.0, 'whoosh', .6), (24.7, 'wind', .4), (27.9, 'whoosh', .4)] + [(28.0 + i * 0.6, 'step', .4) for i in range(9)] + [
 (32.7, 'pop', .5), (33.75, 'thud', .6), (35.5, 'heart', .5), (37.1, 'pop', .4), (38.4, 'heart', .5), (40.2, 'whoosh', .2), (43.0, 'heart', .5), (45.55, 'ting', .8),
 (46.2, 'ring'), (47.6, 'ring'), (48.5, 'click'), (51.4, 'ting', .6), (52.2, 'pop', .5), (55.0, 'whoosh', .4), (59.4, 'pop'), (59.45, 'ting', .5)]
make(61.80, 'fact', cues)
