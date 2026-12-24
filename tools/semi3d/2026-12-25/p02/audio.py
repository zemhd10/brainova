import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Danau Kakaban: water bed in lake shots, bubbles, startle splash, map pops, uplift thuds, rain, jelly pops, predator bounces, logo
waves = lambda a, b, g=.16: [(a + i * 3.6, 'waves', g) for i in range(max(1, int((b - a) / 3.6)))]
cues = [*waves(0.0, 6.2), (0.3, 'bubble', .15), (2.2, 'bubble', .12), (3.6, 'bubble', .15), (4.05, 'splash', .2), (4.1, 'pop', .15),
 (6.17, 'whoosh', .3), (6.55, 'pop', .2), (7.45, 'pop', .25), (7.6, 'ting', .2),
 (10.73, 'whoosh', .3), (10.9, 'pop', .2), (13.8, 'thud', .25), (14.3, 'whoosh', .2), (15.1, 'thud', .2), (16.0, 'thud', .2), (17.4, 'click', .2), (17.75, 'ting', .2),
 (18.53, 'whoosh', .3), *waves(18.6, 24.2, .12), (18.8, 'rain', .18), (20.6, 'ting', .2), (21.53, 'whoosh', .2), (21.75, 'pop', .2), (22.2, 'pop', .2), (22.65, 'pop', .2), (23.1, 'pop', .2),
 (24.27, 'whoosh', .3), (25.3, 'thud', .15), (25.7, 'thud', .15), (26.1, 'thud', .15),
 (27.27, 'whoosh', .3), *waves(27.3, 31.0, .14), (28.4, 'bubble', .15), (29.6, 'bubble', .12), (30.5, 'ting', .2),
 (31.03, 'whoosh', .3), *waves(31.1, 36.3, .1), (33.1, 'click', .2),
 (36.33, 'whoosh', .3), *waves(36.4, 38.6, .14), (37.07, 'pop', .25), (37.3, 'ting', .2)]
make(38.65, 'sea', cues)
