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
  ['S1', msg('o17') - 1.0, msg('o25') - 0.4, 'Egypt survived by 0.05 millimetres 😳'],
  ['S2', card(5) - 0.2, card(6) - 0.4, 'Canada survives by 0.01 mm 🍁'],
  ['S3', card(6) - 0.2, card(7) - 0.4, 'Upside down, we are taller 🦘'],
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
