import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'splash', .5), (0.3, 'pop', .6), (2.2, 'bubble', .6), (3.3, 'pop', .7), (4.2, 'whoosh', .4), (4.4, 'ting', .6), (6.2, 'whoosh', .4), (7.7, 'bubble', .5), (9.8, 'pop', .7),
 (11.3, 'whoosh', .4), (12.7, 'heart', .4), (15.2, 'pop', .5), (17.0, 'whoosh', .4), (18.2, 'pop', .6), (21.1, 'whoosh', .3), (22.0, 'pop', .6), (24.4, 'whoosh', .4), (24.7, 'pop', .6),
 (26.7, 'whoosh', .4), (27.0, 'ting', .5)] + [(28.7 + i * 0.6, 'click', .4) for i in range(5)] + [(33.0, 'ting', .7), (34.8, 'whoosh', .3), (35.9, 'pop', .5),
 (37.2, 'splash', .4), (37.5, 'pop', .6), (40.3, 'pop', .6), (41.8, 'whoosh', .4), (45.4, 'pop'), (45.45, 'ting', .5)]
make(46.20, 'fact', cues)
