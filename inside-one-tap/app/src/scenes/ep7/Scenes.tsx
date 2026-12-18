import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../../lib/theme';
import {clamp, eOut, eBack, lerp, pr, rnd} from '../../lib/anim';
import {Stage, PhotoArt} from '../../components/Bits';
import {Dot} from '../../components/Dot';
import {Phone, Copy, Src, Big, Quote, Toggle, Tick} from '../../components/Kit';
import {cue} from '../../lib/cue';
import {Pin, MapBg, Row, Card} from '../ep6/Parts';

// Ep 7: "Every Photo You Send Can Show Where You Live". One scene per beat; visuals hang off word times (cues.json).
const useT = () => useCurrentFrame() / 30;
const K = (sid: string) => (w: string, n = 0) => cue(sid, w, n, 0.5);
const APPLE = 'APPLE · PERSONAL SAFETY USER GUIDE';
const GOOGLE = 'GOOGLE PHOTOS HELP';
const NPR = 'NPR · DECEMBER 4, 2012';

// A photo card with an optional pin badge in the corner.
const Photo: React.FC<{x: number; y: number; w: number; h: number; t: number; pin?: number; tilt?: number; p?: number; dim?: number}> =
  ({x, y, w, h, t, pin = 0, tilt = 0, p = 1, dim = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${tilt}deg) scale(${lerp(0.9, 1, eBack(p))})`,
    opacity: clamp(p * 2), borderRadius: 22, boxShadow: '0 40px 110px rgba(0,0,0,0.55)', border: '6px solid #F1F5F9', background: '#F1F5F9'}}>
    <PhotoArt w={w - 12} h={h - 12} t={t} radius={16} dim={dim} />
    {pin > 0 && <div style={{position: 'absolute', right: 18, top: 18, width: 74, height: 74, borderRadius: 20, background: 'rgba(5,11,21,0.82)',
      border: `3px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(pin * 2),
      transform: `scale(${eBack(pin)})`, boxShadow: `0 0 ${30 * pin}px rgba(245,165,36,0.7)`}}>
      <PinIcon size={40} /></div>}
  </div>
);

export const PinIcon: React.FC<{size?: number; color?: string}> = ({size = 48, color = C.amber}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 48 62">
    <path d="M24 2C12.4 2 3 11.2 3 22.6 3 38 24 60 24 60s21-22 21-37.4C45 11.2 35.6 2 24 2z" fill={color} />
    <circle cx="24" cy="22" r="8" fill="#0A1422" />
  </svg>
);

// A numbered step list on the left.
const Steps: React.FC<{t: number; items: [string, number][]; x?: number; y?: number; gap?: number; size?: number}> =
  ({t, items, x = 110, y = 420, gap = 84, size = 40}) => {
  const cur = items.reduce((a, s, i) => (t >= s[1] ? i : a), -1);
  return <>{items.map(([s, at], i) => (
    <div key={i} style={{position: 'absolute', left: x, top: y + i * gap, display: 'flex', alignItems: 'center', gap: 20,
      opacity: clamp((t - at + 0.1) / 0.3), transform: `translateX(${(1 - eOut(clamp((t - at + 0.1) / 0.3))) * 24}px)`}}>
      <div style={{width: 56, height: 56, borderRadius: '50%', background: i === cur ? C.amber : C.panel2, color: i === cur ? C.ink : C.white,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.num, fontSize: 30, fontWeight: 600}}>{i + 1}</div>
      <div style={{fontFamily: FONT.head, fontSize: size, fontWeight: 800, color: i === cur ? C.amber : C.white}}>{s}</div>
    </div>
  ))}</>;
};

// Phone screen with a title and a list of rows; `hi` is the index to highlight.
const ListScreen: React.FC<{title: string; rows: string[]; hi?: number; pulse?: number; w?: number; on?: (number | undefined)[]}> =
  ({title, rows, hi = -1, pulse = 0, w = 400, on = []}) => (
  <div style={{position: 'absolute', inset: 0}}>
    <div style={{position: 'absolute', left: 24, top: 70, fontFamily: FONT.head, fontSize: 30, fontWeight: 900, color: C.white}}>{title}</div>
    {rows.map((r, i) => <Row key={title + r} label={r} y={130 + i * 84} w={w} small on={on[i]} hi={i === hi ? 0.6 + 0.4 * pulse : 0} />)}
  </div>
);

// ---------- 01 THE PIN ----------
// b01: every photo you send can show where you live.
export const Hook7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_hook');
  const pinP = pr(t, k('coordinates'), k('coordinates') + 0.5);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="EVERY PHOTO YOU SEND CAN SHOW WHERE YOU LIVE" accent={['LIVE']} size={74} at={0.1} />
      <Tick t={t} at={k('coordinates')} label="Where you took it, inside the file" x={110} y={560} size={34} />
      <Big t={t} at={k('people')} x={110} y={680} size={54} color={C.amber}>PEOPLE MAY BE ABLE TO READ IT.</Big>
      <Src t={t} at={k('Apple')} label={APPLE} y={860} />
      <Photo x={1080} y={170} w={700} h={520} t={t} p={pr(t, 0.2, 0.8)} tilt={-3} pin={pinP} />
      <div style={{position: 'absolute', left: 1120, top: 740, padding: '16px 26px', borderRadius: 18, background: 'rgba(10,22,38,0.94)',
        border: `2px solid ${C.amber}`, fontFamily: FONT.num, fontSize: 34, fontWeight: 600, color: C.amber, opacity: pinP,
        transform: `translateY(${(1 - eOut(pinP)) * 20}px)`}}>LAT 51.5072° · LON −0.1276°</div>
    </Stage>
  );
};

// b02: the two questions.
export const Question7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_question');
  const q1 = pr(t, k('much'), k('much') + 0.4), q2 = pr(t, k('send'), k('send') + 0.4);
  const qs: [string, number, string][] = [['HOW MUCH CAN ONE PHOTO GIVE AWAY?', q1, C.white], ['DOES SEND TAKE IT OUT?', q2, C.amber]];
  return (
    <Stage t={t} d={d}>
      {qs.map(([s, p, col], i) => (
        <div key={i} style={{position: 'absolute', left: 120, right: 120, top: 250 + i * 250, textAlign: 'center', opacity: p,
          transform: `scale(${lerp(0.85, 1, eBack(p))})`, fontFamily: FONT.head, fontSize: 104, fontWeight: 900, color: col,
          letterSpacing: '-0.02em', lineHeight: 1.02}}>{s}</div>
      ))}
      <div style={{position: 'absolute', left: 1680, top: 800}}><Dot size={120} t={t} mood="curious" pop={pr(t, 0.2, 0.7)} lookX={-0.7} lookY={-0.5} /></div>
    </Stage>
  );
};

// ---------- 02 INSIDE THE FILE ----------
// b03: a label inside the file.
export const Label7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_label');
  const rows: [string, string, number, boolean][] = [['DATE', 'Dec 17 · 8:04 PM', k('date'), false], ['CAMERA', 'iPhone · back camera', k('camera'), false],
    ['LATITUDE', '51.5072° N', k('latitude'), true], ['LONGITUDE', '0.1276° W', k('longitude'), true]];
  const peel = pr(t, k('label'), k('label') + 0.6);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="A PHOTO IS NOT JUST PIXELS" accent={['PIXELS']} sub="Inside the file, a label your phone writes without asking." subAt={k('inside')} />
      <Photo x={1060} y={150} w={560} h={420} t={t} tilt={lerp(-2, -9, eOut(peel))} dim={0.2 * peel} />
      <Card x={1000} y={lerp(560, 450, eOut(peel))} w={760} h={440} p={peel} title="INSIDE THE FILE">
        {rows.map(([a, b, at, amber], i) => {
          const p = clamp((t - at) / 0.35);
          return <div key={a} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 76,
            borderBottom: i < 3 ? '1px solid rgba(159,179,204,0.18)' : 'none', opacity: p, transform: `translateX(${(1 - eOut(p)) * 30}px)`}}>
            <div style={{fontFamily: FONT.head, fontSize: 26, fontWeight: 900, letterSpacing: '0.12em', color: C.sub}}>{a}</div>
            <div style={{fontFamily: FONT.num, fontSize: 36, fontWeight: 600, color: amber ? C.amber : C.white}}>{b}</div>
          </div>;
        })}
      </Card>
      <Big t={t} at={k('location')} x={110} y={600} size={46} color={C.sub}>IF LOCATION IS ON:</Big>
      <Big t={t} at={k('pair')} x={110} y={680} size={62} color={C.amber}>A PAIR OF NUMBERS.</Big>
    </Stage>
  );
};

// b04: where the numbers come from.
export const Sources7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_sources');
  const pt = pr(t, k('point'), k('point') + 0.5);
  const items: [string, number][] = [['GPS', k('GPS')], ['Wi-Fi', k('Wi-Fi')], ['Cellular networks', k('cellular')], ['Bluetooth', k('Bluetooth')]];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="WHERE THE NUMBERS COME FROM" accent={['NUMBERS']} size={68} w={900} />
      {items.map(([s, at], i) => <Tick key={s} t={t} at={at} label={s} x={110} y={410 + i * 78} size={38} />)}
      <Big t={t} at={k('city')} x={110} y={750} size={50} color={C.sub}>NOT A CITY NAME.</Big>
      <Src t={t} at={k('Apple')} label={APPLE} y={860} />
      <MapBg x={1040} y={130} w={760} h={640} p={pr(t, 0.2, 0.8)}>
        <div style={{position: 'absolute', left: 60, top: 60, padding: '10px 22px', borderRadius: 14, border: '2px dashed rgba(159,179,204,0.5)',
          fontFamily: FONT.head, fontSize: 30, fontWeight: 900, color: C.sub, opacity: pr(t, k('city'), k('city') + 0.3) * (1 - pt * 0.7),
          textDecoration: pt > 0.5 ? 'line-through' : 'none'}}>LONDON</div>
        <div style={{position: 'absolute', left: 380 - 160 * (1 - pt), top: 340 - 160 * (1 - pt), width: 320 * (1 - pt) + 4, height: 320 * (1 - pt) + 4,
          border: `3px solid rgba(34,211,238,${0.8 * pt})`, borderRadius: '50%', marginLeft: -2, marginTop: -2}} />
        <div style={{position: 'absolute', left: 378, top: 0, width: 4, height: 640, background: `rgba(34,211,238,${0.35 * pt})`}} />
        <div style={{position: 'absolute', left: 0, top: 338, width: 760, height: 4, background: `rgba(34,211,238,${0.35 * pt})`}} />
        <Pin x={380} y={340} p={pt} size={90} />
      </MapBg>
      <Big t={t} at={k('point')} x={1040} y={800} w={760} size={54} color={C.amber} align="center">A POINT ON THE MAP.</Big>
    </Stage>
  );
};

// ---------- 03 THE MAP YOU ALREADY HAVE ----------
// b05: open any photo and swipe up.
export const Swipe7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_swipe');
  const up = pr(t, k('swipe'), k('swipe') + 0.7);
  const mapP = pr(t, k('map'), k('map') + 0.5);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="CHECK YOURS RIGHT NOW" accent={['YOURS']} />
      <Steps t={t} items={[['Open any photo', k('Open')], ['Swipe up', k('swipe')], ['See a little map?', k('map')]]} y={400} gap={100} size={44} />
      <Big t={t} at={k('carrying')} x={110} y={740} size={56} color={C.amber}>IT'S CARRYING ITS PIN.</Big>
      <Phone x={1220} y={100} w={420} h={860} screen={
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: 0, top: lerp(140, -60, eOut(up))}}>
            <PhotoArt w={400} h={520} t={t} radius={0} /></div>
          <div style={{position: 'absolute', left: 16, right: 16, top: lerp(860, 500, eOut(up)), height: 300, borderRadius: 22, overflow: 'hidden'}}>
            <MapBg x={0} y={0} w={368} h={300} p={1}><Pin x={184} y={170} p={mapP} size={64} /></MapBg>
          </div>
          <div style={{position: 'absolute', left: 190, top: lerp(720, 420, eOut(up)), width: 20, height: 20, borderRadius: '50%',
            background: 'rgba(255,255,255,0.8)', opacity: (1 - up) * clamp((t - k('swipe') + 0.4) / 0.3)}} />
        </div>} />
    </Stage>
  );
};

// b06: Photos > Collections > Map.
export const Map7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_map');
  const showMap = pr(t, k('Map'), k('Map') + 0.5);
  const pins = Array.from({length: 18}, (_, i) => [40 + rnd(i) * 320, 120 + rnd(i + 40) * 560]);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="EVERY PIN IS A PHOTO" accent={['PIN']} />
      <Steps t={t} items={[['Photos', k('Photos')], ['Collections', k('Collections')], ['Map', k('Map')]]} y={400} gap={100} size={44} />
      <Big t={t} at={k('knows')} x={110} y={740} size={48} color={C.amber}>EACH ONE KNOWS WHERE IT WAS TAKEN.</Big>
      <Phone x={1220} y={100} w={420} h={860} screen={showMap < 0.05
        ? <ListScreen title="Collections" rows={['Recent Days', 'People & Pets', 'Memories', 'Map', 'Media Types']} hi={t > k('Collections') ? 3 : -1}
            pulse={0.5 + 0.5 * Math.sin(t * 6)} />
        : <div style={{position: 'absolute', inset: 0, opacity: showMap}}>
            <MapBg x={0} y={0} w={400} h={840} p={1}>
              {pins.map(([x, y], i) => <Pin key={i} x={x} y={y} p={pr(t, k('Map') + 0.2 + i * 0.12, k('Map') + 0.6 + i * 0.12)} size={38} />)}
            </MapBg>
          </div>} />
    </Stage>
  );
};

// b07: where the pins pile up.
export const Cluster7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_cluster');
  const pile = pr(t, k('same'), k('same') + 1.4);
  const home = pr(t, k('address'), k('address') + 0.5);
  const pins = Array.from({length: 26}, (_, i) => {
    const sx = 60 + rnd(i * 3) * 640, sy = 80 + rnd(i * 3 + 1) * 560;
    const near = i < 18;
    const tx = 380 + (rnd(i * 7) - 0.5) * 70, ty = 360 + (rnd(i * 7 + 2) - 0.5) * 60;
    return near ? [lerp(sx, tx, eOut(pile)), lerp(sy, ty, eOut(pile))] : [sx, sy];
  });
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="LOOK WHERE THE PINS PILE UP" accent={['PILE']} size={76} />
      <Tick t={t} at={k('evenings')} label="Evenings" x={110} y={420} size={40} />
      <Tick t={t} at={k('weekends')} label="Weekends" x={110} y={510} size={40} />
      <Big t={t} at={k('never')} x={110} y={620} size={50} color={C.sub}>YOU NEVER TYPED YOUR ADDRESS.</Big>
      <Big t={t} at={k('photos')} x={110} y={750} size={62} color={C.amber}>YOUR PHOTOS DID IT.</Big>
      <MapBg x={1000} y={160} w={800} h={720} p={pr(t, 0.2, 0.8)}>
        {pins.map(([x, y], i) => <Pin key={i} x={x} y={y} p={pr(t, 0.2 + i * 0.04, 0.6 + i * 0.04)} size={40} />)}
        <div style={{position: 'absolute', left: 380 - 110, top: 330 - 110, width: 220, height: 220, borderRadius: '50%',
          border: `4px solid rgba(245,165,36,${0.9 * home})`, boxShadow: `0 0 ${50 * home}px rgba(245,165,36,0.6)`,
          transform: `scale(${lerp(1.4, 1, eOut(home))})`}} />
        <div style={{position: 'absolute', left: 380 - 46, top: 210, width: 92, height: 92, borderRadius: 26, background: C.amber,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, color: C.ink, opacity: home,
          transform: `scale(${eBack(home)})`}}>⌂</div>
      </MapBg>
    </Stage>
  );
};

// ---------- 04 ONE PHOTO, ONE COUNTRY ----------
// b08: Vice, December 2012.
export const Vice7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_vice');
  const post = pr(t, k('posted'), k('posted') + 0.6);
  return (
    <Stage t={t} d={d}>
      <Big t={t} at={k('theory')} x={110} y={150} size={44} color={C.sub}>THIS IS NOT A THEORY.</Big>
      <Big t={t} at={k('December')} x={110} y={240} size={104} w={1000} color={C.white}>DECEMBER 2012</Big>
      <Tick t={t} at={k('McAfee')} label="John McAfee, in hiding" x={110} y={460} size={40} />
      <Tick t={t} at={k('photo')} label="Vice posts a photo with him" x={110} y={550} size={40} />
      <Tick t={t} at={k('right')} label={'"With him right now"'} x={110} y={640} size={40} />
      <Src t={t} at={k('Vice')} label={NPR} y={860} />
      <Card x={1080} y={150} w={700} h={720} p={post} title="VICE · DEC 2012">
        <div style={{position: 'relative', width: 640, height: 440}}><PhotoArt w={640} h={440} t={t} radius={16} /></div>
        <div style={{marginTop: 22, height: 20, width: '86%', borderRadius: 10, background: 'rgba(159,179,204,0.3)'}} />
        <div style={{marginTop: 16, height: 20, width: '64%', borderRadius: 10, background: 'rgba(159,179,204,0.2)'}} />
      </Card>
    </Stage>
  );
};

// b09: the coordinates pointed to Guatemala, near Belize.
export const Coords7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_coords');
  const read = pr(t, k('read'), k('read') + 0.5);
  const gt = pr(t, k('Guatemala'), k('Guatemala') + 0.6);
  const bz = pr(t, k('Belize'), k('Belize') + 0.5);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THE LOCATION WAS STILL INSIDE" accent={['STILL']} size={74} />
      <Tick t={t} at={k('iPhone')} label="Taken on an iPhone" x={110} y={440} size={40} />
      <Tick t={t} at={k('Web')} label="The Next Web read the coordinates" x={110} y={530} size={40} />
      <Big t={t} at={k('Guatemala')} x={110} y={650} size={64} color={C.amber}>GUATEMALA.</Big>
      <Big t={t} at={k('Belize')} x={110} y={740} size={44} color={C.sub}>NEAR THE BORDER WITH BELIZE.</Big>
      <Src t={t} at={k('photo')} label={NPR} y={860} />
      <Photo x={1060} y={160} w={300} h={230} t={t} tilt={-6} pin={read} p={pr(t, 0.2, 0.7)} />
      <MapBg x={1080} y={330} w={720} h={560} p={read}>
        <div style={{position: 'absolute', left: 40, top: 60, width: 420, height: 440, borderRadius: '40% 30% 45% 35%', background: 'rgba(52,211,153,0.16)',
          border: `3px solid rgba(52,211,153,${0.5 + 0.4 * gt})`}} />
        <div style={{position: 'absolute', left: 470, top: 120, width: 170, height: 230, borderRadius: '30% 50% 40% 30%', background: 'rgba(34,211,238,0.12)',
          border: `3px solid rgba(34,211,238,${0.3 + 0.5 * bz})`}} />
        <div style={{position: 'absolute', left: 120, top: 380, fontFamily: FONT.head, fontSize: 34, fontWeight: 900, letterSpacing: '0.1em',
          color: C.green, opacity: gt}}>GUATEMALA</div>
        <div style={{position: 'absolute', left: 482, top: 370, fontFamily: FONT.head, fontSize: 28, fontWeight: 900, letterSpacing: '0.1em',
          color: C.cyan, opacity: bz}}>BELIZE</div>
        <Pin x={440} y={240} p={gt} size={84} />
      </MapBg>
    </Stage>
  );
};

// b10: claimed he faked it; admitted the next day.
export const Admit7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_admit');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THE NEXT DAY" accent={['NEXT']} />
      <Tick t={t} at={k('claimed')} label="Claimed he faked the data" ok={false} x={110} y={360} size={46} strike={k('admitted')} />
      <Tick t={t} at={k('admitted')} label="Admitted he was in Guatemala" x={110} y={480} size={46} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 60}}>
        {[['ONE PHOTO', k('One')], ['ONE PIN', k('pin')]].map(([s, at]) => {
          const p = pr(t, at as number, (at as number) + 0.35);
          return <div key={s as string} style={{fontFamily: FONT.head, fontSize: 96, fontWeight: 900, color: C.amber, opacity: p,
            transform: `scale(${lerp(0.8, 1, eBack(p))})`}}>{s}</div>;
        })}
      </div>
      <Big t={t} at={k('internet')} x={110} y={820} w={1700} size={46} color={C.sub} align="center">AND THE WHOLE INTERNET KNEW WHERE HE WAS.</Big>
      <Src t={t} at={k('day')} label={NPR} x={1360} y={180} />
    </Stage>
  );
};

// ---------- 05 WHO TAKES IT OUT ----------
// b11: recipients may be able to access it.
export const Warning7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_warning');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="DOES YOUR PHONE TAKE THE PIN OUT?" accent={['PIN']} size={76} />
      <Quote t={t} at={k('warns')} x={110} y={420} w={1000} size={40}
        text={<>People you share with <span style={{color: C.amber}}>may be able to access</span> the location.</>} />
      <Big t={t} at={k('switch')} x={110} y={650} size={66} color={C.cyan}>ONE SWITCH STOPS IT.</Big>
      <Src t={t} at={k("Apple's")} label={APPLE} y={860} />
      <Photo x={1300} y={240} w={440} h={340} t={t} tilt={4} pin={pr(t, 0.4, 0.9)} p={pr(t, 0.2, 0.7)} />
      <div style={{position: 'absolute', left: 1330, top: 640, display: 'flex', gap: 22}}>
        {[0, 1, 2].map((i) => { const p = pr(t, k('share') + i * 0.15, k('share') + 0.4 + i * 0.15);
          return <div key={i} style={{width: 110, height: 110, borderRadius: '50%', background: C.panel2, border: `3px solid ${C.sub}`, opacity: p,
            transform: `scale(${eBack(p)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 54}}>👤</div>; })}
      </div>
    </Stage>
  );
};

// b12: Share > Options > Location off.
export const Options7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_options');
  const opt = pr(t, k('Options'), k('Options') + 0.4);
  const off = pr(t, k('off'), k('off') + 0.3);
  const note = pr(t, k('Included'), k('Included') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="SEND IT WITHOUT THE PIN" accent={['WITHOUT']} size={76} />
      <Steps t={t} items={[['Tap Share', k('Share')], ['Options, at the top', k('Options')], ['Location: off', k('off')], ['Send', k('send')]]} y={380} gap={96} size={42} />
      <Src t={t} at={k('Share')} label={APPLE} y={860} />
      <Phone x={1220} y={100} w={420} h={860} screen={
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: 0, top: 40}}><PhotoArt w={400} h={300} t={t} radius={0} dim={0.4 * opt} /></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 330, bottom: 0, background: '#0E1D31', borderRadius: '26px 26px 0 0'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', fontFamily: FONT.head, fontSize: 24, fontWeight: 800,
              color: C.white}}>1 Photo Selected</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', fontFamily: FONT.head, fontSize: 24, fontWeight: 900,
              color: C.cyan, textShadow: opt > 0 && opt < 1 ? `0 0 20px ${C.cyan}` : 'none'}}>{note > 0.5 ? 'Location Not Included ›' : 'Options ›'}</div>
            {opt > 0 && <div style={{position: 'absolute', left: 16, right: 16, top: 120, opacity: opt}}>
              <Row label="Location" on={1 - off} y={0} w={368} />
              <Row label="All Photos Data" on={1} y={84} w={368} />
            </div>}
          </div>
        </div>} />
      <Big t={t} at={k('Included')} x={110} y={760} size={44} color={C.green}>"LOCATION NOT INCLUDED"</Big>
    </Stage>
  );
};

// b13: Google Photos leaves location out by default.
export const GPhotos7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_gphotos');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="GOOGLE PHOTOS IS STRICTER" accent={['STRICTER']} size={76} />
      <Tick t={t} at={k('links')} label="Shared links" x={110} y={380} size={40} />
      <Tick t={t} at={k('albums')} label="Shared albums" x={110} y={470} size={40} />
      <Tick t={t} at={k('conversations')} label="Conversations" x={110} y={560} size={40} />
      <Big t={t} at={k('default')} x={110} y={660} size={50} color={C.green}>LOCATION LEFT OUT BY DEFAULT.</Big>
      <Big t={t} at={k('guessed')} x={110} y={760} size={40} color={C.amber}>A GUESSED LOCATION: NEVER SHARED.</Big>
      <Src t={t} at={k('Google', 1)} label={GOOGLE} y={860} />
      <Photo x={1240} y={220} w={480} h={360} t={t} tilt={3} p={pr(t, 0.2, 0.7)} />
      <div style={{position: 'absolute', left: 1300, top: 640, padding: '18px 30px', borderRadius: 20, background: 'rgba(10,22,38,0.94)',
        border: `3px solid ${C.green}`, fontFamily: FONT.head, fontSize: 32, fontWeight: 900, color: C.green, opacity: pr(t, k('default'), k('default') + 0.4)}}>
        SHARED · NO LOCATION</div>
    </Stage>
  );
};

// b14: download it and the original location goes with it.
export const Download7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_download');
  const dl = pr(t, k('Download'), k('Download') + 0.8);
  const out = pr(t, k('outside'), k('outside') + 0.8);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="BUT THERE'S A GAP" accent={['GAP']} />
      <Steps t={t} items={[['Download the photo', k('Download')], ['Send it outside Google Photos', k('outside')]]} y={390} gap={100} size={42} />
      <Big t={t} at={k('original')} x={110} y={640} size={54} color={C.amber}>IT CARRIES THE ORIGINAL LOCATION.</Big>
      <Src t={t} at={k('Google')} label={GOOGLE} y={860} />
      <div style={{position: 'absolute', left: 1080, top: 260, width: 260, height: 260, borderRadius: 40, background: C.panel,
        border: '3px solid rgba(34,211,238,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.head,
        fontSize: 34, fontWeight: 900, color: C.white, textAlign: 'center'}}>GOOGLE<br />PHOTOS</div>
      <div style={{position: 'absolute', left: 1360, top: 370, width: 120 * dl, height: 8, borderRadius: 4, background: C.cyan}} />
      <div style={{position: 'absolute', left: lerp(1150, 1500, eOut(dl)), top: lerp(330, 300 + 260 * out, eOut(dl)), opacity: clamp(dl * 3)}}>
        <Photo x={0} y={0} w={240} h={190} t={t} pin={pr(t, k('original'), k('original') + 0.4)} tilt={-4} />
      </div>
      <div style={{position: 'absolute', left: 1460, top: 640, width: 320, height: 150, borderRadius: '30px 30px 30px 6px', background: C.panel2,
        border: '3px solid rgba(159,179,204,0.4)', opacity: out, fontFamily: FONT.head, fontSize: 28, fontWeight: 900, color: C.sub,
        display: 'flex', alignItems: 'flex-end', padding: 20, boxSizing: 'border-box'}}>ANY OTHER APP</div>
    </Stage>
  );
};

// ---------- 06 THE PIN YOU CAN'T ERASE ----------
// b15: on Android, a camera-added location can't be removed in Google Photos.
export const Stuck7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_stuck');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="ON ANDROID IT GETS STRANGER" accent={['STRANGER']} size={74} />
      <Tick t={t} at={k('camera')} label="Added by the camera: can't remove it" ok={false} x={110} y={420} size={38} />
      <Tick t={t} at={k('guessed')} label="Guessed by Google: can go" x={110} y={520} size={38} />
      <Tick t={t} at={k('added', 1)} label="Added by you: can go" x={110} y={620} size={38} />
      <Big t={t} at={k('remove')} x={110} y={740} size={40} color={C.sub}>(INSIDE GOOGLE PHOTOS)</Big>
      <Src t={t} at={k('Google')} label={GOOGLE} y={860} />
      <Phone x={1240} y={100} w={420} h={860} pixel screen={
        <div style={{position: 'absolute', inset: 0}}>
          <div style={{position: 'absolute', left: 0, top: 60}}><PhotoArt w={400} h={320} t={t} radius={0} /></div>
          <div style={{position: 'absolute', left: 16, right: 16, top: 420}}>
            <Row label="📍 Location" y={0} w={368} chev={false} hi={pr(t, k('camera'), k('camera') + 0.4)} />
            <Row label="Remove location" y={90} w={368} chev={false} />
          </div>
          <div style={{position: 'absolute', left: 32, right: 32, top: 512, height: 5, borderRadius: 3, background: C.red,
            width: 336 * pr(t, k('remove'), k('remove') + 0.4)}} />
        </div>} />
    </Stage>
  );
};

// b16: iPhone: More > Adjust Location > No Location.
export const Scrub7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_scrub');
  const step = t >= k('No') ? 2 : t >= k('Adjust') ? 1 : 0;
  const rows = step === 0 ? ['Adjust Date & Time', 'Adjust Location', 'Duplicate', 'Hide']
    : ['Search', 'No Location', 'Recent', 'Current Location'];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="SCRUB AN OLD PHOTO" accent={['SCRUB']} />
      <Steps t={t} items={[['Open it, tap More', k('More')], ['Adjust Location', k('Adjust')], ['No Location', k('No')]]} y={400} gap={100} size={44} />
      <Src t={t} at={k('iPhone')} label={APPLE} y={860} />
      <Phone x={1220} y={100} w={420} h={860} screen={
        <ListScreen title={step === 0 ? 'More' : 'Adjust Location'} rows={rows} hi={step === 0 ? (t > k('More') + 0.4 ? 1 : -1) : step === 2 ? 1 : -1}
          pulse={0.5 + 0.5 * Math.sin(t * 6)} />} />
    </Stage>
  );
};

// ---------- 07 STOP IT AT THE SOURCE ----------
// b17: Settings > Privacy & Security > Location Services > Camera > Never.
export const CamIos7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_camera_ios');
  const items: [string, number][] = [['Settings', k('Settings')], ['Privacy & Security', k('Privacy')], ['Location Services', k('Location')],
    ['Camera', k('Camera')], ['Never', k('Never')]];
  const cur = items.reduce((a, s, i) => (t >= s[1] ? i : a), -1);
  const lists = [['General', 'Battery', 'Privacy & Security', 'Wallpaper', 'Screen Time'], ['Tracking', 'Location Services', 'Contacts', 'Photos', 'Camera'],
    ['Share My Location', 'App Store', 'Calendar', 'Camera', 'Maps'], ['Never', 'Ask Next Time', 'While Using the App']];
  const li = Math.max(0, Math.min(3, cur));
  const target = [2, 1, 3, 0][li];
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="NEVER WRITE THE PIN AT ALL" accent={['NEVER']} size={76} />
      <Steps t={t} items={items} y={360} gap={78} size={38} />
      <Src t={t} at={k('iPhone')} label={APPLE} y={860} />
      <Phone x={1220} y={100} w={420} h={860} screen={
        <ListScreen title={['Settings', 'Privacy & Security', 'Location Services', 'Camera'][li]} rows={lists[li]}
          hi={cur >= 0 ? target : -1} pulse={cur === 4 ? 1 : 0.5 + 0.5 * Math.sin(t * 6)} />} />
    </Stage>
  );
};

// b18: Android: the camera app's settings.
export const CamAndroid7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_camera_android');
  const off = pr(t, k('off'), k('off') + 0.3);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="ON ANDROID: YOUR CAMERA APP" accent={['CAMERA']} size={74} sub="Google says the exact switch depends on who made your phone." subAt={k('Google')} />
      <Toggle t={t} at={k('settings')} label="Save location" on={1 - off} x={110} y={560} w={700} />
      <Src t={t} at={k('Google')} label={GOOGLE} y={860} />
      <Phone x={1240} y={100} w={420} h={860} pixel screen={
        <div style={{position: 'absolute', inset: 0}}>
          <ListScreen title="Camera settings" rows={['Save location', 'Grid', 'Timer', 'Sounds']} on={[1 - off, undefined, undefined, 1]}
            hi={t > k('settings') ? 0 : -1} pulse={0.5} />
        </div>} />
    </Stage>
  );
};

// b19: the price.
export const Cost7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_cost');
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THE PRICE" accent={['PRICE']} />
      <Tick t={t} at={k('stop')} label="New photos stop landing on your Map" ok={false} x={110} y={420} size={46} />
      <Tick t={t} at={k('search')} label="You can't search them by place" ok={false} x={110} y={540} size={46} />
      <div style={{position: 'absolute', left: 1600, top: 720}}><Dot size={130} t={t} mood="meh" pop={pr(t, 0.3, 0.8)} lookX={-0.6} /></div>
    </Stage>
  );
};

// ---------- 08 WHAT STILL LEAKS ----------
// b20: landmarks still give a place away.
export const Landmarks7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_landmarks');
  const sign = pr(t, k('sign'), k('sign') + 0.4);
  const view = pr(t, k('view'), k('view') + 0.4);
  return (
    <Stage t={t} d={d}>
      <Copy t={t} head="THE PICTURE CAN STILL TALK" accent={['TALK']} size={76} />
      <Tick t={t} at={k('gone')} label="Pin removed" x={110} y={400} size={40} />
      <Tick t={t} at={k('landmarks')} label="Landmarks can still give it away" ok={false} x={110} y={490} size={40} />
      <Big t={t} at={k('sign')} x={110} y={610} size={52} color={C.amber}>A STREET SIGN.</Big>
      <Big t={t} at={k('view')} x={110} y={690} size={52} color={C.amber}>THE VIEW FROM YOUR WINDOW.</Big>
      <Src t={t} at={k('Google')} label={GOOGLE} y={860} />
      <div style={{position: 'absolute', left: 1040, top: 170}}>
        <div style={{position: 'relative', width: 760, height: 600}}>
          <PhotoArt w={760} h={600} t={t} radius={26} />
          <div style={{position: 'absolute', left: 60, top: 200, padding: '12px 22px', borderRadius: 10, background: '#1F7A4D', border: '4px solid #F1F5F9',
            fontFamily: FONT.head, fontSize: 34, fontWeight: 900, color: '#F1F5F9', opacity: clamp(sign * 2)}}>HIGH ST</div>
          <div style={{position: 'absolute', left: 30, top: 160, width: 260, height: 150, borderRadius: '50%', border: `5px solid rgba(245,165,36,${sign})`,
            transform: `scale(${lerp(1.4, 1, eOut(sign))})`}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, border: `22px solid rgba(15,34,56,${0.95 * view})`,
            boxShadow: `inset 0 0 0 4px rgba(245,165,36,${view})`}} />
          <div style={{position: 'absolute', left: 370, top: 0, width: 22, height: 600, background: `rgba(15,34,56,${0.95 * view})`}} />
        </div>
      </div>
    </Stage>
  );
};

// ---------- 09 THE RULE ----------
// b21: before you send a photo taken at home, swipe up.
export const Rule7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_rule');
  const lines: [string, number, string][] = [['PHOTO TAKEN AT HOME?', k('home'), C.white], ['SWIPE UP.', k('swipe'), C.cyan],
    ['A MAP? DECIDE WHO GETS IT.', k('map'), C.amber]];
  return (
    <Stage t={t} d={d}>
      <Big t={t} at={k('rule')} x={160} y={170} size={40} color={C.sub}>THE RULE</Big>
      {lines.map(([s, at, col], i) => <Big key={i} t={t} at={at} x={160} y={290 + i * 160} size={84} w={1600} color={col}>{s}</Big>)}
    </Stage>
  );
};

// b22: unless you take the pin out first.
export const Out7: React.FC<{d: number}> = ({d}) => {
  const t = useT(); const k = K('e7_outro');
  const un = pr(t, k('Unless'), k('Unless') + 0.6);
  const lift = pr(t, k('pin'), k('pin') + 0.8);
  const sub = pr(t, k('first') + 0.9, k('first') + 1.3);
  return (
    <Stage t={t} d={d}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center'}}>
        <div style={{fontFamily: FONT.head, fontSize: 50, fontWeight: 900, color: C.sub, opacity: pr(t, 0.3, 0.8)}}>EVERY PHOTO YOU SEND CAN SHOW WHERE YOU LIVE.</div>
        <div style={{marginTop: 30, fontFamily: FONT.head, fontSize: 104, fontWeight: 900, color: C.amber, opacity: un,
          transform: `scale(${lerp(0.88, 1, eBack(un))})`}}>UNLESS YOU TAKE THE PIN OUT.</div>
      </div>
      <div style={{position: 'absolute', left: 860, top: 460 - 120 * eOut(lift), opacity: 1 - lift * 0.9, transform: `rotate(${lift * 25}deg)`}}>
        <PinIcon size={120} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26,
        opacity: sub, transform: `scale(${lerp(0.85, 1, eBack(sub))})`}}>
        <Dot size={100} t={t} mood="happy" pop={sub} />
        <div style={{padding: '18px 40px', borderRadius: 999, background: C.red, fontFamily: FONT.head, fontSize: 40, fontWeight: 900,
          color: C.white, letterSpacing: '0.06em'}}>SUBSCRIBE</div>
        <div style={{fontFamily: FONT.head, fontSize: 38, fontWeight: 900, color: C.white}}>for the next <span style={{color: C.amber}}>tap</span>.</div>
      </div>
    </Stage>
  );
};
