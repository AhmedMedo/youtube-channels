import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import WJ from '../../public/shorts5_words.json';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Dot} from '../components/Dot';
import {Phone, Battery, Tick, Rings} from '../components/Kit';

// Ep5 standalone Shorts, 1080x1920. Voice starts at VO; every visual hangs off word times.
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
    <Audio src={staticFile(`shorts5_${id}.wav`)} />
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

// ---------- S1: the wallet that outlives the battery ----------
export const S1: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s1');
  const end = shortDur('s1');
  const open = Math.max(win(t, -1, k('Apple')), win(t, k('So'), end + 1));
  const tap = pr(t, k('pay'), k('pay') + 0.4) * (1 - pr(t, k('Apple') - 0.3, k('Apple')));
  const res = win(t, k('Apple'), k('With'));
  const kinds = win(t, k('With'), k('But'));
  const off = win(t, k('But'), k('So'));
  const slide = pr(t, k('switch'), k('off') + 0.2);
  const gone = pr(t, k('gone'), k('gone') + 0.3);
  return (
    <Frame id="s1" t={t} src="APPLE SUPPORT · EXPRESS MODE" hook={<>YOUR IPHONE PAYS WITH A {A('DEAD BATTERY')}</>}>
      <div style={{opacity: open}}>
        <Phone x={150} y={640} w={300} h={600} dark={1} tilt={lerp(0, 10, tap)} over={
          <div style={{position: 'absolute', right: 26, top: 30, width: 46, height: 20, borderRadius: 5, border: '2.5px solid #9FB3CC'}}>
            <div style={{position: 'absolute', left: 2, top: 2, width: 4, height: 11, borderRadius: 2, background: C.red}} />
          </div>} />
        <div style={{position: 'absolute', left: 600, top: 700, width: 300, height: 520, borderRadius: 26, background: '#13273F', border: '4px solid #2B3A4E'}}>
          <div style={{position: 'absolute', left: 60, top: 60, width: 180, height: 120, borderRadius: 18, background: tap > 0.5 ? C.green : '#0A1422',
            boxShadow: tap > 0.5 ? '0 0 50px rgba(52,211,153,0.8)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 72, fontWeight: 900, color: '#0A1422'}}>{tap > 0.5 ? '✓' : ''}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontSize: 30, fontWeight: 900, letterSpacing: '0.14em', color: C.sub}}>TRANSIT GATE</div>
        </div>
      </div>
      <div style={{opacity: res}}>
        <Battery x={230} y={760} w={560} level={0.02} reserve={0.6 + 0.4 * Math.sin(t * 5)} />
        <Label p={res} y={1100} color={C.amber}>POWER RESERVE</Label>
      </div>
      <div style={{opacity: kinds}}>
        <Label p={pr(t, k('With'), k('With') + 0.3) * (1 - pr(t, k('cards,') - 0.2, k('cards,')))} y={820} size={84} color={C.cyan}>EXPRESS MODE: ON</Label>
        {[['CARDS', 'cards,'], ['PASSES', 'passes'], ['KEYS', 'keys']].map(([lab, w], i) => {
          const p = pr(t, k(w), k(w) + 0.35);
          return <div key={lab} style={{position: 'absolute', left: 220, top: 660 + i * 130, height: 104, borderRadius: 26,
            background: 'rgba(19,39,65,0.9)', border: '2px solid rgba(34,211,238,0.3)', display: 'flex', alignItems: 'center', padding: '0 36px',
            fontSize: 52, fontWeight: 900, color: C.white, opacity: p, transform: `translateX(${(1 - eOut(p)) * 60}px)`, width: 640}}>{lab}</div>;
        })}
        <Label p={pr(t, k('five'), k('five') + 0.35)} y={1080} size={96} color={C.amber}>UP TO 5 HOURS</Label>
      </div>
      <div style={{opacity: off}}>
        <div style={{position: 'absolute', left: 140, top: 700, width: 800, height: 130, borderRadius: 65, background: 'rgba(255,255,255,0.12)'}}>
          <div style={{position: 'absolute', left: 10 + slide * 660, top: 10, width: 110, height: 110, borderRadius: '50%', background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 54, color: C.red}}>⏻</div>
          <div style={{position: 'absolute', left: 150, right: 30, top: 38, textAlign: 'center', fontSize: 40, fontWeight: 800, color: C.sub, opacity: 1 - slide}}>slide to power off</div>
        </div>
        <Battery x={260} y={900} w={500} level={0.02} reserve={1 - gone} />
        <Label p={gone} y={1160} color={C.red}>RESERVE GONE</Label>
      </div>
    </Frame>
  );
};

// ---------- S2: off, but still findable ----------
export const S2: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s2');
  const end = shortDur('s2');
  const open = Math.max(win(t, -1, k('Apple')), win(t, k('So'), end + 1));
  const hrs = win(t, k('Apple'), k('Nearby'));
  const crowd = win(t, k('Nearby'), k("It's"));
  const priv = win(t, k("It's"), k('So'));
  const n24 = Math.round(lerp(0, 24, eOut(pr(t, k('twenty-four'), k('twenty-four') + 0.8))));
  const send = pr(t, k('send'), k('location.'));
  return (
    <Frame id="s2" t={t} src="APPLE PERSONAL SAFETY GUIDE" hook={<>A SWITCHED-OFF IPHONE CAN {A('STILL BE FOUND')}</>}>
      <div style={{opacity: open}}>
        <Rings t={t + 1} at={0} cx={540} cy={960} r0={180} r1={460} n={3} period={2.4} />
        <Phone x={390} y={660} w={300} h={600} dark={1} />
        <Label p={1} y={1260} size={44} color={C.sub}>POWERED OFF</Label>
      </div>
      <div style={{opacity: hrs}}>
        <Label p={pr(t, k('Apple'), k('Apple') + 0.35)} y={680} size={60} color={C.cyan}>FIND MY NETWORK</Label>
        <Label p={pr(t, k('up'), k('up') + 0.3)} y={790} size={70} color={C.sub}>UP TO</Label>
        <Label p={pr(t, k('twenty-four'), k('twenty-four') + 0.3)} y={870} size={230} color={C.amber}>{n24}</Label>
        <Label p={pr(t, k('hours.'), k('hours.') + 0.3)} y={1120} size={80}>HOURS</Label>
      </div>
      <div style={{opacity: crowd}}>
        <Phone x={440} y={900} w={200} h={400} dark={1} />
        <Rings t={t} at={k('Bluetooth')} cx={540} cy={1100} r0={120} r1={420} n={3} period={1.8} />
        {[0, 1, 2, 3, 4].map((i) => {
          const x = ((t * 120 + i * 230) % 1300) - 150;
          const y = 700 + (i % 2) * 520;
          const p = pr(t, k('Nearby') + i * 0.2, k('Nearby') + i * 0.2 + 0.3);
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: 70, height: 120, borderRadius: 16, background: '#2B3A4E',
            border: '3px solid #9FB3CC', opacity: p}} />;
        })}
        <div style={{position: 'absolute', left: 495, top: lerp(1040, 640, eOut(send)), opacity: clamp(send * 3)}}><PinSvg /></div>
      </div>
      <div style={{opacity: priv}}>
        <div style={{position: 'absolute', left: 390, top: 680, width: 300, height: 260}}>
          <div style={{position: 'absolute', left: 70, top: 0, width: 160, height: 150, borderRadius: '80px 80px 0 0', border: '26px solid #9FB3CC', borderBottom: 'none'}} />
          <div style={{position: 'absolute', left: 20, top: 110, width: 260, height: 170, borderRadius: 28, background: C.cyan,
            boxShadow: '0 0 50px rgba(34,211,238,0.6)'}} />
        </div>
        <Label p={pr(t, k('anonymous'), k('anonymous') + 0.3)} y={1010} size={76}>ANONYMOUS</Label>
        <Label p={pr(t, k('encrypted,'), k('encrypted,') + 0.3)} y={1110} size={76} color={C.cyan}>ENCRYPTED</Label>
        <Label p={pr(t, k('never'), k('never') + 0.3)} y={1220} size={44} color={C.sub}>THE PASSER-BY NEVER KNOWS</Label>
      </div>
    </Frame>
  );
};

// ---------- S3: Pixel does it too ----------
export const S3: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s3');
  const end = shortDur('s3');
  const open = Math.max(win(t, -1, k('Google')), win(t, k('Because'), end + 1));
  const models = win(t, k('Google'), k('Two'));
  const cond = win(t, k('Two'), k('Because'));
  return (
    <Frame id="s3" t={t} src="GOOGLE PIXEL HELP · FIND HUB" hook={<>YOUR PIXEL KEEPS TALKING {A('AFTER IT DIES')}</>}>
      <div style={{opacity: open}}>
        <Rings t={t + 1} at={0} cx={540} cy={960} r0={180} r1={460} n={3} period={2.4} />
        <Phone x={390} y={660} w={300} h={600} dark={1} pixel />
        <Label p={1} y={1260} size={44} color={C.red}>BATTERY 0%</Label>
      </div>
      <div style={{opacity: models}}>
        {[['8', '8,'], ['9', '9'], ['10', '10']].map(([m, w], i) => {
          const p = pr(t, k(w), k(w) + 0.3);
          return <div key={m} style={{opacity: 0.3 + 0.7 * p, transform: `translateY(${(1 - eOut(p)) * 40}px)`}}>
            <Phone x={110 + i * 300} y={660} w={230} h={440} dark={1} pixel />
            <div style={{position: 'absolute', left: 110 + i * 300, width: 230, top: 1110, textAlign: 'center', fontSize: 46, fontWeight: 900, color: C.white}}>PIXEL {m}</div>
          </div>;
        })}
        <Label p={pr(t, k('several'), k('several') + 0.3)} y={1190} size={80} color={C.amber}>SEVERAL HOURS</Label>
      </div>
      <div style={{opacity: cond}}>
        <Label p={pr(t, k('conditions:'), k('conditions:') + 0.3)} y={680} size={60} color={C.sub}>TWO CONDITIONS</Label>
        <Tick t={t} at={k('PIN,')} label="PIN, pattern or password" x={110} y={820} size={54} />
        <Tick t={t} at={k('offline')} label="Offline finding not Off" x={110} y={950} size={54} />
        <Label p={pr(t, k('Check'), k('Check') + 0.3)} y={1100} size={76} color={C.amber}>CHECK TONIGHT</Label>
      </div>
    </Frame>
  );
};
