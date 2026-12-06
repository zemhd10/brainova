import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cr = [(t, 'cricket', .25) for t in range(0, 60, 2)]
kent = [((960 + 16 * k) / 30, 'kent', .8) for k in range(6)]
cues = cr + kent + [(0.0, 'click', .7), (0.05, 'sting', .5), (1.6, 'whoosh', .3), (5.3, 'whoosh', .4)] + [(5.5 + i * 0.73, 'step', .35) for i in range(8)] + [
 (12.0, 'whoosh', .3), (12.9, 'pop', .4), (15.2, 'whoosh', .3), (16.0, 'creak', .25), (19.3, 'whoosh', .3), (19.4, 'pop', .4), (25.0, 'ting', .3), (27.7, 'whoosh', .3),
 (30.8, 'pop', .4), (35.3, 'whoosh', .3), (38.1, 'heart', .6), (38.2, 'pop', .4), (42.4, 'heart', .6), (43.6, 'pop', .4), (45.4, 'whoosh', .3), (45.5, 'sting', .5),
 (46.9, 'wind', .35), (47.4, 'pop', .4), (49.2, 'pop', .5), (50.7, 'heart', .7), (51.0, 'sting', .7), (52.1, 'pop', .4), (54.4, 'heart', .6), (54.6, 'pop', .4), (58.2, 'pop'), (58.25, 'ting', .5)]
make(60.47, 'mystery', cues, stop=50.7)
