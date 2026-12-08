import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cr = [(t, 'cricket', .18) for t in (1.0, 9.0, 15.0, 25.0, 37.5, 44.5, 50.0)]
cues = cr + [(0.0, 'sting', .45), (3.4, 'whoosh', .3), (5.5, 'heart', .5), (7.9, 'whoosh', .25), (10.0, 'pop', .4), (12.0, 'whoosh', .25), (12.7, 'rattle', .3),
 (14.1, 'horn', .7), (15.3, 'horn', .5), (16.2, 'whoosh', .6), (17.6, 'whoosh', .5), (20.7, 'off', .5), (22.1, 'sting', .6), (22.4, 'wind', .3),
 (24.8, 'ting', .35), (26.2, 'heart', .45), (29.5, 'whoosh', .3), (29.9, 'ting', .5), (31.3, 'wind', .3), (32.6, 'whoosh', .55), (33.8, 'whoosh', .35), (33.85, 'ting', .3),
 (36.5, 'whoosh', .3), (37.0, 'pop', .35), (40.7, 'whoosh', .2), (42.1, 'heart', .4), (44.1, 'whoosh', .3), (44.3, 'pop', .35), (49.8, 'whoosh', .2), (50.2, 'heart', .45),
 (53.3, 'pop', .4), (53.5, 'sting', .6), (56.0, 'pop', .45), (56.05, 'ting', .5)]
make(58.674583, 'mystery', cues, stop=53.5)
