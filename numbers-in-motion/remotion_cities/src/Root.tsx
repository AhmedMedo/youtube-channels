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
  ['S1', card(8) - 7.8, msg('o38') + 2.4, 'Egypt got kicked out by CAIRO 💔'],
  ['S2', card(3) - 1.9, msg('o18') - 0.3, 'Portugal lost to London by 4,569 people 😭'],
  ['S3', card(6) - 0.6, card(8) - 7.9, 'Canada lost to ONE city 🍁'],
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
