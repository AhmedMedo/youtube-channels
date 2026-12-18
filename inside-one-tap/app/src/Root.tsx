import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {Thumb} from './Thumb';
import {ThumbA, ThumbB} from './Thumb2';
import {Thumb6} from './Thumb6';
import {Thumb7} from './Thumb7';
import {S1, S2, S3, shortDur} from './shorts5/Short5';
import {T1, T2, T3, shortDur as shortDur6} from './shorts6/Short6';
import {U1, U2, U3, shortDur as shortDur7} from './shorts7/Short7';
import TL from '../public/timeline.json';
const tl: any = TL;

export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={Math.round(tl.dur * 30)} fps={30} width={1920} height={1080} />
    {([['S1', S1, 's1'], ['S2', S2, 's2'], ['S3', S3, 's3']] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C as any} fps={30} width={1080} height={1920} durationInFrames={Math.round(shortDur(k) * 30)} />
    ))}
    <Composition id="Thumb" component={Thumb} durationInFrames={30} fps={30} width={1280} height={720} />
    <Composition id="ThumbA" component={ThumbA} durationInFrames={30} fps={30} width={1280} height={720} />
    <Composition id="ThumbB" component={ThumbB} durationInFrames={30} fps={30} width={1280} height={720} />
    {([['E6S1', T1, 's1'], ['E6S2', T2, 's2'], ['E6S3', T3, 's3']] as const).map(([id, Cp, k]) => (
      <Composition key={id} id={id} component={Cp as any} fps={30} width={1080} height={1920} durationInFrames={Math.round(shortDur6(k) * 30)} />
    ))}
    <Composition id="Thumb6" component={Thumb6} durationInFrames={30} fps={30} width={1280} height={720} />
    {([['E7S1', U1, 's1'], ['E7S2', U2, 's2'], ['E7S3', U3, 's3']] as const).map(([id, Cp, k]) => (
      <Composition key={id} id={id} component={Cp as any} fps={30} width={1080} height={1920} durationInFrames={Math.round(shortDur7(k) * 30)} />
    ))}
    <Composition id="Thumb7" component={Thumb7} durationInFrames={30} fps={30} width={1280} height={720} />
  </>
);
