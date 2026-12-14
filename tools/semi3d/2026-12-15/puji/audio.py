import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Uji Semmelweis: cue (detik, nama, gain) mengikuti T[] di story.js
cues = [(0.05, 'ting', .3), (2.85, 'whoosh', .25), (3.2, 'pop', .3), (4.6, 'whoosh', .2), (5.9, 'pop', .25), (7.15, 'sting', .3),
 (8.0, 'whoosh', .25), (8.1, 'click', .25), (9.5, 'wind', .2), (9.6, 'pop', .3), (12.1, 'whoosh', .25), (13.8, 'pop', .3), (16.3, 'pop', .3),
 (18.2, 'whoosh', .25), (21.85, 'whoosh', .25), (23.9, 'sting', .3), (26.05, 'whoosh', .2), (26.5, 'click', .25), (27.3, 'ting', .3),
 (28.2, 'ting', .4), (29.4, 'whoosh', .25), (30.0, 'step', .25), (31.0, 'step', .25), (33.1, 'thud', .3), (34.8, 'whoosh', .25), (35.3, 'splash', .25),
 (37.0, 'whoosh', .2), (39.2, 'ting', .3), (39.8, 'whoosh', .25), (41.4, 'thud', .3), (42.4, 'whoosh', .2), (44.2, 'laugh', .18),
 (45.25, 'whoosh', .25), (45.9, 'splash', .2), (48.3, 'whoosh', .2), (48.5, 'pop', .3), (51.1, 'ting', .3)]
make(52.62, 'mystery', cues)
