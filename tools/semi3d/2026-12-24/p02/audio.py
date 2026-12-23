import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Manuskrip Voynich: torch click, page shimmer tings, whooshes on cuts, pins on the board, chest creak, card pops, microscope click, stamp, headline pops + cross-out scratches
cues = [(0.1, 'click', .2), (3.33, 'whoosh', .25), (3.45, 'pop', .2), (6.7, 'ting', .2), (7.4, 'ting', .15), (8.73, 'whoosh', .25), (9.0, 'bubble', .2), (10.6, 'pop', .25), (11.2, 'ting', .2),
 (13.0, 'whoosh', .3), (14.9, 'thud', .25), (15.3, 'ting', .2), (16.67, 'whoosh', .3), (17.0, 'step', .15), (19.1, 'creak', .25), (20.3, 'thud', .15),
 (22.1, 'whoosh', .3), (22.4, 'pop', .25), (25.07, 'pop', .25), (27.87, 'pop', .25), (29.0, 'bubble', .2), (30.8, 'whoosh', .3), (31.0, 'pop', .2), (32.0, 'click', .2), (33.2, 'ting', .25),
 (35.23, 'whoosh', .3), (35.4, 'pop', .25), (36.5, 'type', .15), (38.15, 'thud', .3), (38.3, 'sting', .25), (39.47, 'whoosh', .3), (39.7, 'pop', .22), (40.5, 'pop', .22), (41.2, 'pop', .22), (41.9, 'pop', .22),
 (43.5, 'click', .2), (44.0, 'click', .2), (44.5, 'click', .2), (45.0, 'click', .2), (46.07, 'whoosh', .3), (46.4, 'ting', .2), (49.27, 'whoosh', .3), (50.0, 'pop', .25), (52.5, 'pop', .25), (53.33, 'ting', .3)]
make(54.52, 'mystery', cues)
