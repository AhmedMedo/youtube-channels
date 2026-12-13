import React from 'react';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp} from '../../lib/anim';
import {Grid} from '../../components/Bits';

// Map pin.
export const Pin: React.FC<{x: number; y: number; p: number; color?: string; size?: number; icon?: string}> =
  ({x, y, p, color = C.amber, size = 70, icon}) => (
  <div style={{position: 'absolute', left: x - size / 2, top: y - size * 1.3, width: size, height: size * 1.3, opacity: clamp(p * 2),
    transform: `translateY(${(1 - eBack(p)) * -60}px)`}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: size, height: size, transform: 'rotate(-45deg)',
      borderRadius: '50% 50% 50% 0', background: color, boxShadow: `0 0 30px ${color}`}} />
    <div style={{position: 'absolute', left: size * 0.22, top: size * 0.2, width: size * 0.56, height: size * 0.56, borderRadius: '50%',
      background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.32, color: C.white}}>{icon}</div>
  </div>
);

// A dark street map.
export const MapBg: React.FC<{x: number; y: number; w: number; h: number; p: number; children?: any}> = ({x, y, w, h, p, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 30, overflow: 'hidden', opacity: eOut(p),
    transform: `scale(${lerp(0.95, 1, eOut(p))})`,
    background: 'linear-gradient(160deg,#0F2238,#0A1626)', border: '2px solid rgba(34,211,238,0.2)'}}>
    <Grid cols={12} rows={8} x={0} y={0} w={w} h={h} op={0.1} />
    <div style={{position: 'absolute', left: -40, top: h * 0.58, width: w + 80, height: 26, background: 'rgba(159,179,204,0.18)', transform: 'rotate(-8deg)'}} />
    <div style={{position: 'absolute', left: w * 0.42, top: -40, width: 22, height: h + 80, background: 'rgba(159,179,204,0.14)', transform: 'rotate(12deg)'}} />
    <div style={{position: 'absolute', left: -40, top: h * 0.22, width: w + 80, height: 16, background: 'rgba(159,179,204,0.1)', transform: 'rotate(4deg)'}} />
    <div style={{position: 'absolute', left: w * 0.06, top: h * 0.08, width: w * 0.24, height: h * 0.26, borderRadius: 30, background: 'rgba(52,211,153,0.12)'}} />
    <div style={{position: 'absolute', right: w * 0.06, bottom: h * 0.06, width: w * 0.2, height: h * 0.2, borderRadius: 30, background: 'rgba(34,211,238,0.08)'}} />
    {children}
  </div>
);

// One row of an iOS-style settings list.
export const Row: React.FC<{label: string; on?: number; hi?: number; y: number; w: number; chev?: boolean; small?: boolean}> =
  ({label, on, hi = 0, y, w, chev = true, small = false}) => (
  <div style={{position: 'absolute', left: 16, top: y, width: w - 32, height: small ? 58 : 66, borderRadius: 14, padding: '0 18px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: `rgba(${hi > 0 ? '245,165,36' : '19,39,65'},${hi > 0 ? 0.18 + 0.1 * hi : 0.85})`,
    border: `2px solid rgba(245,165,36,${0.9 * hi})`, boxShadow: hi > 0 ? `0 0 ${24 * hi}px rgba(245,165,36,0.5)` : 'none'}}>
    <div style={{fontFamily: FONT.head, fontSize: small ? 20 : 23, fontWeight: 800, color: C.white, whiteSpace: 'nowrap'}}>{label}</div>
    {on !== undefined
      ? <div style={{width: 64, height: 38, borderRadius: 19, background: on > 0.5 ? C.green : '#33465E', position: 'relative', flexShrink: 0}}>
          <div style={{position: 'absolute', top: 4, left: 4 + on * 26, width: 30, height: 30, borderRadius: '50%', background: '#fff'}} /></div>
      : chev && <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 900, color: C.sub}}>›</div>}
  </div>
);

// A padlock.
export const Lock: React.FC<{x: number; y: number; s?: number; p: number; color?: string; open?: number}> =
  ({x, y, s = 1, p, color = C.amber, open = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 120 * s, height: 140 * s, opacity: clamp(p * 2),
    transform: `scale(${eBack(p)})`, transformOrigin: 'center bottom'}}>
    <div style={{position: 'absolute', left: 24 * s, top: -open * 26 * s, width: 72 * s, height: 70 * s, borderRadius: `${36 * s}px ${36 * s}px 0 0`,
      border: `${12 * s}px solid ${color}`, borderBottom: 'none'}} />
    <div style={{position: 'absolute', left: 0, top: 58 * s, width: 120 * s, height: 82 * s, borderRadius: 18 * s, background: color,
      boxShadow: `0 0 ${40 * s}px ${color}`}}>
      <div style={{position: 'absolute', left: 50 * s, top: 24 * s, width: 20 * s, height: 32 * s, borderRadius: 10 * s, background: C.ink}} />
    </div>
  </div>
);

// A key.
export const KeyIcon: React.FC<{x: number; y: number; s?: number; p: number; color?: string}> = ({x, y, s = 1, p, color = C.amber}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 140 * s, height: 60 * s, opacity: clamp(p * 2), transform: `scale(${eBack(p)})`}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 60 * s, height: 60 * s, borderRadius: '50%', border: `${12 * s}px solid ${color}`,
      boxShadow: `0 0 ${20 * s}px ${color}`}} />
    <div style={{position: 'absolute', left: 54 * s, top: 24 * s, width: 86 * s, height: 12 * s, borderRadius: 6 * s, background: color}} />
    <div style={{position: 'absolute', left: 108 * s, top: 30 * s, width: 12 * s, height: 22 * s, background: color}} />
    <div style={{position: 'absolute', left: 126 * s, top: 30 * s, width: 12 * s, height: 16 * s, background: color}} />
  </div>
);

// Simple device silhouettes: phone, tablet, laptop.
export const Device: React.FC<{kind: 'phone' | 'tablet' | 'laptop'; x: number; y: number; p: number; s?: number; glow?: number;
  label?: string; dim?: number; color?: string}> = ({kind, x, y, p, s = 1, glow = 0, label, dim = 0, color = C.cyan}) => {
  const W = (kind === 'phone' ? 110 : kind === 'tablet' ? 190 : 260) * s;
  const H = (kind === 'phone' ? 210 : kind === 'tablet' ? 250 : 160) * s;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, width: W, height: H + 60, opacity: clamp(p * 2) * (1 - dim * 0.55),
      transform: `translateY(${(1 - eOut(p)) * 40}px)`}}>
      <div style={{position: 'absolute', left: kind === 'laptop' ? W * 0.08 : 0, top: 0, width: kind === 'laptop' ? W * 0.84 : W,
        height: kind === 'laptop' ? H * 0.82 : H, borderRadius: (kind === 'phone' ? 20 : 16) * s, background: 'linear-gradient(170deg,#1B3A5C,#0E1D31)',
        border: `${5 * s}px solid ${glow > 0 ? color : '#2B3A4E'}`, boxShadow: glow > 0 ? `0 0 ${40 * glow}px ${color}` : '0 20px 60px rgba(0,0,0,0.5)'}} />
      {kind === 'laptop' && <div style={{position: 'absolute', left: 0, top: H * 0.82, width: W, height: H * 0.12, borderRadius: `0 0 ${14 * s}px ${14 * s}px`,
        background: '#2B3A4E'}} />}
      {label && <div style={{position: 'absolute', left: -60, right: -60, top: H + 14, textAlign: 'center', fontFamily: FONT.head, fontSize: 24 * Math.max(0.8, s),
        fontWeight: 900, letterSpacing: '0.1em', color: C.sub}}>{label}</div>}
    </div>
  );
};

// Moon icon.
export const Moon: React.FC<{x: number; y: number; size?: number; p: number}> = ({x, y, size = 90, p}) => (
  <div style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%', opacity: clamp(p * 2),
    transform: `scale(${eBack(p)})`, boxShadow: `inset ${-size * 0.26}px ${-size * 0.06}px 0 0 ${C.amberLt}`, filter: 'drop-shadow(0 0 18px rgba(255,194,61,0.6))'}} />
);

// Card with a title and lines.
export const Card: React.FC<{x: number; y: number; w: number; h: number; p: number; title?: string; children?: any; border?: string}> =
  ({x, y, w, h, p, title, children, border = 'rgba(34,211,238,0.25)'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, padding: 28, boxSizing: 'border-box',
    background: 'linear-gradient(160deg,#132741,rgba(8,17,31,0.92))', border: `2px solid ${border}`,
    boxShadow: '0 30px 90px rgba(0,0,0,0.45)', opacity: eOut(p), transform: `translateY(${(1 - eOut(p)) * 30}px)`}}>
    {title && <div style={{fontFamily: FONT.head, fontSize: 24, fontWeight: 900, letterSpacing: '0.14em', color: C.sub, marginBottom: 16}}>{title}</div>}
    {children}
  </div>
);
