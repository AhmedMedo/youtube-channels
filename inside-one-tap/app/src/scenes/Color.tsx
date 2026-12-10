import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr} from '../lib/anim';
import {Words, Stage, PhotoArt, Panel} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Color: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const drain = pr(t, d * 0.34, d * 0.34 + 0.9);
  const q = pr(t, d * 0.6, d * 0.6 + 0.5);
  return (
    <Stage t={t} d={d} tint="rgba(139,92,246,0.08)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 880}}>
        <Words text="YOUR CAMERA CANNOT SEE COLOR" t={t} start={0.15} per={0.08} size={96} upper
          accent={['COLOR']} width={880} />
        <div style={{marginTop: 30, opacity: clamp((t - d * 0.45) / 0.4), fontFamily: FONT.head, fontSize: 34,
          color: C.sub, fontWeight: 700, letterSpacing: '0.02em'}}>It has no idea what red is.</div>
      </div>

      <div style={{position: 'absolute', left: 1090, top: 210, width: 620, height: 640, opacity: eOut(clamp(t / 0.6)),
        transform: `translateX(${(1 - eOut(clamp(t / 0.6))) * 80}px)`}}>
        <div style={{position: 'absolute', inset: -14, borderRadius: 30, background: 'rgba(241,245,249,0.06)',
          border: '1px solid rgba(241,245,249,0.18)'}} />
        <PhotoArt w={620} h={640} t={t} radius={22} gray={drain} dim={drain * 0.25} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: q, transform: `scale(${lerp(1.4, 1, eOut(q))})`}}>
          <div style={{fontFamily: FONT.num, fontSize: 150, fontWeight: 600, color: C.red,
            filter: `saturate(${1 - drain})`, textShadow: '0 10px 60px rgba(0,0,0,0.6)'}}>?</div>
        </div>
        <div style={{position: 'absolute', left: 26, top: 26, display: 'flex', gap: 12}}>
          {['R', 'G', 'B'].map((k, i) => (
            <div key={k} style={{width: 62, height: 62, borderRadius: 14, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontFamily: FONT.num, fontSize: 30, fontWeight: 600,
              background: [C.red, C.green, '#3B82F6'][i], opacity: 0.35 + 0.65 * (1 - drain),
              filter: `grayscale(${drain})`, color: '#050B15'}}>{k}</div>
          ))}
        </div>
      </div>

      <div style={{position: 'absolute', left: 960, top: 120, opacity: eOut(pr(t, 0.6, 1.2))}}>
        <Dot size={96} t={t} mood="worried" lookX={0.4} lookY={0.3} squash={Math.sin(t * 2.4) * 0.12} />
      </div>
    </Stage>
  );
};
