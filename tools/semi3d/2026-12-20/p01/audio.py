import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Ilusi bulan: ting on the hook moon, shutters on the two photos, sting on "lebarnya sama", pops on cards, whooshes on cuts
cues = [(0.1, 'ting', .3), (3.45, 'pop', .2), (6.23, 'whoosh', .3), (6.4, 'pop', .25), (8.57, 'whoosh', .25), (8.8, 'pop', .25),
 (10.6, 'shutter', .4), (10.65, 'pop', .2), (11.4, 'whoosh', .2), (12.4, 'shutter', .4), (12.45, 'pop', .2), (14.2, 'whoosh', .3), (14.7, 'ting', .25), (15.3, 'sting', .3), (15.35, 'pop', .25),
 (16.83, 'whoosh', .3), (17.4, 'bubble', .2), (19.45, 'ting', .35), (23.65, 'pop', .3), (26.57, 'whoosh', .3), (26.7, 'pop', .25), (29.07, 'pop', .25), (29.2, 'ting', .25),
 (32.4, 'whoosh', .3), (32.5, 'pop', .25), (34.85, 'thud', .35), (36.97, 'whoosh', .2), (37.5, 'bubble', .25), (38.3, 'pop', .25), (40.57, 'whoosh', .3), (40.7, 'pop', .25),
 (41.7, 'pop', .2), (43.0, 'whoosh', .25), (45.2, 'whoosh', .3), (45.6, 'ting', .3), (48.2, 'whoosh', .3), (48.3, 'ting', .3), (49.0, 'pop', .3)]
make(50.444, 'fact', cues)
