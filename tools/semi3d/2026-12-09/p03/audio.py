import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
rn = [(t, 'wind', .22) for t in (0.0, 6.5, 21.0, 24.7, 31.0, 48.0, 51.2)] + [(t, 'splash', .25) for t in (0.3, 7.0, 24.9, 31.2, 48.2)]
cues = rn + [(2.2, 'pop', .4), (3.5, 'whoosh', .3), (5.5, 'pop', .4), (6.7, 'whoosh', .3), (9.0, 'ting', .5), (10.2, 'shutter', .45), (11.5, 'pop', .4), (14.7, 'pop', .35),
 (15.7, 'whoosh', .3), (16.9, 'pop', .4), (18.7, 'pop', .4), (20.7, 'whoosh', .4), (21.7, 'splash', .7), (22.4, 'bubble', .6), (23.2, 'bubble', .5),
 (24.7, 'whoosh', .3), (28.3, 'pop', .5), (30.9, 'whoosh', .3), (31.8, 'pop', .4), (33.7, 'shutter', .4), (34.9, 'pop', .4), (37.0, 'step', .3), (37.6, 'step', .3),
 (38.3, 'pop', .4), (39.6, 'whoosh', .3), (40.5, 'click', .3), (41.1, 'click', .3), (41.7, 'click', .3), (43.5, 'whoosh', .4), (43.9, 'pop', .4), (46.7, 'pop', .4),
 (48.2, 'pop', .45), (50.0, 'whoosh', .25), (51.4, 'pop', .45), (51.45, 'ting', .5)]
make(53.647083, 'fact', cues)
