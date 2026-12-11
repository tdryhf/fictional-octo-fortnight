// Running order (updated Dec 2026): skit 1 -> its backdrops -> band -> skit 2 -> its backdrops -> thank you (no dance: removed 11 Dec at Deepti's request).
// A backdrop slide with no pictures listed in content.js is skipped automatically.
import Title from './title/index.js';
import Film from './film/index.js';
import Prayer from './prayer/index.js';
import Thought from './thought/hall.js';          // 3D hall (the old press version stays in thought/index.js)
import { makeSkit } from './skit/index.js';
import { makeBackdrop } from './backdrop/index.js';
import Skit2 from './skit2/index.js';     // Skit 2 has its own slide (rule cards flipping to new roles)
import Band from './band/index.js';
import Thanks from './thanks/index.js';
import Anthem from './anthem/index.js';

export const SECTIONS = [
  Title, Film, Prayer, Thought,
  makeSkit(0), makeBackdrop('skit1', 'Skit 1 backdrops'),
  Band,
  Skit2, makeBackdrop('skit2', 'Skit 2 backdrops'),
  Thanks, Anthem,
];
