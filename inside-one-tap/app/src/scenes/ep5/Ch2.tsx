import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr, rnd} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big, Quote} from '../../components/Kit';
import {cue} from '../../lib/cue';

const Tile: React.FC<{x: number; y: number; label: string; on: number; color?: string; w?: number; h?: number; sub?: string}> =
  ({x, y, label, on, color = C.cyan, w = 300, h = 150, sub}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 24, padding: 22,
    background: on > 0.5 ? `linear-gradient(160deg, ${C.panel2}, rgba(8,17,31,0.9))` : 'rgba(12,20,32,0.85)',
    border: `2.5px solid ${on > 0.5 ? color : 'rgba(159,179,204,0.18)'}`,
    boxShadow: on > 0.5 ? `0 0 ${40 * on}px ${color}55` : 'none', filter: `grayscale(${1 - on})`, opacity: lerp(0.45, 1, on)}}>
    <div style={{fontFamily: FONT.head, fontSize: 30, fontWeight: 900, color: on > 0.5 ? C.white : C.sub, letterSpacing: '0.04em'}}>{label}</div>
    {sub && <div style={{marginTop: 10, fontFamily: FONT.head, fontSize: 22, fontWeight: 800, letterSpacing: '0.14em', color: on > 0.5 ? color : C.sub}}>{sub}</div>}
    <div style={{position: 'absolute', right: 20, bottom: 20, width: 18, height: 18, borderRadius: '50%',
      background: on > 0.5 ? color : '#33465E', boxShadow: on > 0.5 ? `0 0 16px ${color}` : 'none'}} />
  </div>
);

// b03: slide to power off is a software decision; screen, apps, notifications stop.
export const Decide: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0, fb = 0) => cue('decide', w, n, fb);
  const slide = eOut(pr(t, k('slide'), k('off') + 0.4));
  const wire = pr(t, k('nothing'), k('wire'));
  const soft = pr(t, k('software'), k('software') + 0.4);
  const items = [['SCREEN', k('screen')], ['APPS', k('apps', 1)], ['NOTIFICATIONS', k('notifications')]] as [string, number][];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="OFF IS A DECISION" accent={['DECISION']} sub="Nothing cuts a wire. Software decides to stop." subAt={k('software')} />
      <div style={{position: 'absolute', left: 110, top: 460}}>
        {items.map(([lab, at], i) => {
          const p = clamp((t - at) / 0.35);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 26, opacity: p,
              transform: `translateX(${(1 - eOut(p)) * -30}px)`}}>
              <div style={{width: 46, height: 46, borderRadius: 12, background: C.red, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontFamily: FONT.num, fontWeight: 600, fontSize: 30, color: C.ink}}>■</div>
              <div style={{fontFamily: FONT.head, fontSize: 46, fontWeight: 900, color: C.white}}>{lab}</div>
              <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 900, letterSpacing: '0.16em', color: C.red}}>STOPPED</div>
            </div>
          );
        })}
      </div>
      <Big t={t} at={k('really')} x={110} y={790} size={48} color={C.amber}>THAT PART REALLY STOPS.</Big>
      {/* the phone with the slider */}
      <Phone x={1260} y={130} w={380} h={780} dark={pr(t, k('down') , k('down') + 0.6)} screen={
        <div style={{position: 'absolute', left: 26, right: 26, top: 110, height: 96, borderRadius: 48, background: 'rgba(255,255,255,0.14)'}}>
          <div style={{position: 'absolute', left: 8 + slide * 232, top: 8, width: 80, height: 80, borderRadius: '50%', background: C.white,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: 30, height: 30, borderRadius: '50%', border: `5px solid ${C.red}`, borderTopColor: 'transparent'}} /></div>
          <div style={{position: 'absolute', left: 108, top: 30, fontFamily: FONT.head, fontSize: 24, fontWeight: 700,
            color: 'rgba(241,245,249,0.85)', opacity: 1 - slide}}>slide to power off</div>
        </div>} />
      {/* "no wire is cut": scissors line that never cuts */}
      <div style={{position: 'absolute', left: 1000, top: 520, width: 220, opacity: wire * (1 - soft)}}>
        <div style={{height: 6, borderRadius: 3, background: `repeating-linear-gradient(90deg, ${C.amber} 0 18px, transparent 18px 30px)`}} />
        <div style={{marginTop: 14, fontFamily: FONT.head, fontSize: 24, fontWeight: 900, letterSpacing: '0.14em', color: C.amber}}>NO WIRE CUT</div>
      </div>
      <div style={{position: 'absolute', left: 960, top: 470, padding: '18px 26px', borderRadius: 20, background: 'rgba(34,211,238,0.12)',
        border: `2px solid ${C.cyan}`, opacity: soft, transform: `scale(${eBack(soft)})`}}>
        <div style={{fontFamily: FONT.num, fontSize: 30, fontWeight: 600, color: C.cyan}}>if (off) stop()</div>
      </div>
    </Stage>
  );
};

// b04: a phone is a crowd of chips sharing one battery; one radio chip works without the main system.
export const Crowd: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('crowd', w, n);
  const chips = pr(t, k('crowd'), k('crowd') + 0.8);
  const bat = pr(t, k('battery'), k('battery') + 0.4);
  const mainOff = pr(t, k('never'), k('never') + 0.5);
  const radio = pr(t, k('radio'), k('radio') + 0.4);
  const gate = pr(t, k('gate'), k('gate') + 0.4);
  const BX = 1000, BY = 150;
  const list: [string, number, number, number, number, string][] = [
    ['MAIN SYSTEM', BX, BY, 420, 230, C.cyan],
    ['NFC RADIO', BX + 450, BY, 360, 150, C.amber],
    ['BLUETOOTH', BX + 450, BY + 180, 360, 150, C.cyan],
    ['SECURE ELEMENT', BX, BY + 260, 420, 140, C.cyan],
    ['MODEM', BX + 450, BY + 360, 360, 120, C.cyan],
    ['SENSORS', BX, BY + 430, 420, 120, C.cyan],
  ];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="NOT ONE MACHINE." accent={['ONE']} sub="A crowd of small chips, sharing one battery." subAt={k('crowd')} />
      <Quote t={t} at={k('radio')} y={520} text={<>A radio chip that can finish a tap at the gate while <span style={{color: C.amber}}>the main system is not even running</span>.</>} />
      <Src t={t} at={k('guide')} label="APPLE PLATFORM SECURITY GUIDE" y={800} />
      {list.map(([lab, x, y, w, h, col], i) => {
        const p = clamp((chips - i * 0.1) / 0.5);
        let on = 1;
        if (i === 0) on = 1 - mainOff;
        if (i === 1) on = 0.6 + 0.4 * radio;
        return (
          <div key={i} style={{opacity: p, transform: `scale(${lerp(0.8, 1, eBack(p))})`}}>
            <Tile x={x} y={y} w={w} h={h} label={lab} on={on} color={col}
              sub={i === 0 && mainOff > 0.5 ? 'NOT RUNNING' : i === 1 && gate > 0.5 ? 'TAP DONE' : undefined} />
          </div>
        );
      })}
      {/* one shared battery */}
      <div style={{position: 'absolute', left: BX, top: BY + 600, width: 810, height: 90, borderRadius: 22, opacity: bat,
        border: `3px solid ${C.green}`, background: 'rgba(52,211,153,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT.head, fontSize: 32, fontWeight: 900, letterSpacing: '0.16em', color: C.green}}>ONE BATTERY</div>
      <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: bat * 0.6}}>
        {[BX + 210, BX + 630].map((x, i) => <line key={i} x1={x} y1={BY + 560} x2={x} y2={BY + 600} stroke={C.green} strokeWidth={4} strokeDasharray="8 8" strokeDashoffset={-t * 30} />)}
      </svg>
    </Stage>
  );
};

// b05: the house at night.
export const House: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('house', w, n);
  const lights = pr(t, k('lights'), k('lights') + 0.5);
  const music = pr(t, k('music'), k('stops'));
  const fridge = pr(t, k('fridge'), k('fridge') + 0.3);
  const clock = pr(t, k('clock'), k('clock') + 0.3);
  const bell = pr(t, k('doorbell'), k('doorbell') + 0.3);
  const phone = pr(t, k('phone'), k('house', 1));
  const HX = 1010, HY = 370, HW = 800, HH = 560;
  const win = (x: number, y: number) => (
    <div style={{position: 'absolute', left: x, top: y, width: 150, height: 120, borderRadius: 10, border: '5px solid #2B3A4E',
      background: `rgba(255,214,120,${0.85 * (1 - lights)})`, boxShadow: `0 0 ${60 * (1 - lights)}px rgba(255,200,90,0.7)`}} />
  );
  const thing = (x: number, y: number, lab: string, p: number, col: string) => (
    <div style={{position: 'absolute', left: x, top: y, opacity: clamp(p * 2), transform: `scale(${eBack(p)})`, textAlign: 'center'}}>
      <div style={{width: 70, height: 70, margin: '0 auto', borderRadius: '50%', background: col,
        boxShadow: `0 0 ${30 + 14 * Math.sin(t * 5)}px ${col}`}} />
      <div style={{marginTop: 10, fontFamily: FONT.head, fontSize: 24, fontWeight: 900, letterSpacing: '0.12em', color: C.white}}>{lab}</div>
    </div>
  );
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="A BIG HOUSE AT NIGHT" accent={['NIGHT']} />
      <Big t={t} at={k('off', 0)} x={110} y={520} size={64}>OFF IS <span style={{color: C.amber}}>LIGHTS OUT</span>,</Big>
      <Big t={t} at={k('not', 0)} x={110} y={610} size={64} color={C.cyan}>NOT EVERYONE GONE.</Big>
      {/* house */}
      <div style={{position: 'absolute', left: HX, top: HY, width: HW, height: HH, borderRadius: 18,
        background: "linear-gradient(180deg, #13273F, #0B1626)", border: '5px solid #2B3A4E'}}>
        {win(70, 60)}{win(325, 60)}{win(580, 60)}{win(70, 260)}{win(580, 260)}
        <div style={{position: 'absolute', left: 330, top: 300, width: 140, height: 255, borderRadius: '12px 12px 0 0', background: '#0A1422', border: '5px solid #2B3A4E'}} />
      </div>
      <div style={{position: 'absolute', left: HX - 40, top: HY - 210, width: 0, height: 0, borderLeft: `${HW / 2 + 40}px solid transparent`,
        borderRight: `${HW / 2 + 40}px solid transparent`, borderBottom: '215px solid #1A3454'}} />
      {/* music notes fading */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', left: HX + 380 + i * 60, top: HY + 120 - ((t * 40 + i * 30) % 80),
          fontFamily: FONT.num, fontSize: 54, fontWeight: 600, color: C.violet, opacity: (1 - music) * (t > 0.5 ? 1 : 0)}}>♪</div>
      ))}
      {thing(HX + 70, HY + 420, 'FRIDGE', fridge, C.cyan)}
      {thing(HX + 600, HY + 420, 'CLOCK', clock, C.green)}
      {thing(HX + 165, HY + 300, 'DOORBELL', bell, C.amber)}
      {/* moon */}
      <div style={{position: 'absolute', left: 1650, top: 150, width: 90, height: 90, borderRadius: '50%', background: '#FFE9B0',
        boxShadow: '0 0 60px rgba(255,233,176,0.6)', opacity: lights}} />
      <div style={{position: 'absolute', left: 110, top: 400, display: 'flex', alignItems: 'center', gap: 14, opacity: phone}}>
        <Dot size={90} t={t} mood="happy" pop={phone} lookX={-0.6} />
        <div style={{fontFamily: FONT.head, fontSize: 44, fontWeight: 900, color: C.amber}}>= YOUR PHONE</div>
      </div>
    </Stage>
  );
};
