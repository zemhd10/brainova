import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
hum = [(t, 'rattle', .18) for t in range(0, 25, 3) if not (3.5 <= t < 18.5)]
cues = hum + [(0.0, 'sting', .4), (3.6, 'whoosh', .35), (3.7, 'wind', .3)] + [(3.8 + i * 0.45, 'step', .3) for i in range(4)] + [(5.8, 'pop', .4), (8.0, 'heart', .45), (13.6, 'pop', .4), (14.5, 'sting', .45),
 (16.4, 'whoosh', .35)] + [(16.5 + i * 0.32, 'step', .3) for i in range(6)] + [(18.6, 'creak', .3), (21.7, 'heart', .6), (21.75, 'click', .4), (22.95, 'heart', .6), (23.0, 'click', .4), (24.0, 'heart', .7), (24.05, 'click', .5),
 (25.2, 'off', .6), (26.8, 'click', .6), (26.9, 'creak', .4), (28.5, 'pop', .35), (31.0, 'ting', .4), (32.4, 'ting', .55), (32.75, 'ting', .35), (34.0, 'step', .25), (34.6, 'step', .25), (36.2, 'pop', .35),
 (38.8, 'whoosh', .25), (40.2, 'ting', .5), (40.3, 'whoosh', .3), (43.7, 'pop', .45), (47.1, 'whoosh', .25), (49.6, 'whoosh', .3), (51.9, 'sting', .45), (53.8, 'pop', .4), (55.7, 'whoosh', .3), (58.3, 'sting', .7), (58.3, 'heart', .7),
 (59.5, 'pop', .4), (62.5, 'pop'), (62.55, 'ting', .5)]
make(64.85, 'mystery', cues, stop=58.3)
