import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {Thumb} from './Thumb';
import {VShort} from './Vertical';
import TL from '../public/timeline.json';
const tl: any = TL;

const sc = (id: string) => tl.scenes.find((s: any) => s.id === id);
const slices = (ids: string[]) => ids.map((id) => {
  const s = sc(id);
  return {scene: id, a: s.t, b: s.t + s.dur, crop: [0, 0, 1920, 1080] as [number, number, number, number]};
});
const SHORTS: {id: string; hook: string; kicker: string; cta: string; slices: any[]}[] = [
  {id: 'S1', hook: 'IT IS STILL THERE', kicker: '01 · THE TAP', cta: 'The whole thing in 2:45', slices: slices(['hook', 'addr'])},
  {id: 'S2', hook: 'FREE IS NOT EMPTY', kicker: '03 · THE BIN', cta: 'Thirty days of gone that is not gone', slices: slices(['bin', 'free'])},
  {id: 'S3', hook: 'THE KEY IS THE ERASER', kicker: '05 · THE KEY', cta: 'Why a wipe can be instant', slices: slices(['key'])},
];
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={Math.round(tl.dur * 30)} fps={30} width={1920} height={1080} />
    {SHORTS.map((s) => (
      <Composition key={s.id} id={s.id} component={VShort} fps={30} width={1080} height={1920}
        durationInFrames={Math.round((s.slices[s.slices.length - 1].b - s.slices[0].a) * 30)}
        defaultProps={{hook: s.hook, kicker: s.kicker, cta: s.cta, slices: s.slices}} />
    ))}
    <Composition id="Thumb" component={Thumb} durationInFrames={30} fps={30} width={1280} height={720} />
  </>
);
