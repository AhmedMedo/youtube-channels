import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr} from '../lib/anim';
import {Words, Stage, PhotoArt} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Recv: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const p = pr(t, 0.1, 0.7);
  const mine = pr(t, d * 0.3, d * 0.3 + 0.6);
  const line = clamp((t - d * 0.58) / 0.5);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 110, top: 150, width: 1080}}>
        <Words text="DELETE WORKS ON YOUR COPY" t={t} start={0.1} per={0.09} size={96} upper accent={['YOUR']} width={1080} />
      </div>

      <div style={{position: 'absolute', left: 110, top: 420, width: 520, height: 400, borderRadius: 26,
        background: 'rgba(8,17,31,0.88)', border: '1.5px solid rgba(34,211,238,0.22)', padding: 28, opacity: eOut(p)}}>
        <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.2em', color: C.sub}}>YOUR COPY</div>
        <div style={{position: 'relative', marginTop: 22, height: 260}}>
          <div style={{opacity: 1 - mine * 0.95}}><PhotoArt w={464} h={260} t={t} radius={16} /></div>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: '2px dashed rgba(239,68,68,0.5)', opacity: mine}} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT.head, fontSize: 30, fontWeight: 900, letterSpacing: '0.16em', color: C.red, opacity: mine}}>GONE</div>
        </div>
      </div>

      <div style={{position: 'absolute', left: 690, top: 420, width: 520, height: 400, borderRadius: 26,
        background: 'rgba(8,17,31,0.88)', border: '1.5px solid rgba(245,165,36,0.3)', padding: 28,
        opacity: eOut(clamp(p * 1.2 - 0.15))}}>
        <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.2em', color: C.sub}}>THEIR COPY</div>
        <div style={{marginTop: 22}}><PhotoArt w={464} h={260} t={t} radius={16} /></div>
        <div style={{position: 'absolute', right: 30, bottom: 24, fontFamily: FONT.head, fontSize: 20, fontWeight: 900,
          letterSpacing: '0.16em', color: C.amber, opacity: mine}}>A SCREENSHOT</div>
      </div>

      <div style={{position: 'absolute', left: 1290, top: 470, width: 500, opacity: line}}>
        <div style={{fontFamily: FONT.head, fontSize: 44, fontWeight: 900, color: C.white, lineHeight: 1.15}}>
          It cannot reach a copy<br />someone else<br /><span style={{color: C.cyan}}>already made</span>.
        </div>
        <div style={{marginTop: 26, fontFamily: FONT.head, fontSize: 26, fontWeight: 700, color: C.sub}}>
          A screenshot is a delete that never happens.
        </div>
      </div>

      <div style={{position: 'absolute', left: 1300, top: 880, opacity: clamp((t - d * 0.4) / 0.5)}}>
        <Dot size={88} t={t} mood="meh" squash={Math.sin(t * 3) * 0.1} />
      </div>
    </Stage>
  );
};
