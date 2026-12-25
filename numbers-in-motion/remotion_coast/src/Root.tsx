import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './Chat';
import TL from '../public/timeline.json';
const tl: any = TL;
const at = (pred: (e: any) => boolean) => tl.events.find(pred).t;
const card = (r: number) => at((e: any) => e.type === 'card' && e.r === r);
// Shorts: [id, from, to, hook]
const msg = (id: string) => at((e: any) => e.type === 'msg' && e.id === id);
export const SHORTS: [string, number, number, string][] = [
  ['S1', card(2) - 0.3, card(4) - 0.3, 'Kuwait: out by ONE kilometer 😭'],
  ['S2', card(0) - 0.25, card(1) - 0.2, 'No beach? 43 countries OUT in ONE rule 🏖️'],
  ['S3', card(4) - 0.3, card(5) - 0.3, 'Egypt has TWO seas. Still out 💔'],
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
