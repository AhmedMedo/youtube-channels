import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr, rnd} from '../lib/anim';
import {Words, Stage, PhotoArt, Ticker} from '../components/Bits';

const N = 9;

export const Night: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const merge = pr(t, d * 0.5, d * 0.5 + 1.1);
  const reveal = pr(t, d * 0.64, d * 0.64 + 0.8);
  return (
    <Stage t={t} d={d} tint="rgba(34,211,238,0.07)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 880}}>
        <Words text="IT IS A PILE OF PHOTOS" t={t} start={0.12} per={0.09} size={90} upper accent={['PILE']} width={880} />
        <div style={{marginTop: 12, fontFamily: FONT.head, fontSize: 30, fontWeight: 700, color: C.sub,
          opacity: clamp((t - d * 0.3) / 0.4)}}>Night mode stacks many frames into one.</div>
      </div>

      <div style={{position: 'absolute', left: 150, top: 380, width: 700, height: 460}}>
        {Array.from({length: N}).map((_, i) => {
          const p = clamp((t - d * 0.08 - i * 0.1) / 0.45);
          const ang = (rnd(i * 9.1) - 0.5) * 20;
          const dx = (rnd(i * 3.7) - 0.5) * 210;
          const dy = (rnd(i * 5.3) - 0.5) * 150;
          const m = clamp(merge * 1.5 - i * 0.04);
          return (
            <div key={i} style={{position: 'absolute', left: 200 + lerp(dx, 0, m), top: 30 + lerp(dy, 0, m),
              width: 280, height: 360, opacity: eOut(p) * (1 - m * 0.2),
              transform: `rotate(${lerp(ang, 0, m)}deg) scale(${lerp(1, 0.94, m)})`,
              borderRadius: 12, overflow: 'hidden', border: '2px solid rgba(241,245,249,0.3)',
              filter: `brightness(${0.45 + 0.06 * i + m * 0.5})`}}>
              <PhotoArt w={280} h={360} t={t + i} radius={10} dim={0.45 - m * 0.4} />
            </div>
          );
        })}
      </div>

      <div style={{position: 'absolute', left: 1020, top: 300, width: 570, height: 610,
        opacity: reveal, transform: `scale(${lerp(1.16, 1, eBack(reveal))})`}}>
        <div style={{position: 'absolute', inset: -14, borderRadius: 26, background: 'rgba(245,165,36,0.10)'}} />
        <div style={{position: 'absolute', inset: -6, borderRadius: 22, border: '2px solid rgba(245,165,36,0.55)'}} />
        <PhotoArt w={570} h={610} t={t} radius={16} />
        <div style={{position: 'absolute', left: 20, bottom: 20, padding: '10px 18px', borderRadius: 999,
          background: 'rgba(5,11,21,0.75)', color: C.amber, fontFamily: FONT.head, fontWeight: 800, fontSize: 20,
          letterSpacing: '0.1em'}}>1 PHOTO · {N} FRAMES</div>
      </div>

      <div style={{opacity: clamp(merge * 2)}}>
        <Ticker value={N * clamp(merge)} x={150} y={880} size={32} color={C.white} suffix=" frames added together" />
      </div>
    </Stage>
  );
};
