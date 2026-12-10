import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr} from '../lib/anim';
import {Words, Stage} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Fringe: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const scan = pr(t, d * 0.2, d * 0.2 + 1.6);
  const fx = lerp(-200, 2100, eOut(scan));
  const bars = 34;
  return (
    <Stage t={t} d={d} tint="rgba(139,92,246,0.09)">
      <div style={{position: 'absolute', left: 0, top: 470, width: 1920, height: 420, opacity: 0.9}}>
        {Array.from({length: bars}).map((_, i) => {
          const x = (i * 1920) / bars;
          const w = 1920 / bars;
          const dark = i % 2 === 0;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: 0, width: w, height: 420,
              background: dark ? '#050B15' : '#E9EEF6'}}>
              {!dark && (
                <>
                  <div style={{position: 'absolute', left: 0, top: 0, width: 6, height: '100%',
                    background: 'linear-gradient(90deg, rgba(239,68,68,0.9), rgba(239,68,68,0))', opacity: 0.85}} />
                  <div style={{position: 'absolute', right: 0, top: 0, width: 6, height: '100%',
                    background: 'linear-gradient(270deg, rgba(34,211,238,0.9), rgba(34,211,238,0))', opacity: 0.85}} />
                </>
              )}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: fx - 170, top: 40, width: 340, height: 340, borderRadius: '50%',
          border: `6px solid ${C.amber}`, boxShadow: '0 0 60px rgba(245,165,36,0.55), inset 0 0 60px rgba(245,165,36,0.15)',
          background: 'radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)'}} />
        <div style={{position: 'absolute', left: fx + 190, top: 150, fontFamily: FONT.head, fontSize: 26, fontWeight: 800,
          letterSpacing: '0.14em', color: C.amber}}>COLOUR THAT IS NOT THERE</div>
      </div>

      <div style={{position: 'absolute', left: 110, top: 150, width: 940}}>
        <Words text="THIN LINES COME OUT WRONG" t={t} start={0.15} per={0.09} size={86} upper accent={['WRONG']} width={940} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 900, width: 1200, fontFamily: FONT.head, fontSize: 34,
        fontWeight: 700, color: C.sub, opacity: clamp((t - d * 0.5) / 0.5)}}>
        The chip ran out of information, so it filled the gap.
      </div>
      <div style={{position: 'absolute', left: 1660, top: 880, opacity: clamp((t - d * 0.5) / 0.6)}}>
        <Dot size={104} t={t} mood="meh" lookX={-0.5} lookY={-0.2} squash={Math.sin(t * 2) * 0.1} />
      </div>
    </Stage>
  );
};
