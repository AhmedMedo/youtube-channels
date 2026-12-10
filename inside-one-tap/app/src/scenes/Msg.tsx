import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr} from '../lib/anim';
import {Words, Stage} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Msg: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const p = pr(t, 0.1, 0.7);
  const del = pr(t, d * 0.28, d * 0.28 + 0.5);
  const drain = pr(t, d * 0.34, d * 0.9);
  const line = clamp((t - d * 0.62) / 0.5);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 110, top: 120, width: 1200}}>
        <Words text="A MESSAGE HAS TWO SIDES" t={t} start={0.1} per={0.08} size={88} upper accent={['TWO']} width={1200} />
      </div>

      <div style={{position: 'absolute', left: 110, top: 330, width: 620, height: 430, borderRadius: 26,
        background: 'rgba(8,17,31,0.88)', border: '1.5px solid rgba(34,211,238,0.22)', padding: 30, opacity: eOut(p)}}>
        <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.2em', color: C.sub}}>YOUR SIDE</div>
        <div style={{marginTop: 40, marginLeft: 'auto', width: 430, borderRadius: '22px 22px 6px 22px', padding: '22px 24px',
          background: del > 0.4 ? 'rgba(34,211,238,0.08)' : 'rgba(34,211,238,0.2)',
          border: del > 0.4 ? '1.5px dashed rgba(159,179,204,0.45)' : '1.5px solid rgba(34,211,238,0.4)',
          fontFamily: FONT.head, fontSize: 28, fontWeight: 700,
          color: del > 0.4 ? C.sub : C.white, fontStyle: del > 0.4 ? 'italic' : 'normal'}}>
          {del > 0.4 ? 'This message was deleted' : 'see you at eight'}
        </div>
        <div style={{marginTop: 40, fontFamily: FONT.head, fontSize: 22, fontWeight: 800, letterSpacing: '0.14em',
          color: C.sub, opacity: clamp(del)}}>DELETE FOR EVERYONE</div>
        <div style={{marginTop: 14, height: 10, borderRadius: 5, background: 'rgba(159,179,204,0.18)'}}>
          <div style={{height: '100%', width: `${(1 - drain) * 100}%`, borderRadius: 5, background: C.amber,
            boxShadow: '0 0 16px rgba(245,165,36,0.6)'}} />
        </div>
        <div style={{marginTop: 12, fontFamily: FONT.num, fontSize: 24, color: C.amber}}>2 days</div>
      </div>

      <div style={{position: 'absolute', left: 830, top: 330, width: 620, height: 430, borderRadius: 26,
        background: 'rgba(8,17,31,0.88)', border: '1.5px solid rgba(245,165,36,0.28)', padding: 30,
        opacity: eOut(clamp(p * 1.2 - 0.15))}}>
        <div style={{fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.2em', color: C.sub}}>THEIR SIDE</div>
        <div style={{marginTop: 40, width: 430, borderRadius: '22px 22px 22px 6px', padding: '22px 24px',
          background: 'rgba(245,165,36,0.16)', border: '1.5px solid rgba(245,165,36,0.4)',
          fontFamily: FONT.head, fontSize: 28, fontWeight: 700, color: C.white}}>
          see you at eight
        </div>
        <div style={{marginTop: 40, fontFamily: FONT.head, fontSize: 22, fontWeight: 800, letterSpacing: '0.14em',
          color: C.amber, opacity: clamp(del)}}>ALREADY RECEIVED</div>
        <div style={{marginTop: 14, fontFamily: FONT.head, fontSize: 23, fontWeight: 700, color: C.sub, opacity: clamp(del)}}>
          Their phone keeps what it already got.
        </div>
      </div>

      <div style={{position: 'absolute', left: 1510, top: 360, opacity: clamp((t - d * 0.4) / 0.5)}}>
        <Dot size={96} t={t} mood="meh" squash={Math.sin(t * 3) * 0.1} />
      </div>

      <div style={{position: 'absolute', left: 110, top: 830, opacity: line}}>
        <div style={{fontFamily: FONT.head, fontSize: 34, fontWeight: 800, color: C.white}}>
          After two days you can only <span style={{color: C.amber}}>hide it on your side</span>.
        </div>
      </div>
    </Stage>
  );
};
