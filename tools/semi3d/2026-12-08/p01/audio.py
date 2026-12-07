import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
tt = lambda t: [(t, 'ting', .55), (t + 0.35, 'ting', .4)]   # "ting-tung" panggilan loket
cues = [(0.0, 'click', .6), (0.1, 'type', .35), (0.2, 'sting', .45), (3.7, 'pop', .45), (4.5, 'pop', .45), (5.25, 'pop', .5), (6.5, 'whoosh', .3), (10.0, 'whoosh', .3), (11.5, 'pop', .4),
 (12.85, 'whoosh', .3), (14.7, 'heart', .5), (16.2, 'whoosh', .25), (18.4, 'pop', .4), (19.9, 'whoosh', .25), (22.5, 'pop', .4), (23.6, 'whoosh', .25), (26.2, 'pop', .4),
 (27.6, 'creak', .3), (28.0, 'heart', .55), (29.4, 'heart', .55)] + tt(31.3) + [(32.5, 'pop', .4), (33.8, 'whoosh', .25), (37.2, 'whoosh', .25), (42.0, 'whoosh', .3), (43.3, 'click', .4)] + tt(45.7) + [
 (47.2, 'sting', .7), (47.2, 'heart', .7), (47.3, 'pop', .45), (49.5, 'heart', .55), (52.2, 'pop'), (52.25, 'ting', .5)]
make(54.55, 'mystery', cues, stop=47.2)
