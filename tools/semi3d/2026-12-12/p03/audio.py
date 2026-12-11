import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.0, 'pop', .35), (0.6, 'whoosh', .25), (0.75, 'thud', .35), (2.4, 'pop', .3), (4.9, 'whoosh', .25), (6.6, 'pop', .35), (6.9, 'ting', .35),
 (8.45, 'bubble', .35), (10.3, 'pop', .3), (11.7, 'pop', .3), (12.65, 'whoosh', .25), (12.7, 'bubble', .3), (14.0, 'ting', .35), (15.4, 'pop', .3), (17.15, 'ting', .45),
 (18.6, 'whoosh', .25), (21.6, 'pop', .3), (22.8, 'whoosh', .25), (25.0, 'ting', .35), (27.9, 'whoosh', .25), (29.5, 'ting', .4), (31.4, 'whoosh', .3), (34.3, 'pop', .35),
 (37.8, 'pop', .4), (39.0, 'ting', .35), (40.9, 'ting', .45), (40.95, 'pop', .4)]
make(41.60, 'fact', cues)
