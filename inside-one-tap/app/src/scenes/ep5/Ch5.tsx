import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big} from '../../components/Kit';
import {cue} from '../../lib/cue';

const Col: React.FC<{x: number; y: number; t: number; at: number; title: string; sub: string; ok: boolean; okAt: number; dark: number}> =
  ({x, y, t, at, title, sub, ok, okAt, dark}) => {
  const p = clamp((t - at) / 0.4);
  const v = clamp((t - okAt) / 0.35);
  const col = ok ? C.green : C.red;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 380, height: 660, borderRadius: 30, padding: 30, opacity: p,
      transform: `translateY(${(1 - eOut(p)) * 40}px)`, background: `linear-gradient(160deg, ${C.panel}, rgba(8,17,31,0.92))`,
      border: `2.5px solid ${v > 0.5 ? col : 'rgba(34,211,238,0.25)'}`}}>
      <div style={{fontFamily: FONT.head, fontSize: 38, fontWeight: 900, color: C.white, lineHeight: 1.05}}>{title}</div>
      <div style={{marginTop: 8, fontFamily: FONT.head, fontSize: 24, fontWeight: 800, color: C.sub}}>{sub}</div>
      <Phone x={95} y={150} w={190} h={330} dark={dark} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', opacity: v, transform: `scale(${eBack(v)})`}}>
        <div style={{fontFamily: FONT.head, fontSize: 28, fontWeight: 900, letterSpacing: '0.06em', lineHeight: 1.15, color: col}}>{ok ? <>EXPRESS CARDS<br/>MAY STILL WORK</> : <>RESERVE<br/>NOT AVAILABLE</>}</div>
      </div>
    </div>
  );
};

// b12: a standard shutdown disables the reserve trick. Off and dead are not the same.
export const Twist: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('twist', w, n);
  const neq = pr(t, k('off', 2), k('off', 2) + 0.5);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THE TWIST" accent={['TWIST']} sub="Apple’s guide: a standard user-initiated shutdown disables it." subAt={k('shutdown')} />
      <Src t={t} at={k('guide')} label="APPLE PLATFORM SECURITY GUIDE" y={500} />
      <div style={{position: 'absolute', left: 110, top: 620, opacity: neq, transform: `scale(${lerp(0.85, 1, eBack(neq))})`, transformOrigin: 'left center',
        fontFamily: FONT.head, fontSize: 96, fontWeight: 900, color: C.white, letterSpacing: '-0.02em'}}>
        OFF <span style={{color: C.amber}}>≠</span> DEAD</div>
      <Col x={980} y={190} t={t} at={k('dead')} title="BATTERY DEAD" sub="it ran out" ok okAt={k('wallet')} dark={1} />
      <Col x={1400} y={190} t={t} at={k('turn')} title="YOU SWITCHED IT OFF" sub="the normal way" ok={false} okAt={k('switches')} dark={1} />
    </Stage>
  );
};

// b13: the scoreboard.
export const Score: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('score', w, n);
  const rows: [string, string, string, number, string][] = [
    ['MAIN SYSTEM OFF', 'Apps, screen, notifications', 'ALL STOPPED', k('main'), C.red],
    ['BATTERY DEAD', 'Still pays for the train', 'A FEW HOURS', k('battery'), C.green],
    ['SWITCHED OFF BY YOU', 'The wallet trick', 'GONE', k('phone'), C.red],
  ];
  const next = pr(t, k('now'), k('now') + 0.5);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}>
        <Big t={t} at={0.2} x={0} y={0} w={1920} size={80} align="center">QUICK <span style={{color: C.amber}}>SCORE</span></Big>
      </div>
      {rows.map(([a, b, c, at, col], i) => {
        const p = clamp((t - at) / 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: 260, top: 290 + i * 160, width: 1400, height: 130, borderRadius: 26,
            display: 'flex', alignItems: 'center', padding: '0 40px', opacity: p, transform: `translateX(${(1 - eOut(p)) * -60}px)`,
            background: 'rgba(19,39,65,0.85)', border: `2px solid ${col}66`}}>
            <div style={{width: 560}}>
              <div style={{fontFamily: FONT.head, fontSize: 40, fontWeight: 900, color: C.white}}>{a}</div>
              <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 700, color: C.sub}}>{b}</div>
            </div>
            <div style={{flex: 1}} />
            <div style={{fontFamily: FONT.head, fontSize: 44, fontWeight: 900, letterSpacing: '0.06em', color: col}}>{c}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: next, fontFamily: FONT.head,
        fontSize: 44, fontWeight: 900, color: C.cyan}}>NEXT: WHAT RUNS WHEN IT IS OFF FOR REAL?</div>
      <div style={{position: 'absolute', left: 1700, top: 120, opacity: clamp(t / 0.5)}}>
        <Dot size={100} t={t} mood={next > 0.5 ? 'curious' : 'happy'} pop={clamp(t / 0.5)} lookX={-0.8} lookY={0.4} />
      </div>
    </Stage>
  );
};
