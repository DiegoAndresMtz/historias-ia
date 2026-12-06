// node stills.mjs <compId> <outdir> <sec1> <sec2> ...  (un solo bundle, muchos cuadros)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const [id, out, ...secs] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browserExecutable = '/usr/bin/google-chrome';
const comp = await selectComposition({serveUrl, id, browserExecutable});
for (const s of secs) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(s) * 30));
  await renderStill({composition: comp, serveUrl, output: `${out}/${id}_${s}.png`, frame, browserExecutable, scale: 0.5});
  console.log('ok', s);
}
