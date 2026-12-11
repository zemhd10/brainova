import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.6, 'pop', .4), (0.9, 'whoosh', .25), (1.0, 'ting', .35), (3.15, 'pop', .35), (5.6, 'ting', .3), (6.3, 'click', .4), (7.1, 'pop', .35), (8.9, 'ting', .4),
 (10.6, 'step', .3), (11.7, 'shutter', .5), (12.6, 'pop', .3), (14.0, 'whoosh', .2), (14.9, 'click', .45), (15.0, 'ting', .45), (16.1, 'whoosh', .2), (17.4, 'pop', .35),
 (18.6, 'heart', .35), (20.5, 'whoosh', .3), (20.6, 'ting', .3), (23.1, 'shutter', .5), (23.8, 'whoosh', .2), (24.5, 'click', .45), (24.6, 'ting', .45), (25.7, 'pop', .35),
 (26.8, 'wind', .25), (28.7, 'whoosh', .3), (31.4, 'type', .3), (32.8, 'heart', .45), (34.3, 'type', .3), (37.0, 'whoosh', .3), (37.7, 'buzz', .45), (39.0, 'pop', .35),
 (41.4, 'ting', .45), (42.3, 'sting', .55), (43.2, 'whoosh', .25), (44.6, 'heart', .5), (46.3, 'click', .45), (47.2, 'click', .45), (47.5, 'heart', .5), (48.6, 'pop', .4), (51.2, 'ting', .45), (51.25, 'pop', .4)]
make(52.87, 'mystery', cues, stop=42.3)
