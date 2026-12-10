import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr, rnd} from '../lib/anim';
import {Words, Stage, PhotoArt} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Hook: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const gone = pr(t, d * 0.13, d * 0.13 + 0.5);
  const ghost = pr(t, d * 0.26, d * 0.26 + 0.6);
  const l2 = clamp((t - d * 0.4) / 0.4);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 110, top: 160, width: 840}}>
        <Words text="YOU TAP DELETE" t={t} start={0.12} per={0.1} size={110} upper accent={['DELETE']} width={840} />
        <div style={{marginTop: 16, fontFamily: FONT.head, fontSize: 36, fontWeight: 700, color: C.sub,
          opacity: clamp((t - 0.55) / 0.4)}}>The photo vanishes.</div>
        <div style={{marginTop: 52}}>
          <Words text="NOTHING WAS ERASED" t={t} start={d * 0.4} per={0.09} size={62} upper accent={['ERASED']} width={840} color={C.cyan} />
          <div style={{marginTop: 16, fontFamily: FONT.head, fontSize: 31, fontWeight: 700, color: C.sub,
            opacity: clamp((t - d * 0.54) / 0.5)}}>It is still on the chip. Right now.</div>
        </div>
      </div>

      <div style={{position: 'absolute', left: 1040, top: 110, width: 700, height: 840, borderRadius: 46,
        background: 'rgba(8,17,31,0.92)', border: '2px solid rgba(34,211,238,0.22)',
        boxShadow: '0 40px 120px rgba(0,0,0,0.55)'}}>
        <div style={{position: 'absolute', left: 36, top: 26, fontFamily: FONT.head, fontSize: 22, fontWeight: 800,
          letterSpacing: '0.22em', color: C.sub}}>PHOTOS</div>
        <div style={{position: 'absolute', left: 36, top: 74, width: 628, height: 424}}>
          <div style={{opacity: 1 - gone * 0.78, transform: `scale(${lerp(1, 0.95, gone)})`}}>
            <PhotoArt w={628} h={424} t={t} radius={22} />
          </div>
          <div style={{position: 'absolute', inset: 0, borderRadius: 22, opacity: ghost,
            border: '3px dashed rgba(245,165,36,0.9)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: -44, textAlign: 'center', fontFamily: FONT.head,
            fontSize: 24, fontWeight: 900, letterSpacing: '0.2em', color: C.amber, opacity: ghost}}>STILL HERE</div>
        </div>

        <div style={{position: 'absolute', left: 36, top: 566, width: 628, height: 172,
          display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 5, opacity: ghost}}>
          {Array.from({length: 70}).map((_, i) => {
            const hot = rnd(i * 3.7) > 0.62;
            const f = 0.25 + 0.65 * Math.abs(Math.sin(t * 1.7 + i));
            return <div key={i} style={{borderRadius: 3, background: hot ? C.amber : 'rgba(34,211,238,0.35)',
              opacity: hot ? 0.25 + f * 0.6 : 0.12}} />;
          })}
        </div>
        <div style={{position: 'absolute', left: 36, bottom: 18, fontFamily: FONT.head, fontSize: 19, fontWeight: 800,
          letterSpacing: '0.16em', color: 'rgba(159,179,204,0.7)', opacity: ghost}}>THE BYTES DO NOT MOVE</div>
      </div>

      <div style={{position: 'absolute', left: 810, top: 700, opacity: clamp((t - d * 0.2) / 0.5)}}>
        <Dot size={96} t={t} mood="curious" lookX={0.5} lookY={-0.3} squash={Math.sin(t * 4) * 0.12} />
      </div>
    </Stage>
  );
};
