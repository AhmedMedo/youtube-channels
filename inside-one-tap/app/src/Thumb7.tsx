import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './lib/theme';
import {Dot} from './components/Dot';
import {PhotoArt} from './components/Bits';
import {MapBg, Pin} from './scenes/ep6/Parts';

const shadow = '0 6px 30px rgba(0,0,0,0.6)';
// Ep 7 thumbnail: a photo whose corner opens onto a map pin. Text carries a different fact from the title.
export const Thumb7: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(700px 560px at 72% 50%, #173455 0%, #0A1524 48%, ${C.bg0} 80%, #02060D 100%)`, fontFamily: FONT.head}}>
    <div style={{position: 'absolute', left: 60, top: 46, display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 11, height: 11, borderRadius: '50%', background: C.amber, boxShadow: '0 0 16px rgba(245,165,36,0.95)'}} />
      <div style={{fontSize: 23, fontWeight: 800, letterSpacing: '0.24em', color: C.sub}}>INSIDE ONE TAP</div>
    </div>
    <div style={{position: 'absolute', left: 680, top: 90, width: 520, height: 400, transform: 'rotate(-4deg)', borderRadius: 22,
      border: '8px solid #F1F5F9', background: '#F1F5F9', boxShadow: '0 40px 100px rgba(0,0,0,0.6)'}}>
      <PhotoArt w={504} h={384} t={0.8} radius={14} />
    </div>
    <MapBg x={860} y={360} w={360} h={300} p={1}>
      <Pin x={180} y={170} p={1} size={110} icon="⌂" />
    </MapBg>
    <div style={{position: 'absolute', left: 870, top: 600, padding: '12px 20px', borderRadius: 16, background: 'rgba(10,22,38,0.94)',
      border: `3px solid ${C.amber}`, fontFamily: FONT.num, fontSize: 30, fontWeight: 600, color: C.amber}}>51.5072° N · 0.1276° W</div>
    <div style={{position: 'absolute', left: 58, top: 170, fontSize: 124, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.045em', color: C.white, textShadow: shadow}}>
      <div>YOUR</div><div>ADDRESS</div><div style={{color: C.amber}}>IS INSIDE</div>
    </div>
    <div style={{position: 'absolute', left: 20, bottom: 20}}>
      <Dot size={110} t={0.8} mood="worried" lookX={0.8} lookY={-0.2} squash={0.1} glow={1.1} />
    </div>
  </AbsoluteFill>
);
