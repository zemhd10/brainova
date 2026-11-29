import sys; sys.path.insert(0, '../engine'); from sfxlib import make
cues = [(0.0, 'waves', .8), (3.8, 'waves', .7), (4.27, 'whoosh', .5), (5.0, 'ting', .5), (6.93, 'whoosh', .4), (8.38, 'gull', .6), (8.5, 'pop', .6), (9.2, 'gull', .5), (11.5, 'whoosh', .5), (12.3, 'pop'),
 (14.69, 'whoosh', .3), (15.6, 'pop', .6), (17.06, 'pop', .6), (18.06, 'pop', .6)] + [(19.81 + i * 0.066, 'pop', .25) for i in range(7)] + [
 (21.25, 'heart', .6), (22.84, 'creak', .6), (24.89, 'whoosh', .4), (25.7, 'thud', .6), (29.31, 'whoosh', .3), (30.6, 'pop', .6), (32.32, 'ting', .6), (33.72, 'whoosh', .3),
 (36.25, 'thud'), (37.93, 'whoosh', .4), (41.87, 'wind', .6), (41.87, 'sting'), (45.7, 'splash', .6), (46.5, 'waves', .7), (47.82, 'wind', .6), (50.39, 'waves', .5), (51.7, 'pop', .6)]
make(54.58, 'sea', cues, stop=41.87)
