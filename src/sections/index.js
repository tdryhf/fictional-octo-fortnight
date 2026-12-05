// Running order. Owned by the integrator. Each import points at a section's own folder.
import Title from './title/index.js';
import Film from './film/index.js';
import Prayer from './prayer/index.js';
import Thought from './totd/index.js';
import Roleplay from './roleplay/index.js';
import Band from './band/index.js';
import Dance from './dance/index.js';
import Thanks from './thanks/index.js';
import Anthem from './anthem/index.js';

export const SECTIONS = [Title, Film, Prayer, Thought, Roleplay, Band, Dance, Thanks, Anthem];
