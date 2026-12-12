import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './Chat';
import TL from '../public/timeline.json';
const tl: any = TL;
const at = (pred: (e: any) => boolean) => tl.events.find(pred).t;
const card = (r: number) => at((e: any) => e.type === 'card' && e.r === r);
// Shorts: [id, from, to, hook]
export const SHORTS: [string, number, number, string][] = [
  ['S1', card(3) - 0.2, card(4) - 0.4, 'Egypt is NOT hot enough. Desert round.'],
  ['S2', card(5) - 0.2, card(6) - 0.4, 'Qatar is OUT by 0.03°C'],
  ['S3', Math.max(0, card(0) - 0.2), card(1) - 0.4, 'Canada is colder than RUSSIA?'],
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
