import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'fs';
const tl = JSON.parse(fs.readFileSync('public/timeline.json'));
const want = process.argv[2] ? process.argv[2].split(',') : tl.scenes.map(s => s.id);
const frac = parseFloat(process.argv[3] || '0.75');
const serveUrl = await bundle({entryPoint: 'src/index.ts'});
const browser = await openBrowser('chrome', {chromiumOptions: {gl: 'swiftshader'}});
const comp = await selectComposition({serveUrl, id: 'Main', puppeteerInstance: browser});
for (const s of tl.scenes.filter(s => want.includes(s.id))) {
  const frame = Math.round((s.t + s.dur * frac) * 30);
  await renderStill({serveUrl, composition: comp, frame, output: `${process.env.OUT_DIR || "out"}/st_${s.id}.png`, puppeteerInstance: browser, scale: 0.5});
  console.log('ok', s.id, frame);
}
await browser.close({silent: true});
