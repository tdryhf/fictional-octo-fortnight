// Where the flag sits on screen. Shared by Thank You (whose lanterns gather into the chakra's
// 24 spokes on the way out) and the Anthem (which draws the flag there), so seam 8 lines up.
export const FLAG = {
  h: 0.56,      // flag height as a fraction of screen height (about 47% of a 16:9 screen's width)
  cy: 0.045,    // flag centre above screen centre, as a fraction of screen height
};
// Flag Code of India: 3:2 flag; the Ashoka Chakra (24 spokes, navy) sits centred on the white band,
// its diameter about 0.925 of the band's height (e.g. 1295 mm on a 1400 mm band for the 6300 × 4200 size).
export const CHAKRA_D = 0.925;
/** Chakra centre and radius in NDC (y units; divide x by aspect). */
export function chakraNDC() {
  return { cx: 0, cy: FLAG.cy * 2, r: (FLAG.h / 3) * CHAKRA_D };
}
// The lanterns gather into a chakra this many times the flag's, about a third of the screen high,
// which then settles down onto the cloth as the flag unfurls.
export const GATHER = 2.0;
