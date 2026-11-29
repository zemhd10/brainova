import sys; sys.path.insert(0, '../engine'); from sfxlib import make
cues = [(0.0, 'wind', .5), (0.4, 'ting', .4), (4.0, 'bubble'), (4.4, 'ting', .5), (6.11, 'whoosh', .4), (7.0, 'shutter'), (8.3, 'whoosh', .4), (8.6, 'pop'),
 (10.04, 'whoosh', .4), (12.7, 'thud', .5), (14.4, 'whoosh', .3), (15.2, 'pop', .7), (16.38, 'wind', .6), (18.81, 'whoosh', .4), (19.2, 'bubble'), (21.52, 'whoosh', .4), (22.0, 'bubble'),
 (24.61, 'ting', .5), (27.94, 'whoosh', .4), (29.0, 'pop', .6), (31.31, 'heart', .5), (33.8, 'bubble'), (36.44, 'sting'), (38.7, 'pop'), (39.5, 'whoosh', .3), (41.6, 'thud', .4),
 (43.25, 'pop'), (43.3, 'waves', .5), (44.0, 'gull', .4), (45.5, 'gull', .4), (47.74, 'wind', .5), (50.0, 'pop', .6)]
make(52.26, 'fact', cues, stop=36.44)
