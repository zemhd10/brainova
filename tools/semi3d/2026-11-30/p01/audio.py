import sys; sys.path.insert(0, '../engine'); from sfxlib import make
cues = [(0.25, 'pop'), (6.4, 'ting', .6), (8.3, 'whoosh', .7)] + [(8.6 + i * 0.62, 'step', .5) for i in range(7)] + [
 (13.2, 'click'), (15.72, 'buzz'), (17.05, 'whoosh', .5), (23.5, 'pop'), (26.16, 'whoosh', .4), (28.0, 'ting', .6), (30.3, 'ting', .6), (32.7, 'heart', .8), (34.2, 'whoosh', .7),
 (36.4, 'laugh', .8), (38.72, 'ring'), (40.6, 'ring'), (43.2, 'click'), (44.32, 'whoosh', .5), (48.0, 'step', .5), (48.5, 'thud', .6), (51.92, 'buzz'),
 (55.3, 'pop'), (55.29, 'sting'), (58.36, 'whoosh', .5), (59.2, 'heart', .7), (60.6, 'heart', .7)]
make(63.68, 'mystery', cues, stop=55.29)
