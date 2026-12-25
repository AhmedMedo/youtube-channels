import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import TL from '../public/timeline.json';

type Ev = any;
const EV: Ev[] = (TL as any).events;
const ALL: {iso: string; cc: string; name: string}[] = (TL as any).all;
const CCOF: Record<string, string> = Object.fromEntries(ALL.map((a) => [a.iso, a.cc]));
const ROUNDS = (TL as any).rounds;

// ---------- palette (Theme A, night chat)
const C = {
  bg: '#0B1626', panel: '#10213A', head: '#152B49', bubble: '#1E3A60', admin: '#FFC23D',
  red: '#FF4D5A', name: '#7FC4FF', pill: '#24344D', text: '#EAF1FB', sub: '#B9C7DC', ink: '#10213A',
};

// ---------- easing
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const eOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const eIn = (t: number) => Math.pow(clamp(t), 3);
const eIO = (t: number) => {t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;};
const eBack = (t: number, s = 1.70158) => {t = clamp(t) - 1; return 1 + (s + 1) * t * t * t + s * t * t;};
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
// keep a closing emoji on the same line as the last word
const glue = (s: string) => s.replace(/ (\S+)$/u, '\u00a0$1');
const hash = (s: string) => {let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 100003; return h;};

// ---------- sweeps -> grid stages
const SWEEPS = EV.filter((e) => e.type === 'sweep');
const SW_X = 0.9, SW_MOVE = 0.6; // X phase, reflow phase
const FINAL = EV.find((e) => e.type === 'final');
const WIN = EV.find((e) => e.type === 'winner');
const OUTRO = EV.find((e) => e.type === 'outro');
const CROWN = EV.find((e) => e.type === 'crown');
const STACK = EV.find((e) => e.type === 'stack');
const CARDS = EV.filter((e) => e.type === 'card');
const km = (n: number) => `${Math.round(n).toLocaleString('en-US')} km`;
const barAt = (t: number) => {let c: any = null; for (const e of CARDS) if (e.t <= t) c = e; return c;};

function aliveAt(t: number) {
  let alive = ALL.map((a) => a.iso);
  let trans: any = null;
  for (const s of SWEEPS) {
    if (t < s.t) break;
    const before = alive;
    alive = alive.filter((a) => !s.out.includes(a));
    if (t < s.t + SW_X + SW_MOVE) trans = {s, before, after: alive};
  }
  return {alive, trans};
}

function layout(n: number, w: number, h: number) {
  let best = {cols: 1, cell: 0};
  for (let cols = 1; cols <= n; cols++) {
    const rows = Math.ceil(n / cols);
    const cell = Math.min(w / cols, h / rows);
    if (cell > best.cell) best = {cols, cell};
  }
  best.cell = Math.min(best.cell, 150);
  return best;
}
function positions(list: string[], w: number, h: number) {
  const {cols, cell} = layout(list.length, w, h);
  const rows = Math.ceil(list.length / cols);
  const ox = (w - cols * cell) / 2, oy = (h - rows * cell) / 2;
  const m: Record<string, {x: number; y: number; s: number}> = {};
  list.forEach((iso, i) => {
    const r = Math.floor(i / cols), c = i % cols;
    // centre the last row
    const inRow = r === rows - 1 ? list.length - r * cols : cols;
    const rx = ox + (cols - inRow) * cell / 2;
    m[iso] = {x: rx + c * cell + cell / 2, y: oy + r * cell + cell / 2, s: cell * 0.84};
  });
  return m;
}

// ---------- avatar
const Face: React.FC<{cc: string; size: number; t: number; speak?: boolean; seed?: string; ring?: string; dead?: number}> =
  ({cc, size, t, speak, seed = cc, ring = C.bg, dead = 0}) => {
    const h = hash(seed);
    const period = 3.2 + (h % 17) / 10, ph = (h % 97) / 97 * period;
    const blink = ((t + ph) % period) < 0.12;
    const bob = speak ? 1 + 0.06 * Math.abs(Math.sin(t * 11)) : 1;
    const look = speak ? 0 : Math.sin(t * 0.7 + h) * 0.18;
    return (
      <div style={{width: size, height: size, position: 'relative', transform: `scale(${bob})`}}>
        <Img src={staticFile(`flags_png/${cc}.png`)} style={{width: size, height: size, borderRadius: '50%', display: 'block',
          boxShadow: `0 0 0 ${Math.max(2, size * 0.06)}px ${ring}`, opacity: 1 - dead * 0.75}} />
        {size >= 22 && !dead && (
          <div style={{position: 'absolute', left: '16%', right: '16%', top: '28%', height: '30%', display: 'flex', justifyContent: 'space-between'}}>
            {[0, 1].map((i) => (
              <div key={i} style={{width: '42%', height: blink ? '14%' : '100%', marginTop: blink ? '18%' : 0, borderRadius: '50%', background: '#fff',
                boxShadow: `0 0 0 ${Math.max(1, size * 0.025)}px #111`, position: 'relative'}}>
                {!blink && <div style={{position: 'absolute', width: '46%', height: '46%', borderRadius: '50%', background: '#111',
                  left: `${30 + look * 60}%`, top: '30%'}} />}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

const XMark: React.FC<{size: number; p: number}> = ({size, p}) => (
  <div style={{position: 'absolute', right: -size * 0.12, top: -size * 0.12, width: size * 0.5, height: size * 0.5, borderRadius: '50%',
    background: C.red, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: size * 0.32,
    transform: `scale(${eBack(p, 2.4)})`, boxShadow: `0 0 0 ${Math.max(1.5, size * 0.04)}px #fff`}}>✕</div>
);

// ---------- chat items
type Item = {k: string; t: number; kind: 'msg' | 'pill'; e: any};
function chatItems(t: number, from: number): Item[] {
  const out: Item[] = [];
  for (const e of EV) {
    if (e.t > t) break;
    if (e.t < from) continue;
    if (e.type === 'msg') out.push({k: e.id, t: e.t, kind: 'msg', e});
    if (e.type === 'sys') out.push({k: 'sy' + e.t + e.text, t: e.t, kind: 'pill', e: {label: e.text, red: false}});
    if (e.type === 'sweep') out.push({k: 'sw' + e.t, t: e.t + 0.15, kind: 'pill', e: {...e, red: true}});
    if (e.type === 'card') out.push({k: 'cd' + e.t, t: e.t, kind: 'pill', e: {label: e.final ? 'Final round' : `Round ${e.r + 1} of ${ROUNDS}`, red: false}});
  }
  return out.filter((i) => i.t <= t).slice(-10);
}

const Bubble: React.FC<{it: Item; t: number; V: boolean}> = ({it, t, V}) => {
  const age = t - it.t;
  const grow = eOut(age / 0.24);
  const pop = eBack(age / 0.3);
  const fs = V ? 34 : 31;
  const wrap = (child: React.ReactNode, right = false, center = false) => (
    <div style={{maxHeight: grow * 320, overflow: 'visible', display: 'flex', justifyContent: center ? 'center' : right ? 'flex-end' : 'flex-start',
      marginTop: grow * 16, opacity: clamp(age / 0.12)}}>
      <div style={{transform: `scale(${lerp(0.82, 1, pop)})`, transformOrigin: center ? 'center' : right ? 'bottom right' : 'bottom left'}}>{child}</div>
    </div>
  );
  if (it.kind === 'pill') {
    return wrap(<div style={{padding: '9px 22px', borderRadius: 999, fontWeight: 900, fontSize: V ? 24 : 22,
      background: it.e.red ? C.red : C.pill, color: it.e.red ? '#fff' : C.sub}}>{it.e.label}</div>, false, true);
  }
  const e = it.e;
  const speak = e.vt != null && t >= e.vt && t <= e.vt + e.vdur;
  if (e.who === 'Admin') {
    return wrap(
      <div style={{maxWidth: V ? 780 : 700, padding: '14px 22px', borderRadius: 26, borderBottomRightRadius: 8, background: C.admin, color: '#14213A',
        fontWeight: 800, fontSize: fs, lineHeight: 1.22, boxShadow: speak ? `0 0 0 4px rgba(255,194,61,.35)` : 'none'}}>
        <div style={{fontWeight: 900, fontSize: 20, color: '#7A4E00', marginBottom: 3}}>Admin</div>{glue(e.text)}
      </div>, true);
  }
  const av = V ? 76 : 72;
  const CH: Record<string, {label: string; bg: string; tag: string}> = {
    freezer: {label: '❄️ The Freezer', bg: '#1F4E78', tag: '#BFE6FF'},
    dm: {label: '🔒 Private message to Admin', bg: '#3A2E66', tag: '#D6C8FF'},
    gulf: {label: '🌴 Gulf group', bg: '#1C5450', tag: '#A8F0E4'},
  };
  const ch = e.ch ? CH[e.ch] : null;
  return wrap(
    <div style={{display: 'flex', gap: 14, alignItems: 'flex-end'}}>
      <Face cc={e.cc} size={av} t={t} speak={speak} seed={e.id} ring={C.panel} />
      <div style={{maxWidth: V ? 760 : 680, padding: '14px 22px', borderRadius: 26, borderBottomLeftRadius: 8, background: ch ? ch.bg : C.bubble, color: C.text,
        fontWeight: 800, fontSize: fs, lineHeight: 1.22, boxShadow: speak ? `0 0 0 4px rgba(127,196,255,.35)` : 'none'}}>
        {ch && <div style={{fontWeight: 900, fontSize: 18, color: ch.tag, marginBottom: 4, letterSpacing: 0.3}}>{ch.label}</div>}
        <div style={{fontWeight: 900, fontSize: 20, color: C.name, marginBottom: 3}}>{e.who}</div>{glue(e.text)}
      </div>
    </div>);
};

// ---------- panels
const Header: React.FC<{t: number; count: number; V: boolean}> = ({t, count, V}) => {
  const ty = EV.find((e) => e.type === 'typing' && t >= e.t && t < e.t + e.dur);
  const bonus = false;
  let rnd = -1; for (const e of EV) {if (e.type === 'card' && e.t <= t) rnd = e.r;}
  const dots = '.'.repeat(1 + Math.floor((t * 4) % 3));
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: V ? '20px 26px' : '20px 28px', background: C.head}}>
      <div style={{width: 62, height: 62, borderRadius: '50%', background: C.admin, color: C.ink, display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 30}}>🌍</div>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontWeight: 900, fontSize: V ? 36 : 33, lineHeight: 1}}>World Group Chat</div>
        <div style={{fontWeight: 700, fontSize: 21, marginTop: 6, color: ty ? C.admin : C.sub, whiteSpace: 'nowrap'}}>
          {ty ? `${ty.who} is typing${dots}` : `${count} member${count === 1 ? '' : 's'}`}</div>
      </div>
      {rnd >= 0 && <div style={{padding: '8px 18px', borderRadius: 999, background: bonus ? C.red : rnd >= ROUNDS ? C.admin : C.pill,
        color: bonus ? '#fff' : rnd >= ROUNDS ? C.ink : C.text, fontWeight: 900, fontSize: 22}}>
        {bonus ? 'BONUS' : rnd >= ROUNDS ? 'FINAL' : `Round ${rnd + 1}/${ROUNDS}` + (rnd > 0 ? ` · ${km(barAt(t).bar)}` : '')}</div>}
    </div>
  );
};

const Grid: React.FC<{t: number; w: number; h: number}> = ({t, w, h}) => {
  const {alive, trans} = aliveAt(t);
  const nodes: React.ReactNode[] = [];
  if (!trans) {
    const pos = positions(alive, w, h);
    for (const iso of alive) {
      const p = pos[iso];
      nodes.push(<div key={iso} style={{position: 'absolute', left: p.x - p.s / 2, top: p.y - p.s / 2}}>
        <Face cc={CCOF[iso]} size={p.s} t={t} seed={iso} ring={C.panel} /></div>);
    }
  } else {
    const {s, before, after} = trans;
    const lt = t - s.t;
    const pb = positions(before, w, h), pa = positions(after, w, h);
    const mv = eIO((lt - SW_X) / SW_MOVE);
    const n = s.out.length, stag = Math.min(0.05, 0.75 / Math.max(1, n));
    for (const iso of before) {
      const isOut = s.out.includes(iso);
      const b = pb[iso];
      if (isOut) {
        const i = s.out.indexOf(iso);
        const px = (lt - i * stag) / 0.2;
        const gone = eIn((lt - SW_X) / 0.35);
        if (gone >= 1) continue;
        const sc = (1 - gone) * (px > 0 ? lerp(1.25, 1, eOut(px)) : 1);
        nodes.push(<div key={iso} style={{position: 'absolute', left: b.x - b.s / 2, top: b.y - b.s / 2, transform: `scale(${sc})`, zIndex: 2}}>
          <Face cc={CCOF[iso]} size={b.s} t={t} seed={iso} ring={px > 0 ? C.red : C.panel} dead={px > 0 ? 1 : 0} />
          {px > 0 && <XMark size={b.s} p={px} />}</div>);
      } else {
        const a = pa[iso];
        const x = lerp(b.x, a.x, mv), y = lerp(b.y, a.y, mv), sz = lerp(b.s, a.s, mv);
        nodes.push(<div key={iso} style={{position: 'absolute', left: x - sz / 2, top: y - sz / 2}}>
          <Face cc={CCOF[iso]} size={sz} t={t} seed={iso} ring={C.panel} /></div>);
      }
    }
  }
  return <div style={{position: 'relative', width: w, height: h}}>{nodes}</div>;
};

function countAt(t: number) {
  const {alive, trans} = aliveAt(t);
  if (WIN && t >= WIN.t) return 1;
  if (!trans) return alive.length;
  const p = eOut((t - trans.s.t) / SW_X);
  return Math.round(lerp(trans.before.length, trans.after.length, p));
}

const FinalBoard: React.FC<{t: number; w: number; h: number; V: boolean}> = ({t, w, h}) => {
  // Three big bars, shortest first; each one stays hidden until its country says the number. The "together" row
  // slides in between Norway and Canada when Norway calls for help.
  const rows: any[] = FINAL.rows.filter((r: any) => r.alive).sort((a: any, b: any) => a.temp - b.temp);
  const all: any[] = FINAL.rows;
  const won = WIN && t >= WIN.t;
  const st = STACK && t >= STACK.t ? t - STACK.t : -1;
  const sp = st >= 0 ? eOut(st / 0.5) : 0;
  const rh = lerp(h / 3.3, h / 4.15, sp);
  const X = (v: number) => w * v / 204000;
  const speaking = EV.find((e) => e.type === 'msg' && e.cc && e.vt != null && t >= e.vt && t <= e.vt + e.vdur);
  const segCol: Record<string, string> = {no: '#4FA3FF', id: '#FF8A3D', ru: '#B78BFF', ca: '#FF4D5A'};
  const face = 74, barH = 62;
  const Row: React.FC<{y: number; op: number; head: React.ReactNode; val: React.ReactNode; gold?: boolean; children: React.ReactNode}> =
    ({y, op, head, val, gold, children}) => (
      <div style={{position: 'absolute', left: 0, top: y, width: w, opacity: op}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, height: face + 12}}>{head}
          <div style={{marginLeft: 'auto', fontWeight: 900, fontSize: 40, color: gold ? C.admin : C.text, whiteSpace: 'nowrap'}}>{val}</div></div>
        <div style={{position: 'relative', height: barH, marginTop: 8, borderRadius: 14, background: 'rgba(255,255,255,.08)', overflow: 'hidden'}}>{children}</div>
      </div>);
  let acc = 0;
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      {rows.map((r, i0) => {
        const last = i0 === rows.length - 1;
        const isW = won && r.iso === (WIN as any).iso;
        const rv = EV.find((e) => e.type === 'reveal' && e.cc === r.cc);
        const shown = rv && t >= rv.t;
        const grow = rv ? eOut((t - rv.t) / (last ? 1.5 : 0.7)) : 0;
        const hl = speaking && speaking.cc === r.cc;
        const ap = eOut((t - FINAL.t - i0 * 0.1) / 0.35);
        return (
          <Row key={r.iso} y={(i0 + (last ? sp : 0)) * rh} op={ap * (won && !isW ? 0.6 : 1)} gold={isW}
            val={shown ? km(r.temp * grow) : last ? `counting${'.'.repeat(1 + Math.floor((t * 3) % 3))}` : '?'}
            head={<><div style={{position: 'relative'}}>
              <Face cc={r.cc} size={face} t={t} seed={r.iso} speak={hl} ring={isW ? C.admin : C.panel} />
              {isW && <div style={{position: 'absolute', left: '50%', top: -44, transform: `translateX(-50%) scale(${eBack((t - WIN.t) / 0.4, 2.5)})`,
                fontSize: 50}}>👑</div>}</div>
              <div style={{fontWeight: 900, fontSize: 38, color: isW ? C.admin : C.text}}>{r.name}</div></>}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: X(r.temp) * grow, borderRadius: 14, background: isW ? C.admin : segCol[r.cc]}} />
          </Row>);
      })}
      {st >= 0 && <Row y={2 * rh} op={sp * (won ? 0.8 : 1)} val={<span style={{opacity: clamp((st - 1.2) / 0.2)}}>{FINAL.team_label}</span>}
        head={<>{FINAL.team.map((cc: string, i: number) => <div key={cc} style={{marginLeft: i ? -30 : 0, transform: `scale(${eBack((st - 0.15 * i) / 0.35)})`}}>
          <Face cc={cc} size={face} t={t} seed={cc + 'S'} ring={C.panel} /></div>)}
          <div style={{fontWeight: 900, fontSize: 34}}>together</div></>}>
        {FINAL.team.map((cc: string, i: number) => {
          const left = acc; const wd = X(all.find((r) => r.cc === cc).temp); acc += wd;
          return <div key={cc} style={{position: 'absolute', left, top: 0, bottom: 0, width: wd * eOut((st - 0.35 - i * 0.35) / 0.35), background: segCol[cc]}} />;
        })}
      </Row>}
    </div>
  );
};

// The sea in the side panel rises with the bar, round by round.
const Sea: React.FC<{t: number; w: number; h: number}> = ({t, w, h}) => {
  let i = -1; for (let k = 0; k < CARDS.length; k++) if (CARDS[k].t <= t) i = k;
  const lvl = (k: number) => k < 0 ? 0.03 : k >= ROUNDS ? 0.12 : 0.05 + 0.62 * Math.min(k, ROUNDS - 1) / (ROUNDS - 1);
  const p = i < 0 ? 1 : eIO((t - CARDS[i].t - 0.6) / 1.6);
  const y = h * (1 - lerp(lvl(i - 1), lvl(i), p));
  const wave = (ph: number, amp: number, dy: number) => {
    let d = `M0 ${h} L0 ${y + dy}`;
    for (let x = 0; x <= w; x += 12) d += ` L${x} ${(y + dy + Math.sin(x / 70 + t * 1.5 + ph) * amp + Math.sin(x / 31 - t * 1.1 + ph) * amp * 0.4).toFixed(1)}`;
    return d + ` L${w} ${h} Z`;
  };
  return <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
    <path d={wave(0, 9, 0)} fill="#1E7FC4" opacity={0.28} /><path d={wave(2.1, 7, 16)} fill="#2BB3E6" opacity={0.2} /></svg>;
};

const Side: React.FC<{t: number; w: number; h: number; V: boolean}> = ({t, w, h, V}) => {
  const fin = FINAL && t >= FINAL.t;
  const fp = fin ? eOut((t - FINAL.t) / 0.5) : 0;
  const cnt = countAt(t);
  const lastSw = SWEEPS.filter((s) => s.t <= t).pop();
  const tick = lastSw ? t - lastSw.t : 9;
  const shake = tick < SW_X ? Math.sin(tick * 60) * 3 * (1 - tick / SW_X) : 0;
  const headH = V ? 96 : 120;
  return (
    <div style={{width: w, height: h, background: C.panel, borderRadius: 34, padding: V ? 24 : 30, display: 'flex', flexDirection: V ? 'row' : 'column', gap: V ? 22 : 18,
      position: 'relative', overflow: 'hidden'}}>
      <Sea t={t} w={w} h={h} />
      <div style={{display: 'flex', flexDirection: V ? 'column' : 'row', alignItems: V ? 'flex-start' : 'baseline', gap: V ? 0 : 14, flex: '0 0 auto',
        width: V ? 170 : 'auto', justifyContent: V ? 'center' : 'flex-start', position: 'relative'}}>
        <div style={{fontWeight: 900, fontSize: V ? 96 : 110, lineHeight: .9, color: C.admin, transform: `translateX(${shake}px)`}}>{cnt}</div>
        <div style={{fontWeight: 800, fontSize: V ? 24 : 28, color: C.text}}>{cnt === 1 ? 'winner' : 'countries left'}</div>
      </div>
      <div style={{position: 'relative', flex: 1, minHeight: 0}}>
        {fp < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - fp}}>
          <Grid t={t} w={w - (V ? 48 + 192 : 60)} h={h - (V ? 48 : 60 + headH)} /></div>}
        {fin && <div style={{position: 'absolute', inset: 0, opacity: fp}}>
          <FinalBoard t={t} w={w - (V ? 48 + 192 : 60)} h={h - (V ? 48 : 60 + headH)} V={V} /></div>}
      </div>
    </div>
  );
};

const RuleCard: React.FC<{t: number; V: boolean}> = ({t, V}) => {
  const e = EV.find((x) => x.type === 'card' && t >= x.t && t < x.t + x.dur);
  if (!e) return null;
  const lt = t - e.t, rem = e.t + e.dur - t;
  const pin = eBack(lt / 0.35), pout = eIn(1 - rem / 0.25);
  const sc = lerp(0.7, 1, pin) * lerp(1, 0.9, pout);
  const op = clamp(lt / 0.12) * (1 - pout);
  const W = V ? 940 : 1240;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(5,10,20,.72)', opacity: op}} />
      <div style={{position: 'absolute', left: '50%', top: V ? '40%' : '50%', width: W, transform: `translate(-50%,-50%) scale(${sc})`, opacity: op,
        background: C.admin, color: C.ink, borderRadius: 44, padding: V ? '48px 44px' : '52px 70px', textAlign: 'center', boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
        <div style={{fontWeight: 900, fontSize: V ? 34 : 34}}>{e.final ? 'FINAL ROUND' : `Round ${e.r + 1} of ${ROUNDS}`}</div>
        <div style={{fontWeight: 900, fontSize: V ? 80 : 88, lineHeight: 1.04, margin: '16px 0 22px'}}>
          {e.final ? 'Longest coastline wins' : e.rule.replace(' Out.', '')}</div>
        <span style={{display: 'inline-block', padding: '10px 34px', borderRadius: 999, background: e.final ? C.ink : C.red, color: e.final ? C.admin : '#fff',
          fontWeight: 900, fontSize: V ? 46 : 50}}>{e.final ? `${e.alive} left` : `You're out  −${e.n}`}</span>
        {e.flags.length > 0 && <div style={{display: 'flex', justifyContent: 'center', gap: V ? 18 : 26, marginTop: 30, flexWrap: 'wrap'}}>
          {e.flags.map((cc: string, i: number) => {
            const p = (lt - 0.45 - i * 0.09) / 0.25;
            return <div key={cc} style={{position: 'relative', transform: `scale(${eBack(p)})`, opacity: clamp(p * 3)}}>
              <Face cc={cc} size={V ? 110 : 116} t={t} seed={cc + 'c'} ring={C.ink} />
              {p > 1.2 && <XMark size={V ? 110 : 116} p={(p - 1.2) * 2} />}</div>;
          })}</div>}
      </div>
    </AbsoluteFill>
  );
};

const Notif: React.FC<{t: number; V: boolean}> = ({t, V}) => {
  const e = EV.find((x) => x.type === 'notif' && t >= x.t && t < x.t + x.dur);
  if (!e) return null;
  const lt = t - e.t, rem = e.t + e.dur - t;
  const y = lerp(-200, 0, eBack(lt / 0.4)) + lerp(0, -220, eIn(1 - rem / 0.35));
  const phone = e.title.includes('phone');
  return (
    <div style={{position: 'absolute', left: V ? '50%' : 48 + 525, top: (V ? 210 : 40) + y, transform: 'translateX(-50%)', width: V ? 960 : 860,
      background: 'rgba(245,247,252,.97)', color: '#14161C', borderRadius: 30, padding: '20px 26px', display: 'flex', gap: 18, alignItems: 'center',
      boxShadow: '0 20px 60px rgba(0,0,0,.45)', zIndex: 50}}>
      <div style={{width: 70, height: 70, borderRadius: 18, background: phone ? '#FF4D5A' : '#FFD9DE', display: 'grid', placeItems: 'center', fontSize: 40}}>
        {phone ? '📱' : '💔'}</div>
      <div><div style={{fontWeight: 900, fontSize: 22, color: '#666'}}>{phone ? 'System · now' : 'New message · now'}</div>
        <div style={{fontWeight: 900, fontSize: 30}}>{e.title}</div>
        <div style={{fontWeight: 800, fontSize: 30}}>{e.text}</div></div>
    </div>
  );
};

const CrownCard: React.FC<{t: number; V: boolean}> = ({t, V}) => {
  if (!CROWN || t < CROWN.t || t > CROWN.t + CROWN.dur) return null;
  const lt = t - CROWN.t, rem = CROWN.t + CROWN.dur - t;
  const op = clamp(lt / 0.2) * clamp(rem / 0.3);
  return (
    <div style={{position: 'absolute', left: V ? 540 : 48 + 525, top: V ? 600 : 300, transform: `translateX(-50%) scale(${lerp(0.7, 1, eBack(lt / 0.4))})`,
      opacity: op, background: C.admin, color: C.ink, borderRadius: 40, padding: '34px 50px', textAlign: 'center', zIndex: 55,
      boxShadow: '0 30px 80px rgba(0,0,0,.5)', width: 800}}>
      <div style={{fontSize: 90, lineHeight: 1}}>👑</div>
      <div style={{fontWeight: 900, fontSize: 30, marginTop: 6}}>The crown goes to</div>
      <div style={{fontWeight: 900, fontSize: 72, lineHeight: 1.05}}>{CROWN.name}</div>
      <div style={{fontWeight: 900, fontSize: 30, marginTop: 8}}>{CROWN.label}</div>
    </div>
  );
};

const Confetti: React.FC<{t: number; W: number; H: number}> = ({t, W, H}) => {
  const src = CROWN && t >= CROWN.t ? CROWN : WIN;
  if (!src || t < src.t || t > src.t + 5) return null;
  const lt = t - src.t;
  const cols = ['#FFC23D', '#FF4D5A', '#7FC4FF', '#5BE38B', '#ffffff', '#C9A0FF'];
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{Array.from({length: 90}).map((_, i) => {
    const h = hash('c' + i);
    const x0 = (h % 1000) / 1000 * W, vx = ((h >> 3) % 200 - 100) * 1.2, vy = -600 - (h % 500);
    const x = x0 + vx * lt, y = H * 0.15 + vy * lt + 900 * lt * lt;
    const rot = lt * (200 + h % 400);
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: 14, height: 22, background: cols[i % 6], transform: `rotate(${rot}deg)`,
      opacity: 1 - clamp((lt - 3.5) / 1.5), borderRadius: 3}} />;
  })}</AbsoluteFill>;
};

export const Episode: React.FC<{layout: 'H' | 'V'; from: number; hook?: string}> = ({layout, from, hook}) => {
  const frame = useCurrentFrame();
  const {fps, width: W, height: H, durationInFrames: DF} = useVideoConfig();
  const endP = layout === 'V' && hook ? eOut((frame - (DF - 4.5 * fps)) / (0.4 * fps)) : 0;
  const V = layout === 'V';
  const t = from + frame / fps;
  const items = chatItems(t, V ? from - 0.01 : -1);
  const cnt = countAt(t);
  const chatBox = V ? {x: 40, y: 200, w: 1000, h: 900} : {x: 48, y: 48, w: 1050, h: 984};
  const sideBox = V ? {x: 40, y: 1124, w: 1000, h: 440} : {x: 1134, y: 48, w: 738, h: 984};
  const outro = OUTRO && t >= OUTRO.t ? eOut((t - OUTRO.t) / 0.6) : 0;
  const hookP = hook ? clamp(1 - (frame / fps - 3.0) / 0.3) : 0;
  const IE = (TL as any).introEnd ?? 4.2;
  const introTitle = !V && t < IE ? clamp(1 - (t - (IE - 0.4)) / 0.4) : 0;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 30% 20%, #12243F 0, ${C.bg} 70%)`, fontFamily: 'Nunito, sans-serif', color: C.text}}>
      <div style={{position: 'absolute', left: chatBox.x, top: chatBox.y, width: chatBox.w, height: chatBox.h, background: C.panel, borderRadius: 34,
        overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
        <Header t={t} count={cnt} V={V} />
        <div style={{flex: 1, minHeight: 0, padding: '0 28px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden',
          background: 'radial-gradient(circle at 20% 10%, #14294A 0, #10213A 60%)'}}>
          {items.map((it) => <Bubble key={it.k} it={it} t={t} V={V} />)}
        </div>
      </div>
      <div style={{position: 'absolute', left: sideBox.x, top: sideBox.y}}><Side t={t} w={sideBox.w} h={sideBox.h} V={V} /></div>
      {introTitle > 0 && <div style={{position: 'absolute', left: 1134, top: 48, width: 738, height: 984, borderRadius: 34, background: 'rgba(11,22,38,.93)',
        opacity: introTitle, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 54}}>
        <div style={{fontWeight: 900, fontSize: 34, color: C.sub, transform: `translateY(${(1 - eOut(t / 0.5)) * 30}px)`}}>193 countries. One bar that keeps growing.</div>
        <div style={{fontWeight: 900, fontSize: 84, lineHeight: 1.02, marginTop: 18, transform: `scale(${lerp(0.9, 1, eBack(t / 0.45))})`, transformOrigin: 'left'}}>
          Coastline too short?</div>
        <div style={{marginTop: 26}}><span style={{background: C.red, color: '#fff', fontWeight: 900, fontSize: 56, padding: '8px 30px', borderRadius: 999,
          display: 'inline-block', transform: `scale(${eBack((t - 0.5) / 0.35, 2.2)})`}}>You're OUT.</span></div>
      </div>}
      <RuleCard t={t} V={V} />
      <Notif t={t} V={V} />
      <CrownCard t={t} V={V} />
      <Confetti t={t} W={W} H={H} />
      {outro > 0 && <AbsoluteFill style={{background: `rgba(5,10,20,${0.82 * outro})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{opacity: outro, textAlign: 'center', transform: `scale(${lerp(.9, 1, eBack(outro))})`}}>
          <div style={{fontWeight: 900, fontSize: V ? 70 : 84, lineHeight: 1.05}}>How far are YOU<br />from a beach?</div>
          <div style={{fontWeight: 800, fontSize: V ? 36 : 40, color: C.admin, marginTop: 24}}>Tell me in the comments 👇</div>
        </div></AbsoluteFill>}
      {endP > 0 && <div style={{position: 'absolute', left: 60, right: 60, top: 1600, padding: '26px 30px', borderRadius: 30, background: C.red, color: '#fff',
        textAlign: 'center', zIndex: 70, opacity: endP, transform: `translateY(${(1 - endP) * 80}px)`, boxShadow: '0 20px 60px rgba(0,0,0,.5)'}}>
        <div style={{fontWeight: 900, fontSize: 58, lineHeight: 1.05}}>FULL GAME on the channel ▶</div>
        <div style={{fontWeight: 800, fontSize: 34, marginTop: 6}}>193 countries · Only 1 Survives</div></div>}
      {hookP > 0 && <div style={{position: 'absolute', left: 40, right: 40, top: 205, padding: '28px 34px', borderRadius: 30, background: C.admin, color: C.ink,
        fontWeight: 900, fontSize: 64, lineHeight: 1.05, textAlign: 'center', opacity: hookP, zIndex: 60,
        transform: `scale(${lerp(0.85, 1, eBack(frame / fps / 0.35))})`}}>{glue(hook!)}</div>}
      {!V && <div style={{position: 'absolute', right: 60, bottom: 14, fontWeight: 800, fontSize: 17, color: '#5D7193'}}>
        Data: CIA World Factbook, coastline length incl. islands (last edition)</div>}
    </AbsoluteFill>
  );
};
