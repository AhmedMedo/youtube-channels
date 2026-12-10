import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Words, Stage, PhotoArt} from '../components/Bits';
import {Dot} from '../components/Dot';

const Dev: React.FC<{x: number; label: string; p: number; killed: number; t: number; kind: string}> =
  ({x, label, p, killed, t, kind}) => (
  <div style={{position: 'absolute', left: x, top: 430, width: 420, height: 430, borderRadius: 26,
    background: 'rgba(8,17,31,0.9)', border: '1.5px solid rgba(34,211,238,0.22)', padding: 26,
    opacity: eOut(p), transform: `translateY(${(1 - eOut(p)) * 30}px)`}}>
    <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.18em', color: C.sub}}>{kind}</div>
    <div style={{marginTop: 18, position: 'relative', height: 240}}>
      <div style={{opacity: 1 - killed * 0.92}}><PhotoArt w={368} h={240} t={t} radius={16} /></div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, opacity: killed,
        border: '2px dashed rgba(239,68,68,0.55)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', fontFamily: FONT.head,
        fontSize: 26, fontWeight: 900, letterSpacing: '0.16em', color: C.red, opacity: killed}}>DELETED</div>
    </div>
    <div style={{marginTop: 16, fontFamily: FONT.head, fontSize: 24, fontWeight: 800, color: C.white}}>{label}</div>
  </div>
);

export const Copy: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const p = pr(t, 0.1, 0.7);
  const k1 = pr(t, d * 0.3, d * 0.3 + 0.4);
  const k2 = pr(t, d * 0.44, d * 0.44 + 0.4);
  const k3 = pr(t, d * 0.58, d * 0.58 + 0.4);
  const pulse = pr(t, d * 0.3, d * 0.66);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 110, top: 130, width: 1100}}>
        <Words text="IT WAS NEVER ONLY HERE" t={t} start={0.1} per={0.08} size={92} upper accent={['NEVER']} width={1100} />
      </div>

      <Dev x={110} label="The phone in your hand" p={p} killed={k1} t={t} kind="IPHONE" />
      <Dev x={750} label="Your iCloud library" p={clamp(p * 1.15 - 0.1)} killed={k2} t={t} kind="ICLOUD" />
      <Dev x={1390} label="The tablet in your bag" p={clamp(p * 1.3 - 0.2)} killed={k3} t={t} kind="IPAD" />

      <div style={{position: 'absolute', left: 110, top: 878, display: 'flex', alignItems: 'center', gap: 24,
        opacity: clamp((t - d * 0.55) / 0.5)}}>
        <Dot size={74} t={t} mood="happy" squash={Math.sin(t * 3) * 0.1} />
        <div style={{fontFamily: FONT.head, fontSize: 29, fontWeight: 800, color: C.white, width: 1000}}>
          Delete once, and Apple deletes it on <span style={{color: C.cyan}}>every device</span> you are signed in to.
        </div>
      </div>

      <div style={{position: 'absolute', left: 110, top: 330, height: 4, width: 1700, borderRadius: 2,
        background: 'rgba(34,211,238,0.12)', overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${pulse * 100}%`, background: C.cyan, boxShadow: '0 0 16px rgba(34,211,238,0.8)'}} />
      </div>
    </Stage>
  );
};
