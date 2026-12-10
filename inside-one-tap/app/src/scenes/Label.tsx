import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, eBack, lerp, pr} from '../lib/anim';
import {Words, Stage, Panel, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

const ROWS: [string, string, string][] = [
  ['TIME', '2026:12:06 21:14:03', C.white],
  ['CAMERA', '24 mm · f/1.8 · 1/120 s', C.white],
  ['SENSOR', 'ISO 640 · 12 MP', C.white],
  ['LOCATION', '30.0444 N, 31.2357 E', C.red],
];

export const Label: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const pin = pr(t, d * 0.6, d * 0.6 + 0.6);
  return (
    <Stage t={t} d={d} tint="rgba(239,68,68,0.07)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 860}}>
        <Words text="THE LABEL NOBODY SEES" t={t} start={0.12} per={0.09} size={90} upper accent={['NOBODY']} width={860} />
        <div style={{marginTop: 16, fontFamily: FONT.head, fontSize: 32, fontWeight: 700, color: C.sub,
          opacity: clamp((t - d * 0.3) / 0.4)}}>Your phone writes it onto the file.</div>
      </div>

      <Panel x={150} y={400} w={860} h={430} p={eOut(clamp(t / 0.6))}>
        <div style={{padding: '34px 40px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22}}>
            <div style={{width: 46, height: 58, borderRadius: 8, background: 'rgba(34,211,238,0.18)',
              border: '1.5px solid rgba(34,211,238,0.5)'}} />
            <div style={{fontFamily: FONT.num, fontSize: 30, color: C.cyan}}>IMG_4821.HEIC</div>
          </div>
          {ROWS.map(([k, v, col], i) => {
            const at = d * 0.18 + i * Math.max(0.35, d * 0.1);
            const p = clamp((t - at) / 0.4);
            const typed = v.slice(0, Math.ceil(v.length * clamp((t - at) / 0.7)));
            return (
              <div key={k} style={{display: 'flex', gap: 22, alignItems: 'baseline', marginBottom: 16, opacity: p,
                transform: `translateX(${(1 - eOut(p)) * -20}px)`}}>
                <div style={{width: 150, fontFamily: FONT.head, fontSize: 20, fontWeight: 800, letterSpacing: '0.16em',
                  color: col === C.red ? C.red : C.sub}}>{k}</div>
                <div style={{fontFamily: FONT.num, fontSize: 32, color: col, letterSpacing: '0.01em'}}>{typed}</div>
                {col === C.red && (
                  <div style={{width: 12, height: 34, background: C.red, opacity: Math.sin(t * 12) > 0 ? 0.9 : 0,
                    borderRadius: 2}} />
                )}
              </div>
            );
          })}
        </div>
      </Panel>

      <div style={{position: 'absolute', left: 1080, top: 330, width: 700, height: 560, opacity: eOut(clamp((t - d * 0.35) / 0.7))}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: 'rgba(8,17,31,0.7)',
          border: '1px solid rgba(34,211,238,0.2)'}} />
        {Array.from({length: 7}).map((_, i) => (
          <div key={'h' + i} style={{position: 'absolute', left: 30, top: 50 + i * 72, width: 640, height: 2,
            background: 'rgba(34,211,238,0.10)'}} />
        ))}
        {Array.from({length: 7}).map((_, i) => (
          <div key={'v' + i} style={{position: 'absolute', left: 40 + i * 100, top: 30, width: 2, height: 500,
            background: 'rgba(34,211,238,0.10)'}} />
        ))}
        <div style={{position: 'absolute', left: 60, top: 70, width: 240, height: 150, borderRadius: 18,
          border: '1px dashed rgba(34,211,238,0.18)'}} />
        <div style={{position: 'absolute', left: 420, top: 330, width: 210, height: 130, borderRadius: 18,
          border: '1px dashed rgba(34,211,238,0.18)'}} />
        {Array.from({length: 34}).map((_, i) => (
          <div key={'b' + i} style={{position: 'absolute', left: 26 + ((i * 97) % 640), top: 34 + ((i * 151) % 480),
            width: 26 + ((i * 13) % 34), height: 18 + ((i * 7) % 26), borderRadius: 4,
            background: 'rgba(34,211,238,0.07)'}} />
        ))}
        <div style={{position: 'absolute', left: 350, top: 250, opacity: pin, transform: `translateY(${(1 - eBack(pin)) * -80}px)`}}>
          <div style={{width: 54, height: 54, borderRadius: '50% 50% 50% 0', background: C.red, transform: 'rotate(-45deg)',
            boxShadow: '0 0 50px rgba(239,68,68,0.8)'}} />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{position: 'absolute', left: 27, top: 27, width: 80 + i * 70, height: 80 + i * 70,
              borderRadius: '50%', border: '2px solid rgba(239,68,68,0.45)', transform: 'translate(-50%,-50%)',
              opacity: pin * (1 - i * 0.2) * (0.5 + 0.5 * Math.sin(t * 2.6 - i))}} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 40, bottom: 30, fontFamily: FONT.head, fontSize: 24, fontWeight: 800,
          letterSpacing: '0.1em', color: C.red, opacity: clamp((t - d * 0.65) / 0.4)}}>EXACT PLACE · A FEW METRES</div>
      </div>

      <div style={{position: 'absolute', left: 150, top: 860, opacity: clamp((t - d * 0.75) / 0.5)}}>
        <Chip x={0} y={0} label="send the original file and the label goes too" t={t} at={d * 0.75} color={C.red} size={24} solid />
      </div>
      <div style={{position: 'absolute', left: 1600, top: 120, opacity: clamp((t - d * 0.5) / 0.5)}}>
        <Dot size={92} t={t} mood="worried" lookX={-0.7} lookY={0.2} squash={Math.sin(t * 3) * 0.1} />
      </div>
    </Stage>
  );
};
