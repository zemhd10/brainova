import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
tt = lambda t: [(t, 'ting', .55), (t + 0.35, 'ting', .4)]
cues = [(0.0, 'sting', .45), (0.05, 'buzz', .3)] + tt(3.2) + [(6.2, 'static', .3)] + tt(6.25) + [(6.8, 'off', .35), (11.0, 'whoosh', .3), (11.1, 'heart', .5), (14.9, 'creak', .4), (15.3, 'thud', .3),
 (17.3, 'whoosh', .3), (19.0, 'heart', .55), (20.5, 'heart', .55)] + tt(22.0) + [(22.1, 'sting', .4), (24.0, 'step', .3), (24.4, 'step', .3), (24.9, 'thud', .3), (29.4, 'heart', .45), (31.1, 'pop', .4),
 (33.0, 'whoosh', .25), (36.8, 'whoosh', .3), (37.0, 'pop', .4)] + [(41.7 + i * 0.6, 'step', .3) for i in range(5)] + [(41.9, 'whoosh', .3), (42.0, 'pop', .4)] + tt(44.8) + [(45.4, 'off', .6), (45.5, 'sting', .7),
 (46.7, 'whoosh', .35), (46.8, 'ting', .45), (49.2, 'whoosh', .25), (51.5, 'pop', .45), (52.0, 'pop', .45), (52.4, 'pop', .5), (52.5, 'heart', .5), (56.8, 'pop'), (56.85, 'ting', .5)]
make(59.13, 'mystery', cues, stop=45.4)
