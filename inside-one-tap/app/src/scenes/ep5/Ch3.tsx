import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big, Quote, Battery, Tick, Rings} from '../../components/Kit';
import {cue} from '../../lib/cue';

// b06: the phone dies. Black screen, no response, feels empty.
export const Dead: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('dead', w, n);
  const drain = pr(t, k('battery'), k('dies') + 0.4);
  const level = lerp(0.62, 0, eOut(drain));
  const dark = pr(t, k('black'), k('black') + 0.3);
  const tap = t > k('no') && t < k('no') + 1.2 ? pr(t, k('no'), k('no') + 0.25) * (1 - pr(t, k('no') + 0.5, k('no') + 1)) : 0;
  const q = pr(t, k('surprising'), k('surprising') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THE PHONE DIES." accent={['DIES']} />
      <Tick t={t} at={k('black')} label="Black screen" ok={false} x={110} y={380} />
      <Tick t={t} at={k('no')} label="No response" ok={false} x={110} y={470} />
      <Tick t={t} at={k('empty')} label="Feels completely empty" ok={false} x={110} y={560} />
      <Big t={t} at={k('surprising')} x={110} y={720} size={56} color={C.amber}>OR IS IT?</Big>
      <Battery x={1000} y={170} w={300} level={level} label={`${Math.round(level * 100)}%`} />
      <Phone x={1420} y={140} w={340} h={700} dark={dark} screen={
        <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: FONT.num, fontSize: 92, fontWeight: 600, color: C.white}}>9:41</div>} />
      {/* a finger tap that does nothing */}
      <div style={{position: 'absolute', left: 1560, top: 440, width: 90, height: 90, borderRadius: '50%', border: `5px solid ${C.white}`,
        opacity: tap, transform: `scale(${lerp(1.4, 0.9, tap)})`}} />
      <div style={{position: 'absolute', left: 1000, top: 560, opacity: q}}>
        <Dot size={130} t={t} mood={q > 0.5 ? 'curious' : 'worried'} pop={clamp((t - k('feels')) / 0.4)} lookX={0.7} />
      </div>
    </Stage>
  );
};

// b07: the power reserve.
export const Reserve: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('reserve', w, n);
  const res = pr(t, k('enough'), k('enough') + 0.6);
  const named = pr(t, k('reserve'), k('reserve') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Quote t={t} at={0.2} y={150} size={36} text={<>Apple: when iOS isn’t running because iPhone needs charging, there may still be <span style={{color: C.amber}}>enough power for Express Card transactions</span>.</>} />
      <Src t={t} at={k('express')} label="APPLE PLATFORM SECURITY GUIDE" y={470} />
      <Big t={t} at={k('dead')} x={110} y={600} size={66}>DEAD TO YOU.</Big>
      <Big t={t} at={k('not', 1)} x={110} y={690} size={66} color={C.amber}>NOT TO EVERYONE.</Big>
      <Battery x={1080} y={250} w={560} level={0} reserve={res} />
      <div style={{position: 'absolute', left: 1080, top: 560, width: 560, textAlign: 'center', opacity: named, transform: `scale(${eBack(named)})`}}>
        <div style={{fontFamily: FONT.head, fontSize: 58, fontWeight: 900, color: C.amber, letterSpacing: '0.02em'}}>POWER RESERVE</div>
        <div style={{marginTop: 6, fontFamily: FONT.head, fontSize: 28, fontWeight: 800, color: C.sub}}>hidden below "empty"</div>
      </div>
      <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: named}}>
        <path d="M 1130 500 C 1120 540, 1160 560, 1200 562" stroke={C.amber} strokeWidth={4} fill="none" strokeDasharray="8 8" />
      </svg>
      <div style={{position: 'absolute', left: 1700, top: 700, opacity: clamp((t - k('not', 1)) / 0.4)}}>
        <Dot size={96} t={t} mood="wow" pop={clamp((t - k('not', 1)) / 0.4)} lookX={-0.8} />
      </div>
    </Stage>
  );
};

// b08: pressing the side button shows a low battery icon and "Express Cards available".
export const Icon: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('icon', w, n);
  const press = pr(t, k('pressing'), k('button') + 0.2) * (1 - pr(t, k('shows'), k('shows') + 0.3));
  const show = pr(t, k('shows'), k('shows') + 0.4);
  const text = pr(t, k('text'), k('text') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="YOU CAN EVEN SEE IT" accent={['SEE']} sub="Press the side button on a dead iPhone." subAt={k('pressing')} />
      <Big t={t} at={k('dead')} x={110} y={560} size={56}>A DEAD PHONE,</Big>
      <Big t={t} at={k('telling')} x={110} y={640} size={56} color={C.amber}>TELLING YOU WHAT IT CAN STILL DO.</Big>
      <Src t={t} at={k('apple')} label="APPLE PLATFORM SECURITY GUIDE" y={860} />
      <Phone x={1240} y={130} w={400} h={800} dark={1} side={press} over={
        <div style={{position: 'absolute', inset: 0, opacity: show}}>
          <div style={{position: 'absolute', left: 110, top: 290, width: 160, height: 74, borderRadius: 14, border: `6px solid ${C.red}`}}>
            <div style={{position: 'absolute', left: 6, top: 6, bottom: 6, width: 16, borderRadius: 4, background: C.red}} />
            <div style={{position: 'absolute', right: -20, top: 20, width: 12, height: 24, borderRadius: 4, background: C.red}} />
          </div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 420, textAlign: 'center', fontFamily: FONT.head, fontSize: 30, fontWeight: 800,
            color: C.white, opacity: text, lineHeight: 1.3}}>Express Cards<br />available</div>
        </div>} />
      <div style={{position: 'absolute', left: 1680, top: 230, fontFamily: FONT.head, fontSize: 26, fontWeight: 900, letterSpacing: '0.14em',
        color: C.amber, opacity: press}}>PRESS</div>
    </Stage>
  );
};
