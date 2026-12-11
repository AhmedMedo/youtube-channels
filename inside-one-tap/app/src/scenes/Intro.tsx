import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eBack, eOut, lerp, pr} from '../lib/anim';
import {Words, Stage} from '../components/Bits';
import {Dot} from '../components/Dot';

// Ep5 b02: the promise of the episode. Three stops, timed to "what off really means / what keeps running / goes quiet".
export const Intro: React.FC<{d: number; marks?: number[]}> = ({d, marks}) => {
  const t = useCurrentFrame() / 30;
  const m = marks || [3.1, 5.1, 7.1];
  const items = [
    {k: '01', label: 'What off really means', icon: 'I'},
    {k: '02', label: 'What keeps running in the dark', icon: 'II'},
    {k: '03', label: 'When it finally goes quiet', icon: 'III'},
  ];
  const brand = pr(t, 10.7, 11.3);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center'}}>
        <Words text="YOUR PHONE NEVER REALLY TURNS OFF" t={t} start={0.15} per={0.09} size={92} upper align="center"
          accent={['NEVER']} width={1500} />
      </div>
      <div style={{position: 'absolute', left: 240, right: 240, top: 470, display: 'flex', gap: 36}}>
        {items.map((it, i) => {
          const p = clamp((t - m[i]) / 0.45);
          return (
            <div key={i} style={{flex: 1, height: 250, borderRadius: 30, padding: 30, position: 'relative',
              background: `linear-gradient(160deg, ${C.panel}, rgba(8,17,31,0.92))`,
              border: `2px solid ${i === 1 ? 'rgba(245,165,36,0.6)' : 'rgba(34,211,238,0.3)'}`,
              opacity: p, transform: `translateY(${(1 - eOut(p)) * 40}px) scale(${lerp(0.94, 1, eBack(p))})`}}>
              <div style={{fontFamily: FONT.num, fontSize: 30, fontWeight: 600, color: C.sub}}>{it.k}</div>
              <div style={{position: 'absolute', right: 30, top: 22, fontSize: 64, color: i === 1 ? C.amber : C.cyan}}>{it.icon}</div>
              <div style={{position: 'absolute', left: 30, right: 30, bottom: 30, fontFamily: FONT.head, fontSize: 40,
                fontWeight: 900, color: C.white, lineHeight: 1.1}}>{it.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center',
        alignItems: 'center', gap: 22, opacity: brand, transform: `scale(${lerp(0.9, 1, eBack(brand))})`}}>
        <Dot size={84} t={t} mood="happy" pop={brand} />
        <div style={{fontFamily: FONT.head, fontSize: 54, fontWeight: 900, letterSpacing: '0.12em', color: C.white}}>
          INSIDE <span style={{color: C.amber}}>ONE TAP</span></div>
      </div>
    </Stage>
  );
};
