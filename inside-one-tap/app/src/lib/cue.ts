import CUES from '../../public/cues.json';
const CU: Record<string, [string, number][]> = CUES as any;
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
// time (s, scene-local) when `word` is spoken in scene `sid`; nth occurrence; fallback if not found
export const cue = (sid: string, word: string, nth = 0, fb = 0): number => {
  const list = CU[sid] || [];
  const w = norm(word);
  let k = 0;
  for (const [x, tt] of list) {
    if (norm(x) === w) { if (k === nth) return tt; k++; }
  }
  return fb;
};
