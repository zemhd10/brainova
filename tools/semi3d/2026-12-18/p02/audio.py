import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'ting', .3), (1.1, 'click', .25), (2.8, 'pop', .3), (3.9, 'sting', .2), (6.0, 'whoosh', .3), (7.8, 'ting', .25), (8.5, 'ting', .25), (9.2, 'ting', .25),
 (10.6, 'ting', .3), (12.0, 'whoosh', .35), (13.1, 'sting', .3), (15.4, 'whoosh', .3), (17.1, 'pop', .3), (20.0, 'whoosh', .3), (21.9, 'pop', .3), (23.8, 'ting', .35),
 (26.5, 'whoosh', .3), (27.5, 'bubble', .25), (29.0, 'pop', .25), (30.2, 'whoosh', .3), (32.4, 'bubble', .25), (35.5, 'pop', .25), (37.2, 'whoosh', .3),
 (37.6, 'sting', .3), (38.9, 'pop', .3), (42.8, 'ting', .35), (44.4, 'whoosh', .3), (45.2, 'off', .3), (48.3, 'ting', .3), (49.0, 'pop', .3)]
make(51.19, 'fact', cues)
