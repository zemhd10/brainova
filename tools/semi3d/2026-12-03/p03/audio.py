import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.1, 'sting', .5), (0.15, 'pop', .5), (1.4, 'heart', .5), (2.95, 'whoosh', .3), (3.05, 'pop', .4), (5.7, 'whoosh', .4), (6.85, 'pop', .5), (9.3, 'laugh', .4), (11.7, 'whoosh', .3), (12.3, 'pop', .5), (12.5, 'heart', .5),
 (14.6, 'whoosh', .4), (14.85, 'pop', .4), (18.5, 'whoosh', .3), (21.6, 'pop', .5), (23.7, 'whoosh', .3), (24.7, 'pop', .4), (26.9, 'whoosh', .4), (29.3, 'pop', .5), (29.35, 'sting', .5),
 (31.5, 'whoosh', .3), (31.6, 'knock', .7), (35.0, 'creak', .4), (36.4, 'whoosh', .3), (36.9, 'pop', .5), (38.75, 'whoosh', .4), (38.9, 'pop', .4), (40.2, 'click', .7), (41.8, 'whoosh', .3), (43.0, 'pop', .5),
 (45.0, 'whoosh', .3), (46.5, 'scrape' if False else 'creak', .3), (47.5, 'pop', .4), (48.9, 'buzz', .5), (49.0, 'pop', .5), (50.2, 'buzz', .4), (51.5, 'buzz', .4), (52.3, 'sting', .6), (53.8, 'heart', .6), (53.9, 'pop', .5),
 (56.0, 'heart', .5), (57.8, 'pop'), (57.85, 'ting', .5)]
make(59.96, 'mystery', cues, stop=52.25)
