# Mix each Ep5 Short: voice (placed at VO, untrimmed so word times hold) + quiet bed + a few accents.
import json, os, sys, subprocess, numpy as np
SHARED = os.environ.get('IOT_SHARED'); APP = os.environ.get('IOT_APP')
sys.path.insert(0, SHARED)
import music, audio as sfa
SR = 44100; VO = 0.15
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'shorts', 'vo', 'words.json')))
def load(p):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, dtype=np.float32).copy()
def k(id, w, nth=0):
    n = 0
    norm = lambda s: ''.join(c for c in s.lower() if c.isalnum() or c == "'")
    for ww, s in W[id]:
        if norm(ww) == norm(w):
            if n == nth: return s + VO
            n += 1
    raise KeyError(w)
ACC = {
  's1': [('pay','ding',0.3), ('reserve.','pop',0.26), ('five','ding',0.28), ('off','bonk',0.42), ('gone.','bonk',0.3)],
  's2': [('found.','pop',0.26), ('twenty-four','ding',0.3), ('Bluetooth','whoosh',0.26), ('location.','pop',0.3), ('anonymous','ding',0.24)],
  's3': [('Pixel','pop',0.26), ('8,','pop',0.2), ('several','ding',0.28), ('PIN,','ding',0.24), ('offline','ding',0.24), ('Check','bonk',0.34)],
}
for id in ['s1','s2','s3']:
    v = load(os.path.join(ROOT, 'shorts', 'vo', id + '.mp3'))
    dur = W[id][-1][1] + VO + 1.1
    voice = np.zeros(int(dur * SR)); i0 = int(VO * SR)
    voice[i0:i0+len(v)] += v[:len(voice)-i0]
    sfx = np.zeros_like(voice)
    def place(t, sig, g):
        a = int(t * SR); n = min(len(sig), len(sfx) - a)
        if n > 0: sfx[a:a+n] += sig[:n] * g
    for w, kind, g in ACC[id]:
        sig = {'ding': sfa.ding, 'pop': sfa.pop, 'bonk': lambda: sfa.bonk(0.24), 'whoosh': lambda: sfa.whoosh(0.45, seed=4)}[kind]()
        place(k(id, w), sig, g)
    bed = music.track(dur, style='quiz', seed={'s1':3,'s2':9,'s3':13}[id], bpm=124, hits=[(0.0, 'impact')])
    bed = bed[:len(voice)] if len(bed) >= len(voice) else np.pad(bed, (0, len(voice)-len(bed)))
    bed = bed / (np.max(np.abs(bed)) + 1e-9) * 0.14
    fade = np.ones_like(bed); nf = int(0.6 * SR); fade[-nf:] = np.linspace(1, 0.5, nf)
    mix = voice * 0.95 + bed * fade + sfx * 0.6
    mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.92
    out = os.path.join(ROOT, 'shorts', 'audio', id + '.wav')
    sfa.write_wav(out, mix)
    if APP: sfa.write_wav(os.path.join(APP, 'public', 'shorts5_%s.wav' % id), mix)
    print(id, round(dur, 2))
