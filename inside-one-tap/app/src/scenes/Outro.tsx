import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Words, Stage, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

const ROW: [string, string, string][] = [
  ['1 TAP', 'gone from your eyes', C.cyan],
  ['30 DAYS', 'gone from the device', C.amber],
  ['NEVER', 'gone from everywhere', C.red],
];

export const Outro: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  return (
    <Stage t={t} d={d} tint="rgba(34,211,238,0.05)">
      <div style={{position: 'absolute', left: 110, top: 120, width: 1200}}>
        <Words text="THREE KINDS OF GONE" t={t} start={0.1} per={0.09} size={92} upper accent={['GONE']} width={1200} />
      </div>

      {ROW.map(([n, sub, col], i) => {
        const p = clamp((t - 0.5 - i * 0.35) / 0.5);
        return (
          <div key={n} style={{position: 'absolute', left: 110, top: 330 + i * 160, width: 1120, height: 128,
            borderRadius: 22, background: 'rgba(8,17,31,0.8)', border: `1.5px solid ${col}33`,
            display: 'flex', alignItems: 'center', padding: '0 36px', gap: 40,
            opacity: eOut(p), transform: `translateX(${(1 - eOut(p)) * -40}px)`}}>
            <div style={{fontFamily: FONT.num, fontSize: 44, fontWeight: 600, color: col, width: 250}}>{n}</div>
            <div style={{fontFamily: FONT.head, fontSize: 36, fontWeight: 800, color: C.white}}>{sub}</div>
          </div>
        );
      })}

      <div style={{position: 'absolute', left: 110, top: 840, opacity: clamp((t - d * 0.42) / 0.5)}}>
        <div style={{fontFamily: FONT.head, fontSize: 38, fontWeight: 900, color: C.white, letterSpacing: '-0.01em'}}>
          Delete is a promise your phone <span style={{color: C.amber}}>can only keep in part</span>.
        </div>
      </div>

      <div style={{position: 'absolute', left: 1370, top: 330, width: 470, display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 26}}>
        <Dot size={210} t={t} mood="happy" squash={Math.sin(t * 3) * 0.12} pop={eBack(clamp(t / 0.8))} glow={1.15} />
        <div style={{opacity: clamp((t - d * 0.5) / 0.5), padding: '16px 40px', borderRadius: 999,
          background: C.amber, color: C.ink, fontFamily: FONT.head, fontSize: 30, fontWeight: 900,
          letterSpacing: '0.14em', textTransform: 'uppercase', boxShadow: '0 18px 50px rgba(245,165,36,0.35)'}}>subscribe</div>
        <div style={{fontFamily: FONT.head, fontSize: 28, fontWeight: 800, color: C.sub, textAlign: 'center',
          opacity: clamp((t - d * 0.58) / 0.5)}}>catch the next tap</div>
      </div>
    </Stage>
  );
};
