import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import TL from '../public/timeline.json';
import {C, FONT} from './lib/theme';
import {clamp, eOut, eIn, lerp, pr} from './lib/anim';
import {Hook} from './scenes/Hook';
import {Addr} from './scenes/Addr';
import {Bin} from './scenes/Bin';
import {Free} from './scenes/Free';
import {Key} from './scenes/Key';
import {Copy} from './scenes/Copy';
import {Backup} from './scenes/Backup';
import {Msg} from './scenes/Msg';
import {Recv} from './scenes/Recv';
import {Outro} from './scenes/Outro';
import {Off} from './scenes/Off';
import {Intro} from './scenes/Intro';
import {Decide, Crowd, House} from './scenes/ep5/Ch2';
import {Dead, Reserve, Icon} from './scenes/ep5/Ch3';
import {Wallet, Gate, Peek} from './scenes/ep5/Ch4';
import {Twist, Score} from './scenes/ep5/Ch5';
import {Find, Network, Quiet, LastLoc} from './scenes/ep5/Ch6';
import {Android, Settings} from './scenes/ep5/Ch7';
import {Why, States, Last} from './scenes/ep5/Ch8';
import {Out5} from './scenes/ep5/Out';
import {Hook6, Who6, Path6, Notes0, Notes6, Pattern6, Why6, Charge6, Stays6, Twist6, Key6, Devices6, Drawer6, Safety6,
  Traffic6, Cars6, Suggest6, Timeline6, Android6, Rule6, Tonight6, Out6} from './scenes/ep6/Scenes';
import {Hook7, Question7, Label7, Sources7, Swipe7, Map7, Cluster7, Vice7, Coords7, Admit7, Warning7, Options7, GPhotos7,
  Download7, Stuck7, Scrub7, CamIos7, CamAndroid7, Cost7, Landmarks7, Rule7, Out7} from './scenes/ep7/Scenes';

const TLJ: any = TL;
const SCENE: Record<string, React.FC<{d: number}>> = {
  off: Off, intro: Intro, decide: Decide, crowd: Crowd, house: House, dead: Dead, reserve: Reserve, icon: Icon,
  wallet: Wallet, gate: Gate, peek: Peek, twist: Twist, score: Score, find: Find, network: Network, quiet: Quiet,
  last_loc: LastLoc, android: Android, settings: Settings, why: Why, states: States, last: Last, outro: Out5,
  e6_hook: Hook6, e6_who: Who6, e6_path: Path6, e6_notes0: Notes0, e6_notes: Notes6, e6_pattern: Pattern6, e6_why: Why6,
  e6_charge: Charge6, e6_stays: Stays6, e6_twist: Twist6, e6_key: Key6, e6_devices: Devices6, e6_drawer: Drawer6,
  e6_safety: Safety6, e6_traffic: Traffic6, e6_cars: Cars6, e6_suggest: Suggest6, e6_timeline: Timeline6,
  e6_android: Android6, e6_rule: Rule6, e6_tonight: Tonight6, e6_outro: Out6,
  e7_hook: Hook7, e7_question: Question7, e7_label: Label7, e7_sources: Sources7, e7_swipe: Swipe7, e7_map: Map7,
  e7_cluster: Cluster7, e7_vice: Vice7, e7_coords: Coords7, e7_admit: Admit7, e7_warning: Warning7, e7_options: Options7,
  e7_gphotos: GPhotos7, e7_download: Download7, e7_stuck: Stuck7, e7_scrub: Scrub7, e7_camera_ios: CamIos7,
  e7_camera_android: CamAndroid7, e7_cost: Cost7, e7_landmarks: Landmarks7, e7_rule: Rule7, e7_outro: Out7,
};


// camera move per scene: [zoomStart, zoomEnd, panX0, panX1, panY0, panY1, rot0, rot1]
const CAM: number[][] = [
  [1.00, 1.06, 0, -20, 0, -8, 0, 0],        // hook: slow push in
  [1.00, 1.05, 18, -16, 0, 0, 0, 0],        // addr: pan across the table
  [1.01, 1.05, -14, 12, 0, -6, 0, 0],       // bin: drift right
  [1.00, 1.05, 10, -22, 0, 0, 0, 0],        // free: track the grid
  [1.02, 1.07, -16, 10, 0, -6, 0, -0.3],    // key: push in with a tilt
  [1.04, 1.01, 34, -34, 0, 0, 0, 0],        // copy: lateral tracking
  [1.00, 1.05, -18, 6, 0, -4, 0, 0],        // backup: settle in
  [1.00, 1.04, 22, -18, 0, 0, 0, 0],        // msg: snap across the two sides
  [1.01, 1.05, -12, 16, 0, 0, 0, 0],        // recv: drift
  [1.06, 1.00, 0, 0, 0, 0, 0, 0],           // outro: pull back
];

const Cam: React.FC<{d: number; i: number; children: any}> = ({d, i, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const p = clamp(t / Math.max(0.1, d));
  const c = CAM[i % CAM.length];
  const zin = clamp(t / 0.3);
  const whip = (1 - eOut(zin)) * (i % 2 === 0 ? 80 : -80);
  const out = eIn(clamp((t - (d - 0.28)) / 0.28)) * (i % 2 === 0 ? -70 : 70);
  const z = lerp(c[0], c[1], eOut(p));
  const x = lerp(c[2], c[3], eOut(p)) + whip + out;
  const y = lerp(c[4], c[5], eOut(p));
  const r = lerp(c[6], c[7], eOut(p));
  return (
    <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${z}) rotate(${r}deg)`,
      willChange: 'transform', backfaceVisibility: 'hidden', opacity: clamp(zin * 1.7)}}>
      {children}
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const dur = TLJ.dur;
  const cur = TLJ.scenes.find((s: any) => t >= s.t && t < s.t + s.dur) || TLJ.scenes[TLJ.scenes.length - 1];
  const capIn = cur ? Math.min(pr(t, cur.t + 0.25, cur.t + 0.7), 1 - pr(t, cur.t + cur.dur - 0.5, cur.t + cur.dur - 0.05)) : 0;
  return (
    <AbsoluteFill style={{background: `radial-gradient(1400px 900px at 62% 38%, #12263F 0%, ${C.bg1} 45%, ${C.bg0} 75%, #02060D 100%)`, fontFamily: FONT.head}}>
      {TLJ.scenes.map((s: any) => {
        const Comp = SCENE[s.id];
        if (!Comp) return null;
        return (
          <Sequence key={s.id} from={Math.round(s.t * fps)} durationInFrames={Math.round(s.dur * fps)}>
            <Cam d={s.dur} i={TLJ.scenes.indexOf(s)}>
              <Comp d={s.dur} />
            </Cam>
          </Sequence>
        );
      })}

      <div style={{position: 'absolute', left: 108, top: 44, display: 'flex', alignItems: 'center', gap: 14, opacity: 0.85}}>
        <div style={{width: 10, height: 10, borderRadius: '50%', background: C.amber, boxShadow: '0 0 14px rgba(245,165,36,0.9)'}} />
        <div style={{fontFamily: FONT.head, fontSize: 22, fontWeight: 800, letterSpacing: '0.24em', color: C.sub}}>
          {cur ? cur.chapter : ''}</div>
      </div>
      <div style={{position: 'absolute', right: 108, top: 40, fontFamily: FONT.head, fontSize: 20, fontWeight: 800,
        letterSpacing: '0.22em', color: 'rgba(159,179,204,0.65)'}}>INSIDE ONE TAP</div>

      {cur && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 74, display: 'flex', justifyContent: 'center',
          opacity: clamp(capIn)}}>
          <div style={{padding: '14px 30px', borderRadius: 999, background: 'rgba(5,11,21,0.62)',
            border: '1px solid rgba(34,211,238,0.18)', fontFamily: FONT.head, fontSize: 30, fontWeight: 800,
            color: 'rgba(241,245,249,0.92)'}}>{cur.caption}</div>
        </div>
      )}

      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 5, background: 'rgba(34,211,238,0.12)'}}>
        <div style={{height: '100%', width: `${clamp(t / dur) * 100}%`, background: `linear-gradient(90deg,${C.cyanDim},${C.cyan})`,
          boxShadow: '0 0 18px rgba(34,211,238,0.7)'}} />
      </div>

    </AbsoluteFill>
  );
};
