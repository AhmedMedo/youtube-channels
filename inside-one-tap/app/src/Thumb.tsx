import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './lib/theme';
import {Dot} from './components/Dot';
import {Phone} from './components/Kit';

// Ep5 thumbnail: a real phone, screen dark, still sending its location. Three words.
export const Thumb: React.FC = () => {
  const ring = (r: number, a: number) => (
    <div style={{position: 'absolute', left: 930 - r, top: 372 - r, width: r * 2, height: r * 2, borderRadius: '50%',
      border: `4px solid rgba(34,211,238,${a})`, boxShadow: `0 0 30px rgba(34,211,238,${a * 0.6})`}} />
  );
  return (
    <AbsoluteFill style={{background: `radial-gradient(700px 560px at 73% 52%, #173455 0%, #0A1524 48%, ${C.bg0} 80%, #02060D 100%)`, fontFamily: FONT.head}}>
      <div style={{position: 'absolute', left: 60, top: 46, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 11, height: 11, borderRadius: '50%', background: C.amber, boxShadow: '0 0 16px rgba(245,165,36,0.95)'}} />
        <div style={{fontSize: 23, fontWeight: 800, letterSpacing: '0.24em', color: C.sub}}>INSIDE ONE TAP</div>
      </div>

      {ring(250, 0.22)}{ring(330, 0.13)}{ring(410, 0.07)}

      <Phone x={790} y={92} w={290} h={560} tilt={8} dark={1} over={
        <>
          <div style={{position: 'absolute', left: '50%', top: 272, width: 240, height: 240, marginLeft: -120, marginTop: -120, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(245,165,36,0.45) 0%, rgba(245,165,36,0.12) 40%, rgba(245,165,36,0) 70%)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 210, display: 'flex', justifyContent: 'center'}}>
            <svg width="96" height="124" viewBox="0 0 48 62">
              <path d="M24 2C12.4 2 3 11.2 3 22.6 3 38 24 60 24 60s21-22 21-37.4C45 11.2 35.6 2 24 2z" fill={C.amber} />
              <circle cx="24" cy="22" r="8" fill="#0A1422" />
            </svg>
          </div>
          <div style={{position: 'absolute', right: 22, top: 22, width: 40, height: 18, borderRadius: 5, border: '2.5px solid #9FB3CC'}}>
            <div style={{position: 'absolute', left: 2, top: 2, width: 4, height: 9, borderRadius: 2, background: C.red}} />
          </div>
        </>} />

      <div style={{position: 'absolute', left: 58, top: 170, fontSize: 132, fontWeight: 900, lineHeight: 0.92,
        letterSpacing: '-0.04em', color: C.amber, textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>NEVER</div>
      <div style={{position: 'absolute', left: 58, top: 300, fontSize: 104, fontWeight: 900, lineHeight: 0.95,
        letterSpacing: '-0.035em', color: C.white, textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>
        <div>REALLY</div><div>OFF</div>
      </div>
      <div style={{position: 'absolute', left: 62, top: 520, width: 300, height: 9, borderRadius: 5, background: C.cyan,
        boxShadow: '0 0 26px rgba(34,211,238,0.55)'}} />

      <div style={{position: 'absolute', right: 40, bottom: 26}}>
        <Dot size={120} t={0.8} mood="curious" lookX={-0.7} lookY={-0.3} squash={0.1} glow={1.1} />
      </div>
    </AbsoluteFill>
  );
};
