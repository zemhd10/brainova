import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Dentuman Krakatau: sea ambience + distant booms on the island, sting on "Indonesia", eruption thuds, ship creak, soft waves on the quiet shore, needle clicks, whooshes per lap
cues = [(0.05, 'waves', .22), (3.1, 'thud', .35), (5.2, 'thud', .3), (6.0, 'whoosh', .3), (6.3, 'pop', .25), (7.67, 'sting', .3), (9.2, 'ting', .25), (11.73, 'whoosh', .3), (13.4, 'pop', .25),
 (17.93, 'whoosh', .3), (19.73, 'thud', .45), (20.05, 'thud', .35), (21.07, 'whoosh', .3), (21.2, 'waves', .22), (21.6, 'creak', .2), (24.27, 'whoosh', .3), (24.45, 'pop', .25), (26.3, 'creak', .15),
 (29.0, 'whoosh', .2), (29.2, 'waves', .25), (32.4, 'whoosh', .3), (34.2, 'pop', .25), (36.1, 'ting', .2), (36.8, 'click', .15), (37.6, 'click', .15), (38.4, 'click', .15), (39.4, 'ting', .2),
 (40.93, 'whoosh', .3), (41.05, 'pop', .25), (41.6, 'whoosh', .18), (42.2, 'whoosh', .18), (42.8, 'whoosh', .18), (43.7, 'ting', .25), (44.83, 'whoosh', .3), (45.0, 'waves', .22), (45.2, 'ting', .3)]
make(46.9, 'fact', cues)
