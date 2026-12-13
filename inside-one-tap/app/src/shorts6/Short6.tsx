import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import WJ from '../../public/shorts6_words.json';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Dot} from '../components/Dot';
import {Phone, Battery, Tick, Rings} from '../components/Kit';
import {MapBg, Pin, Moon, Lock, Device} from '../scenes/ep6/Parts';

// Ep6 standalone Shorts, 1080x1920. Voice starts at VO; every visual hangs off word times.
export const VO = 0.15;
const W: Record<string, [string, number][]> = WJ as any;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const mk = (id: string) => (word: string, nth = 0) => {
  let n = 0;
  for (const [w, s] of W[id]) if (norm(w) === norm(word)) { if (n === nth) return s + VO; n++; }
  return 999;
};
export const shortDur = (id: string) => {
  const ws = W[id]; return ws[ws.length - 1][1] + VO + 1.1;
};
// visible window with soft edges; a = -1 means visible from frame 0
const win = (t: number, a: number, b: number) => (a < 0 ? 1 : pr(t, a, a + 0.3)) * (1 - pr(t, b - 0.25, b));

const Captions: React.FC<{id: string; t: number}> = ({id, t}) => {
  const ws = W[id];
  const groups: [string, number][][] = [];
  let g: [string, number][] = [];
  ws.forEach(([w, s]) => {
    g.push([w, s + VO]);
    if (g.length >= 3 || /[.,:;?!]$/.test(w)) { groups.push(g); g = []; }
  });
  if (g.length) groups.push(g);
  let gi = 0;
  for (let i = 0; i < groups.length; i++) if (t >= groups[i][0][1] - 0.05) gi = i;
  const cur = groups[gi];
  const start = cur[0][1];
  const p = clamp((t - start + 0.05) / 0.15);
  return (
    <div style={{position: 'absolute', left: 60, width: 840, top: 1370, textAlign: 'center', fontFamily: FONT.head, fontSize: 66,
      fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.01em', transform: `scale(${lerp(0.92, 1, eBack(p))})`}}>
      {cur.map(([w, s], i) => {
        const on = t >= s;
        return <span key={i} style={{color: on ? (t < s + 0.45 ? C.amber : C.white) : 'rgba(238,243,251,0.35)',
          textShadow: '0 4px 20px rgba(0,0,0,0.7)'}}>{w.toUpperCase()}{i < cur.length - 1 ? ' ' : ''}</span>;
      })}
    </div>
  );
};

const Frame: React.FC<{id: string; t: number; hook: any; src: string; children: any}> = ({id, t, hook, src, children}) => (
  <AbsoluteFill style={{background: `radial-gradient(900px 1300px at 50% 42%, #15304F 0%, ${C.bg1} 48%, #02060D 100%)`, fontFamily: FONT.head}}>
    <Audio src={staticFile(`shorts6_${id}.wav`)} />
    <div style={{position: 'absolute', left: 64, top: 84, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{width: 12, height: 12, borderRadius: '50%', background: C.amber, boxShadow: '0 0 16px rgba(245,165,36,0.9)'}} />
      <div style={{fontSize: 26, fontWeight: 800, letterSpacing: '0.22em', color: C.sub}}>INSIDE ONE TAP</div>
    </div>
    <div style={{position: 'absolute', right: 60, top: 54}}>
      <Dot size={96} t={t} mood="curious" lookX={-0.5} lookY={0.3} />
    </div>
    <div style={{position: 'absolute', left: 64, top: 190, width: 900, fontSize: 96, fontWeight: 900, lineHeight: 1.0,
      letterSpacing: '-0.035em', color: C.white, textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>{hook}</div>
    {children}
    <Captions id={id} t={t} />
    <div style={{position: 'absolute', left: 64, top: 1530, display: 'flex', gap: 10, alignItems: 'center', padding: '10px 18px',
      borderRadius: 14, border: '1.5px solid rgba(34,211,238,0.35)', background: 'rgba(8,17,31,0.7)'}}>
      <div style={{fontSize: 20, fontWeight: 900, letterSpacing: '0.16em', color: C.sub}}>SOURCE</div>
      <div style={{fontSize: 22, fontWeight: 900, letterSpacing: '0.08em', color: C.cyan}}>{src}</div>
    </div>
  </AbsoluteFill>
);

const A = (s: string) => <span style={{color: C.amber}}>{s}</span>;
const Label: React.FC<{p: number; y: number; size?: number; color?: string; children: any}> = ({p, y, size = 64, color = C.white, children}) => (
  <div style={{position: 'absolute', left: 60, width: 840, top: y, textAlign: 'center', fontSize: size, fontWeight: 900, color,
    letterSpacing: '-0.02em', opacity: p, transform: `scale(${lerp(0.85, 1, eBack(p))})`}}>{children}</div>
);
const PinSvg: React.FC<{size?: number}> = ({size = 90}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 48 62">
    <path d="M24 2C12.4 2 3 11.2 3 22.6 3 38 24 60 24 60s21-22 21-37.4C45 11.2 35.6 2 24 2z" fill={C.amber} />
    <circle cx="24" cy="22" r="8" fill="#0A1422" />
  </svg>
);

const SRC_LOC = 'APPLE · LOCATION SERVICES & PRIVACY';
const Chip: React.FC<{p: number; y: number; children: any; color?: string}> = ({p, y, children, color = C.white}) => (
  <div style={{position: 'absolute', left: 170, top: y, width: 740, height: 112, borderRadius: 28, background: 'rgba(19,39,65,0.92)',
    border: '2px solid rgba(34,211,238,0.3)', display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 56, fontWeight: 900, color,
    opacity: p, transform: `translateX(${(1 - eOut(p)) * 70}px)`}}>{children}</div>
);
const MapHome: React.FC<{t: number; p: number}> = ({t, p}) => (
  <div style={{opacity: p}}>
    <MapBg x={140} y={640} w={800} h={640} p={1}>
      <Pin x={400} y={360} p={clamp(t / 0.4)} size={140} icon="⌂" />
    </MapBg>
    <Moon x={800} y={680} size={110} p={1} />
  </div>
);

// ---------- S1: does your iPhone know where you live? ----------
export const T1: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s1');
  const end = shortDur('s1');
  const open = Math.max(win(t, -1, k('Apple')), win(t, k('So'), end + 1));
  const notes = win(t, k('Apple'), k('See'));
  const path = win(t, k('See'), k('So'));
  const rows: [string, number][] = [['Settings', k('Settings')], ['Privacy & Security', k('Privacy')], ['Location Services', k('Services', 0)],
    ['System Services', k('Services', 1)], ['Significant Locations', k('Significant')]];
  return (
    <Frame id="s1" t={t} src={SRC_LOC} hook={<>DOES YOUR IPHONE KNOW {A('WHERE YOU LIVE?')}</>}>
      <MapHome t={t} p={open} />
      <Label p={open * pr(t, k('Yes'), k('Yes') + 0.3) * (t < k('Apple') ? 1 : 0)} y={1150} size={130} color={C.amber}>YES.</Label>
      <div style={{opacity: notes}}>
        <Chip p={pr(t, k('places'), k('places') + 0.35)} y={700}>PLACES YOU'VE BEEN</Chip>
        <Chip p={pr(t, k('often'), k('often') + 0.35)} y={850}>HOW OFTEN</Chip>
        <Chip p={pr(t, k('when'), k('when') + 0.35)} y={1000} color={C.amber}>AND WHEN</Chip>
      </div>
      <div style={{opacity: path}}>
        {rows.map(([lab, at], i) => {
          const p = pr(t, at - 0.1, at + 0.25);
          const last = i === rows.length - 1;
          const hi = last ? p : p * (1 - pr(t, (rows[i + 1] || rows[i])[1] - 0.1, (rows[i + 1] || rows[i])[1] + 0.2));
          return <div key={lab} style={{position: 'absolute', left: 140, top: 660 + i * 120, width: 800, height: 100, borderRadius: 22,
            background: `rgba(${hi > 0.05 ? '245,165,36' : '19,39,65'},${hi > 0.05 ? 0.2 + 0.1 * hi : 0.9})`,
            border: `3px solid rgba(245,165,36,${0.9 * hi})`, boxShadow: hi > 0.05 ? `0 0 ${30 * hi}px rgba(245,165,36,0.5)` : 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', opacity: clamp(p * 2),
            transform: `translateY(${(1 - eOut(p)) * 30}px)`}}>
            <div style={{fontSize: 46, fontWeight: 900, color: C.white}}>{lab}</div>
            <div style={{fontSize: 50, fontWeight: 900, color: C.sub}}>›</div>
          </div>;
        })}
      </div>
    </Frame>
  );
};

// ---------- S2: can Apple see where you go? ----------
export const T2: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s2');
  const end = shortDur('s2');
  const open = Math.max(win(t, -1, k('Your')), win(t, k('So'), end + 1));
  const list = win(t, k('Your'), k('But'));
  const devs = win(t, k('But'), k('So'));
  return (
    <Frame id="s2" t={t} src={SRC_LOC} hook={<>CAN APPLE SEE {A('WHERE YOU GO?')}</>}>
      <div style={{opacity: open}}>
        <MapHome t={t} p={1} />
        <Label p={pr(t, k('no'), k('no') + 0.3) * (t < k('So') ? 1 : 0)} y={1150} size={110} color={C.amber}>APPLE SAYS NO</Label>
      </div>
      <div style={{opacity: list}}>
        <Chip p={pr(t, k('list'), k('list') + 0.35)} y={680}>YOUR LIST OF PLACES</Chip>
        <Lock x={420} y={830} s={1.6} p={pr(t, k('encrypted'), k('encrypted') + 0.45)} />
        <Label p={pr(t, k('cannot'), k('cannot') + 0.3)} y={1110} size={76} color={C.cyan}>APPLE CAN'T READ IT</Label>
      </div>
      <div style={{opacity: devs}}>
        <Device kind="phone" x={260} y={860} s={1.4} p={pr(t, k('every'), k('every') + 0.4)} glow={1} />
        <Device kind="tablet" x={540} y={860} s={1.3} p={pr(t, k('device'), k('device') + 0.4)} glow={1} />
        <Device kind="laptop" x={830} y={880} s={1.05} p={pr(t, k('signed'), k('signed') + 0.4)} glow={1} />
        <Label p={pr(t, k('copy'), k('copy') + 0.3)} y={1130} size={70} color={C.amber}>EACH ONE GETS A COPY</Label>
      </div>
    </Frame>
  );
};

// ---------- S3: why your iPhone stops at 80% overnight ----------
export const T3: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s3');
  const end = shortDur('s3');
  const open = Math.max(win(t, -1, k('Because')), win(t, k('So'), end + 1));
  const knows = win(t, k('Because'), k('Apple'));
  const how = win(t, k('Apple'), k('That'));
  const stays = win(t, k('That'), k('So'));
  return (
    <Frame id="s3" t={t} src="APPLE SUPPORT · OPTIMIZED BATTERY CHARGING" hook={<>WHY YOUR IPHONE STOPS AT {A('80% OVERNIGHT')}</>}>
      <div style={{opacity: open}}>
        <Moon x={800} y={660} size={120} p={1} />
        <Battery x={240} y={780} w={600} level={0.8 * clamp(t / 1.6 + 0.3)} />
        <Label p={pr(t, k('80'), k('80') + 0.3)} y={1140} size={130} color={C.amber}>80%</Label>
      </div>
      <div style={{opacity: knows}}>
        <MapHome t={t - k('Because')} p={1} />
      </div>
      <div style={{opacity: how}}>
        <Tick t={t} at={k('routine')} label="Learns your charging routine" x={110} y={720} size={54} />
        <Tick t={t} at={k('nine')} label="9 long charges in one place" x={110} y={860} size={54} />
        <Tick t={t} at={k('home')} label="Uses your location at home" x={110} y={1000} size={54} />
      </div>
      <div style={{opacity: stays}}>
        <Phone x={390} y={640} w={300} h={560} dark={1} />
        <Lock x={455} y={800} s={1.4} p={pr(t, k('never'), k('never') + 0.4)} />
        <Label p={pr(t, k('phone'), k('phone') + 0.3)} y={1230} size={62} color={C.cyan}>STAYS ON YOUR PHONE</Label>
      </div>
    </Frame>
  );
};
