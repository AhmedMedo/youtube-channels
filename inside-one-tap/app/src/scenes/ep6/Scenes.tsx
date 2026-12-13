import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../../lib/anim';
import {Stage} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big, Quote, Toggle, Tick, Battery, Rings} from '../../components/Kit';
import {cue} from '../../lib/cue';
import {Pin, MapBg, Row, Lock, KeyIcon, Device, Moon, Card} from './Parts';

const useT = () => useCurrentFrame() / 30;
const K = (sid: string) => (w: string, n = 0) => cue(sid, w, n, 0.5);
const APPLE_SRC = 'APPLE · LOCATION SERVICES & PRIVACY';

// b01: your iPhone is tracking where you sleep; Apple can't read the list.
export const Hook6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_hook');
  const map = pr(t, 0.2, 0.9);
  const lockP = pr(t, k('cant'), k('cant') + 0.45);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="YOUR IPHONE KNOWS WHERE YOU SLEEP" accent={['SLEEP']} size={80} at={0.1} />
      <Tick t={t} at={k('places')} label="Places you've been" x={110} y={470} size={34} />
      <Tick t={t} at={k('often')} label="How often you go" x={110} y={545} size={34} />
      <Tick t={t} at={k('when')} label="And when" x={110} y={620} size={34} />
      <Big t={t} at={k('cant')} x={110} y={720} size={56} color={C.amber}>APPLE CAN'T READ IT.</Big>
      <Src t={t} at={k('apple')} label={APPLE_SRC} y={860} />
      <Phone x={1180} y={120} w={420} h={840} screen={
        <MapBg x={0} y={0} w={400} h={820} p={map}>
          <Pin x={200} y={430} p={pr(t, k('sleep') - 0.3, k('sleep') + 0.3)} icon="⌂" size={90} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: FONT.head, fontSize: 26,
            fontWeight: 900, color: C.white, opacity: pr(t, k('guess'), k('guess') + 0.4)}}>EVERY NIGHT · 11 PM–7 AM</div>
        </MapBg>} />
      <Moon x={1520} y={90} size={110} p={pr(t, k('sleep'), k('sleep') + 0.5)} />
      <Lock x={1330} y={640} s={1.1} p={lockP} />
    </Stage>
  );
};

// b02: two questions.
export const Who6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_who');
  const q1 = pr(t, k('who'), k('who') + 0.4), q2 = pr(t, k('who', 1), k('who', 1) + 0.4);
  const qs: [string, number, string][] = [['WHO IS IT FOR?', q1, C.white], ['WHO CAN READ IT?', q2, C.amber]];
  return (
    <Stage t={t} d={d}>
      {qs.map(([s, p, col], i) => (
        <div key={i} style={{position: 'absolute', left: 0, right: 0, top: 260 + i * 220, textAlign: 'center', opacity: p,
          transform: `scale(${lerp(0.85, 1, eBack(p))})`, fontFamily: FONT.head, fontSize: 120, fontWeight: 900, color: col,
          letterSpacing: '-0.02em'}}>{s}</div>
      ))}
      <div style={{position: 'absolute', left: 1640, top: 780}}><Dot size={120} t={t} mood="curious" pop={pr(t, 0.2, 0.7)} lookX={-0.7} lookY={-0.5} /></div>
    </Stage>
  );
};

// b03: five taps deep.
export const Path6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_path');
  const steps: [string, number][] = [['Settings', k('settings')], ['Privacy & Security', k('privacy')], ['Location Services', k('location')],
    ['System Services', k('system')], ['Significant Locations & Routes', k('significant')]];
  const cur = steps.reduce((a, s, i) => (t >= s[1] ? i : a), -1);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="FIVE TAPS DEEP" accent={['FIVE']} sub="Not an app. A setting most people never open." subAt={k('app')} />
      {steps.map(([s, at], i) => (
        <div key={i} style={{position: 'absolute', left: 110, top: 440 + i * 78, display: 'flex', alignItems: 'center', gap: 20,
          opacity: clamp((t - at) / 0.3)}}>
          <div style={{width: 52, height: 52, borderRadius: '50%', background: i === cur ? C.amber : C.panel2, color: i === cur ? C.ink : C.white,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.num, fontSize: 30, fontWeight: 600}}>{i + 1}</div>
          <div style={{fontFamily: FONT.head, fontSize: 36, fontWeight: 800, color: i === cur ? C.amber : C.white}}>{s}</div>
        </div>
      ))}
      <Phone x={1200} y={110} w={420} h={860} screen={
        <div style={{position: 'absolute', inset: 0, paddingTop: 80}}>
          <div style={{position: 'absolute', left: 24, top: 70, fontFamily: FONT.head, fontSize: 30, fontWeight: 900, color: C.white}}>
            {cur >= 0 ? steps[Math.min(cur, 3)][0] : 'Settings'}</div>
          {(cur >= 3
            ? ['Find My iPhone', 'Location-Based Suggestions', 'Routing & Traffic', 'System Customization', 'Significant Locations & Routes']
            : cur === 2 ? ['Location Services', 'Share My Location', 'Maps', 'Weather', 'System Services']
            : cur === 1 ? ['Tracking', 'Location Services', 'Contacts', 'Calendars', 'Photos']
            : ['General', 'Battery', 'Privacy & Security', 'Wallpaper', 'Screen Time']).map((r, i, arr) => {
            const target = (cur >= 3 && i === 4 && t > k('significant')) || (cur === 2 && i === 4) || (cur === 1 && i === 1) || (cur <= 0 && i === 2);
            return <Row key={r + cur} label={r} y={130 + i * 84} w={400} small hi={target ? 0.6 + 0.4 * Math.sin(t * 6) * 0.5 : 0} />;
          })}
        </div>} />
      <Src t={t} at={k('significant')} label="APPLE · PERSONAL SAFETY USER GUIDE" y={860} />
    </Stage>
  );
};

// b04: quietly taking notes.
export const Notes0: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_notes0');
  const pen = pr(t, 0.6, d - 0.6);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="MOST PEOPLE NEVER OPENED IT" accent={['NEVER']} size={76} />
      <Big t={t} at={k('turned')} x={110} y={420} size={46} color={C.sub}>OR TURNED IT OFF.</Big>
      <Big t={t} at={k('quietly')} x={110} y={560} size={70} color={C.amber}>QUIETLY TAKING NOTES.</Big>
      <Card x={1080} y={200} w={640} h={640} p={pr(t, 0.3, 0.9)} title="SIGNIFICANT LOCATIONS">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{height: 18, borderRadius: 9, marginTop: 34, background: 'rgba(159,179,204,0.25)',
            width: `${clamp(pen * 6 - i) * (60 + (i * 37) % 35)}%`}} />
        ))}
      </Card>
      <div style={{position: 'absolute', left: 1640, top: 760}}><Dot size={110} t={t} mood="worried" pop={pr(t, k('quietly'), k('quietly') + 0.4)} lookX={-0.6} /></div>
    </Stage>
  );
};

// b05: what it writes down.
export const Notes6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_notes');
  const items: [string, string, number][] = [['📍', 'PLACES YOU HAVE BEEN', k('places')], ['🔁', 'HOW OFTEN', k('often')],
    ['🕒', 'WHEN', k('when')], ['〰', 'THE ROUTES IN BETWEEN', k('routes')]];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="WHAT IT WRITES DOWN" accent={['WRITES']} />
      {items.map(([ic, s, at], i) => {
        const p = clamp((t - at) / 0.35);
        return (
          <div key={i} style={{position: 'absolute', left: 110 + (i % 2) * 860, top: 380 + Math.floor(i / 2) * 200, width: 800, height: 160,
            borderRadius: 26, background: 'rgba(19,39,65,0.85)', border: `2px solid ${i === 3 ? C.amber : 'rgba(34,211,238,0.25)'}`,
            display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', boxSizing: 'border-box', opacity: p,
            transform: `scale(${lerp(0.9, 1, eBack(p))})`}}>
            <div style={{fontSize: 64}}>{ic}</div>
            <div style={{fontFamily: FONT.head, fontSize: 46, fontWeight: 900, color: i === 3 ? C.amber : C.white}}>{s}</div>
          </div>
        );
      })}
      <Src t={t} at={k('privacy')} label={APPLE_SRC} y={860} />
    </Stage>
  );
};

// b06: four notes make a pattern.
export const Pattern6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_pattern');
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const nightP = pr(t, k('night'), k('home') + 0.4);
  const workP = pr(t, k('weekday'), k('work') + 0.4);
  const satP = pr(t, k('saturdays'), k('saturdays') + 0.6);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="A PATTERN" accent={['PATTERN']} sub="Your phone never asks what. It just notices." subAt={k('asks')} />
      <div style={{position: 'absolute', left: 110, top: 500, display: 'flex', flexDirection: 'column', gap: 26}}>
        <Big t={t} at={k('home')} x={0} y={0} size={44} w={880}><span style={{color: C.violet}}>■</span> EVERY NIGHT = HOME</Big>
        <Big t={t} at={k('work')} x={0} y={90} size={44} w={880}><span style={{color: C.cyan}}>■</span> WEEKDAY MORNINGS = WORK</Big>
        <Big t={t} at={k('saturdays')} x={0} y={180} size={44} w={880}><span style={{color: C.amber}}>■</span> 3 SATURDAYS = ?</Big>
      </div>
      <div style={{position: 'absolute', left: 1020, top: 160, width: 790}}>
        <div style={{display: 'flex', gap: 10, marginLeft: 110}}>
          {days.map((dd) => <div key={dd} style={{width: 88, textAlign: 'center', fontFamily: FONT.head, fontSize: 22, fontWeight: 900, color: C.sub}}>{dd}</div>)}
        </div>
        {['NIGHT', 'MORNING', 'AFTERNOON'].map((row, r) => (
          <div key={row} style={{display: 'flex', gap: 10, marginTop: 14, alignItems: 'center'}}>
            <div style={{width: 100, fontFamily: FONT.head, fontSize: 18, fontWeight: 900, color: C.sub}}>{row}</div>
            {days.map((dd, c) => {
              let col = 'rgba(19,39,65,0.85)'; let on = 0;
              if (r === 0) { on = clamp(nightP * 8 - c); col = C.violet; }
              if (r === 1 && c < 5) { on = clamp(workP * 6 - c); col = C.cyan; }
              if (r === 2 && c === 5) { on = satP; col = C.amber; }
              return <div key={dd} style={{width: 88, height: 150, borderRadius: 16, background: 'rgba(19,39,65,0.85)', position: 'relative', overflow: 'hidden'}}>
                <div style={{position: 'absolute', inset: 0, background: col, opacity: on * 0.85}} /></div>;
            })}
          </div>
        ))}
      </div>
    </Stage>
  );
};

// b07: why keep it: Memories and predicted routes.
export const Why6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_why');
  const mem = pr(t, k('memories'), k('memories') + 0.5);
  const rt = pr(t, k('predicted'), k('predicted') + 0.5);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="APPLE SAYS IT'S FOR YOU" accent={['YOU']} />
      <Card x={110} y={380} w={780} h={420} p={mem} title="MEMORIES IN PHOTOS">
        <div style={{display: 'flex', gap: 18}}>
          {[0, 1, 2].map((i) => <div key={i} style={{width: 220, height: 220, borderRadius: 18, overflow: 'hidden',
            background: `linear-gradient(${160 + i * 40}deg,#2A5F84,#C97B3A)`, opacity: clamp(mem * 3 - i)}} />)}
        </div>
        <div style={{marginTop: 20, fontFamily: FONT.head, fontSize: 32, fontWeight: 800, color: C.white}}>Built around the places that matter</div>
      </Card>
      <Card x={1010} y={380} w={800} h={420} p={rt} title="PREDICTED ROUTE">
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 30}}>
          <div style={{fontSize: 90}}>🚗</div>
          <div>
            <div style={{fontFamily: FONT.head, fontSize: 52, fontWeight: 900, color: C.white}}>Home</div>
            <div style={{fontFamily: FONT.num, fontSize: 64, fontWeight: 600, color: C.amber, opacity: pr(t, k('drive'), k('drive') + 0.4)}}>18 min</div>
          </div>
        </div>
        <div style={{marginTop: 24, fontFamily: FONT.head, fontSize: 30, fontWeight: 800, color: C.sub, opacity: pr(t, k('ask'), k('ask') + 0.4)}}>…before you ask.</div>
      </Card>
      <Src t={t} at={k('apple')} label={APPLE_SRC} y={860} />
    </Stage>
  );
};

// b08: Optimized Battery Charging at home.
export const Charge6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_charge');
  const fill = t < k('slow') ? lerp(0.35, 0.8, pr(t, k('optimized'), k('slow'))) : lerp(0.8, 0.86, pr(t, k('slow'), d));
  const home = pr(t, k('home', 1), k('home', 1) + 0.5);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="YOU'VE FELT THIS ONE" accent={['FELT']} sub="Optimized Battery Charging uses your location at home." subAt={k('optimized')} />
      <Big t={t} at={k('slow')} x={110} y={520} size={52} color={C.white}>STUCK AT 80% OVERNIGHT?</Big>
      <Big t={t} at={k('held')} x={110} y={620} size={52} color={C.amber}>IT KNEW IT WAS HOME.</Big>
      <Src t={t} at={k('apple')} label={APPLE_SRC} y={860} />
      <Battery x={1080} y={360} w={560} level={fill} label={`${Math.round(fill * 100)}%`} />
      <Moon x={1650} y={200} size={100} p={pr(t, k('overnight'), k('overnight') + 0.5)} />
      <div style={{position: 'absolute', left: 1090, top: 210, opacity: home, display: 'flex', alignItems: 'center', gap: 14,
        fontFamily: FONT.head, fontSize: 40, fontWeight: 900, color: C.amber}}>⌂ HOME</div>
    </Stage>
  );
};

// b09: customization data stays on the device.
export const Stays6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_stays');
  const ring = pr(t, k('leave'), k('leave') + 0.6);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="IT STAYS ON THE PHONE" accent={['STAYS']} />
      <Quote t={t} at={k('customization')} y={380} text={<>Apple says that customization data <span style={{color: C.amber}}>does not leave your device.</span></>} />
      <Src t={t} at={k('apple')} label={APPLE_SRC} y={620} />
      <Device kind="phone" x={1400} y={500} p={pr(t, 0.2, 0.7)} s={1.8} glow={ring} />
      <div style={{position: 'absolute', left: 1400 - 300 * eOut(ring), top: 520 - 300 * eOut(ring), width: 600 * eOut(ring), height: 600 * eOut(ring),
        borderRadius: '50%', border: `4px dashed rgba(52,211,153,${0.8 * ring})`}} />
    </Stage>
  );
};

// b10: the twist: synced, end-to-end encrypted, Apple can't read it.
export const Twist6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_twist');
  const sync = pr(t, k('synced'), k('synced') + 0.6);
  const lockP = pr(t, k('encryption'), k('encryption') + 0.4);
  const flow = (t * 0.6) % 1;
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="NOW THE TWIST" accent={['TWIST']} sub="It's synced between your devices." subAt={k('synced')} />
      <Big t={t} at={k('encryption')} x={110} y={520} size={50} color={C.cyan}>END-TO-END ENCRYPTED.</Big>
      <Big t={t} at={k('cannot')} x={110} y={610} size={56} color={C.amber}>"CANNOT BE READ BY APPLE."</Big>
      <Src t={t} at={k('apple')} label={APPLE_SRC} y={860} />
      <Device kind="phone" x={1100} y={440} p={pr(t, 0.2, 0.6)} s={1.2} glow={sync} label="IPHONE" />
      <Device kind="tablet" x={1440} y={440} p={sync} s={1} glow={sync} label="IPAD" />
      <Device kind="laptop" x={1720} y={460} p={pr(t, k('synced') + 0.3, k('synced') + 0.9)} s={0.8} glow={sync} label="MAC" />
      {sync > 0 && [0, 1].map((i) => <div key={i} style={{position: 'absolute', left: lerp(1170 + i * 340, 1330 + i * 300, flow), top: 420, width: 20, height: 20,
        borderRadius: '50%', background: C.cyan, boxShadow: '0 0 16px #22D3EE', opacity: sync}} />)}
      <Lock x={1380} y={650} s={0.9} p={lockP} />
    </Stage>
  );
};

// b11: Apple carries the locked box, not the key.
export const Key6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_key');
  const box = pr(t, k('carries'), k('ipad') + 0.6);
  const bx = lerp(1060, 1620, eOut(box));
  const by = 560 - Math.sin(box * Math.PI) * 300;
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THE KEY STAYS WITH YOU" accent={['KEY']} />
      <Tick t={t} at={k('key')} label="Key: on your devices" x={110} y={380} size={36} />
      <Tick t={t} at={k('servers')} label="Key: on Apple's servers" ok={false} x={110} y={470} size={36} />
      <Big t={t} at={k('hold')} x={110} y={620} size={50} color={C.amber}>APPLE CARRIES THE BOX. NOT THE KEY.</Big>
      <div style={{position: 'absolute', left: 1250, top: 150, width: 300, height: 140, borderRadius: 80, background: 'rgba(159,179,204,0.15)',
        border: '2px solid rgba(159,179,204,0.35)', opacity: pr(t, k('servers'), k('servers') + 0.4), display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontFamily: FONT.head, fontSize: 28, fontWeight: 900, color: C.sub}}>APPLE ☁︎</div>
      <Device kind="phone" x={1060} y={640} p={pr(t, 0.2, 0.6)} s={1} label="PHONE" />
      <Device kind="tablet" x={1640} y={640} p={pr(t, k('ipad') - 0.3, k('ipad') + 0.3)} s={0.9} label="IPAD" />
      <KeyIcon x={990} y={830} s={1} p={pr(t, k('key'), k('key') + 0.4)} />
      <KeyIcon x={1570} y={830} s={1} p={pr(t, k('key', 1), k('key', 1) + 0.4)} />
      <Lock x={bx - 50} y={by - 120} s={0.8} p={pr(t, k('box') - 0.6, k('box'))} color={C.cyan} />
    </Stage>
  );
};

// b12: every device signed in with your Apple Account gets a copy.
export const Devices6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_devices');
  const all = pr(t, k('every'), k('every') + 0.8);
  const copy = pr(t, k('copy'), k('copy') + 0.5);
  const list: ['phone' | 'tablet' | 'laptop', number, number, string][] = [['phone', 1060, 420, 'IPHONE'], ['tablet', 1360, 420, 'IPAD'],
    ['laptop', 1680, 440, 'MAC'], ['phone', 1210, 760, 'OLD IPHONE'], ['tablet', 1540, 760, 'OLD IPAD']];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="WHO CAN READ IT?" accent={['CAN']} />
      <Big t={t} at={k('devices')} x={110} y={380} size={64} color={C.amber}>YOUR DEVICES CAN.</Big>
      <Big t={t} at={k('every')} x={110} y={500} size={42}>EVERY DEVICE SIGNED IN WITH YOUR APPLE ACCOUNT.</Big>
      <Src t={t} at={k('icloud')} label="APPLE · PERSONAL SAFETY USER GUIDE" y={860} />
      {list.map(([kind, x, y, lab], i) => (
        <React.Fragment key={i}>
          <Device kind={kind} x={x} y={y} p={clamp(all * 5 - i)} s={0.8} glow={copy} label={lab} />
          <div style={{position: 'absolute', left: x - 22, top: y - 30, fontSize: 40, opacity: copy, transform: `scale(${eBack(copy)})`}}>📍</div>
        </React.Fragment>
      ))}
    </Stage>
  );
};

// b13: including the devices you forgot.
export const Drawer6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_drawer');
  const red = pr(t, k('unlocked'), k('unlocked') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="INCLUDING THE ONES YOU FORGOT" accent={['FORGOT']} size={72} />
      <Tick t={t} at={k('ipad')} label="The old iPad in the drawer" x={110} y={420} size={34} />
      <Tick t={t} at={k('mac')} label="The Mac you use for work" x={110} y={500} size={34} />
      <Tick t={t} at={k('forgot')} label="The device you forgot" x={110} y={580} size={34} />
      <Big t={t} at={k('unlocked')} x={110} y={690} size={48} color={C.red}>UNLOCKED IN SOMEONE'S HAND = READABLE.</Big>
      <div style={{position: 'absolute', left: 1080, top: 380, width: 640, height: 360, borderRadius: 20, background: '#3B2A1E',
        border: '6px solid #5A4130', opacity: pr(t, k('ipad') - 0.2, k('ipad') + 0.3), overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 260, top: 20, width: 120, height: 20, borderRadius: 10, background: '#8A6A4E'}} />
        <Device kind="tablet" x={220} y={220} p={pr(t, k('ipad'), k('ipad') + 0.4)} s={0.75} glow={red} color={C.red} />
        <Device kind="laptop" x={470} y={240} p={pr(t, k('mac'), k('mac') + 0.4)} s={0.7} glow={red} color={C.red} />
      </div>
      <div style={{position: 'absolute', left: 1660, top: 780}}><Dot size={110} t={t} mood="wow" pop={red} lookX={-0.6} /></div>
    </Stage>
  );
};

// b14: Apple's Personal Safety guide: you can turn it off.
export const Safety6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_safety');
  const off = 1 - pr(t, k('simple') + 0.8, k('simple') + 1.2);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="APPLE'S OWN SAFETY ADVICE" accent={['SAFETY']} size={78} sub="For people who worry someone close can see where they go." subAt={k('worry')} />
      <Big t={t} at={k('simple')} x={110} y={600} size={60} color={C.amber}>YOU CAN TURN IT OFF.</Big>
      <Src t={t} at={k('personal')} label="APPLE · PERSONAL SAFETY USER GUIDE" y={860} />
      <Toggle t={t} at={k('simple')} label="Significant Locations" on={off} x={1060} y={460} w={720} />
    </Stage>
  );
};

// b15: Routing & Traffic, a few switches down.
export const Traffic6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_traffic');
  const hi = pr(t, k('routing'), k('routing') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="BUT NOT EVERYTHING STAYS" accent={['NOT']} sub="Same list, a few switches down." subAt={k('switches')} />
      <Lock x={110} y={560} s={1} p={pr(t, k('locked'), k('locked') + 0.4)} color={C.green} />
      <div style={{position: 'absolute', left: 270, top: 620, fontFamily: FONT.head, fontSize: 40, fontWeight: 900, color: C.green,
        opacity: pr(t, k('locked'), k('locked') + 0.4)}}>THE DIARY: LOCKED</div>
      <Phone x={1200} y={110} w={420} h={860} screen={
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: 24, top: 70, fontFamily: FONT.head, fontSize: 30, fontWeight: 900, color: C.white}}>System Services</div>
          {['Find My iPhone', 'Location-Based Suggestions', 'Routing & Traffic', 'System Customization', 'Significant Locations & Routes'].map((r, i) => (
            <Row key={r} label={r} y={130 + i * 84} w={400} small on={1} hi={i === 2 ? hi : 0} />
          ))}
        </div>} />
    </Stage>
  );
};

// b16: your phone is one of the cars.
export const Cars6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_cars');
  const red = pr(t, k('red'), k('red') + 0.6);
  const chips: [string, number][] = [['GPS', k('gps')], ['SPEED', k('speed')], ['DIRECTION', k('direction')], ['PRESSURE', k('barometric')]];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="YOUR PHONE IS ONE OF THE CARS" accent={['CARS']} size={72} sub="While you're in transit, it sends now and then:" subAt={k('transit')} />
      {chips.map(([s, at], i) => {
        const p = eBack(clamp((t - at) / 0.35));
        return <div key={s} style={{position: 'absolute', left: 110 + (i % 2) * 380, top: 540 + Math.floor(i / 2) * 110, padding: '16px 30px', borderRadius: 999,
          background: 'rgba(34,211,238,0.12)', border: '2px solid rgba(34,211,238,0.5)', fontFamily: FONT.head, fontSize: 36, fontWeight: 900,
          color: C.cyan, transform: `scale(${p})`, transformOrigin: 'left center', opacity: clamp(p)}}>{s}</div>;
      })}
      <Src t={t} at={k('apple')} label={APPLE_SRC} y={860} />
      <MapBg x={1000} y={150} w={820} h={720} p={pr(t, 0.2, 0.8)}>
        <div style={{position: 'absolute', left: -40, top: 380, width: 900, height: 30, transform: 'rotate(-8deg)',
          background: `rgba(${Math.round(lerp(52, 239, red))},${Math.round(lerp(211, 68, red))},${Math.round(lerp(153, 68, red))},0.85)`,
          boxShadow: red > 0.5 ? '0 0 30px rgba(239,68,68,0.7)' : 'none'}} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = ((t * (40 + i * 6) * (1 - red * 0.7)) + i * 150) % 900 - 40;
          const y = 395 - x * Math.tan(8 * Math.PI / 180) - 0;
          const me = i === 2;
          return <div key={i} style={{position: 'absolute', left: x, top: y - 14, width: me ? 44 : 34, height: me ? 30 : 24, borderRadius: 8,
            background: me ? C.amber : '#CBD5E1', boxShadow: me ? '0 0 20px rgba(245,165,36,0.9)' : 'none'}} />;
        })}
      </MapBg>
    </Stage>
  );
};

// b17: location-based suggestions.
export const Suggest6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_suggest');
  const sendP = pr(t, k('sent'), k('sent') + 0.5);
  const off = 1 - pr(t, k('off'), k('off') + 0.4);
  const flow = (t * 0.8) % 1;
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="LOCATION-BASED SUGGESTIONS" accent={['SUGGESTIONS']} size={70} />
      <Quote t={t} at={k('sent')} y={360} text={<>The location of your iPhone is <span style={{color: C.amber}}>sent to Apple</span> to give you more relevant recommendations.</>} />
      <Big t={t} at={k('off')} x={110} y={640} size={46} color={C.green}>TURN IT OFF: PRECISE LOCATION NOT SENT.</Big>
      <Src t={t} at={k('apple')} label={APPLE_SRC} y={860} />
      <Device kind="phone" x={1100} y={560} p={pr(t, 0.2, 0.6)} s={1.3} />
      <div style={{position: 'absolute', left: 1500, top: 440, width: 300, height: 150, borderRadius: 80, background: 'rgba(159,179,204,0.15)',
        border: '2px solid rgba(159,179,204,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.head,
        fontSize: 30, fontWeight: 900, color: C.sub, opacity: sendP}}>APPLE ☁︎</div>
      {sendP > 0 && <div style={{position: 'absolute', left: lerp(1180, 1490, flow), top: 500, fontSize: 40, opacity: sendP * off}}>📍</div>}
      <Toggle t={t} at={k('off') - 0.4} label="Suggestions" on={off} x={1060} y={820} w={560} />
    </Stage>
  );
};

// b18: Android: Google Maps Timeline, off by default.
export const Timeline6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_timeline');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="ANDROID HAS ONE TOO" accent={['ANDROID']} sub="In Google Maps it's called Timeline." subAt={k('timeline')} />
      <Big t={t} at={k('default')} x={110} y={520} size={60} color={C.green}>OFF BY DEFAULT.</Big>
      <Big t={t} at={k('opt')} x={110} y={610} size={48} color={C.white}>ON ONLY IF YOU OPT IN.</Big>
      <Src t={t} at={k('google')} label="GOOGLE MAPS HELP · TIMELINE" y={860} />
      <Phone x={1220} y={120} w={400} h={820} pixel screen={
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: 24, top: 80, fontFamily: FONT.head, fontSize: 32, fontWeight: 900, color: C.white}}>Timeline</div>
          <Row label="Timeline" y={150} w={380} on={pr(t, k('opt'), k('opt') + 0.5)} />
        </div>} />
    </Stage>
  );
};

// b19: Google keeps it on the device; encrypted backup; auto-delete.
export const Android6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_android');
  const months: [string, number][] = [['3', k('three')], ['18', k('eighteen')], ['36', k('thirty')]];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="ONCE IT'S ON" accent={['ON']} />
      <Tick t={t} at={k('regularly')} label="Saved on each device" x={110} y={360} size={36} />
      <Tick t={t} at={k('open')} label="Even with Google apps closed" x={110} y={440} size={36} />
      <Tick t={t} at={k('encrypted')} label="Backup: encrypted, on Google's servers" x={110} y={520} size={36} />
      <Big t={t} at={k('delete')} x={110} y={640} size={48} color={C.amber}>AUTO-DELETE AFTER</Big>
      {months.map(([m, at], i) => {
        const p = eBack(clamp((t - at) / 0.35));
        return <div key={m} style={{position: 'absolute', left: 110 + i * 230, top: 720, width: 200, padding: '12px 0', borderRadius: 20,
          textAlign: 'center', background: C.amber, color: C.ink, fontFamily: FONT.num, fontSize: 44, fontWeight: 600,
          transform: `scale(${p})`, opacity: clamp(p)}}>{m} <span style={{fontSize: 24}}>MONTHS</span></div>;
      })}
      <Src t={t} at={k('google')} label="GOOGLE MAPS HELP · TIMELINE" y={860} />
      <Device kind="phone" x={1200} y={560} p={pr(t, 0.2, 0.6)} s={1.4} glow={pr(t, k('regularly'), k('regularly') + 0.5)} color={C.green} />
      <div style={{position: 'absolute', left: 1460, top: 330, width: 320, height: 150, borderRadius: 80, background: 'rgba(159,179,204,0.15)',
        border: '2px solid rgba(159,179,204,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.head,
        fontSize: 28, fontWeight: 900, color: C.sub, opacity: pr(t, k('back'), k('back') + 0.4)}}>GOOGLE ☁︎</div>
      <Lock x={1560} y={500} s={0.7} p={pr(t, k('encrypted'), k('encrypted') + 0.4)} />
    </Stage>
  );
};

// b20: the rule.
export const Rule6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_rule');
  const lines: [string, number, string][] = [['YOUR PHONE REMEMBERS WHERE YOU GO.', k('remembers'), C.white],
    ["APPLE SAYS IT CAN'T READ IT.", k('cant'), C.cyan], ['EVERY DEVICE SIGNED IN AS YOU CAN.', k('every'), C.amber]];
  return (
    <Stage t={t} d={d}>
      <Big t={t} at={k('rule')} x={160} y={170} size={40} color={C.sub}>THE RULE</Big>
      {lines.map(([s, at, col], i) => <Big key={i} t={t} at={at} x={160} y={290 + i * 150} size={70} w={1600} color={col}>{s}</Big>)}
    </Stage>
  );
};

// b21: tonight: the five taps, then the devices.
export const Tonight6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_tonight');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="TONIGHT" accent={['TONIGHT']} />
      <Tick t={t} at={k('five')} label="Take the five taps" x={110} y={360} size={44} />
      <Tick t={t} at={k('list')} label="Look at the list" x={110} y={470} size={44} />
      <Tick t={t} at={k('check')} label="Check which devices are signed in" x={110} y={580} size={44} />
      <Tick t={t} at={k('hand')} label="Not in your hand? Sign it out." x={110} y={690} size={44} />
      <div style={{position: 'absolute', left: 1640, top: 700}}><Dot size={130} t={t} mood="happy" pop={pr(t, k('sign'), k('sign') + 0.4)} lookX={-0.7} /></div>
    </Stage>
  );
};

// b22: it already knows.
export const Out6: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e6_outro');
  const knows = pr(t, k('already'), k('already') + 0.6);
  const sub = pr(t, k('knows') + 0.8, k('knows') + 1.2);
  return (
    <Stage t={t} d={d}>
      <Moon x={910} y={120} size={110} p={pr(t, 0.2, 0.8)} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
        <div style={{fontFamily: FONT.head, fontSize: 70, fontWeight: 900, color: C.sub, opacity: pr(t, 0.3, 0.8)}}>IT DOESN'T NEED TO ASK WHERE YOU SLEEP.</div>
        <div style={{marginTop: 30, fontFamily: FONT.head, fontSize: 120, fontWeight: 900, color: C.amber, opacity: knows,
          transform: `scale(${lerp(0.88, 1, eBack(knows))})`}}>IT ALREADY KNOWS.</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26,
        opacity: sub, transform: `scale(${lerp(0.85, 1, eBack(sub))})`}}>
        <Dot size={100} t={t} mood="happy" pop={sub} />
        <div style={{padding: '18px 40px', borderRadius: 999, background: C.red, fontFamily: FONT.head, fontSize: 40, fontWeight: 900,
          color: C.white, letterSpacing: '0.06em'}}>SUBSCRIBE</div>
        <div style={{fontFamily: FONT.head, fontSize: 38, fontWeight: 900, color: C.white}}>for the next <span style={{color: C.amber}}>tap</span>.</div>
      </div>
    </Stage>
  );
};
