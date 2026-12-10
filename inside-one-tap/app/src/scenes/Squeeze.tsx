import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Words, Stage, Ticker, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Squeeze: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const sq = pr(t, d * 0.26, d * 0.26 + 1.0);
  const rawW = 980, heicW = 150;
  const w = lerp(rawW, heicW, eOut(sq));
  const mb = lerp(24.0, 2.8, eOut(sq));
  return (
    <Stage t={t} d={d} tint="rgba(34,211,238,0.08)">
      <div style={{position: 'absolute', left: 110, top: 100, width: 900}}>
        <Words text="THEN THE SQUEEZE" t={t} start={0.12} per={0.09} size={94} upper accent={['SQUEEZE']} width={900} />
      </div>

      <div style={{position: 'absolute', left: 150, top: 400, width: 1250}}>
        <div style={{fontFamily: FONT.head, fontSize: 24, fontWeight: 800, letterSpacing: '0.18em', color: C.sub}}>
          THE FILE THAT LEAVES YOUR PHONE
        </div>
        <div style={{position: 'relative', marginTop: 18, height: 96, borderRadius: 18, background: 'rgba(8,17,31,0.8)',
          border: '1px solid rgba(34,211,238,0.25)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: '100%', width: w, borderRadius: 18,
            background: 'linear-gradient(90deg,#0E7490,#22D3EE 60%,#67E8F9)',
            boxShadow: '0 0 60px rgba(34,211,238,0.45)'}} />
          <div style={{position: 'absolute', left: w + 24, top: 24, fontFamily: FONT.num, fontSize: 44, fontWeight: 600,
            color: C.white}}>{mb.toFixed(1)} MB</div>
        </div>
        <div style={{marginTop: 22, display: 'flex', gap: 18, alignItems: 'center'}}>
          <div style={{fontFamily: FONT.head, fontSize: 30, fontWeight: 700, color: C.sub}}>
            A little detail is thrown away. Almost nobody can tell.
          </div>
        </div>
      </div>

      <div style={{position: 'absolute', left: 150, top: 700, display: 'flex', gap: 22, opacity: clamp((t - d * 0.5) / 0.5)}}>
        <div style={{padding: '16px 26px', borderRadius: 16, background: 'rgba(245,165,36,0.14)',
          border: `1.5px solid ${C.amber}`, color: C.amber, fontFamily: FONT.head, fontWeight: 900, fontSize: 30}}>
          HEIF · since 2017</div>
        <div style={{padding: '16px 26px', borderRadius: 16, background: 'rgba(159,179,204,0.08)',
          border: '1.5px solid rgba(159,179,204,0.35)', color: C.sub, fontFamily: FONT.head, fontWeight: 800, fontSize: 30}}>
          JPEG · 1992</div>
      </div>

      <div style={{position: 'absolute', left: 1560, top: 420, opacity: clamp((t - d * 0.2) / 0.5)}}>
        <Dot size={150} t={t} mood="wow" lookX={-0.4} squash={Math.sin(t * 4) * 0.14} glow={1.1} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 860, fontFamily: FONT.head, fontSize: 26, fontWeight: 800,
        letterSpacing: '0.16em', color: C.cyan, opacity: clamp((t - d * 0.6) / 0.5)}}>SAME PICTURE · A FRACTION OF THE SPACE</div>
    </Stage>
  );
};
