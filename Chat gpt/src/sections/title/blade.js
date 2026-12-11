// The light blade's x (screen uv, 0 = left) in the shadow-play loop, measured per frame.
// Sweep 1 runs right to left over frames 44-136; sweep 2 is its mirror, left to right, over frames 224-316.
export const BLADE_SWEEP = [0.9968, 0.9939, 0.9907, 0.9872, 0.9834, 0.9794, 0.9752, 0.9706, 0.9656, 0.9601, 0.9543, 0.9483, 0.9419, 0.9350, 0.9277, 0.9200, 0.9119, 0.9033, 0.8944, 0.8850, 0.8752, 0.8650, 0.8544, 0.8433, 0.8319, 0.8200, 0.8076, 0.7950, 0.7820, 0.7687, 0.7550, 0.7407, 0.7261, 0.7114, 0.6962, 0.6809, 0.6653, 0.6494, 0.6332, 0.6166, 0.6000, 0.5834, 0.5668, 0.5500, 0.5332, 0.5163, 0.4994, 0.4825, 0.4654, 0.4485, 0.4315, 0.4147, 0.3979, 0.3814, 0.3653, 0.3491, 0.3334, 0.3176, 0.3022, 0.2872, 0.2724, 0.2579, 0.2439, 0.2301, 0.2169, 0.2038, 0.1911, 0.1788, 0.1669, 0.1554, 0.1444, 0.1337, 0.1235, 0.1138, 0.1044, 0.0957, 0.0873, 0.0794, 0.0718, 0.0645, 0.0575, 0.0508, 0.0447, 0.0389, 0.0336, 0.0287, 0.0240, 0.0197, 0.0156, 0.0117, 0.0082, 0.0050, 0.0022];
export const SWEEPS = [[44, 1], [224, -1]];   // [first frame, direction]: 1 = the table as is, -1 = mirrored

/** Where the blade is in video frame `i` (0..359), or null when it isn't on screen. */
export function bladeAt(i) {
  for (const [f0, dir] of SWEEPS) {
    const k = i - f0;
    if (k >= 0 && k < BLADE_SWEEP.length) return dir > 0 ? BLADE_SWEEP[k] : 1 - BLADE_SWEEP[k];
  }
  return null;
}
