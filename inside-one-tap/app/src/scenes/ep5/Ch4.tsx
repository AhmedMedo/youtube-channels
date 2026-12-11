import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big, Tick, Rings} from '../../components/Kit';
import {cue} from '../../lib/cue';

const Card: React.FC<{x: number; y: number; w?: number; label: string; color?: string; p?: number}> = ({x, y, w = 300, label, color = C.cyan, p = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.62, borderRadius: 20, opacity: p,
    transform: `translateY(${(1 - eOut(p)) * 40}px)`, background: `linear-gradient(135deg, ${color}, #0E7490)`,
    boxShadow: '0 20px 50px rgba(0,0,0,0.5)', padding: 18}}>
    <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 900, color: C.ink, letterSpacing: '0.08em'}}>{label}</div>
    <div style={{position: 'absolute', left: 18, bottom: 18, width: 56, height: 40, borderRadius: 8, background: 'rgba(255,255,255,0.55)'}} />
  </div>
);

// b09: Express Mode, no unlock, up to five hours.
export const Wallet: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('wallet', w, n);
  const five = pr(t, k('five'), k('five') + 0.5);
  const ring = pr(t, k('five'), k('charging') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="EXPRESS MODE" accent={['EXPRESS']} sub="Some cards, passes and keys work without waking or unlocking." subAt={k('express')} />
      <Tick t={t} at={k('waking')} label="No waking" ok={false} x={110} y={450} />
      <Tick t={t} at={k('unlocking')} label="No unlocking" ok={false} x={110} y={530} />
      <Tick t={t} at={k('face')} label="No Face ID" ok={false} x={110} y={610} />
      <Tick t={t} at={k('passcode')} label="No passcode" ok={false} x={110} y={690} />
      <Src t={t} at={k('apple', 1)} label="APPLE SUPPORT · POWER RESERVE" y={860} />
      <Phone x={1000} y={170} w={360} h={740} dark={0.86} screen={null} over={
        <>
          <Card x={30} y={150} w={300} label="TRANSIT" color={C.cyan} p={clamp((t - k('cards')) / 0.4)} />
          <Card x={30} y={250} w={300} label="ROOM KEY" color={C.amber} p={clamp((t - k('keys')) / 0.4)} />
          <Card x={30} y={350} w={300} label="STUDENT ID" color={C.green} p={clamp((t - k('passes')) / 0.4)} />
        </>} />
      {/* five-hour ring */}
      <div style={{position: 'absolute', left: 1440, top: 300, width: 380, height: 380, opacity: five, transform: `scale(${lerp(0.8, 1, eBack(five))})`}}>
        <svg width={380} height={380}>
          <circle cx={190} cy={190} r={170} stroke="rgba(245,165,36,0.2)" strokeWidth={22} fill="none" />
          <circle cx={190} cy={190} r={170} stroke={C.amber} strokeWidth={22} fill="none" strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 170 * ring} 2000`} transform="rotate(-90 190 190)" />
        </svg>
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: FONT.head, fontSize: 30, fontWeight: 900, letterSpacing: '0.14em', color: C.sub}}>UP TO</div>
          <div style={{fontFamily: FONT.num, fontSize: 120, fontWeight: 600, color: C.amber, lineHeight: 1}}>5</div>
          <div style={{fontFamily: FONT.head, fontSize: 34, fontWeight: 900, letterSpacing: '0.12em', color: C.white}}>HOURS</div>
        </div>
      </div>
    </Stage>
  );
};

// b10: dead phone at the gate; the radio chip does it alone; only a buzz.
export const Gate: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('gate', w, n);
  const move = eOut(pr(t, k('hold'), k('gate') + 0.2));
  const talk = k('radio');
  const open = pr(t, k('itself'), k('itself') + 0.6);
  const buzz = pr(t, k('buzz'), k('buzz') + 1.0);
  const GX = 1500, GY = 300;
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="A DEAD PHONE AT THE GATE" accent={['DEAD']} />
      <Big t={t} at={k('radio')} x={110} y={420} size={48} color={C.cyan}>THE RADIO CHIP TALKS ALONE.</Big>
      <Big t={t} at={k('buzz')} x={110} y={540} size={60}>THE ONLY SIGN: <span style={{color: C.amber}}>A BUZZ.</span></Big>
      <Big t={t} at={k('notification')} x={110} y={660} size={40} color={C.sub}>NO NOTIFICATION · JUST HAPTICS</Big>
      <Src t={t} at={k('apple')} label="APPLE PLATFORM SECURITY GUIDE" y={860} />
      {/* gate */}
      <div style={{position: 'absolute', left: GX, top: GY, width: 160, height: 520, borderRadius: 22, background: '#1A3454', border: '4px solid #2B3A4E'}}>
        <div style={{position: 'absolute', left: 30, top: 60, width: 100, height: 100, borderRadius: 18, background: open > 0.5 ? C.green : '#0B1626',
          border: `4px solid ${open > 0.5 ? C.green : C.cyan}`, boxShadow: `0 0 ${30 * open}px ${C.green}`}} />
      </div>
      <div style={{position: 'absolute', left: GX + 160, top: GY + 240, width: 200, height: 28, borderRadius: 14, background: C.red,
        transformOrigin: 'left center', transform: `rotate(${-80 * eOut(open)}deg)`, opacity: 0.9}} />
      <Rings t={t} at={talk} cx={GX + 80} cy={GY + 110} r0={40} r1={200} color="245,165,36" n={3} period={1.2} />
      <Phone x={lerp(960, 1250, move)} y={200} w={240} h={480} dark={1} buzz={buzz} />
      {buzz > 0 && buzz < 1 && <div style={{position: 'absolute', left: 1120, top: 150, fontFamily: FONT.head, fontSize: 50, fontWeight: 900,
        color: C.amber, opacity: Math.sin(buzz * Math.PI)}}>BZZT</div>}
    </Stage>
  );
};

// b11: every peek costs a little of the reserve.
export const Peek: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('peek', w, n);
  const presses = [k('pressing'), k('again'), k('again', 1), k('see'), k('cards'), k('work')];
  const n = presses.filter((p) => t > p).length;
  const last = presses.filter((p) => t > p).pop() || -9;
  const flash = clamp(1 - (t - last) / 0.4);
  const hours = 5 - n * 0.35;
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="DON'T KEEP CHECKING" accent={['CHECKING']} sub="Apple warns: pressing the side button again and again can use up the reserve." subAt={k('pressing')} />
      <Big t={t} at={k('every')} x={110} y={620} size={72} color={C.amber}>EVERY PEEK COSTS.</Big>
      <Src t={t} at={k('reserve')} label="APPLE SUPPORT · POWER RESERVE" y={860} />
      <Phone x={1060} y={160} w={360} h={740} dark={1} side={flash} over={
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: flash,
          fontFamily: FONT.head, fontSize: 26, fontWeight: 800, color: C.white}}>Express Cards<br />available</div>} />
      <div style={{position: 'absolute', left: 1500, top: 260, width: 300}}>
        <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 900, letterSpacing: '0.14em', color: C.sub}}>RESERVE LEFT</div>
        <div style={{marginTop: 18, height: 420, width: 120, borderRadius: 22, border: `5px solid ${C.white}`, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${(hours / 5) * 100}%`, background: C.amber,
            boxShadow: '0 0 30px rgba(245,165,36,0.8)'}} />
        </div>
        <div style={{marginTop: 18, fontFamily: FONT.num, fontSize: 30, fontWeight: 600, color: C.amber}}>- {n} peek{n === 1 ? '' : 's'}</div>
      </div>
    </Stage>
  );
};
