# Ep7 mix: voice from timeline.json + whoosh/pop per scene + a few accents + the repo music bed (124 bpm quiz).
# Same recipe as ep5/scripts/build_audio_ep5.py. Env: IOT_WORK (default /mnt/project-files/iot-ep7), IOT_APP, IOT_SHARED.
import json, os, numpy as np, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.environ.get('IOT_WORK', '/mnt/project-files/iot-ep7')
APP = os.environ.get('IOT_APP') or os.path.normpath(os.path.join(HERE, '..', '..', 'app'))
AUDIO = os.path.join(WORK, 'audio')
SHARED = os.environ.get('IOT_SHARED') or os.path.normpath(os.path.join(HERE, '..', '..', '..', 'shared'))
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
by = {s['id']: s for s in scenes}
def at(sid, f): return by[sid]['t'] + by[sid]['dur'] * f
place(sfx, at('e7_hook', 0.2), sfa.pop(), 0.3)             # pin drops on the photo
place(sfx, at('e7_hook', 0.85), sfa.bonk(0.22), 0.4)       # people can read it
place(sfx, at('e7_swipe', 0.45), sfa.ding(), 0.28)         # the little map appears
place(sfx, at('e7_cluster', 0.7), sfa.bonk(0.26), 0.42)    # the pins pile up on home
place(sfx, at('e7_coords', 0.75), sfa.pop(), 0.32)         # Guatemala pin
place(sfx, at('e7_admit', 0.75), sfa.bonk(0.26), 0.4)      # whole internet knew
place(sfx, at('e7_options', 0.55), sfa.pop(), 0.3)         # toggle off
place(sfx, at('e7_options', 0.8), sfa.ding(), 0.28)        # Location Not Included
place(sfx, at('e7_stuck', 0.5), sfa.bonk(0.24), 0.36)      # can't remove it
place(sfx, at('e7_camera_ios', 0.85), sfa.ding(), 0.28)    # Never
place(sfx, at('e7_rule', 0.2), sfa.ding(), 0.28)
place(sfx, at('e7_outro', 0.3), sfa.ding(), 0.3)

hits = [(at('e7_vice', 0.05), 'impact'), (by['e7_outro']['t'], 'riser'), (by['e7_outro']['t'] + 0.6, 'impact')]
bed = music.track(dur, style='quiz', seed=17, bpm=124, hits=hits)
bed = bed[:len(voice)] if len(bed) >= len(voice) else np.pad(bed, (0, len(voice)-len(bed)))
bed = bed / (np.max(np.abs(bed)) + 1e-9) * 0.14
mix = voice * 0.95 + bed + sfx * 0.6
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.92
sfa.write_wav(os.path.join(AUDIO, 'mix.wav'), mix)
print('voice peak', float(np.max(np.abs(voice))), 'dur', len(mix)/SR)
