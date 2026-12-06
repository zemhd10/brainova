import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
buzz = [(f / 30, 'buzzer', .55) for f in range(0, 1599, 72) if not (760 <= f < 929)]
cues = buzz + [(t, 'static', .35) for t in (0.0, 1.5, 25.5, 27.0, 28.5, 30.0)] + [(0.05, 'sting', .4), (5.33, 'whoosh', .3), (5.4, 'click', .6), (6.7, 'pop', .4), (8.7, 'whoosh', .3), (11.1, 'pop', .4),
 (13.3, 'whoosh', .3), (13.7, 'pop', .4), (15.2, 'whoosh', .3), (15.4, 'pop', .4), (17.3, 'click', .5), (19.7, 'whoosh', .3), (20.2, 'pop', .5), (22.2, 'whoosh', .4), (22.2, 'sting', .4), (22.5, 'pop', .4),
 (25.3, 'whoosh', .3), (25.5, 'pop', .4), (30.8, 'whoosh', .3), (31.1, 'pop', .5), (32.7, 'whoosh', .4), (32.7, 'wind', .5), (34.7, 'thud', .7), (34.8, 'pop', .4), (37.0, 'whoosh', .3), (37.2, 'pop', .4), (39.3, 'whoosh', .3),
 (42.0, 'pop', .4), (42.7, 'ting', .4), (45.2, 'whoosh', .3), (45.5, 'pop', .4), (51.0, 'pop'), (51.05, 'ting', .5)]
make(53.3, 'mystery', cues, stop=45.2)
