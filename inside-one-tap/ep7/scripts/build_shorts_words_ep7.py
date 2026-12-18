# Word times for the Ep7 Shorts voice lines, from pauses in each clip (same method as build_timeline_ep7.py, times from
# the start of the file). Writes shorts/vo/words.json. No transcription, no credits.
import json, os, re, sys, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.environ.get('IOT_WORK', '/mnt/project-files/iot-ep7')
SR = 44100
LINES = {
 's1': "Can someone find your location from a photo? Sometimes, yes. Apple says your iPhone embeds where you took it inside each photo, and people you share with may be able to read it. Swipe up on a photo. See a map? So, can they find you?",
 's2': "How do you send a photo without your location on iPhone? Tap Share, then Options at the top, and turn off Location. You'll see Location Not Included. Apple's guide says that's how you share without it. So, is your location in the last photo you sent?",
 's3': "How did one photo find John McAfee? In 2012, Vice posted an iPhone photo of him while he was in hiding. The location was still inside the file. It pointed to Guatemala, near the Belize border. The next day, he admitted he was there. So, what's inside your photos?",
}
os.environ.setdefault('IOT_APP', '/tmp')
import importlib.util
spec = importlib.util.spec_from_file_location('tl', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build_timeline_ep7.py'))
def load(p):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, dtype=np.float32)
# reuse runs()/word_times() without running the timeline build
src = open(spec.origin).read()
ns = {}; exec(src[src.index('def runs'):src.index('t = 0.5')], {'np': np, 're': re, 'SR': SR}, ns)
out = {}
for id, text in LINES.items():
    x = load(os.path.join(ROOT, 'shorts', 'vo', id + '.mp3'))
    d = len(x) / SR
    g = dict(ns); g.update({'np': np, 're': re, 'SR': SR})
    exec(src[src.index('def runs'):src.index('t = 0.5')], g)
    ws = g['word_times'](text, x, 0.0, d)
    out[id] = [[w, round(s - 0.35, 2)] for w, s in ws]
json.dump(out, open(os.path.join(ROOT, 'shorts', 'vo', 'words.json'), 'w'))
for k, v in out.items(): print(k, v[:4], v[-2:])
