import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './lib/theme';
import {Dot} from './components/Dot';
import {Phone} from './components/Kit';

const Brand: React.FC = () => (
  <div style={{position: 'absolute', left: 60, top: 46, display: 'flex', alignItems: 'center', gap: 12}}>
    <div style={{width: 11, height: 11, borderRadius: '50%', background: C.amber, boxShadow: '0 0 16px rgba(245,165,36,0.95)'}} />
    <div style={{fontSize: 23, fontWeight: 800, letterSpacing: '0.24em', color: C.sub}}>INSIDE ONE TAP</div>
  </div>
);
const shadow = '0 6px 30px rgba(0,0,0,0.6)';

// Option A: a dead phone (0%) paying at a reader. "0% STILL PAYS".
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(700px 560px at 72% 52%, #2A1A0C 0%, #120D10 48%, ${C.bg0} 80%, #02060D 100%)`, fontFamily: FONT.head}}>
    <Brand />
    {/* card reader */}
    <div style={{position: 'absolute', left: 1010, top: 250, width: 200, height: 260, borderRadius: 28, background: 'linear-gradient(160deg,#25364D,#141F2F)',
      border: '4px solid #33465F', boxShadow: '0 40px 100px rgba(0,0,0,0.6)'}}>
      <div style={{position: 'absolute', left: 40, top: 40, width: 120, height: 120, borderRadius: '50%', background: 'rgba(52,211,153,0.18)', border: `5px solid ${C.green}`,
        boxShadow: '0 0 40px rgba(52,211,153,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width="62" height="62" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={C.green} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 190, height: 14, borderRadius: 7, background: '#33465F'}} />
    </div>
    {/* contactless waves */}
    {[0, 1, 2].map((i) => (
      <div key={i} style={{position: 'absolute', left: 900 + i * 34, top: 300 + i * -10, width: 60, height: 160 + i * 20, borderRadius: '50%',
        borderRight: `7px solid rgba(245,165,36,${0.95 - i * 0.25})`, boxShadow: 'none'}} />
    ))}
    <Phone x={640} y={110} w={270} h={540} tilt={-10} dark={1} over={
      <>
        <div style={{position: 'absolute', left: '50%', top: 220, width: 130, height: 64, marginLeft: -65, borderRadius: 14, border: '6px solid #9FB3CC'}}>
          <div style={{position: 'absolute', left: 6, top: 6, width: 12, height: 40, borderRadius: 4, background: C.red, boxShadow: '0 0 18px rgba(239,68,68,0.9)'}} />
          <div style={{position: 'absolute', right: -16, top: 16, width: 8, height: 20, borderRadius: 3, background: '#9FB3CC'}} />
        </div>
      </>} />
    <div style={{position: 'absolute', left: 58, top: 150, fontSize: 210, fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.05em', color: C.red, textShadow: shadow, fontFamily: FONT.num}}>0%</div>
    <div style={{position: 'absolute', left: 58, top: 360, fontSize: 112, fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.035em', color: C.white, textShadow: shadow}}>
      <div>STILL</div><div style={{color: C.amber}}>PAYS</div>
    </div>
    <div style={{position: 'absolute', right: 40, bottom: 26}}>
      <Dot size={110} t={0.8} mood="curious" lookX={-0.8} lookY={-0.2} squash={0.1} glow={1.1} />
    </div>
  </AbsoluteFill>
);

// Option B: a switched-off phone, its location still showing on a map. "OFF. STILL FOUND."
export const ThumbB: React.FC = () => {
  const grid = [];
  for (let i = 0; i < 9; i++) grid.push(<div key={'h' + i} style={{position: 'absolute', left: 0, right: 0, top: i * 90, height: 2, background: 'rgba(34,211,238,0.10)'}} />);
  for (let i = 0; i < 9; i++) grid.push(<div key={'v' + i} style={{position: 'absolute', top: 0, bottom: 0, left: i * 90, width: 2, background: 'rgba(34,211,238,0.10)'}} />);
  return (
    <AbsoluteFill style={{background: `radial-gradient(700px 560px at 72% 52%, #173455 0%, #0A1524 48%, ${C.bg0} 80%, #02060D 100%)`, fontFamily: FONT.head}}>
      <div style={{position: 'absolute', left: 560, top: 0, width: 720, height: 720, overflow: 'hidden', opacity: 0.9, WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 35%)', maskImage: 'linear-gradient(90deg, transparent 0%, #000 35%)'}}>{grid}
        <div style={{position: 'absolute', left: 80, top: 420, width: 640, height: 26, background: 'rgba(159,179,204,0.18)', transform: 'rotate(-18deg)'}} />
        <div style={{position: 'absolute', left: 360, top: -40, width: 26, height: 820, background: 'rgba(159,179,204,0.14)', transform: 'rotate(12deg)'}} />
      </div>
      <Brand />
      <Phone x={700} y={150} w={250} h={500} tilt={-6} dark={1} over={
        <div style={{position: 'absolute', left: 0, right: 0, top: 190, display: 'flex', justifyContent: 'center'}}>
          <svg width="96" height="96" viewBox="0 0 24 24"><path d="M12 3v8" stroke="#5B6B80" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M6.3 6.8a8 8 0 1 0 11.4 0" fill="none" stroke="#5B6B80" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </div>} />
      {/* pin floating above the phone */}
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', left: 1060 - 70 - i * 50, top: 210 - 30 - i * 50, width: 140 + i * 100, height: 60 + i * 40, borderRadius: '50%',
          border: `4px solid rgba(245,165,36,${0.6 - i * 0.25})`, transform: 'translateY(120px)'}} />
      ))}
      <div style={{position: 'absolute', left: 1000, top: 140}}>
        <div style={{position: 'absolute', left: -50, top: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,165,36,0.5) 0%, rgba(245,165,36,0) 70%)'}} />
        <svg width="120" height="155" viewBox="0 0 48 62">
          <path d="M24 2C12.4 2 3 11.2 3 22.6 3 38 24 60 24 60s21-22 21-37.4C45 11.2 35.6 2 24 2z" fill={C.amber} />
          <circle cx="24" cy="22" r="8" fill="#0A1422" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 58, top: 160, fontSize: 168, fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.045em', color: C.white, textShadow: shadow}}>OFF.</div>
      <div style={{position: 'absolute', left: 58, top: 330, fontSize: 112, fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.035em', color: C.amber, textShadow: shadow}}>
        <div>STILL</div><div>FOUND</div>
      </div>
      <div style={{position: 'absolute', right: 40, bottom: 26}}>
        <Dot size={110} t={0.8} mood="curious" lookX={-0.7} lookY={-0.4} squash={0.1} glow={1.1} />
      </div>
    </AbsoluteFill>
  );
};
