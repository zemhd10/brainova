import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Berat awan: wind on the rooftop, ting when the scale jumps, pops on cards, whooshes on cuts, rain at "Itulah hujan"
cues = [(0.05, 'wind', .2), (2.2, 'sting', .25), (2.3, 'ting', .3), (4.77, 'whoosh', .3), (6.3, 'pop', .25), (9.53, 'whoosh', .3), (9.7, 'pop', .25), (15.2, 'pop', .25), (15.3, 'ting', .25),
 (16.97, 'whoosh', .3), (18.17, 'whoosh', .35), (18.7, 'pop', .2), (21.0, 'ting', .3), (23.43, 'whoosh', .3), (23.6, 'pop', .25), (25.4, 'ting', .3), (26.3, 'pop', .2),
 (28.47, 'whoosh', .3), (29.0, 'pop', .25), (30.8, 'whoosh', .3), (31.0, 'pop', .25), (33.3, 'ting', .25), (36.03, 'whoosh', .3), (36.2, 'pop', .25), (39.5, 'pop', .25), (39.6, 'wind', .2),
 (41.83, 'whoosh', .3), (42.0, 'pop', .25), (43.3, 'bubble', .25), (46.0, 'whoosh', .3), (46.2, 'pop', .25), (47.5, 'bubble', .3), (48.6, 'bubble', .25), (49.0, 'whoosh', .3), (49.05, 'splash', .4),
 (51.13, 'whoosh', .3), (51.3, 'pop', .25), (53.7, 'pop', .3), (53.75, 'ting', .3)]
make(54.6, 'fact', cues)
