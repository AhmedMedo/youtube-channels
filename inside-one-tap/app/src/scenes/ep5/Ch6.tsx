import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr, rnd} from '../../lib/anim';
import {Stage, Grid} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big, Quote, Toggle, Rings, Battery} from '../../components/Kit';
import {cue} from '../../lib/cue';

const Pin: React.FC<{x: number; y: number; p: number; color?: string; size?: number}> = ({x, y, p, color = C.amber, size = 70}) => (
  <div style={{position: 'absolute', left: x - size / 2, top: y - size * 1.3, width: size, height: size, opacity: clamp(p * 2),
    transform: `translateY(${(1 - eBack(p)) * -60}px) rotate(-45deg)`, borderRadius: '50% 50% 50% 0', background: color,
    boxShadow: `0 0 30px ${color}`}}>
    <div style={{position: 'absolute', left: size * 0.3, top: size * 0.3, width: size * 0.4, height: size * 0.4, borderRadius: '50%', background: C.ink}} />
  </div>
);

const MapBg: React.FC<{x: number; y: number; w: number; h: number; p: number}> = ({x, y, w, h, p}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 30, overflow: 'hidden', opacity: p,
    background: 'linear-gradient(160deg,#0F2238,#0A1626)', border: '2px solid rgba(34,211,238,0.2)'}}>
    <Grid cols={12} rows={8} x={0} y={0} w={w} h={h} op={0.12} />
    <div style={{position: 'absolute', left: -40, top: h * 0.55, width: w + 80, height: 26, background: 'rgba(159,179,204,0.18)', transform: 'rotate(-8deg)'}} />
    <div style={{position: 'absolute', left: w * 0.45, top: -40, width: 22, height: h + 80, background: 'rgba(159,179,204,0.14)', transform: 'rotate(12deg)'}} />
    <div style={{position: 'absolute', left: w * 0.08, top: h * 0.1, width: w * 0.25, height: h * 0.28, borderRadius: 30, background: 'rgba(52,211,153,0.12)'}} />
  </div>
);

// b14: findable even when powered off, if the Find My network is on.
export const Find: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('find', w, n);
  const map = pr(t, k('found'), k('found') + 0.6);
  const on = pr(t, k('turned'), k('turned') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="BEING FOUND" accent={['FOUND']} />
      <Quote t={t} at={k('page')} y={340} text={<>“To make sure that you can find your devices even if they’re <span style={{color: C.amber}}>powered off</span> or disconnected… check that you turned on Find My network.”</>} />
      <Src t={t} at={k('page')} label="APPLE SUPPORT · FIND MY" y={640} />
      <Toggle t={t} at={k('check')} label="Find My network" on={on} x={110} y={740} w={640} />
      <MapBg x={1000} y={150} w={800} h={700} p={map} />
      <Pin x={1440} y={520} p={pr(t, k('devices'), k('devices') + 0.5)} />
      <div style={{position: 'absolute', left: 1360, top: 560, fontFamily: FONT.head, fontSize: 26, fontWeight: 900, letterSpacing: '0.12em',
        color: C.white, opacity: pr(t, k('powered'), k('powered') + 0.4)}}>POWERED OFF</div>
    </Stage>
  );
};

// b15: strangers' devices hear a tiny Bluetooth signal and report an approximate location.
export const Network: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('network', w, n);
  const crowd = pr(t, k('crowd'), k('crowd') + 1.0);
  const billion = pr(t, k('billion'), k('billion') + 0.8);
  const sig = k('signal');
  const hear = pr(t, k('hear'), k('hear') + 0.4);
  const back = pr(t, k('location'), k('back') + 0.4);
  const CX = 1390, CY = 560;
  const walkers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="LET STRANGERS HELP" accent={['STRANGERS']} sub="A crowd of over a billion Apple devices, using Bluetooth." subAt={k('crowd')} />
      <div style={{position: 'absolute', left: 110, top: 500, opacity: billion}}>
        <div style={{fontFamily: FONT.num, fontSize: 110, fontWeight: 600, color: C.amber, lineHeight: 1}}>
          {Math.round(lerp(0, 1000, eOut(billion))).toLocaleString('en-US')},000,000+</div>
        <div style={{fontFamily: FONT.head, fontSize: 28, fontWeight: 900, letterSpacing: '0.14em', color: C.sub}}>APPLE DEVICES IN THE NETWORK</div>
      </div>
      <Big t={t} at={k('approximate')} x={110} y={720} size={42} color={C.cyan}>AN APPROXIMATE LOCATION COMES BACK.</Big>
      <Src t={t} at={k('apple')} label="APPLE SUPPORT · FIND MY" y={860} />
      <Rings t={t} at={sig} cx={CX} cy={CY} r0={40} r1={330} n={3} period={1.8} />
      <Phone x={CX - 60} y={CY - 120} w={120} h={240} dark={1} />
      {walkers.map((i) => {
        const sp = 70 + rnd(i) * 60;
        const yy = 200 + rnd(i + 7) * 700;
        const xx = 980 + (((t * sp) + rnd(i + 3) * 900) % 900);
        const near = Math.hypot(xx - CX, yy - CY) < 300 && t > sig;
        const p = clamp((crowd - i * 0.06) / 0.4);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: xx, top: yy, width: 34, height: 56, borderRadius: 8, opacity: p,
              background: near ? C.amber : C.panel2, border: `2px solid ${near ? C.amber : 'rgba(159,179,204,0.4)'}`,
              boxShadow: near ? '0 0 24px rgba(245,165,36,0.9)' : 'none'}} />
            {near && hear > 0 && <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: hear * 0.8}}>
              <line x1={xx + 17} y1={yy} x2={1700} y2={150} stroke={C.amber} strokeWidth={3} strokeDasharray="8 10" strokeDashoffset={-t * 50} /></svg>}
          </React.Fragment>
        );
      })}
      {/* owner gets the pin */}
      <div style={{position: 'absolute', left: 1620, top: 90, width: 170, height: 120, borderRadius: 20, background: C.panel, border: `2px solid ${C.cyan}`,
        opacity: hear, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.head, fontSize: 22, fontWeight: 900,
        letterSpacing: '0.12em', color: C.cyan}}>YOU</div>
      <div style={{position: 'absolute', left: 1650, top: 230, fontFamily: FONT.head, fontSize: 24, fontWeight: 900, color: C.amber, opacity: back}}>FOUND IT ≈ HERE</div>
    </Stage>
  );
};

// b16: anonymous and encrypted; lighthouse and passing ships.
export const Quiet: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('quiet', w, n);
  const lh = pr(t, k('lighthouse'), k('lighthouse') + 0.6);
  const ships = pr(t, k('ships'), k('ships') + 0.5);
  const beam = (t * 40) % 360;
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THEY NEVER DO A THING" accent={['NEVER']} />
      <Big t={t} at={k('anonymous')} x={110} y={420} size={64} color={C.cyan}>ANONYMOUS</Big>
      <Big t={t} at={k('encrypted')} x={110} y={510} size={64} color={C.amber}>ENCRYPTED</Big>
      <Big t={t} at={k('nobody')} x={110} y={650} size={44}>NOBODY EXCHANGES NAMES.</Big>
      <Src t={t} at={k('apple')} label="APPLE SUPPORT · FIND MY" y={860} />
      {/* sea */}
      <div style={{position: 'absolute', left: 980, top: 720, width: 860, height: 220, borderRadius: 30, background: 'linear-gradient(180deg,#0E2A44,#081626)', opacity: lh}} />
      {/* lighthouse */}
      <div style={{position: 'absolute', left: 1150, top: 330, opacity: lh, transform: `translateY(${(1 - eOut(lh)) * 60}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 70, width: 120, height: 330, background: `repeating-linear-gradient(180deg, ${C.white} 0 55px, ${C.red} 55px 110px)`,
          clipPath: 'polygon(25% 0, 75% 0, 100% 100%, 0 100%)'}} />
        <div style={{position: 'absolute', left: 20, top: 0, width: 80, height: 76, borderRadius: '40px 40px 6px 6px', background: C.amber,
          boxShadow: '0 0 60px rgba(245,165,36,0.9)'}} />
        <div style={{position: 'absolute', left: 60, top: 38, width: 900, height: 140, transformOrigin: '0 0', transform: `rotate(${Math.sin(t * 1.2) * 18 - 4}deg)`,
          background: 'linear-gradient(90deg, rgba(255,214,120,0.55), transparent)', clipPath: 'polygon(0 45%, 100% 0, 100% 100%, 0 55%)'}} />
      </div>
      {[0, 1, 2].map((i) => {
        const x = 1900 - (((t - k('ships')) * 90 + i * 300) % 1000);
        return <div key={i} style={{position: 'absolute', left: x, top: 760 + i * 40, opacity: ships, width: 130, height: 40,
          borderRadius: '0 0 40px 40px', background: C.panel2, border: `2px solid ${C.cyan}`}}>
          <div style={{position: 'absolute', left: 52, top: -48, width: 8, height: 48, background: C.sub}} />
          <div style={{position: 'absolute', left: 92, top: 10, width: 16, height: 16, borderRadius: 4, background: C.cyan, opacity: 0.8}} /></div>;
      })}
      <div style={{position: 'absolute', left: 1560, top: 240, opacity: pr(t, k('anonymous'), k('anonymous') + 0.4)}}>
        <div style={{width: 120, height: 100, borderRadius: 18, background: C.cyan, position: 'relative', top: 50}}>
          <div style={{position: 'absolute', left: 50, top: 30, width: 20, height: 36, borderRadius: 10, background: C.ink}} /></div>
        <div style={{position: 'absolute', left: 20, top: 0, width: 80, height: 80, borderRadius: '40px 40px 0 0', border: `14px solid ${C.cyan}`, borderBottom: 'none'}} />
      </div>
    </Stage>
  );
};

// b17: Send Last Location.
export const LastLoc: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('last_loc', w, n);
  const on = pr(t, k('send'), k('location') + 0.3);
  const low = pr(t, k('battery'), k('low') + 0.4);
  const send = pr(t, k('sends'), k('apple') + 0.5);
  const dark = pr(t, k('dark'), k('dark') + 0.5);
  const seen = pr(t, k('last', 1), k('seen'));
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="ONE MORE SAFETY NET" accent={['SAFETY']} />
      <Toggle t={t} at={k('turn')} label="Send Last Location" on={on} x={110} y={360} w={640} />
      <Big t={t} at={k('battery')} x={110} y={510} size={46} color={C.sub}>BATTERY LOW →</Big>
      <Big t={t} at={k('sends')} x={110} y={580} size={46}>LOCATION SENT TO APPLE</Big>
      <Big t={t} at={k('before')} x={110} y={650} size={46} color={C.amber}>BEFORE IT GOES DARK.</Big>
      <Src t={t} at={k('apple')} label="APPLE SUPPORT · FIND MY" y={860} />
      <Battery x={1000} y={170} w={220} level={lerp(0.3, 0.04, low)} />
      <Phone x={1260} y={260} w={260} h={540} dark={dark} screen={
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: FONT.num, fontSize: 52, fontWeight: 600, color: C.red}}>
          {Math.round(lerp(30, 4, low))}%</div>} />
      {/* pin flies up to the cloud */}
      <div style={{position: 'absolute', left: 1610, top: 150, width: 220, height: 110, borderRadius: 60, background: 'rgba(159,179,204,0.2)',
        border: `2px solid ${C.sub}`, opacity: clamp(send * 3), display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT.head, fontSize: 24, fontWeight: 900, letterSpacing: '0.12em', color: C.white}}>APPLE</div>
      <Pin x={lerp(1390, 1720, eOut(send))} y={lerp(420, 290, eOut(send))} p={clamp(send * 3)} size={50} />
      <div style={{position: 'absolute', left: 1560, top: 820, fontFamily: FONT.head, fontSize: 30, fontWeight: 900, color: C.amber,
        opacity: seen}}>LAST PLACE SEEN</div>
    </Stage>
  );
};
