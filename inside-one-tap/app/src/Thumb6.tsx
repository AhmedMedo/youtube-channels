import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './lib/theme';
import {Dot} from './components/Dot';
import {MapBg, Pin, Moon} from './scenes/ep6/Parts';

const shadow = '0 6px 30px rgba(0,0,0,0.6)';
// Ep 6 thumbnail: a map with a home pin under a moon, and the phone's own entry for it.
// Text carries a different fact from the title ("IT KEEPS A LIST").
export const Thumb6: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(700px 560px at 74% 50%, #173455 0%, #0A1524 48%, ${C.bg0} 80%, #02060D 100%)`, fontFamily: FONT.head}}>
    <div style={{position: 'absolute', left: 60, top: 46, display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 11, height: 11, borderRadius: '50%', background: C.amber, boxShadow: '0 0 16px rgba(245,165,36,0.95)'}} />
      <div style={{fontSize: 23, fontWeight: 800, letterSpacing: '0.24em', color: C.sub}}>INSIDE ONE TAP</div>
    </div>
    <MapBg x={640} y={70} w={600} h={580} p={1}>
      <Pin x={330} y={330} p={1} size={120} icon="⌂" />
    </MapBg>
    <Moon x={1080} y={100} size={110} p={1} />
    <div style={{position: 'absolute', left: 700, top: 470, width: 480, padding: '22px 28px', borderRadius: 24, background: 'rgba(10,22,38,0.94)',
      border: `3px solid ${C.amber}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 30px rgba(245,165,36,0.35)'}}>
      <div style={{fontSize: 40, fontWeight: 900, color: C.white}}>Home</div>
      <div style={{fontSize: 32, fontWeight: 800, color: C.amber, fontFamily: FONT.num}}>11:02 PM – 7:14 AM</div>
    </div>
    <div style={{position: 'absolute', left: 58, top: 170, fontSize: 136, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.045em', color: C.white, textShadow: shadow}}>
      <div>IT KEEPS</div><div style={{color: C.amber}}>A LIST</div>
    </div>
    <div style={{position: 'absolute', left: 20, bottom: 20}}>
      <Dot size={110} t={0.8} mood="curious" lookX={0.8} lookY={-0.2} squash={0.1} glow={1.1} />
    </div>
  </AbsoluteFill>
);
