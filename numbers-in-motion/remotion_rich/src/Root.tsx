import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './Chat';
import TL from '../public/timeline.json';
const tl: any = TL;
const at = (pred: (e: any) => boolean) => tl.events.find(pred).t;
const card = (r: number) => at((e: any) => e.type === 'card' && e.r === r);
// Shorts: [from, to, hook]
export const SHORTS: [string, number, number, string][] = [
  ['S1', card(2) - 0.2, card(3) - 0.4, 'Richer than ALL your neighbours? OUT.'],
  ['S2', card(12) - 0.2, at((e: any) => e.type === 'outro') + 1.5, 'Which country is the MOST average on Earth?'],
  ['S3', card(1) - 0.2, card(2) - 0.4, 'No land neighbours? You\'re OUT.'],
];
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Episode as any} durationInFrames={Math.round(tl.dur * 30)} fps={30} width={1920} height={1080}
      defaultProps={{layout: 'H', from: 0}} />
    {SHORTS.map(([id, a, b, hook]) => (
      <Composition key={id} id={id} component={Episode as any} durationInFrames={Math.round((b - a) * 30)} fps={30} width={1080} height={1920}
        defaultProps={{layout: 'V', from: a, hook}} />
    ))}
  </>
);
