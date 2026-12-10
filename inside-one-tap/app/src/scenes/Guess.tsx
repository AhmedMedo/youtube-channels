import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr} from '../lib/anim';
import {Words, Stage, Chip} from '../components/Bits';

const COLS = 12, ROWS = 8, CW = 48, CH = 48;
const base = (cx: number, cy: number) => {
  const r = 60 + 190 * (cx / COLS);
  const g = 70 + 150 * (cy / ROWS);
  const b = 220 - 160 * (cx / COLS) + 40 * (cy / ROWS);
  return [r, g, b];
};

export const Guess: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const wave = pr(t, d * 0.32, d * 0.32 + 1.6);
  const win = pr(t, d * 0.16, d * 0.16 + 0.5);
  const wx = 1 + Math.floor(clamp((t - d * 0.16) / Math.max(0.1, d * 0.5)) * (COLS - 3));
  const wy = 3;
  return (
    <Stage t={t} d={d} tint="rgba(34,211,238,0.07)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 900}}>
        <Words text="SOFTWARE GUESSES" t={t} start={0.1} per={0.1} size={88} upper accent={['GUESSES']} width={900} />
        <div style={{marginTop: 10, fontFamily: FONT.head, fontSize: 30, fontWeight: 700, color: C.sub,
          opacity: clamp((t - d * 0.26) / 0.4)}}>from the pixels around it</div>
      </div>

      <div style={{position: 'absolute', left: 150, top: 400}}>
        <div style={{position: 'absolute', left: 0, top: -46, fontFamily: FONT.head, fontSize: 22, fontWeight: 800,
          letterSpacing: '0.16em', color: C.cyan}}>WHAT THE SENSOR GOT</div>
        <div style={{position: 'relative', width: COLS * CW, height: ROWS * CH, borderRadius: 14, overflow: 'hidden',
          border: '1px solid rgba(34,211,238,0.3)'}}>
          {Array.from({length: COLS * ROWS}).map((_, i) => {
            const cx = i % COLS, cy = Math.floor(i / COLS);
            const [r, g, b] = base(cx, cy);
            const isR = cx % 2 === 0 && cy % 2 === 1;
            const isB = cx % 2 === 1 && cy % 2 === 0;
            const bg = isR ? `rgb(${r},${g * 0.1},${b * 0.1})` : isB ? `rgb(${r * 0.1},${g * 0.1},${b})`
              : `rgb(${r * 0.1},${g},${b * 0.1})`;
            return <div key={i} style={{position: 'absolute', left: cx * CW, top: cy * CH, width: CW, height: CH,
              background: bg, border: '0.5px solid rgba(5,11,21,0.5)'}} />;
          })}
          <div style={{position: 'absolute', left: wx * CW, top: wy * CH, width: CW * 3, height: CH * 3,
            border: `3px solid ${C.amber}`, borderRadius: 8, opacity: win,
            boxShadow: '0 0 0 999px rgba(5,11,21,0.4)'}} />
        </div>
      </div>

      <div style={{position: 'absolute', left: 980, top: 400}}>
        <div style={{position: 'absolute', left: 0, top: -46, fontFamily: FONT.head, fontSize: 22, fontWeight: 800,
          letterSpacing: '0.16em', color: C.amber}}>WHAT THE CHIP WROTE</div>
        <div style={{position: 'relative', width: COLS * CW, height: ROWS * CH, borderRadius: 14, overflow: 'hidden',
          border: '1px solid rgba(245,165,36,0.35)', background: 'rgba(6,14,26,0.6)'}}>
          {Array.from({length: COLS * ROWS}).map((_, i) => {
            const cx = i % COLS, cy = Math.floor(i / COLS);
            const [r, g, b] = base(cx, cy);
            const p = clamp((wave - ((cx + cy) / (COLS + ROWS)) * 0.8) / 0.25);
            return <div key={i} style={{position: 'absolute', left: cx * CW, top: cy * CH, width: CW, height: CH,
              background: `rgb(${r},${g},${b})`, opacity: p, border: '0.5px solid rgba(5,11,21,0.3)',
              transform: `scale(${lerp(0.65, 1, p)})`}} />;
          })}
        </div>
      </div>

      <div style={{position: 'absolute', left: 800, top: 560, opacity: clamp(win), fontFamily: FONT.num, fontSize: 54,
        color: C.amber, fontWeight: 600}}>+</div>

      <div style={{position: 'absolute', left: 110, top: 830, opacity: clamp((t - d * 0.55) / 0.5)}}>
        <Chip x={0} y={0} label="two of three colours are invented" t={t} at={d * 0.55} color={C.amber} size={24} solid />
      </div>
    </Stage>
  );
};
