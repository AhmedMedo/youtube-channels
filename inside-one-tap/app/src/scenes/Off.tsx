import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr, rnd} from '../lib/anim';
import {Words, Stage, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

// Ep5 b01: slide to power off, screen goes black, the phone keeps whispering over Bluetooth.
// Times are tuned to the voice: "It is not" ~5.6s, "Apple says" ~7s, "who is it talking to" ~11.4s.
export const Off: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const slide = eOut(pr(t, 0.4, 1.6));            // knob travels
  const black = pr(t, 1.9, 2.6);                   // screen goes dark
  const notAsleep = pr(t, 5.5, 5.9);
  const ring = t > 5.6 ? (t - 5.6) : -1;
  const strangers = pr(t, 11.2, 12.2);
  const PX = 1150, PY = 120, PW = 430, PH = 860;
  const cx = PX + PW / 2, cy = PY + PH / 2;
  const others = [[930, 210], [1780, 260], [880, 820], [1800, 860], [1700, 560], [960, 520]];
  return (
    <Stage t={t} d={d}>
      {/* left copy */}
      <div style={{position: 'absolute', left: 110, top: 170, width: 860}}>
        <Words text="SLIDE TO POWER OFF" t={t} start={0.1} per={0.1} size={96} upper accent={['OFF']} width={860} />
        <div style={{marginTop: 14, fontFamily: FONT.head, fontSize: 36, fontWeight: 700, color: C.sub,
          opacity: clamp((t - 2.4) / 0.4)}}>The screen goes black.</div>
        <div style={{marginTop: 56, opacity: notAsleep, transform: `scale(${lerp(0.9, 1, eBack(notAsleep))})`, transformOrigin: 'left center'}}>
          <div style={{fontFamily: FONT.head, fontSize: 82, fontWeight: 900, color: C.cyan, letterSpacing: '-0.02em'}}>
            IT IS NOT <span style={{color: C.amber}}>ASLEEP.</span></div>
        </div>
        <div style={{marginTop: 30, fontFamily: FONT.head, fontSize: 32, fontWeight: 700, color: C.white,
          opacity: clamp((t - 7.1) / 0.5), maxWidth: 760, lineHeight: 1.25}}>
          “…find your devices even if they’re <span style={{color: C.amber}}>powered off</span>…”</div>
      </div>
      <Chip x={110} y={760} label="SOURCE · APPLE SUPPORT · FIND MY" t={t} at={7.6} size={22} />

      {/* Bluetooth whisper rings */}
      {ring > 0 && [0, 1, 2, 3].map((i) => {
        const r = ((ring + i * 0.6) % 2.4) / 2.4;
        return <div key={i} style={{position: 'absolute', left: cx - 260 - r * 380, top: cy - 260 - r * 380,
          width: 520 + r * 760, height: 520 + r * 760, borderRadius: '50%',
          border: `3px solid rgba(34,211,238,${0.55 * (1 - r)})`}} />;
      })}

      {/* strangers' phones hearing it */}
      {others.map(([x, y], i) => {
        const p = clamp((t - 11.2 - i * 0.12) / 0.4);
        return (
          <React.Fragment key={i}>
            <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: p * 0.7}}>
              <line x1={cx} y1={cy} x2={x + 30} y2={y + 50} stroke={C.amber} strokeWidth={3} strokeDasharray="10 10"
                strokeDashoffset={-t * 40} />
            </svg>
            <div style={{position: 'absolute', left: x, top: y, width: 60, height: 100, borderRadius: 14,
              background: C.panel2, border: `2px solid ${C.amber}`, opacity: p, transform: `scale(${eBack(p)})`,
              boxShadow: `0 0 ${24 * p}px rgba(245,165,36,0.6)`}} />
          </React.Fragment>
        );
      })}

      {/* the phone */}
      <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 64,
        background: '#0A0F18', border: '10px solid #1F2B3B', boxShadow: '0 50px 140px rgba(0,0,0,0.65)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg,#1B3A5C,#0E1D31 60%,#0A1422)'}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: 120, height: 104, borderRadius: 52,
            background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(8px)'}}>
            <div style={{position: 'absolute', left: 8 + slide * 300, top: 8, width: 88, height: 88, borderRadius: '50%',
              background: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 34, height: 34, borderRadius: '50%', border: `5px solid ${C.red}`, borderTopColor: 'transparent'}} />
            </div>
            <div style={{position: 'absolute', left: 120, top: 34, fontFamily: FONT.head, fontSize: 28, fontWeight: 700,
              color: 'rgba(241,245,249,0.85)', opacity: 1 - slide}}>slide to power off</div>
          </div>
        </div>
        <div style={{position: 'absolute', inset: 0, background: '#000', opacity: black}} />
        {/* tiny glow inside the dark phone once we know it is awake */}
        <div style={{position: 'absolute', left: PW / 2 - 40, top: PH / 2 - 40, width: 60, height: 60, borderRadius: '50%',
          background: C.cyan, opacity: ring > 0 ? 0.35 + 0.3 * Math.sin(t * 6) : 0, filter: 'blur(18px)'}} />
      </div>
      <div style={{position: 'absolute', left: PX, width: PW, top: PY + PH + 22, textAlign: 'center', fontFamily: FONT.head,
        fontSize: 24, fontWeight: 900, letterSpacing: '0.2em', color: C.amber, opacity: strangers}}>WHO IS IT TALKING TO?</div>

      <div style={{position: 'absolute', left: 930, top: 640, opacity: clamp((t - 5.8) / 0.4)}}>
        <Dot size={104} t={t} mood={t < 11 ? 'wow' : 'curious'} lookX={0.8} lookY={-0.2} squash={Math.sin(t * 4) * 0.1}
          pop={clamp((t - 5.8) / 0.45)} />
      </div>
    </Stage>
  );
};
