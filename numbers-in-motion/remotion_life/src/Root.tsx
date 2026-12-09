import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './Chat';
import TL from '../public/timeline.json';
const tl: any = TL;
const at = (pred: (e: any) => boolean) => tl.events.find(pred).t;
const card = (r: number) => at((e: any) => e.type === 'card' && e.r === r);
// Shorts: [from, to, hook]
export const SHORTS: [string, number, number, string][] = [
  ['S1', card(2) - 0.2, card(3) - 0.4, 'Britain is OUT. Portugal is OUT. Round three.'],
  ['S2', card(7) - 0.2, at((e: any) => e.type === 'outro') + 1.5, 'Living longest does NOT win this game.'],
  ['S3', card(5) - 0.2, card(6) - 0.4, 'China and America both out. Before Kuwait.'],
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
