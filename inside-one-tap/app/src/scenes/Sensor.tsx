import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, pr, rnd} from '../lib/anim';
import {Words, Stage, Ticker, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

const COLS = 30, ROWS = 18, CW = 700 / COLS, CH = 420 / ROWS;

export const Sensor: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const fill = pr(t, 0.3, d * 0.46);
  const filter = pr(t, d * 0.52, d * 0.52 + 1.2);
  const legend = pr(t, d * 0.74, d * 0.74 + 0.6);
  return (
    <Stage t={t} d={d} tint="rgba(34,211,238,0.09)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 900}}>
        <Words text="EACH PIXEL SEES ONE COLOR" t={t} start={d * 0.1} per={0.08} size={80} upper
          accent={['ONE']} width={900} />
      </div>

      <div style={{position: 'absolute', left: 150, top: 430, width: 330, height: 330}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: '3px solid rgba(34,211,238,0.45)',
          background: 'radial-gradient(circle at 42% 36%, rgba(34,211,238,0.2), rgba(5,11,21,0.92) 72%)'}} />
        <div style={{position: 'absolute', inset: 70, borderRadius: '50%', border: '2px solid rgba(34,211,238,0.22)'}} />
        <div style={{position: 'absolute', left: 96, top: 96, width: 138, height: 138, opacity: clamp(fill * 2.2)}}>
          <Dot size={138} t={t} mood="curious" lookX={0.2} lookY={0.6} squash={Math.sin(t * 3) * 0.08} />
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{position: 'absolute', left: 20 + i * 74, top: -150, width: 3, height: 170,
            background: `linear-gradient(180deg, rgba(34,211,238,0), rgba(34,211,238,${0.55 * clamp(fill * 2)}))`,
            transform: `rotate(${(i - 1.5) * 6}deg)`}} />
        ))}
      </div>

      <div style={{position: 'absolute', left: 880, top: 360}}>
        <div style={{position: 'absolute', left: 0, top: -42, fontFamily: FONT.head, fontWeight: 800, fontSize: 22,
          letterSpacing: '0.16em', color: C.cyan}}>SENSOR · 12 MEGAPIXELS</div>
        <div style={{position: 'relative', width: 700, height: 420, borderRadius: 16, overflow: 'hidden',
          background: 'rgba(6,14,26,0.9)', border: '1px solid rgba(34,211,238,0.32)'}}>
          {Array.from({length: COLS * ROWS}).map((_, i) => {
            const cx = i % COLS, cy = Math.floor(i / COLS);
            const on = fill * 1.4 > (cx / COLS) * 0.7 + rnd(i * 2.3) * 0.3;
            const isR = cx % 2 === 0 && cy % 2 === 1;
            const isB = cx % 2 === 1 && cy % 2 === 0;
            const col = isR ? '#EF4444' : isB ? '#3B82F6' : '#34D399';
            const fp = clamp(filter * 1.3 - (cx / COLS) * 0.4);
            return (
              <div key={i} style={{position: 'absolute', left: cx * CW + 1, top: cy * CH + 1, width: CW - 2, height: CH - 2,
                borderRadius: 2,
                background: fp > 0 ? col : (on ? 'rgba(34,211,238,0.9)' : 'rgba(34,211,238,0.07)'),
                opacity: fp > 0 ? 0.35 + 0.65 * fp : 1}} />
            );
          })}
        </div>
      </div>

      <Ticker value={12483201 * clamp(fill)} x={880} y={806} size={36} color={C.white} suffix=" photons counted" />

      <div style={{position: 'absolute', left: 880, top: 866, display: 'flex', gap: 34, opacity: clamp(legend)}}>
        {[['RED', '#EF4444', '25%'], ['GREEN', '#34D399', '50%'], ['BLUE', '#3B82F6', '25%']].map(([n, col, pct]) => (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 26, height: 26, borderRadius: 7, background: col}} />
            <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.12em', color: C.sub}}>{n}</div>
            <div style={{fontFamily: FONT.num, fontSize: 24, color: C.white}}>{pct}</div>
          </div>
        ))}
      </div>

      <div style={{position: 'absolute', left: 110, top: 870, opacity: clamp(legend)}}>
        <Chip x={0} y={0} label="most of them are green" t={t} at={d * 0.74} color={C.green} size={22} solid />
      </div>
    </Stage>
  );
};
