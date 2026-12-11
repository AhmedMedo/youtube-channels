import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Big, Battery} from '../../components/Kit';
import {cue} from '../../lib/cue';

const Vign: React.FC<{x: number; t: number; at: number; title: string; children: any}> = ({x, t, at, title, children}) => {
  const p = clamp((t - at) / 0.4);
  return (
    <div style={{position: 'absolute', left: x, top: 330, width: 520, height: 400, borderRadius: 30, overflow: 'hidden', opacity: p,
      transform: `translateY(${(1 - eOut(p)) * 50}px) scale(${lerp(0.92, 1, eBack(p))})`,
      background: `linear-gradient(160deg, ${C.panel}, rgba(8,17,31,0.92))`, border: '2px solid rgba(245,165,36,0.45)'}}>
      {children}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', fontFamily: FONT.head, fontSize: 36, fontWeight: 900, color: C.white}}>{title}</div>
    </div>
  );
};

// b20: why build it.
export const Why: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('why', w, n);
  const strike = pr(t, k('story'), k('story') + 0.5);
  const now = pr(t, k('now'), k('now') + 0.4);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', justifyContent: 'center'}}>
        <div style={{width: 1600}}><Big t={t} at={0.2} x={0} y={0} w={1600} size={68} align="center">
          WHEN YOU NEED IT MOST, <span style={{color: C.amber}}>IT CAN'T HELP.</span></Big></div>
      </div>
      <Vign x={160} t={t} at={k('lost')} title="LOST IN A TAXI">
        <div style={{position: 'absolute', left: 120, top: 70, width: 280, height: 150, borderRadius: '50px 50px 20px 20px', background: C.amber}} />
        <div style={{position: 'absolute', left: 150, top: 200, width: 60, height: 60, borderRadius: '50%', background: C.ink}} />
        <div style={{position: 'absolute', left: 310, top: 200, width: 60, height: 60, borderRadius: '50%', background: C.ink}} />
      </Vign>
      <Vign x={700} t={t} at={k('battery')} title="BATTERY AT ZERO">
        <Battery x={110} y={90} w={280} level={0.02} />
      </Vign>
      <Vign x={1240} t={t} at={k('standing')} title="BLACK SCREEN AT THE GATE">
        <Phone x={200} y={40} w={120} h={240} dark={1} />
      </Vign>
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', fontFamily: FONT.head, fontSize: 52, fontWeight: 900}}>
        <span style={{position: 'relative', color: C.sub, opacity: clamp((t - k('off')) / 0.4)}}>OFF WAS THE END OF THE STORY
          <span style={{position: 'absolute', left: -6, top: '52%', height: 6, width: `${strike * 104}%`, background: C.red, borderRadius: 3}} /></span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 870, textAlign: 'center', fontFamily: FONT.head, fontSize: 52, fontWeight: 900,
        color: C.amber, opacity: now, transform: `scale(${lerp(0.9, 1, eBack(now))})`}}>NOW THE PHONE PLANS FOR IT.</div>
    </Stage>
  );
};

// b21: three kinds of off.
export const States: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('states', w, n);
  const cols: [string, string, string, number, number, string][] = [
    ['ASLEEP', 'Screen dark', 'Phone still fully on', k('asleep'), 0.6, C.cyan],
    ['SWITCHED OFF', 'Main system stops', 'Finding can keep going', k('switched'), 0.94, C.cyan],
    ['DEAD', 'Battery empty', 'Last power to the jobs that matter most', k('dead'), 1, C.amber],
  ];
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120}}>
        <Big t={t} at={0.2} x={0} y={0} w={1920} size={80} align="center">THREE KINDS OF <span style={{color: C.amber}}>OFF</span></Big>
      </div>
      {cols.map(([a, b, c, at, dark, col], i) => {
        const p = clamp((t - at) / 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: 170 + i * 540, top: 260, width: 500, height: 640, borderRadius: 32, opacity: p,
            transform: `translateY(${(1 - eOut(p)) * 50}px)`, background: `linear-gradient(160deg, ${C.panel}, rgba(8,17,31,0.92))`,
            border: `2.5px solid ${col}88`}}>
            <div style={{position: 'absolute', left: 30, top: 26, fontFamily: FONT.num, fontSize: 34, fontWeight: 600, color: C.sub}}>0{i + 1}</div>
            <Phone x={170} y={70} w={160} h={310} dark={dark} over={i > 0 ? <div style={{position: 'absolute', left: 60, top: 140, width: 20, height: 20,
              borderRadius: '50%', background: col, opacity: 0.5 + 0.5 * Math.sin(t * 5), boxShadow: `0 0 20px ${col}`}} /> : null} />
            <div style={{position: 'absolute', left: 30, right: 30, top: 410, fontFamily: FONT.head, fontSize: 48, fontWeight: 900, color: col}}>{a}</div>
            <div style={{position: 'absolute', left: 30, right: 30, top: 476, fontFamily: FONT.head, fontSize: 28, fontWeight: 800, color: C.white}}>{b}</div>
            <div style={{position: 'absolute', left: 30, right: 30, top: 520, fontFamily: FONT.head, fontSize: 28, fontWeight: 700, color: C.sub, lineHeight: 1.2}}>{c}</div>
          </div>
        );
      })}
    </Stage>
  );
};

// b22: the reserve runs out; finally, honestly off.
export const Last: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('last', w, n);
  const yes = pr(t, k('yes'), k('yes') + 0.3);
  const w5 = pr(t, k('five'), k('five') + 0.4);
  const sev = pr(t, k('several'), k('several') + 0.4);
  const fade = pr(t, k('after'), k('dark') + 0.6);
  const fin = pr(t, k('finally'), k('honestly') + 0.4);
  const bar = (y: number, label: string, src: string, p: number, len: number, col: string) => (
    <div style={{position: 'absolute', left: 1000, top: y, width: 800, opacity: p}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT.head, fontSize: 30, fontWeight: 900, color: C.white}}>
        <span>{label}</span><span style={{color: C.sub, fontSize: 22, letterSpacing: '0.12em'}}>{src}</span></div>
      <div style={{marginTop: 14, height: 38, borderRadius: 19, background: 'rgba(159,179,204,0.15)', overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${len * (1 - fade) * 100}%`, background: col, boxShadow: `0 0 20px ${col}`}} /></div>
    </div>
  );
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="DOES IT EVER TRULY STOP?" accent={['STOP']} size={76} />
      <Big t={t} at={k('yes')} x={110} y={400} size={120} color={C.amber}>YES.</Big>
      <Big t={t} at={k('reserve')} x={110} y={560} size={40} color={C.sub}>A RESERVE IS SMALL, AND IT RUNS OUT.</Big>
      {bar(300, 'WALLET · UP TO 5 HOURS', 'APPLE', w5, 0.8, C.amber)}
      {bar(440, 'FINDING · SEVERAL HOURS', 'GOOGLE', sev, 0.65, C.cyan)}
      <Phone x={1290} y={580} w={180} h={340} dark={1} over={<div style={{position: 'absolute', left: 70, top: 150, width: 24, height: 24,
        borderRadius: '50%', background: C.cyan, opacity: (1 - fade) * (0.5 + 0.5 * Math.sin(t * 5)), boxShadow: `0 0 24px ${C.cyan}`}} />} />
      <div style={{position: 'absolute', left: 110, top: 680, opacity: fin, transform: `scale(${lerp(0.9, 1, eBack(fin))})`, transformOrigin: 'left center',
        fontFamily: FONT.head, fontSize: 64, fontWeight: 900, color: C.white}}>FINALLY, <span style={{color: C.cyan}}>HONESTLY OFF.</span></div>
    </Stage>
  );
};
