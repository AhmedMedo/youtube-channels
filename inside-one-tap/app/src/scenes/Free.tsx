import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr, rnd} from '../lib/anim';
import {Words, Stage, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Free: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const freed = pr(t, d * 0.22, d * 0.22 + 0.6);
  const over = pr(t, d * 0.6, d * 0.6 + 0.7);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 110, top: 150, width: 820}}>
        <Words text="DAY THIRTY-ONE" t={t} start={0.1} per={0.09} size={70} upper width={820} color={C.sub} />
        <div style={{marginTop: 8}}>
          <Words text="THE SPACE IS FREE" t={t} start={0.42} per={0.09} size={86} upper accent={['FREE']} width={820} />
        </div>
        <div style={{marginTop: 12}}>
          <Words text="BUT FREE IS NOT EMPTY" t={t} start={d * 0.3} per={0.08} size={72} upper accent={['EMPTY']} width={820} color={C.cyan} />
        </div>
        <div style={{marginTop: 40, fontFamily: FONT.head, fontSize: 30, fontWeight: 700, color: C.sub, width: 720,
          lineHeight: 1.45, opacity: clamp((t - d * 0.44) / 0.5)}}>
          The old bytes sit in their cells until something new is written over them.
        </div>
        <div style={{position: 'absolute', left: 0, top: 560, opacity: clamp((t - d * 0.6) / 0.5)}}>
          <Chip x={0} y={0} label="written in blocks, not one by one" t={t} at={d * 0.6} color={C.amber} size={24} />
        </div>
      </div>

      <div style={{position: 'absolute', left: 1000, top: 170, width: 800, height: 560, borderRadius: 26,
        background: 'rgba(8,17,31,0.8)', border: '1px solid rgba(34,211,238,0.16)', padding: 28}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 9}}>
          {Array.from({length: 84}).map((_, i) => {
            const old = i >= 46 && i <= 49;
            const isNew = i === 47;
            const nw = over > 0.5 && isNew;
            const op = old ? 0.35 + 0.55 * Math.abs(Math.sin(t * 1.6 + i)) : 0.2;
            return <div key={i} style={{height: 52, borderRadius: 4,
              background: nw ? C.cyan : old ? C.amber : 'rgba(159,179,204,0.18)',
              opacity: nw ? 1 : old ? (1 - freed * 0.25) * op : op * 1.0,
              transform: nw ? `scale(${lerp(0.6, 1, clamp((over - 0.5) * 2))})` : 'none'}} />;
          })}
        </div>
        <div style={{position: 'absolute', left: 28, bottom: 24, fontFamily: FONT.head, fontSize: 21, fontWeight: 800,
          letterSpacing: '0.16em', color: C.amber, opacity: freed}}>MARKED FREE · STILL READABLE</div>
        <div style={{position: 'absolute', right: 28, bottom: 24, fontFamily: FONT.head, fontSize: 21, fontWeight: 800,
          letterSpacing: '0.16em', color: C.cyan, opacity: clamp((over - 0.5) * 2)}}>OVERWRITTEN</div>
      </div>

      <div style={{position: 'absolute', left: 960, top: 830, opacity: clamp((t - d * 0.3) / 0.5)}}>
        <Dot size={90} t={t} mood="worried" lookX={0.4} squash={Math.sin(t * 4) * 0.12} />
      </div>
    </Stage>
  );
};
