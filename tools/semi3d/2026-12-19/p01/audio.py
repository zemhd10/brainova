import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# phone buzz on the hook + loop, whooshes on cuts, pops on cards, ting on reveals
cues = [(0.05, 'buzz', .35), (0.95, 'buzz', .3), (1.55, 'whoosh', .25), (2.4, 'pop', .25), (2.5, 'ting', .25), (4.57, 'whoosh', .3), (4.7, 'pop', .25), (6.1, 'ting', .3),
 (7.33, 'whoosh', .25), (8.1, 'sting', .3), (9.83, 'whoosh', .3), (10.0, 'pop', .25), (12.55, 'ting', .3), (14.27, 'whoosh', .3), (14.95, 'pop', .2), (15.95, 'pop', .2), (16.95, 'pop', .2), (17.95, 'pop', .2),
 (16.65, 'pop', .25), (18.7, 'ting', .35), (20.03, 'whoosh', .3), (20.2, 'pop', .25), (22.0, 'buzz', .2), (23.0, 'ting', .3), (24.37, 'whoosh', .3), (25.0, 'bubble', .25), (27.47, 'whoosh', .3),
 (28.5, 'click', .25), (30.4, 'ting', .35), (32.1, 'whoosh', .3), (33.4, 'ting', .3), (35.8, 'whoosh', .3), (38.95, 'click', .35), (39.05, 'pop', .25), (40.8, 'whoosh', .3), (41.5, 'thud', .35),
 (43.13, 'whoosh', .3), (45.33, 'whoosh', .25), (45.4, 'buzz', .3), (45.6, 'ting', .3), (46.25, 'buzz', .25)]
make(46.97, 'fact', cues)
