import json, os, numpy as np, subprocess, sys

# Paths. Override with env vars if your layout differs.
#   IOT_WORK   episode working folder (audio/ holds the wavs and the mix)  [default: current directory]
#   IOT_APP    the Remotion app (reads public/timeline.json)  [default: ../app]
HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.environ.get('IOT_WORK') or os.getcwd()
APP = os.environ.get('IOT_APP') or os.path.normpath(os.path.join(HERE, '..', 'app'))
AUDIO = os.environ.get('IOT_AUDIO') or os.path.join(WORK, 'audio')
SHARED = os.path.normpath(os.path.join(HERE, '..', '..', 'shared'))
sys.path.insert(0, HERE)
sys.path.insert(0, SHARED)
import music, audio as sfa

TL = json.load(open(os.path.join(APP, 'public', 'timeline.json')))
SR = 44100
dur = TL['dur'] + 1.0
voice = np.zeros(int(dur * SR))
def load(path):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',path,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, dtype=np.float32)
for v in TL['vo']:
    x = load(os.path.join(AUDIO, '%s.wav' % v['id']))
    # trim leading/trailing near-silence
    th = 0.012 * np.max(np.abs(x)) if len(x) else 0
    idx = np.where(np.abs(x) > th)[0]
    if len(idx):
        x = x[max(0, idx[0]-int(0.02*SR)): idx[-1]+int(0.06*SR)]
    i0 = int(v['t'] * SR)
    voice[i0:i0+len(x)] += x[:max(0, len(voice)-i0)]

def place(buf, t, sig, gain=1.0):
    i0 = int(t * SR)
    n = min(len(sig), len(buf) - i0)
    if n > 0:
        buf[i0:i0+n] += sig[:n] * gain

sfx = np.zeros_like(voice)
scenes = TL['scenes']
for i, s in enumerate(scenes):
    place(sfx, s['t'] - 0.18, sfa.whoosh(0.42, seed=i), 0.32)
    if i < len(scenes) - 1:
        place(sfx, s['t'] + s['dur'] - 0.05, sfa.pop(), 0.18)
# accents
by = {s['id']: s for s in scenes}
place(sfx, by['hook']['t'] + by['hook']['dur']*0.15, sfa.bonk(0.22), 0.5)          # the tap
place(sfx, by['addr']['t'] + by['addr']['dur']*0.32, sfa.whoosh(0.4, seed=3), 0.3)   # address crossed out
place(sfx, by['bin']['t'] + by['bin']['dur']*0.3, sfa.ding(), 0.3)                   # the bin
place(sfx, by['free']['t'] + by['free']['dur']*0.62, sfa.pop(), 0.32)                # overwritten
place(sfx, by['key']['t'] + by['key']['dur']*0.48, sfa.bonk(0.26), 0.42)             # key breaks
place(sfx, by['copy']['t'] + by['copy']['dur']*0.3, sfa.whoosh(0.55, seed=11), 0.3)  # sync pulse
place(sfx, by['backup']['t'] + by['backup']['dur']*0.3, sfa.pop(), 0.26)
place(sfx, by['msg']['t'] + by['msg']['dur']*0.3, sfa.ding(), 0.26)
place(sfx, by['recv']['t'] + by['recv']['dur']*0.34, sfa.pop(), 0.3)
place(sfx, by['outro']['t'] + by['outro']['dur']*0.5, sfa.ding(), 0.3)

hits = [(by['key']['t'] + by['key']['dur']*0.48, 'impact'),
        (by['outro']['t'], 'riser'), (by['outro']['t'] + 0.6, 'impact')]
bed = music.track(dur, style='quiz', seed=7, bpm=124, hits=hits)
bed = bed[:len(voice)] if len(bed) >= len(voice) else np.pad(bed, (0, len(voice)-len(bed)))
bed = bed / (np.max(np.abs(bed)) + 1e-9) * 0.16
mix = voice * 0.95 + bed + sfx * 0.6
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.92
sfa.write_wav(os.path.join(AUDIO, 'mix.wav'), mix)
print('voice peak', float(np.max(np.abs(voice))), 'dur', len(mix)/SR)
