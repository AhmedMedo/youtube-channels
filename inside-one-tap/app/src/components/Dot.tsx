import React from 'react';
import {C} from '../lib/theme';
import {clamp, lerp, eBack} from '../lib/anim';

type Mood = 'happy' | 'curious' | 'wow' | 'meh' | 'worried';

export const Dot: React.FC<{
  size: number; t: number; mood?: Mood; lookX?: number; lookY?: number;
  squash?: number; pop?: number; glow?: number; trail?: number;
}> = ({size, t, mood = 'happy', lookX = 0, lookY = 0, squash = 0, pop = 1, glow = 1, trail = 0}) => {
  const p = eBack(clamp(pop));
  const blinkPhase = ((t + size * 0.013) % 3.9);
  const blink = blinkPhase < 0.11 ? 0.12 : 1;
  const bob = Math.sin(t * 3.2) * 0.015;
  const sx = p * (1 + squash * 0.2 + bob);
  const sy = p * (1 - squash * 0.2 - bob);
  const eyeW = size * 0.17, eyeH = size * 0.2;
  const px = clamp(lookX, -1, 1) * eyeW * 0.3, py = clamp(lookY, -1, 1) * eyeH * 0.26;
  return (
    <div style={{width: size, height: size, position: 'relative', transform: `scale(${sx},${sy})`}}>
      {trail > 0 && [1, 2, 3].map((i) => (
        <div key={i} style={{position: 'absolute', inset: 0, borderRadius: '50%', background: C.amber,
          opacity: trail * 0.16 / i, transform: `translateX(${-i * size * 0.16}px) scale(${1 - i * 0.06})`}} />
      ))}
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%',
        background: 'radial-gradient(circle at 33% 27%, #FFE1A3 0%, #F5A524 40%, #DD7C06 76%, #A9540A 100%)',
        boxShadow: `0 0 ${70 * glow}px rgba(245,165,36,${0.5 * glow}), inset 0 ${-size * 0.1}px ${size * 0.2}px rgba(96,42,10,0.5)`}} />
      <div style={{position: 'absolute', left: '20%', top: '12%', width: '26%', height: '18%', borderRadius: '50%',
        background: 'rgba(255,255,255,0.75)', filter: `blur(${size * 0.02}px)`, transform: 'rotate(-18deg)'}} />
      {size > 44 && (
        <>
          <div style={{position: 'absolute', left: '24%', right: '24%', top: '40%', display: 'flex', justifyContent: 'space-between'}}>
            {[0, 1].map((i) => (
              <div key={i} style={{width: eyeW, height: eyeH * blink, borderRadius: '50%', background: '#FFF8EC',
                position: 'relative', overflow: 'hidden', boxShadow: 'inset 0 0 0 2px rgba(90,40,10,0.25)'}}>
                <div style={{position: 'absolute', left: '50%', top: '50%', width: eyeW * 0.52, height: eyeW * 0.52,
                  borderRadius: '50%', background: '#2A1608', transform: `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`}} />
              </div>
            ))}
          </div>
          {mood === 'wow' ? (
            <div style={{position: 'absolute', left: '44%', top: '64%', width: size * 0.13, height: size * 0.13,
              borderRadius: '50%', background: '#5B2A0B'}} />
          ) : mood === 'meh' ? (
            <div style={{position: 'absolute', left: '40%', top: '68%', width: size * 0.2, height: size * 0.03,
              borderRadius: 4, background: '#5B2A0B'}} />
          ) : mood === 'worried' ? (
            <div style={{position: 'absolute', left: '38%', top: '68%', width: size * 0.24, height: size * 0.1,
              borderRadius: '50% 50% 0 0', borderTop: `${size * 0.03}px solid #5B2A0B`}} />
          ) : (
            <div style={{position: 'absolute', left: '36%', top: '62%', width: size * 0.28, height: size * 0.13,
              borderBottom: `${Math.max(3, size * 0.035)}px solid #5B2A0B`, borderRadius: '0 0 100% 100%'}} />
          )}
        </>
      )}
    </div>
  );
};
