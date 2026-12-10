import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr, rnd} from '../lib/anim';
import {Words, Stage} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Key: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const lock = pr(t, d * 0.18, d * 0.18 + 0.5);
  const b = pr(t, d * 0.46, d * 0.46 + 0.55);
  const noise = pr(t, d * 0.56, d * 0.56 + 0.7);
  const line = clamp((t - d * 0.54) / 0.5);
  return (
    <Stage t={t} d={d} tint="rgba(245,165,36,0.06)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 830}}>
        <Words text="THE KEY IS THE ERASER" t={t} start={0.1} per={0.09} size={92} upper accent={['KEY']} width={830} />
        <div style={{marginTop: 34, fontFamily: FONT.head, fontSize: 31, fontWeight: 700, color: C.sub, width: 760,
          lineHeight: 1.45, opacity: clamp((t - d * 0.22) / 0.5)}}>
          Every file on a modern phone is written encrypted, with its own key.
        </div>
        <div style={{marginTop: 34, opacity: line}}>
          <div style={{fontFamily: FONT.head, fontSize: 44, fontWeight: 900, color: C.cyan, lineHeight: 1.2}}>
            Throw the key away<br />and the file is noise.
          </div>
        </div>
        <div style={{marginTop: 28, fontFamily: FONT.head, fontSize: 27, fontWeight: 700, color: C.sub, opacity: line}}>
          A wipe destroys the keys, not the bytes.
        </div>
      </div>

      <div style={{position: 'absolute', left: 1010, top: 200, width: 800, height: 640}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 620, height: 320, borderRadius: 22,
          background: 'rgba(8,17,31,0.92)', overflow: 'hidden',
          border: `1.5px solid ${noise > 0.4 ? 'rgba(239,68,68,0.45)' : 'rgba(34,211,238,0.3)'}`}}>
          <div style={{position: 'absolute', left: 24, top: 18, fontFamily: FONT.num, fontSize: 22, color: C.sub}}>IMG_4021.HEIC</div>
          <div style={{position: 'absolute', right: 22, top: 16, fontFamily: FONT.head, fontSize: 18, fontWeight: 900,
            letterSpacing: '0.18em', color: noise > 0.4 ? C.red : C.green, opacity: lock}}>
            {noise > 0.4 ? 'NOISE' : 'LOCKED'}
          </div>
          <div style={{position: 'absolute', left: 24, top: 62, right: 24, bottom: 24, borderRadius: 12, overflow: 'hidden'}}>
            {noise < 0.4 ? (
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#12314F,#2A5F84 45%,#C97B3A 100%)'}} />
            ) : (
              <div style={{position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(28, 1fr)',
                gridAutoRows: '14px', gap: 1, opacity: clamp(noise)}}>
                {Array.from({length: 560}).map((_, i) => (
                  <div key={i} style={{background: `rgba(${Math.floor(rnd(i) * 140 + 50)},${Math.floor(rnd(i * 2.1) * 140 + 50)},${Math.floor(rnd(i * 3.3) * 140 + 60)},${0.2 + rnd(i * 5) * 0.55})`}} />
                ))}
              </div>
            )}
          </div>
        </div>

        <svg width={320} height={190} style={{position: 'absolute', left: 20, top: 360, overflow: 'visible'}}>
          <g opacity={1 - b * 0.9} transform={`rotate(${-8 + b * 14} 100 95) translate(${-b * 16} ${-b * 10})`}>
            <circle cx={58} cy={95} r={38} fill="none" stroke={C.amber} strokeWidth={17} />
            <rect x={96} y={86} width={126} height={18} rx={4} fill={C.amber} />
            <rect x={186} y={102} width={16} height={30} rx={4} fill={C.amber} />
            <rect x={214} y={102} width={16} height={22} rx={4} fill={C.amber} />
          </g>
          {Array.from({length: 8}).map((_, i) => (
            <rect key={i} x={40 + rnd(i) * 120} y={40 + rnd(i * 2) * 70} width={12} height={12} rx={3} fill={C.amber}
              opacity={b * (1 - b) * 3.4}
              transform={`translate(${(rnd(i * 3) - 0.5) * 190 * b} ${(rnd(i * 7) - 0.25) * 150 * b}) rotate(${b * 320} ${52 + rnd(i) * 120} ${46 + rnd(i * 2) * 70})`} />
          ))}
        </svg>

        <div style={{position: 'absolute', left: 20, top: 560, fontFamily: FONT.head, fontSize: 23,
          fontWeight: 800, letterSpacing: '0.16em', color: C.sub, opacity: clamp((t - d * 0.26) / 0.5)}}>
          PER-FILE KEY · 256 BIT
        </div>
        <div style={{position: 'absolute', left: 20, top: 600, width: 700, height: 8, borderRadius: 4,
          background: 'rgba(245,165,36,0.16)', opacity: lock}}>
          <div style={{height: '100%', width: `${(1 - b) * 100}%`, borderRadius: 4, background: C.amber,
            boxShadow: '0 0 20px rgba(245,165,36,0.6)'}} />
        </div>
      </div>

      <div style={{position: 'absolute', left: 1760, top: 900, opacity: clamp((t - d * 0.35) / 0.5)}}>
        <Dot size={88} t={t} mood="wow" squash={Math.sin(t * 5) * 0.14} />
      </div>
    </Stage>
  );
};
