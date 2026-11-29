import sys; sys.path.insert(0, '../engine'); from sfxlib import make
cues = [(0.2, 'pop'), (3.2, 'ting', .5), (5.12, 'whoosh', .6), (5.6, 'heart', .6), (8.35, 'whoosh', .7)] + [(8.5 + i * 0.32, 'step', .6) for i in range(5)] + [
 (9.88, 'whoosh', .4), (13.09, 'whoosh', .3), (16.6, 'rattle'), (17.1, 'rattle'), (18.45, 'ting', .4), (20.0, 'heart', .6), (22.8, 'type'), (23.9, 'pop'),
 (25.85, 'pop'), (28.8, 'whoosh', .4), (30.4, 'pop'), (31.0, 'heart', .6), (36.5, 'whoosh', .4), (37.8, 'thud', .5), (39.36, 'creak', .5), (42.1, 'step', .5), (42.5, 'step', .5),
 (44.7, 'whoosh', .3), (50.22, 'heart', .5), (51.75, 'creak', .5), (54.72, 'sting'), (58.1, 'pop', .6), (58.6, 'heart', .6)]
make(62.28, 'mystery', cues, stop=54.72)
