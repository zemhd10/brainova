import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
cues = [(0.2, 'ting', .5), (3.2, 'whoosh', .4), (6.2, 'whoosh', .5), (7.0, 'sting', .5), (9.2, 'whoosh', .4)] + [(9.6 + i * 0.4, 'click', .4) for i in range(5)] + [
 (11.7, 'ting', .6), (13.8, 'whoosh', .4), (14.7, 'pop', .6), (17.3, 'pop', .6), (19.7, 'whoosh', .5)] + [(20.0 + i * 0.6, 'step', .5) for i in range(3)] + [
 (22.9, 'pop', .5), (24.7, 'whoosh', .4)] + [(24.8 + i * 0.5, 'step', .5) for i in range(4)] + [
 (27.1, 'bubble', .5), (28.2, 'bubble', .4), (30.1, 'heart', .5), (31.5, 'whoosh', .4), (33.0, 'sting', .6), (34.7, 'whoosh', .4), (36.7, 'ting', .5), (39.5, 'heart', .5),
 (45.0, 'whoosh', .3), (47.0, 'heart', .5), (50.2, 'thud', .6), (51.5, 'pop', .6), (53.9, 'whoosh', .4), (57.1, 'heart', .6), (59.5, 'whoosh', .4), (63.0, 'pop'), (63.05, 'ting', .5)]
make(65.43, 'mystery', cues, stop=53.91)
