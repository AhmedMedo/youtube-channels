import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './lib/theme';
import {Dot} from './components/Dot';
import {PhotoArt} from './components/Bits';

export const Thumb: React.FC = () => {
  return (
    <AbsoluteFill style={{background: `radial-gradient(820px 640px at 78% 46%, #16304E 0%, #0A1524 45%, ${C.bg0} 78%, #02060D 100%)`, fontFamily: FONT.head}}>
      <div style={{position: 'absolute', left: 60, top: 46, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 11, height: 11, borderRadius: '50%', background: C.amber, boxShadow: '0 0 16px rgba(245,165,36,0.95)'}} />
        <div style={{fontSize: 23, fontWeight: 800, letterSpacing: '0.24em', color: C.sub}}>INSIDE ONE TAP</div>
      </div>

      <div style={{position: 'absolute', left: 58, top: 150, width: 780, fontSize: 74, fontWeight: 900, lineHeight: 1.0,
        letterSpacing: '-0.035em', color: C.white, whiteSpace: 'nowrap'}}>
        YOU DELETED IT.
      </div>
      <div style={{position: 'absolute', left: 58, top: 246, width: 780, fontSize: 86, fontWeight: 900, lineHeight: 0.98,
        letterSpacing: '-0.035em', color: C.amber}}>
        <div>IT IS STILL</div>
        <div>THERE.</div>
      </div>
      <div style={{position: 'absolute', left: 62, top: 452, width: 330, height: 9, borderRadius: 5, background: C.cyan,
        boxShadow: '0 0 26px rgba(34,211,238,0.55)'}} />

      <div style={{position: 'absolute', right: 64, top: 96, width: 460, height: 330, borderRadius: 24,
        border: '3px dashed rgba(245,165,36,0.8)', background: 'rgba(8,17,31,0.6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{opacity: 0.3}}><PhotoArt w={420} h={292} t={0.6} radius={18} /></div>
      </div>
      <div style={{position: 'absolute', right: 64, top: 444, width: 460, textAlign: 'center', fontSize: 24,
        fontWeight: 900, letterSpacing: '0.2em', color: C.amber}}>STILL ON THE CHIP</div>

      <div style={{position: 'absolute', right: 96, top: 492}}>
        <Dot size={172} t={0.8} mood="curious" lookX={-0.6} lookY={-0.4} squash={0.1} glow={1.1} />
      </div>
    </AbsoluteFill>
  );
};
