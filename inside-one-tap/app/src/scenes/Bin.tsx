import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Words, Stage} from '../components/Bits';
import {Dot} from '../components/Dot';

const Card: React.FC<{x: number; y: number; label: string; sub: string; t: number; p: number; days: number; used: number; color: string}> =
  ({x, y, label, sub, t, p, days, used, color}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 500, height: 380, borderRadius: 26,
    background: 'rgba(8,17,31,0.88)', border: `1.5px solid ${color}44`,
    boxShadow: '0 30px 90px rgba(0,0,0,0.45)', padding: 34, opacity: eOut(p),
    transform: `translateY(${(1 - eOut(p)) * 28}px)`}}>
    <div style={{fontFamily: FONT.head, fontSize: 22, fontWeight: 800, letterSpacing: '0.18em', color: C.sub}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 26}}>
      <div style={{fontFamily: FONT.num, fontSize: 116, fontWeight: 600, color, lineHeight: 1,
        fontVariantNumeric: 'tabular-nums'}}>{days}</div>
      <div style={{fontFamily: FONT.head, fontSize: 30, fontWeight: 800, color: C.white}}>days</div>
    </div>
    <div style={{marginTop: 26, height: 12, borderRadius: 6, background: 'rgba(159,179,204,0.18)'}}>
      <div style={{height: '100%', width: `${100 - used * 38}%`, borderRadius: 6, background: color,
        boxShadow: `0 0 18px ${color}88`}} />
    </div>
    <div style={{marginTop: 22, fontFamily: FONT.head, fontSize: 25, fontWeight: 700, color: C.sub}}>{sub}</div>
  </div>
);

export const Bin: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const p = pr(t, 0.15, 0.8);
  const used = pr(t, d * 0.2, d * 0.95);
  const last = clamp((t - d * 0.66) / 0.5);
  return (
    <Stage t={t} d={d} tint="rgba(34,211,238,0.05)">
      <div style={{position: 'absolute', left: 110, top: 130, width: 1000}}>
        <Words text="THERE IS ALWAYS A BIN" t={t} start={0.1} per={0.09} size={94} upper accent={['BIN']} width={1000} />
      </div>
      <Card x={110} y={380} label="IPHONE · RECENTLY DELETED" sub="The clock starts the day you delete." t={t} p={p} days={30} used={used} color={C.cyan} />
      <Card x={670} y={380} label="GMAIL · TRASH" sub="Deleted mail waits here for thirty days." t={t} p={clamp(p * 1.2 - 0.15)} days={30} used={used} color={C.amber} />

      <div style={{position: 'absolute', left: 110, top: 820, opacity: last}}>
        <div style={{fontFamily: FONT.head, fontSize: 40, fontWeight: 900, color: C.white, letterSpacing: '-0.01em'}}>
          Thirty days of gone <span style={{color: C.amber}}>that is not gone</span>.
        </div>
      </div>

      <div style={{position: 'absolute', left: 1290, top: 470, width: 520, height: 400, borderRadius: 26,
        background: 'rgba(34,211,238,0.05)', border: '1px dashed rgba(34,211,238,0.28)', opacity: eOut(p)}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT.head, fontSize: 24, fontWeight: 800, letterSpacing: '0.16em', color: C.sub, textAlign: 'center'}}>
          STILL RECOVERABLE<br />WITH ONE TAP
        </div>
        <div style={{position: 'absolute', left: 190, top: 300, transform: `scale(${lerp(1.4, 1, eBack(clamp((t - d * 0.4) / 0.6)))})`}}>
          <Dot size={92} t={t} mood="meh" squash={Math.sin(t * 3) * 0.1} />
        </div>
      </div>
    </Stage>
  );
};
