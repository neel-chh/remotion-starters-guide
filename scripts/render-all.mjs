// Renders one landscape trailer for every JSON file in props/.
import {mkdirSync, readdirSync, readFileSync} from 'node:fs';
import {basename, resolve} from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';

// Optional: use an installed Chrome instead of the one Remotion downloads.
const browserExecutable = process.env.CHROME_PATH ?? null;

mkdirSync('out', {recursive: true});
const serveUrl = await bundle({entryPoint: resolve('src/index.ts')});

// tag::loop[]
for (const file of readdirSync('props').filter((f) => f.endsWith('.json'))) {
  const inputProps = JSON.parse(readFileSync(`props/${file}`, 'utf8'));
  const composition = await selectComposition({
    serveUrl,
    id: 'ReservlyTrailer',
    inputProps,
    browserExecutable,
  });
  const outputLocation = `out/trailer-${basename(file, '.json')}.mp4`;

  await renderMedia({
    serveUrl,
    composition,
    codec: 'h264',
    inputProps,
    outputLocation,
    browserExecutable,
  });
  console.log(`Rendered ${outputLocation}`);
}
// end::loop[]
