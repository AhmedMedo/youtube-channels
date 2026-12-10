import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/theme';
import {clamp, eOut, lerp, pr} from '../lib/anim';
import {Words, Stage, PhotoArt, Chip} from '../components/Bits';
import {Dot} from '../components/Dot';

export const Backup: React.FC<{d: number}> = ({d}) => {
  const t = useCurrentFrame() / 30;
  const p = pr(t, 0.12, 0.75);
  const z = clamp((t - d * 0.35) / 0.5);
  const line = clamp((t - d * 0.55) / 0.5);
  return (
    <Stage t={t} d={d} tint="rgba(139,92,246,0.06)">
      <div style={{position: 'absolute', left: 110, top: 150, width: 830}}>
        <Words text="EXCEPT THE BACKUPS" t={t} start={0.1} per={0.09} size={92} upper accent={['BACKUPS']} width={830} />
        <div style={{marginTop: 34, fontFamily: FONT.head, fontSize: 31, fontWeight: 700, color: C.sub, width: 760,
          lineHeight: 1.45, opacity: clamp((t - d * 0.28) / 0.5)}}>
          A backup is a copy with its own life. It does not know you deleted anything.
        </div>
        <div style={{marginTop: 36, opacity: line}}>
          <div style={{fontFamily: FONT.head, fontSize: 27, fontWeight: 700, color: C.sub, width: 740, lineHeight: 1.45}}>
            WhatsApp says a deleted message cannot come back, unless you had backed it up.
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 520, opacity: line}}>
          <Chip x={0} y={0} label="the copy you forgot about" t={t} at={d * 0.55} color={C.violet} size={26} />
        </div>
      </div>

      <div style={{position: 'absolute', left: 1010, top: 200, width: 760, height: 620, borderRadius: 30,
        background: 'rgba(8,17,31,0.92)', border: '1.5px solid rgba(139,92,246,0.35)',
        boxShadow: '0 40px 120px rgba(0,0,0,0.5)', opacity: eOut(p), transform: `translateY(${(1 - eOut(p)) * 30}px)`}}>
        <div style={{position: 'absolute', left: 40, top: 34, fontFamily: FONT.head, fontSize: 22, fontWeight: 800,
          letterSpacing: '0.2em', color: C.sub}}>BACKUP · 14 MONTHS AGO</div>
        <div style={{position: 'absolute', left: 40, top: 100, opacity: 0.9}}>
          <PhotoArt w={420} h={280} t={t} radius={18} dim={0.12} />
        </div>
        <div style={{position: 'absolute', left: 40, top: 400, fontFamily: FONT.head, fontSize: 26, fontWeight: 800, color: C.white}}>
          IMG_4021.HEIC
        </div>
        <div style={{position: 'absolute', left: 40, top: 442, fontFamily: FONT.head, fontSize: 21, fontWeight: 700, color: C.sub}}>
          still intact, still restorable
        </div>
        <div style={{position: 'absolute', right: 44, top: 300, fontFamily: FONT.num, fontSize: 46, color: C.violet, opacity: z}}>
          z<span style={{opacity: 0.6}}>z</span><span style={{opacity: 0.3}}>z</span>
        </div>
        <div style={{position: 'absolute', inset: 0, borderRadius: 30, opacity: 0.5,
          background: 'repeating-linear-gradient(45deg, rgba(139,92,246,0.05) 0 14px, transparent 14px 28px)'}} />
      </div>

      <div style={{position: 'absolute', left: 900, top: 790, opacity: clamp((t - d * 0.4) / 0.5)}}>
        <Dot size={90} t={t} mood="worried" squash={Math.sin(t * 3) * 0.1} />
      </div>
    </Stage>
  );
};
