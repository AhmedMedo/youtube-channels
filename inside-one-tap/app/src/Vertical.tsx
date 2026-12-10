import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import TL from '../public/timeline.json';
import {C, FONT} from './lib/theme';
import {clamp, eOut, eBack, pr} from './lib/anim';
import {Words} from './components/Bits';
import {Dot} from './components/Dot';
import {Hook} from './scenes/Hook';
import {Addr} from './scenes/Addr';
import {Bin} from './scenes/Bin';
import {Free} from './scenes/Free';
import {Key} from './scenes/Key';
import {Copy} from './scenes/Copy';
import {Backup} from './scenes/Backup';
import {Msg} from './scenes/Msg';
import {Recv} from './scenes/Recv';
import {Outro} from './scenes/Outro';

const SC: Record<string, React.FC<{d: number}>> = {
  hook: Hook, addr: Addr, bin: Bin, free: Free, key: Key,
  copy: Copy, backup: Backup, msg: Msg, recv: Recv, outro: Outro,
};
const T: any = TL;

type Slice = {scene: string; a: number; b: number; crop: [number, number, number, number]};

export const VShort: React.FC<{hook: string; kicker: string; cta: string; slices: Slice[]}> = ({hook, kicker, cta, slices}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const A = slices[0].a;
  const now = A + t;
  const cur = slices.find((s) => now >= s.a && now < s.b) || slices[slices.length - 1];
  const meta = T.scenes.find((x: any) => x.id === cur.scene);
  const Comp = SC[cur.scene];
  const winW = 1080;
  const sc = winW / cur.crop[2];
  const winH = Math.round(cur.crop[3] * sc);
  const winTop = 520;
  const push = 1 + 0.045 * clamp(t / Math.max(1, cur.b - cur.a));
  const total = slices[slices.length - 1].b - A;
  const hookIn = eBack(clamp(t / 0.5));
  const ctaIn = clamp((t - (total - 3.2)) / 0.6);
  return (
    <AbsoluteFill style={{background: `radial-gradient(900px 1200px at 50% 30%, #14283F 0%, ${C.bg1} 45%, #02060D 100%)`, fontFamily: FONT.head}}>
      <div style={{position: 'absolute', left: 60, top: 64, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 12, height: 12, borderRadius: '50%', background: C.amber, boxShadow: '0 0 16px rgba(245,165,36,0.9)'}} />
        <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 800, letterSpacing: '0.22em', color: C.sub}}>{kicker}</div>
      </div>
      <div style={{position: 'absolute', left: 60, top: 150, width: 960, transform: `scale(${lerpScale(hookIn)})`, transformOrigin: 'left top'}}>
        <Words text={hook} t={t} start={0.1} per={0.07} size={76} upper accent={['THERE', 'EMPTY', 'ERASER', 'GONE', 'NOT']} width={960} />
      </div>

      <div style={{position: 'absolute', left: 0, top: winTop, width: winW, height: winH, borderRadius: 0, overflow: 'hidden',
        border: '2px solid rgba(34,211,238,0.28)', background: '#050B15', boxShadow: '0 30px 90px rgba(0,0,0,0.55)'}}>
        <Sequence from={Math.round((meta.t - A) * 30)} durationInFrames={Math.round((cur.b - cur.a) * 30)}>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: 'center center'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080,
              transform: `scale(${sc}) translate(${-cur.crop[0]}px, ${-cur.crop[1]}px)`, transformOrigin: 'top left'}}>
              <Comp d={meta.dur} />
            </div>
          </div>
        </Sequence>
      </div>

      <div style={{position: 'absolute', left: 60, top: 1420, width: 960, display: 'flex', alignItems: 'center', gap: 22}}>
        <Dot size={86} t={t} mood="happy" squash={Math.sin(t * 3) * 0.1} pop={clamp(t / 0.6)} />
        <div style={{fontFamily: FONT.head, fontSize: 34, fontWeight: 800, color: C.white, lineHeight: 1.25}}>{cta}</div>
      </div>
      <div style={{position: 'absolute', left: 60, top: 1690, width: 960, height: 8, borderRadius: 4, background: 'rgba(34,211,238,0.15)'}}>
        <div style={{height: '100%', width: `${clamp(t / total) * 100}%`, borderRadius: 4, background: C.cyan}} />
      </div>
      <div style={{position: 'absolute', left: 60, bottom: 40, opacity: 0.5, fontFamily: FONT.head, fontSize: 22,
        fontWeight: 800, letterSpacing: '0.22em', color: C.sub, opacity: clamp(ctaIn)}}>INSIDE ONE TAP</div>
    </AbsoluteFill>
  );
};

const lerpScale = (p: number) => 0.9 + 0.1 * p;
