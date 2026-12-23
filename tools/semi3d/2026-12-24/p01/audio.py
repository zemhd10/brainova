import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Petir di tempat yang sama: rain bed at the house, thunder after each flash, whooshes on cuts, stamp sting, counter clicks, streamers buzz, calendar clicks
rain = lambda a, b: [(a + i * 3.8, 'rain', .2) for i in range(int((b - a) / 3.8) + 1)]
clicks = lambda a, b, dt=0.2, g=.15: [(a + i * dt, 'click', g) for i in range(int((b - a) / dt) + 1)]
cues = [*rain(0.0, 9.0), (1.55, 'thunder', .3), (9.07, 'whoosh', .25), (11.75, 'sting', .3), (12.2, 'whoosh', .3), (12.4, 'pop', .25), (14.0, 'pop', .25), (15.4, 'ting', .2),
 (18.47, 'whoosh', .3), (20.0, 'thunder', .3), (21.73, 'thud', .2), (22.53, 'thud', .2), (23.33, 'thud', .2), (24.13, 'thunder', .22), *clicks(21.7, 23.9), (23.65, 'pop', .25),
 (24.93, 'whoosh', .3), (26.07, 'whoosh', .25), (26.2, 'pop', .25), (28.4, 'buzz', .12), (30.75, 'ting', .25), (32.2, 'ting', .2),
 (35.6, 'whoosh', .3), (36.33, 'thud', .2), (37.07, 'thunder', .22), (37.8, 'pop', .25), (38.0, 'thud', .18), (38.8, 'thud', .18), (39.6, 'thud', .18), (40.4, 'thud', .18),
 (40.87, 'whoosh', .3), *rain(40.9, 47.0), (42.1, 'step', .2), (42.6, 'step', .2), (43.35, 'click', .2), (45.53, 'whoosh', .25), (46.2, 'thunder', .25), (46.35, 'ting', .3)]
make(48.07, 'fact', cues)
