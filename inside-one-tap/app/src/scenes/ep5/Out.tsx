import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Big} from '../../components/Kit';
import {cue} from '../../lib/cue';

// b23: recap and the rule.
export const Out5: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('outro', w, n);
  const steps: [string, number, string][] = [
    ['THE SCREEN SLEEPS FIRST', k('screen'), C.sub],
    ['THE APPS SLEEP NEXT', k('apps'), C.sub],
    ['A FEW TINY JOBS KEEP ONE EYE OPEN', k('few'), C.amber],
  ];
  const rule = pr(t, k('your'), k('your') + 0.5);
  const down = pr(t, k('just'), k('down') + 0.3);
  const sub = pr(t, k('subscribe'), k('subscribe') + 0.4);
  const recap = 1 - pr(t, k('your') - 0.3, k('your'));
  return (
    <Stage t={t} d={d}>
      <div style={{opacity: recap}}>
        {steps.map(([s, at, col], i) => (
          <Big key={i} t={t} at={at} x={160} y={220 + i * 130} size={62} color={col}>{s}</Big>
        ))}
        <Big t={t} at={k('paying')} x={200} y={620} size={40} color={C.white}>· PAYING FOR YOUR RIDE</Big>
        <Big t={t} at={k('getting')} x={200} y={690} size={40} color={C.white}>· GETTING YOU FOUND</Big>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: rule, transform: `scale(${lerp(0.9, 1, eBack(rule))})`}}>
        <div style={{fontFamily: FONT.head, fontSize: 96, fontWeight: 900, color: C.white, letterSpacing: '-0.02em'}}>
          YOUR PHONE <span style={{color: C.amber}}>NEVER</span><br/>REALLY TURNS OFF.</div>
        <div style={{marginTop: 30, fontFamily: FONT.head, fontSize: 80, fontWeight: 900, color: C.cyan, opacity: down}}>IT JUST TURNS DOWN.</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26,
        opacity: sub, transform: `scale(${lerp(0.85, 1, eBack(sub))})`}}>
        <Dot size={110} t={t} mood="happy" pop={sub} squash={Math.sin(t * 4) * 0.1} />
        <div style={{padding: '20px 44px', borderRadius: 999, background: C.red, fontFamily: FONT.head, fontSize: 44, fontWeight: 900,
          color: C.white, letterSpacing: '0.06em'}}>SUBSCRIBE</div>
        <div style={{fontFamily: FONT.head, fontSize: 40, fontWeight: 900, color: C.white}}>and catch the next <span style={{color: C.amber}}>tap</span>.</div>
      </div>
    </Stage>
  );
};
