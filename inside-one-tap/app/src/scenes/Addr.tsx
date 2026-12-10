import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr, rnd} from '../lib/anim';
import {Words, Stage, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

const ROWS = [
  ['IMG_4018.HEIC', 'block 88 208'],
  ['IMG_4019.HEIC', 'block 88 314'],
  ['IMG_4021.HEIC', 'block 88 441'],
  ['IMG_4024.HEIC', 'block 88 590'],
];

export const Addr: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const cut = pr(t, d * 0.3, d * 0.3 + 0.55);
  const stay = pr(t, d * 0.52, d * 0.52 + 0.6);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 110, top: 150, width: 830}}>
        <Words text="A FILE IS NOT A THING" t={t} start={0.1} per={0.08} size={82} upper width={830} />
        <div style={{marginTop: 10}}>
          <Words text="IT IS AN ADDRESS" t={t} start={0.5} per={0.09} size={82} upper accent={['ADDRESS']} width={830} color={C.cyan} />
        </div>
        <div style={{marginTop: 44, fontFamily: FONT.head, fontSize: 31, fontWeight: 700, color: C.sub, width: 760,
          lineHeight: 1.45, opacity: clamp((t - d * 0.34) / 0.5)}}>
          Delete crosses out the address. The bytes stay exactly where they were.
        </div>
        <div style={{position: 'absolute', left: 0, top: 480, opacity: stay}}>
          <Chip x={0} y={0} label="still on the chip" t={t} at={d * 0.52} color={C.amber} size={26} />
        </div>
      </div>

      <div style={{position: 'absolute', left: 1010, top: 130, width: 780, height: 300, borderRadius: 24,
        background: 'rgba(8,17,31,0.85)', border: '1px solid rgba(34,211,238,0.2)', padding: '26px 32px'}}>
        <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.2em', color: C.sub, marginBottom: 18}}>
          FILE TABLE
        </div>
        {ROWS.map((r, i) => {
          const on = clamp((t - 0.2 - i * 0.12) / 0.4);
          const hit = i === 2;
          return (
            <div key={r[0]} style={{position: 'relative', display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', padding: '11px 0', opacity: on * (hit ? 1 - cut * 0.55 : 1)}}>
              <div style={{fontFamily: FONT.num, fontSize: 25, fontWeight: 500, color: hit && cut > 0.5 ? C.sub : C.white,
                textDecoration: hit && cut > 0.5 ? 'line-through' : 'none'}}>{r[0]}</div>
              <div style={{fontFamily: FONT.num, fontSize: 21, color: C.sub}}>{r[1]}</div>
              {hit && (
                <div style={{position: 'absolute', left: 0, top: '50%', height: 3, width: `${cut * 100}%`,
                  background: C.red, boxShadow: '0 0 18px rgba(239,68,68,0.8)'}} />
              )}
            </div>
          );
        })}
      </div>

      <div style={{position: 'absolute', left: 1010, top: 470, width: 780, height: 400, borderRadius: 24,
        background: 'rgba(8,17,31,0.6)', border: '1px solid rgba(34,211,238,0.14)', padding: 26, opacity: stay}}>
        <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.2em', color: C.sub, marginBottom: 14}}>
          THE SAME CELLS, UNCHANGED
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 6}}>
          {Array.from({length: 96}).map((_, i) => {
            const hot = i >= 40 && i <= 43;
            return <div key={i} style={{height: 26, borderRadius: 3,
              background: hot ? C.amber : 'rgba(34,211,238,0.16)',
              opacity: hot ? 0.55 + 0.45 * Math.abs(Math.sin(t * 2 + i * 0.4)) : 1}} />;
          })}
        </div>
      </div>

      <div style={{position: 'absolute', left: 930, top: 880, opacity: clamp((t - d * 0.3) / 0.5)}}>
        <Dot size={92} t={t} mood="curious" lookX={0.6} squash={Math.sin(t * 4) * 0.12} />
      </div>
    </Stage>
  );
};
