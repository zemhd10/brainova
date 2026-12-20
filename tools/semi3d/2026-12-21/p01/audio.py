import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Wajah kamera depan: shutter on the hook, pops on cards, whooshes on cuts, ting on reveals, sting on the twist line
cues = [(0.05, 'shutter', .35), (3.1, 'sting', .25), (3.33, 'whoosh', .3), (3.4, 'pop', .2), (5.73, 'whoosh', .3), (7.75, 'pop', .2), (10.6, 'pop', .3), (10.87, 'pop', .3), (10.9, 'ting', .25),
 (12.6, 'whoosh', .3), (12.7, 'pop', .25), (14.6, 'pop', .2), (16.6, 'pop', .25), (17.4, 'pop', .2), (19.2, 'pop', .25), (21.0, 'ting', .3), (23.73, 'pop', .25), (24.1, 'ting', .25),
 (25.9, 'whoosh', .3), (26.0, 'pop', .25), (28.8, 'whoosh', .2), (28.9, 'pop', .25), (30.2, 'pop', .25), (31.0, 'ting', .3),
 (32.97, 'whoosh', .3), (33.07, 'pop', .25), (35.03, 'pop', .3), (35.1, 'ting', .2), (38.9, 'pop', .3), (39.0, 'ting', .25),
 (41.67, 'whoosh', .3), (41.8, 'sting', .3), (44.0, 'bubble', .25), (44.6, 'pop', .2), (46.33, 'whoosh', .3), (46.4, 'shutter', .35), (49.27, 'pop', .3), (49.3, 'ting', .3)]
make(50.0, 'fact', cues)
