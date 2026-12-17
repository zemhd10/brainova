import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# stomps on the hook + loop, whooshes on cuts, ting on reveals, thud on "makin parah"
cues = [(0.05, 'step', .3), (0.78, 'step', .3), (1.5, 'step', .3), (2.2, 'step', .3), (2.9, 'step', .3), (3.4, 'sting', .25),
 (5.0, 'whoosh', .3), (6.6, 'ting', .3), (8.2, 'whoosh', .25), (10.2, 'pop', .3), (11.2, 'whoosh', .3), (11.4, 'ting', .3),
 (13.3, 'pop', .25), (17.4, 'click', .25), (17.8, 'click', .25), (18.2, 'click', .25), (18.6, 'click', .25), (19.7, 'whoosh', .3),
 (21.5, 'pop', .25), (24.4, 'pop', .3), (25.3, 'ting', .3), (26.6, 'whoosh', .3), (27.1, 'sting', .3), (28.0, 'pop', .3),
 (29.5, 'knock', .3), (30.9, 'ting', .25), (32.3, 'bubble', .3), (34.7, 'whoosh', .3), (35.6, 'thud', .4), (39.9, 'whoosh', .3),
 (42.3, 'pop', .3), (43.2, 'ting', .35), (46.0, 'whoosh', .3), (46.3, 'step', .3), (47.0, 'step', .3), (47.7, 'step', .3), (48.5, 'pop', .3), (48.9, 'pop', .3), (49.8, 'ting', .3)]
make(50.67, 'fact', cues)
