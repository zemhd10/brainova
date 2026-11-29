import sys; sys.path.insert(0, '../engine'); from sfxlib import make
cues = [(0.3, 'heart', .5), (4.09, 'whoosh', .4), (4.6, 'creak', .4)] + [(7.4 + i * 0.5, 'step', .5) for i in range(4)] + [
 (9.13, 'buzz'), (10.72, 'whoosh', .3), (13.1, 'pop'), (18.35, 'buzz', .7), (19.9, 'pop'), (20.6, 'heart', .5), (22.69, 'whoosh', .5), (24.65, 'whoosh', .3),
 (27.6, 'off'), (28.9, 'heart', .7), (30.2, 'heart', .6), (31.4, 'click', .6), (33.05, 'click'), (34.45, 'creak', .9), (36.39, 'whoosh', .4), (37.5, 'ting', .4),
 (39.3, 'whoosh', .3), (41.9, 'ting', .4), (43.14, 'sting'), (46.4, 'whoosh', .3), (52.4, 'type'), (53.6, 'type'), (54.98, 'pop'), (55.9, 'ting', .7), (58.05, 'whoosh', .4), (61.1, 'pop', .6)]
make(65.45, 'mystery', cues, stop=43.14)
