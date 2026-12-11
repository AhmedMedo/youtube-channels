import React from 'react';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Words} from './Bits';

// A phone mockup. `screen` is drawn inside; `dark` 0..1 blacks the screen; `buzz` shakes it.
export const Phone: React.FC<{x: number; y: number; w?: number; h?: number; dark?: number; buzz?: number;
  screen?: any; over?: any; tilt?: number; frame?: string; pixel?: boolean; side?: number}> =
  ({x, y, w = 380, h = 780, dark = 0, buzz = 0, screen, over, tilt = 0, frame = '#1F2B3B', pixel = false, side = 0}) => {
  const sh = buzz > 0 ? Math.sin(buzz * 90) * 7 * clamp(buzz * 3) * clamp((1 - buzz) * 3) : 0;
  return (
    <div style={{position: 'absolute', left: x + sh, top: y, width: w, height: h, transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', right: -9, top: h * 0.24, width: 8, height: h * 0.11, borderRadius: 4,
        background: side > 0 ? C.amber : '#2B3A4E', boxShadow: side > 0 ? `0 0 ${20 * side}px rgba(245,165,36,0.9)` : 'none'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: w * 0.15, background: '#0A0F18',
        border: `${Math.round(w * 0.024)}px solid ${frame}`, boxShadow: '0 50px 140px rgba(0,0,0,0.65)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg,#1B3A5C,#0E1D31 60%,#0A1422)'}}>{screen}</div>
        <div style={{position: 'absolute', inset: 0, background: '#000', opacity: dark}} />
        {pixel
          ? <div style={{position: 'absolute', left: '50%', top: 18, width: 16, height: 16, marginLeft: -8, borderRadius: '50%', background: '#000', border: '2px solid #222'}} />
          : <div style={{position: 'absolute', left: '50%', top: 16, width: w * 0.3, height: 30, marginLeft: -w * 0.15, borderRadius: 16, background: '#000'}} />}
        {over}
      </div>
    </div>
  );
};

// Left-column copy block: a big headline, an optional sub line and a source chip.
export const Copy: React.FC<{t: number; head: string; at?: number; accent?: string[]; size?: number; sub?: string; subAt?: number;
  x?: number; y?: number; w?: number}> = ({t, head, at = 0.15, accent = [], size = 84, sub, subAt = 1, x = 110, y = 160, w = 820}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}>
    <Words text={head} t={t} start={at} per={0.08} size={size} upper accent={accent} width={w} />
    {sub && <div style={{marginTop: 22, fontFamily: FONT.head, fontSize: 36, fontWeight: 700, color: C.sub, lineHeight: 1.25,
      opacity: clamp((t - subAt) / 0.4), transform: `translateY(${(1 - eOut(clamp((t - subAt) / 0.4))) * 16}px)`}}>{sub}</div>}
  </div>
);

export const Src: React.FC<{t: number; at: number; label: string; x?: number; y?: number}> = ({t, at, label, x = 110, y = 860}) => {
  const p = eBack(clamp((t - at) / 0.4));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${p})`, transformOrigin: 'left center', opacity: clamp(p),
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px', borderRadius: 999,
      background: 'rgba(34,211,238,0.08)', border: '1.5px solid rgba(34,211,238,0.35)', whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: FONT.head, fontSize: 18, fontWeight: 900, letterSpacing: '0.16em', color: C.sub}}>SOURCE</div>
      <div style={{fontFamily: FONT.head, fontSize: 22, fontWeight: 800, letterSpacing: '0.04em', color: C.cyan}}>{label}</div>
    </div>
  );
};

// A quote line in a soft card.
export const Quote: React.FC<{t: number; at: number; text: any; x?: number; y?: number; w?: number; size?: number}> =
  ({t, at, text, x = 110, y = 560, w = 780, size = 34}) => {
  const p = clamp((t - at) / 0.5);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: '22px 28px', borderRadius: 22,
      borderLeft: `6px solid ${C.amber}`, background: 'rgba(19,39,65,0.7)', opacity: p,
      transform: `translateX(${(1 - eOut(p)) * -30}px)`, fontFamily: FONT.head, fontSize: size, fontWeight: 700,
      color: C.white, lineHeight: 1.3}}>{text}</div>
  );
};

// Pill with a check or a cross.
export const Tick: React.FC<{t: number; at: number; label: string; ok?: boolean; x: number; y: number; size?: number; strike?: number}> =
  ({t, at, label, ok = true, x, y, size = 34, strike}) => {
  const p = clamp((t - at) / 0.35);
  const col = ok ? C.green : C.red;
  const st = strike === undefined ? 0 : clamp((t - strike) / 0.3);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 18, opacity: p,
      transform: `translateX(${(1 - eOut(p)) * 30}px)`}}>
      <div style={{width: size * 1.3, height: size * 1.3, borderRadius: '50%', background: col, display: 'flex',
        alignItems: 'center', justifyContent: 'center', color: C.ink, fontFamily: FONT.num, fontWeight: 600, fontSize: size * 0.9,
        transform: `scale(${eBack(p)})`}}>{ok ? '✓' : '✕'}</div>
      <div style={{position: 'relative', fontFamily: FONT.head, fontSize: size, fontWeight: 800, color: C.white}}>{label}
        {strike !== undefined && <div style={{position: 'absolute', left: -4, top: '52%', height: 5, borderRadius: 3,
          width: `${st * 104}%`, background: C.red}} />}</div>
    </div>
  );
};

// A battery icon; level 0..1, reserve shows an amber sliver.
export const Battery: React.FC<{x: number; y: number; w?: number; level: number; reserve?: number; label?: string}> =
  ({x, y, w = 360, level, reserve = 0, label}) => {
  const h = w * 0.46;
  const col = level > 0.5 ? C.green : level > 0.2 ? C.amber : C.red;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w + 26, height: h}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: h * 0.18, border: `8px solid ${C.white}`, padding: 10}}>
        <div style={{position: 'relative', width: '100%', height: '100%'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${level * 100}%`, borderRadius: 8, background: col,
            boxShadow: `0 0 30px ${col}`}} />
          {reserve > 0 && <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${reserve * 14}%`, borderRadius: 8,
            background: C.amber, boxShadow: `0 0 ${36 * reserve}px rgba(245,165,36,0.95)`, opacity: reserve}} />}
        </div>
      </div>
      <div style={{position: 'absolute', left: w + 4, top: h * 0.3, width: 22, height: h * 0.4, borderRadius: 6, background: C.white}} />
      {label && <div style={{position: 'absolute', left: 0, width: w, top: h + 20, textAlign: 'center', fontFamily: FONT.num,
        fontSize: 40, fontWeight: 600, color: C.white}}>{label}</div>}
    </div>
  );
};

// Settings-style toggle row.
export const Toggle: React.FC<{t: number; at: number; label: string; on: number; x: number; y: number; w?: number}> =
  ({t, at, label, on, x, y, w = 640}) => {
  const p = clamp((t - at) / 0.35);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 96, borderRadius: 22, padding: '0 28px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(19,39,65,0.85)',
      border: '1.5px solid rgba(34,211,238,0.22)', opacity: p, transform: `translateY(${(1 - eOut(p)) * 20}px)`}}>
      <div style={{fontFamily: FONT.head, fontSize: 32, fontWeight: 800, color: C.white}}>{label}</div>
      <div style={{width: 104, height: 60, borderRadius: 30, background: on > 0.5 ? C.green : '#33465E', position: 'relative'}}>
        <div style={{position: 'absolute', top: 5, left: 5 + on * 44, width: 50, height: 50, borderRadius: '50%', background: '#fff'}} />
      </div>
    </div>
  );
};

// A big label that pops in.
export const Big: React.FC<{t: number; at: number; children: any; x: number; y: number; size?: number; color?: string; w?: number; align?: any}> =
  ({t, at, children, x, y, size = 72, color = C.white, w = 820, align = 'left'}) => {
  const p = clamp((t - at) / 0.4);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: FONT.head, fontSize: size, fontWeight: 900,
      color, letterSpacing: '-0.02em', lineHeight: 1.05, opacity: p,
      transform: `scale(${lerp(0.88, 1, eBack(p))})`, transformOrigin: align === 'center' ? 'center' : 'left center'}}>{children}</div>
  );
};

export const Rings: React.FC<{t: number; at: number; cx: number; cy: number; r0?: number; r1?: number; color?: string; n?: number; period?: number}> =
  ({t, at, cx, cy, r0 = 60, r1 = 520, color = '34,211,238', n = 3, period = 2.2}) => {
  if (t < at) return null;
  return <>{Array.from({length: n}).map((_, i) => {
    const r = (((t - at) + (i * period) / n) % period) / period;
    const R = lerp(r0, r1, r);
    return <div key={i} style={{position: 'absolute', left: cx - R, top: cy - R, width: R * 2, height: R * 2, borderRadius: '50%',
      border: `3px solid rgba(${color},${0.6 * (1 - r) * clamp((t - at) / 0.4)})`}} />;
  })}</>;
};
