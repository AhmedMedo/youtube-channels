import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import WJ from '../../public/shorts7_words.json';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Dot} from '../components/Dot';
import {Phone, Tick} from '../components/Kit';
import {PhotoArt} from '../components/Bits';
import {MapBg, Pin} from '../scenes/ep6/Parts';

// Ep7 standalone Shorts, 1080x1920. Voice starts at VO; every visual hangs off word times.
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
    <Audio src={staticFile(`shorts7_${id}.wav`)} />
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

const APPLE = 'APPLE · PERSONAL SAFETY USER GUIDE';
const Chip: React.FC<{p: number; y: number; children: any; color?: string}> = ({p, y, children, color = C.white}) => (
  <div style={{position: 'absolute', left: 170, top: y, width: 740, height: 112, borderRadius: 28, background: 'rgba(19,39,65,0.92)',
    border: '2px solid rgba(34,211,238,0.3)', display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 52, fontWeight: 900, color,
    opacity: p, transform: `translateX(${(1 - eOut(p)) * 70}px)`}}>{children}</div>
);
// A photo with a pin badge that lights up.
const PinPhoto: React.FC<{t: number; x: number; y: number; w: number; h: number; pin: number; tilt?: number}> = ({t, x, y, w, h, pin, tilt = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${tilt}deg)`, borderRadius: 26,
    border: '8px solid #F1F5F9', background: '#F1F5F9', boxShadow: '0 40px 110px rgba(0,0,0,0.55)'}}>
    <PhotoArt w={w - 16} h={h - 16} t={t} radius={18} />
    <div style={{position: 'absolute', right: 22, top: 22, width: 96, height: 96, borderRadius: 26, background: 'rgba(5,11,21,0.85)',
      border: `3px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(pin * 2),
      transform: `scale(${eBack(clamp(pin))})`, boxShadow: `0 0 ${36 * pin}px rgba(245,165,36,0.7)`}}><PinSvg size={52} /></div>
  </div>
);

// ---------- S1: can someone find your location from a photo? ----------
export const U1: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s1');
  const end = shortDur('s1');
  const open = Math.max(win(t, -1, k('Apple')), win(t, k('So'), end + 1));
  const says = win(t, k('Apple'), k('Swipe'));
  const swipe = win(t, k('Swipe'), k('So'));
  const up = pr(t, k('Swipe') + 0.2, k('Swipe') + 0.9);
  return (
    <Frame id="s1" t={t} src={APPLE} hook={<>CAN SOMEONE FIND YOU {A('FROM A PHOTO?')}</>}>
      <div style={{opacity: open}}>
        <PinPhoto t={t} x={190} y={640} w={700} h={520} pin={pr(t, k('Sometimes'), k('Sometimes') + 0.4)} tilt={-3} />
        <Label p={pr(t, k('yes'), k('yes') + 0.3) * (t < k('Apple') ? 1 : 0)} y={1190} size={110} color={C.amber}>SOMETIMES, YES.</Label>
      </div>
      <div style={{opacity: says}}>
        <PinPhoto t={t} x={290} y={620} w={500} h={380} pin={pr(t, k('embeds'), k('embeds') + 0.4)} tilt={3} />
        <Chip p={pr(t, k('embeds'), k('embeds') + 0.35)} y={1040} color={C.amber}>WHERE YOU TOOK IT</Chip>
        <Chip p={pr(t, k('share'), k('share') + 0.35)} y={1180}>MAY BE READABLE</Chip>
      </div>
      <div style={{opacity: swipe}}>
        <Phone x={330} y={600} w={420} h={720} screen={
          <div style={{position: 'absolute', inset: 0}}>
            <div style={{position: 'absolute', left: 0, top: lerp(120, -40, eOut(up))}}><PhotoArt w={400} h={440} t={t} radius={0} /></div>
            <div style={{position: 'absolute', left: 16, right: 16, top: lerp(740, 420, eOut(up)), height: 260, borderRadius: 22, overflow: 'hidden'}}>
              <MapBg x={0} y={0} w={368} h={260} p={1}><Pin x={184} y={150} p={pr(t, k('map'), k('map') + 0.4)} size={70} /></MapBg>
            </div>
          </div>} />
      </div>
    </Frame>
  );
};

// ---------- S2: send a photo without your location ----------
export const U2: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s2');
  const end = shortDur('s2');
  const open = Math.max(win(t, -1, k('Tap')), win(t, k('So'), end + 1));
  const steps = win(t, k('Tap'), k('So'));
  const opt = pr(t, k('Options'), k('Options') + 0.4);
  const off = pr(t, k('off'), k('off') + 0.3);
  const inc = pr(t, k('Included'), k('Included') + 0.4);
  return (
    <Frame id="s2" t={t} src={APPLE} hook={<>SEND A PHOTO {A('WITHOUT YOUR LOCATION')}</>}>
      <div style={{opacity: open}}>
        <PinPhoto t={t} x={190} y={660} w={700} h={520} pin={1 - pr(t, k('So') + 0.6, k('So') + 1.0)} tilt={-3} />
      </div>
      <div style={{opacity: steps}}>
        <Phone x={300} y={590} w={480} h={610} screen={
          <div style={{position: 'absolute', inset: 0}}>
            <div style={{position: 'absolute', left: 0, top: 40}}><PhotoArt w={460} h={300} t={t} radius={0} dim={0.4 * opt} /></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 320, bottom: 0, background: '#0E1D31', borderRadius: '26px 26px 0 0'}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 24, textAlign: 'center', fontSize: 28, fontWeight: 800, color: C.white}}>1 Photo Selected</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 64, textAlign: 'center', fontSize: 30, fontWeight: 900,
                color: inc > 0.5 ? C.green : C.cyan}}>{inc > 0.5 ? 'Location Not Included ›' : 'Options ›'}</div>
              <div style={{position: 'absolute', left: 24, right: 24, top: 140, height: 96, borderRadius: 20, background: '#132741',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', opacity: opt}}>
                <div style={{fontSize: 34, fontWeight: 800, color: C.white}}>Location</div>
                <div style={{width: 100, height: 58, borderRadius: 29, background: lerp(0, 1, off) > 0.5 ? '#3A4A5E' : C.green, position: 'relative'}}>
                  <div style={{position: 'absolute', top: 5, left: lerp(47, 5, off), width: 48, height: 48, borderRadius: '50%', background: '#fff'}} />
                </div>
              </div>
            </div>
          </div>} />
        <Chip p={pr(t, k('Share'), k('Share') + 0.3) * (1 - pr(t, k('Options'), k('Options') + 0.3))} y={1230}>1. TAP SHARE</Chip>
        <Chip p={pr(t, k('Options'), k('Options') + 0.3) * (1 - pr(t, k('off'), k('off') + 0.3))} y={1230}>2. OPTIONS</Chip>
        <Chip p={pr(t, k('off'), k('off') + 0.3)} y={1230} color={C.amber}>3. LOCATION OFF</Chip>
      </div>
    </Frame>
  );
};

// ---------- S3: how one photo found John McAfee ----------
export const U3: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = mk('s3');
  const end = shortDur('s3');
  const open = Math.max(win(t, -1, k('2012')), win(t, k('So'), end + 1));
  const post = win(t, k('2012'), k('pointed'));
  const map = win(t, k('pointed'), k('So'));
  const gt = pr(t, k('Guatemala'), k('Guatemala') + 0.5);
  return (
    <Frame id="s3" t={t} src="NPR · DECEMBER 4, 2012" hook={<>HOW ONE PHOTO FOUND {A('JOHN McAFEE')}</>}>
      <div style={{opacity: open}}>
        <PinPhoto t={t} x={190} y={660} w={700} h={520} pin={pr(t, 0.6, 1.0)} tilt={-3} />
      </div>
      <div style={{opacity: post}}>
        <Label p={pr(t, k('2012'), k('2012') + 0.3)} y={640} size={130} color={C.white}>DEC 2012</Label>
        <PinPhoto t={t} x={290} y={820} w={500} h={380} pin={pr(t, k('location'), k('location') + 0.4)} tilt={3} />
        <Chip p={pr(t, k('inside'), k('inside') + 0.35)} y={1240} color={C.amber}>LOCATION STILL INSIDE</Chip>
      </div>
      <div style={{opacity: map}}>
        <MapBg x={140} y={640} w={800} h={620} p={1}>
          <div style={{position: 'absolute', left: 60, top: 80, width: 460, height: 460, borderRadius: '40% 30% 45% 35%', background: 'rgba(52,211,153,0.16)',
            border: '3px solid rgba(52,211,153,0.7)'}} />
          <div style={{position: 'absolute', left: 540, top: 140, width: 190, height: 250, borderRadius: '30% 50% 40% 30%', background: 'rgba(34,211,238,0.12)',
            border: `3px solid rgba(34,211,238,${0.3 + 0.5 * pr(t, k('Belize'), k('Belize') + 0.4)})`}} />
          <div style={{position: 'absolute', left: 140, top: 430, fontSize: 40, fontWeight: 900, letterSpacing: '0.1em', color: C.green, opacity: gt}}>GUATEMALA</div>
          <div style={{position: 'absolute', left: 556, top: 410, fontSize: 32, fontWeight: 900, letterSpacing: '0.1em', color: C.cyan,
            opacity: pr(t, k('Belize'), k('Belize') + 0.4)}}>BELIZE</div>
          <Pin x={500} y={280} p={gt} size={100} />
        </MapBg>
        <Tick t={t} at={k('admitted')} label="He admitted he was there" x={150} y={1290} size={48} />
      </div>
    </Frame>
  );
};
