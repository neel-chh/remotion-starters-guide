import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

export const FONT = 'Poppins';

// loadFont() makes the renderer wait until the font is ready.
for (const weight of ['400', '500', '600']) {
  loadFont({
    family: FONT,
    url: staticFile(`fonts/poppins-latin-${weight}-normal.woff2`),
    weight,
  });
}
