import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.0, 'waves', .15), (0.1, 'sting', .4)] + [(0.5 + i * 2.6, 'bubble', .3) for i in range(3)] + [(4.1, 'pop', .5), (7.4, 'whoosh', .4), (7.5, 'pop', .6), (10.0, 'whoosh', .3), (10.2, 'pop', .3), (11.0, 'pop', .3), (11.6, 'pop', .3),
 (13.3, 'whoosh', .4), (13.6, 'buzz', .3), (13.7, 'pop', .5), (16.0, 'pop', .5), (18.3, 'ting', .5), (20.5, 'whoosh', .4), (21.3, 'pop', .5), (23.3, 'pop', .5), (25.6, 'whoosh', .4), (25.75, 'pop', .4), (28.9, 'pop', .6),
 (30.8, 'whoosh', .3), (30.9, 'pop', .4), (34.6, 'whoosh', .4), (34.7, 'pop', .4), (37.1, 'pop', .6), (38.0, 'pop', .4), (40.0, 'whoosh', .3), (40.1, 'pop', .5), (41.8, 'pop', .5),
 (43.8, 'whoosh', .5), (45.3, 'pop', .5), (45.4, 'sting', .5)] + [(44.5 + i * 2.6, 'bubble', .25) for i in range(3)] + [(48.3, 'whoosh', .4), (48.4, 'pop', .5), (53.05, 'pop'), (53.1, 'ting', .5)]
make(54.19, 'sea', cues, stop=43.7)
