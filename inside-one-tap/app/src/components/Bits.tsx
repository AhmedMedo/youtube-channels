import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr, rnd} from '../lib/anim';

export const Words: React.FC<{
  text: string; t: number; start?: number; per?: number; size?: number; color?: string;
  accent?: string[]; weight?: number; width?: number; align?: 'left' | 'center' | 'right';
  upper?: boolean; font?: string; line?: number; glow?: string;
}> = ({text, t, start = 0, per = 0.075, size = 66, color = C.white, accent = [], weight = 900,
  width = 900, align = 'left', upper = false, font = FONT.head, line = 1.06, glow}) => {
  const words = text.split(' ');
  const acc = accent.map((a) => a.toLowerCase().replace(/[^a-z0-9]/g, ''));
  return (
    <div style={{width, textAlign: align, fontFamily: font, fontSize: size, fontWeight: weight, color,
      lineHeight: line, letterSpacing: '-0.02em', textTransform: upper ? 'uppercase' : 'none',
}}>
      {words.map((w, i) => {
        const p = clamp((t - start - i * per) / 0.34);
        const key = w.toLowerCase().replace(/[^a-z0-9]/g, '');
        return (
          <span key={i} style={{display: 'inline-block', marginRight: size * 0.24, opacity: p,
            transform: `translateY(${(1 - eOut(p)) * size * 0.55}px) rotate(${(1 - eOut(p)) * 3}deg)`,
            color: acc.includes(key) ? C.amber : color}}>{w}</span>
        );
      })}
    </div>
  );
};

export const Panel: React.FC<{x: number; y: number; w: number; h: number; p?: number; children?: any;
  tint?: string; border?: string; radius?: number}> = ({x, y, w, h, p = 1, children, tint = C.panel, border = 'rgba(34,211,238,0.22)', radius = 26}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: radius,
    background: `linear-gradient(160deg, ${tint}, rgba(8,17,31,0.92))`,
    border: `1.5px solid ${border}`, boxShadow: '0 30px 90px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)',
    opacity: eOut(p), transform: `translateY(${(1 - eOut(p)) * 26}px) scale(${lerp(0.97, 1, eOut(p))})`,
    overflow: 'hidden'}}>{children}</div>
);

export const Chip: React.FC<{x: number; y: number; label: string; t: number; at?: number; color?: string;
  size?: number; solid?: boolean}> = ({x, y, label, t, at = 0, color = C.cyan, size = 26, solid = false}) => {
  const p = eBack(clamp((t - at) / 0.4));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${p})`, transformOrigin: 'left center',
      padding: `${size * 0.36}px ${size * 0.72}px`, borderRadius: 999, fontFamily: FONT.head, fontWeight: 800,
      fontSize: size, letterSpacing: '0.06em', textTransform: 'uppercase',
      color: solid ? C.ink : color, background: solid ? color : 'rgba(34,211,238,0.1)',
      border: `1.5px solid ${solid ? color : 'rgba(34,211,238,0.4)'}`, opacity: clamp(p), whiteSpace: 'nowrap'}}>{label}</div>
  );
};

export const Ticker: React.FC<{value: number; x: number; y: number; size?: number; color?: string; suffix?: string}> =
  ({value, x, y, size = 34, color = C.cyan, suffix = ''}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT.num, fontSize: size, fontWeight: 600,
    color, letterSpacing: '0.02em', fontVariantNumeric: 'tabular-nums'}}>
    {Math.round(value).toLocaleString('en-US')}{suffix}
  </div>
);

export const Stage: React.FC<{t: number; d: number; children: any; tint?: string; push?: number}> =
  ({t, d, children, tint = 'rgba(34,211,238,0.06)', push = 0.05}) => {
  const pin = clamp(t / 0.42);
  const pout = clamp((d - t) / 0.3);
  const s = lerp(1 + push, 1, eOut(pin));
  return (
    <AbsoluteFill style={{opacity: Math.min(eOut(pin * 1.5), eOut(pout)), transform: `scale(${s})`}}>
      {children}
    </AbsoluteFill>
  );
};

export const PhotoArt: React.FC<{w: number; h: number; t: number; gray?: number; dim?: number; radius?: number; dot?: number}> =
  ({w, h, t, gray = 0, dim = 0, radius = 20, dot = 1}) => (
  <div style={{width: w, height: h, position: 'relative', overflow: 'hidden', borderRadius: radius,
    filter: `grayscale(${gray}) brightness(${1 - dim * 0.55}) saturate(${1 - gray * 0.4})`}}>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(178deg,#12314F 0%,#2A5F84 38%,#C97B3A 72%,#8A4B1C 100%)'}} />
    <div style={{position: 'absolute', left: w * 0.63, top: h * 0.14, width: w * 0.15, height: w * 0.15, borderRadius: '50%',
      background: 'radial-gradient(circle,#FFE9B0,#F5A524 70%)', boxShadow: `0 0 ${w * 0.16}px rgba(245,165,36,0.85)`}} />
    <div style={{position: 'absolute', left: -w * 0.12, top: h * 0.5, width: w * 0.78, height: h * 0.62,
      borderRadius: '52% 48% 0 0', background: '#0B2536'}} />
    <div style={{position: 'absolute', right: -w * 0.18, top: h * 0.58, width: w * 0.92, height: h * 0.6,
      borderRadius: '48% 52% 0 0', background: '#123B50'}} />
    <div style={{position: 'absolute', left: w * 0.28, top: h * 0.55, width: w * 0.05, height: w * 0.05, borderRadius: '50%',
      background: '#F5A524', opacity: dot, boxShadow: `0 0 ${w * 0.03}px rgba(245,165,36,0.9)`}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(5,11,21,0.35), transparent 55%)'}} />
  </div>
);

export const Grain: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.055, mixBlendMode: 'overlay',
    backgroundImage: 'repeating-linear-gradient(37deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 3px), repeating-linear-gradient(-51deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 4px)',
    backgroundSize: '7px 7px, 9px 9px'}} />
);

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(120% 90% at 50% 45%, transparent 45%, rgba(2,6,14,0.75) 100%)'}} />
);

export const Grid: React.FC<{cols: number; rows: number; x: number; y: number; w: number; h: number; color?: string; op?: number; gap?: number}> =
  ({cols, rows, x, y, w, h, color = C.cyan, op = 0.06, gap = 1}) => {
  const cw = w / cols, ch = h / rows;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: op,
      backgroundImage: `linear-gradient(${color} ${gap}px, transparent ${gap}px), linear-gradient(90deg, ${color} ${gap}px, transparent ${gap}px)`,
      backgroundSize: `${cw}px ${ch}px`}} />
  );
};
