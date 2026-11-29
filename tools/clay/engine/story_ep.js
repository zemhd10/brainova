// Generic story for director-driven Kampungeri episodes: copy to the project as story.js, write episode.js, generate cues.js.
import { makeDirector } from './director.js';
import { EP } from './episode.js';
import { CUE, TOTAL } from './cues.js';
const D = makeDirector(EP, CUE, TOTAL);
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt, update3d, debug } = D;
export const INK = 0;
export { TOTAL };
