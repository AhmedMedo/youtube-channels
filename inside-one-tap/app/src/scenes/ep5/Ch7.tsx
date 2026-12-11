import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big, Toggle, Rings, Tick} from '../../components/Kit';
import {cue} from '../../lib/cue';

// b18: Pixel 8, 9, 10 findable for several hours, via Find Hub and Bluetooth.
export const Android: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('android', w, n);
  const models = [k('pixel'), k('pixel', 1), k('pixel', 2)];
  const hrs = pr(t, k('several'), k('several') + 0.5);
  const bt = k('bluetooth');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="NOT ONLY IPHONE" accent={['IPHONE']} sub="Google’s Find Hub network." subAt={k('find')} />
      <Big t={t} at={k('several')} x={110} y={440} size={72} color={C.amber}>SEVERAL HOURS</Big>
      <Big t={t} at={k('battery')} x={110} y={530} size={40}>EVEN IF THE BATTERY RUNS OUT</Big>
      <Big t={t} at={k('powered')} x={110} y={590} size={40}>OR IT IS POWERED OFF</Big>
      <Big t={t} at={k('same')} x={110} y={700} size={52} color={C.cyan}>SAME BASIC IDEA.</Big>
      <Src t={t} at={k('google')} label="GOOGLE PIXEL HELP · FIND HUB" y={860} />
      {['8', '9', '10'].map((m, i) => {
        const p = clamp((t - models[i]) / 0.4);
        return (
          <div key={i} style={{opacity: p, transform: `translateY(${(1 - eOut(p)) * 50}px)`}}>
            <Phone x={1000 + i * 280} y={230} w={230} h={470} dark={0.92} pixel frame="#2A3646" />
            <div style={{position: 'absolute', left: 1000 + i * 280, width: 230, top: 720, textAlign: 'center', fontFamily: FONT.head,
              fontSize: 36, fontWeight: 900, color: C.white}}>PIXEL {m}</div>
          </div>
        );
      })}
      <Rings t={t} at={bt} cx={1395} cy={465} r0={100} r1={520} n={3} period={2} />
      <div style={{position: 'absolute', left: 1000, top: 160, opacity: hrs, fontFamily: FONT.head, fontSize: 26, fontWeight: 900,
        letterSpacing: '0.14em', color: C.amber}}>LOCATABLE FOR SEVERAL HOURS</div>
    </Stage>
  );
};

// b19: conditions on both sides.
export const Settings: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const k = (w: string, n = 0) => cue('settings', w, n);
  const tonight = pr(t, k('tonight'), k('tonight') + 0.4);
  const panel = (x: number, title: string, at: number) => {
    const p = clamp((t - at) / 0.4);
    return <div style={{position: 'absolute', left: x, top: 290, width: 400, opacity: p, fontFamily: FONT.head, fontSize: 34, fontWeight: 900,
      letterSpacing: '0.1em', color: C.sub}}>{title}</div>;
  };
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="WITH CONDITIONS" accent={['CONDITIONS']} y={130} />
      {panel(110, 'PIXEL', k('google'))}
      <Tick t={t} at={k('pin')} label="PIN, pattern or password set" x={110} y={360} size={32} />
      <Tick t={t} at={k('offline')} label="Offline finding not Off" x={110} y={440} size={32} />
      <Src t={t} at={k('google')} label="GOOGLE PIXEL HELP" x={110} y={530} />
      {panel(1000, 'IPHONE', k('apple'))}
      <Toggle t={t} at={k('switch')} label="Find My network" on={pr(t, k('switch'), k('switch') + 0.4)} x={1000} y={360} w={640} />
      <Src t={t} at={k('apple')} label="APPLE SUPPORT · FIND MY" x={1000} y={530} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 680, textAlign: 'center', opacity: tonight, transform: `scale(${lerp(0.85, 1, eBack(tonight))})`}}>
        <div style={{fontFamily: FONT.head, fontSize: 86, fontWeight: 900, color: C.white}}>WORTH CHECKING <span style={{color: C.amber}}>TONIGHT.</span></div>
      </div>
      <div style={{position: 'absolute', left: 1680, top: 760, opacity: tonight}}>
        <Dot size={100} t={t} mood="happy" pop={tonight} lookX={-0.6} />
      </div>
    </Stage>
  );
};
