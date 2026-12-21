import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Banjir tetes tebu: bubble on the honey drip, sting at "21 orang", whooshes on cuts, thud + rivet clicks on the burst, wind/whoosh on the wave, pops on cards
cues = [(0.1, 'bubble', .25), (1.6, 'bubble', .2), (2.7, 'whoosh', .3), (4.6, 'sting', .3), (6.8, 'whoosh', .3), (7.0, 'pop', .25), (8.4, 'pop', .25), (9.2, 'pop', .25), (9.3, 'ting', .25),
 (11.53, 'whoosh', .3), (12.7, 'wind', .2), (15.55, 'thud', .5), (15.6, 'sting', .3), (15.7, 'click', .3), (15.85, 'click', .3), (16.0, 'click', .25),
 (16.73, 'whoosh', .4), (17.0, 'wind', .35), (18.0, 'pop', .25), (18.7, 'ting', .25), (20.2, 'whoosh', .3), (20.3, 'pop', .25), (21.0, 'wind', .25),
 (22.57, 'whoosh', .3), (22.8, 'sting', .25), (24.93, 'whoosh', .3), (25.1, 'pop', .25), (27.4, 'pop', .2), (28.7, 'bubble', .25), (30.5, 'ting', .25), (32.3, 'pop', .25),
 (33.93, 'whoosh', .3), (34.2, 'wind', .2), (36.93, 'whoosh', .3), (37.1, 'pop', .25), (37.9, 'thud', .3), (39.8, 'pop', .3), (40.3, 'bubble', .2),
 (42.6, 'whoosh', .3), (42.8, 'bubble', .25), (44.8, 'ting', .3), (45.97, 'whoosh', .3), (46.1, 'pop', .3), (46.2, 'ting', .3)]
make(48.05, 'fact', cues)
