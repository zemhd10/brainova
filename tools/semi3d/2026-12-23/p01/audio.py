import sys; sys.path.insert(0, '../../engine'); from sfxlib import make
# Lupa setelah lewat pintu: step into the doorway, ting on the glowing frame, pops on cards, whooshes on cuts, footsteps of the avatar, page flip
steps = lambda a, b, dt=0.3: [(a + i * dt, 'step', .18) for i in range(int((b - a) / dt) + 1)]
cues = [(0.05, 'step', .2), (6.7, 'ting', .3), (8.73, 'whoosh', .3), (9.1, 'pop', .25), (10.27, 'whoosh', .3), (10.6, 'pop', .25), (11.73, 'pop', .25), (14.0, 'pop', .25),
 (15.73, 'whoosh', .3), (16.27, 'click', .25), *steps(16.5, 18.2), (18.4, 'thud', .2), (18.93, 'whoosh', .3), (19.05, 'pop', .25), (19.6, 'ting', .25), (20.6, 'ting', .25), (21.95, 'pop', .2), (23.35, 'pop', .2),
 (25.07, 'whoosh', .3), (26.3, 'bubble', .25), (26.63, 'sting', .3), (28.2, 'click', .25), (29.4, 'buzz', .2), (30.6, 'whoosh', .3), (31.0, 'creak', .2), (33.83, 'whoosh', .3), (35.3, 'pop', .25),
 (38.07, 'whoosh', .3), *steps(38.4, 40.2, 0.33), (40.5, 'whoosh', .2), (41.7, 'ting', .15), (44.5, 'whoosh', .3), (46.5, 'click', .25), (47.6, 'whoosh', .3), (48.1, 'pop', .25), (49.0, 'pop', .25), (50.2, 'ting', .3)]
make(51.34, 'fact', cues)
