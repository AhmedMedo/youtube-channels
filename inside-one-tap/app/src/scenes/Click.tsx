import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr, rnd} from '../lib/anim';
import {Words, Stage, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Click: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const mute = pr(t, d * 0.16, d * 0.16 + 0.8);
  const burst = pr(t, d * 0.34, d * 0.34 + 0.5);
  const legal = pr(t, d * 0.46, d * 0.46 + 0.6);
  return (
    <Stage t={t} d={d} tint="rgba(245,165,36,0.08)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 900}}>
        <Words text="THAT CLICK IS PLAYED" t={t} start={0.12} per={0.09} size={96} upper accent={['PLAYED']} width={900} />
        <div style={{marginTop: 14, fontFamily: FONT.head, fontSize: 32, fontWeight: 700, color: C.sub,
          opacity: clamp((t - d * 0.35) / 0.4)}}>Like a ringtone. There is no shutter to hear.</div>
      </div>

      <div style={{position: 'absolute', left: 150, top: 430, width: 620, height: 470, borderRadius: 28,
        background: 'rgba(8,17,31,0.75)', border: '1px solid rgba(34,211,238,0.22)'}}>
        <div style={{position: 'absolute', left: 40, top: 40, width: 190, height: 190, borderRadius: '50%',
          border: `3px solid ${C.sub}`, opacity: 0.6}} />
        {Array.from({length: 6}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 135, top: 60, width: 3, height: 150, background: C.sub,
            opacity: 0.35, transformOrigin: 'bottom center', transform: `rotate(${i * 60}deg) translateY(0px)`}} />
        ))}
        <div style={{position: 'absolute', left: 40, top: 40, width: 190, height: 190, borderRadius: '50%',
          border: `4px solid ${C.red}`, opacity: clamp(burst)}} />
        <div style={{position: 'absolute', left: 60, top: 250, fontFamily: FONT.head, fontSize: 26, fontWeight: 800,
          letterSpacing: '0.14em', color: C.red, opacity: clamp(burst)}}>NO MOVING SHUTTER</div>

        <div style={{position: 'absolute', right: 46, top: 60, width: 250, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{position: 'relative', width: 60, height: 60, borderRadius: 12, background: 'rgba(34,211,238,0.12)',
            border: '1.5px solid rgba(34,211,238,0.4)'}}>
            <div style={{position: 'absolute', left: 18, top: 20, width: 14, height: 20, borderRadius: 3, background: C.cyan}} />
            <div style={{position: 'absolute', left: 32, top: 16, width: 0, height: 0, borderTop: '14px solid transparent',
              borderBottom: '14px solid transparent', borderRight: `18px solid ${C.cyan}`}} />
          </div>
          <div style={{flex: 1, height: 10, borderRadius: 5, background: 'rgba(34,211,238,0.15)'}}>
            <div style={{width: `${lerp(70, 0, eOut(mute))}%`, height: '100%', borderRadius: 5, background: C.cyan}} />
          </div>
        </div>
        <div style={{position: 'absolute', right: 46, top: 140, fontFamily: FONT.num, fontSize: 26, color: C.sub,
          opacity: clamp(mute)}}>volume 0</div>

        <div style={{position: 'absolute', left: 40, bottom: 46, display: 'flex', alignItems: 'flex-end', gap: 7,
          height: 90, opacity: clamp(burst)}}>
          {Array.from({length: 14}).map((_, i) => {
            const h = 20 + rnd(i * 4.3) * 70 * Math.abs(Math.sin(t * 8 + i));
            return <div key={i} style={{width: 8, height: h, borderRadius: 4, background: C.amber, opacity: 0.9}} />;
          })}
        </div>
        <div style={{position: 'absolute', left: 268, bottom: 52, fontFamily: FONT.num, fontSize: 54, color: C.amber,
          fontWeight: 600, opacity: clamp(burst), transform: `scale(${lerp(1.6, 1, eBack(burst))})`}}>CLICK</div>
      </div>

      <div style={{position: 'absolute', left: 880, top: 470, width: 880, opacity: clamp(legal)}}>
        <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 800, letterSpacing: '0.16em', color: C.sub,
          marginBottom: 20}}>IN SOME COUNTRIES YOU CANNOT MUTE IT</div>
        <div style={{display: 'flex', gap: 20}}>
          {[['SET BY THE REGION', 'not by you'], ['VOLUME 0', 'it still plays']].map(([n, sub], i) => (
            <div key={n} style={{padding: '22px 28px', borderRadius: 18, background: 'rgba(245,165,36,0.12)',
              border: `1.5px solid ${C.amber}`, transform: `scale(${lerp(1.15, 1, eBack(clamp(legal * 1.3 - i * 0.2)))})`}}>
              <div style={{fontFamily: FONT.head, fontSize: 34, fontWeight: 900, color: C.amber}}>{n}</div>
              <div style={{fontFamily: FONT.head, fontSize: 22, fontWeight: 700, color: C.sub, marginTop: 6}}>
                {sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{position: 'absolute', left: 1680, top: 180, opacity: clamp((t - d * 0.3) / 0.5)}}>
        <Dot size={104} t={t} mood="wow" lookX={-0.6} squash={Math.sin(t * 5) * 0.16} glow={1.1} />
      </div>
    </Stage>
  );
};
