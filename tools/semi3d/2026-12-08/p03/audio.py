import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
hum = [(t, 'rattle', .18) for t in range(0, 58, 3) if not (4.5 <= t < 8.5)]
cues = hum + [(0.0, 'sting', .4), (2.3, 'pop', .4), (4.7, 'whoosh', .35), (4.75, 'ting', .4), (5.5, 'laugh', .3), (8.4, 'creak', .35), (10.9, 'pop', .4), (13.1, 'whoosh', .25), (13.8, 'thud', .35),
 (16.1, 'pop', .35), (18.2, 'pop', .35), (20.5, 'pop', .4), (20.6, 'sting', .35), (22.9, 'click', .5), (22.95, 'ting', .35), (24.9, 'whoosh', .3), (27.5, 'pop', .4), (29.3, 'heart', .5), (31.1, 'heart', .6),
 (33.6, 'click', .6), (34.0, 'click', .6), (34.4, 'click', .6), (36.3, 'rattle', .5), (37.8, 'thud', .6), (37.8, 'pop', .4), (39.4, 'whoosh', .3), (40.5, 'wind', .3), (45.0, 'creak', .3)] + [(45.8 + i * 0.6, 'step', .3) for i in range(4)] + [
 (49.6, 'ting', .55), (49.9, 'ting', .35), (50.7, 'click', .5), (51.6, 'sting', .6), (51.6, 'heart', .6), (53.0, 'whoosh', .3), (53.1, 'pop', .4), (56.0, 'pop'), (56.05, 'ting', .5)]
make(58.19, 'mystery', cues, stop=51.6)
