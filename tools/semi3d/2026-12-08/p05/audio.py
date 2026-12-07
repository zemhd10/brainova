import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
amb = [(t, 'bubble', .25) for t in range(0, 48, 4)]
sweep = [(0.3 + i * 0.75, 'sine', .0) for i in range(0)]
cues = amb + [(0.0, 'sting', .4), (0.1, 'whoosh', .35), (7.1, 'pop', .4), (9.2, 'whoosh', .35), (9.3, 'ting', .5), (11.0, 'whoosh', .3), (11.5, 'pop', .45), (13.3, 'buzz', .35), (14.2, 'click', .4), (15.7, 'pop', .45),
 (17.0, 'whoosh', .25)] + [(17.2 + i * 0.75, 'pop', .3) for i in range(6)] + [(22.7, 'whoosh', .3), (23.4, 'pop', .45), (25.3, 'ting', .4), (25.7, 'ting', .4), (27.0, 'whoosh', .35), (28.0, 'pop', .45), (29.9, 'ting', .45),
 (34.2, 'whoosh', .35), (35.3, 'thud', .5), (36.7, 'sting', .55), (36.8, 'pop', .45), (38.3, 'whoosh', .3), (39.2, 'pop', .4), (41.3, 'whoosh', .3), (41.5, 'pop', .45), (44.4, 'whoosh', .4), (46.2, 'pop'), (46.25, 'ting', .5)]
make(48.42, 'fact', cues, stop=None)
