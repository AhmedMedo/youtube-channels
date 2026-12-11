import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {Thumb} from './Thumb';
import {ThumbA, ThumbB} from './Thumb2';
import {S1, S2, S3, shortDur} from './shorts5/Short5';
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
  </>
);
