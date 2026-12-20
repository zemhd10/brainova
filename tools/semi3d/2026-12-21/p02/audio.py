import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Kelimutu: ting on the hook note, bubbles on colour changes, wind on the summit, whoosh on the crane, pops on cards, sting on "belum diketahui pasti"
cues = [(0.1, 'ting', .3), (2.3, 'bubble', .25), (3.0, 'bubble', .25), (4.17, 'pop', .2), (6.9, 'whoosh', .3), (7.0, 'wind', .2), (7.4, 'pop', .25), (10.0, 'pop', .3), (10.1, 'ting', .2),
 (11.0, 'whoosh', .35), (12.6, 'wind', .2), (15.3, 'whoosh', .3), (15.35, 'sting', .2), (18.0, 'whoosh', .3), (18.1, 'pop', .25), (19.0, 'bubble', .25), (19.7, 'ting', .25),
 (20.8, 'whoosh', .3), (20.9, 'pop', .2), (23.27, 'ting', .3), (24.5, 'pop', .3), (24.6, 'bubble', .25), (26.77, 'pop', .3), (26.9, 'bubble', .25), (28.5, 'bubble', .2),
 (30.1, 'whoosh', .3), (30.2, 'pop', .25), (32.47, 'thud', .35), (32.5, 'sting', .3), (34.27, 'pop', .3), (34.9, 'pop', .3), (36.0, 'pop', .3), (36.1, 'bubble', .25),
 (37.8, 'whoosh', .3), (37.9, 'wind', .2), (38.5, 'bubble', .2), (39.8, 'bubble', .2), (40.73, 'whoosh', .3), (40.8, 'ting', .3), (41.1, 'pop', .25)]
make(43.19, 'fact', cues)
