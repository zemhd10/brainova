import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'heart', .4), (5.3, 'whoosh', .25), (8.0, 'whoosh', .2), (9.4, 'click', .45), (10.0, 'buzz', .45), (11.3, 'buzz', .35), (13.0, 'whoosh', .2), (15.3, 'heart', .4),
 (17.0, 'whoosh', .2), (20.5, 'ting', .45), (23.2, 'bubble', .35), (24.7, 'ting', .35), (26.1, 'heart', .4), (27.3, 'whoosh', .25), (31.8, 'ting', .5), (34.6, 'sting', .55),
 (37.4, 'step', .3), (37.9, 'step', .3), (38.4, 'step', .3), (42.0, 'whoosh', .2), (43.8, 'thud', .35), (45.3, 'heart', .45), (48.4, 'whoosh', .3), (52.3, 'ting', .45), (52.35, 'pop', .4)]
make(54.37, 'mystery', cues, stop=34.6)
