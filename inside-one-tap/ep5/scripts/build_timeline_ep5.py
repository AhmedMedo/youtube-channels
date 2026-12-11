# Ep5 timeline: same rules as the repo's build_timeline.py (real clip durations, 0.9s pad, outro +2.2s,
# voice at scene start + 0.35s), plus cues.json: each word's time inside its scene, for syncing visuals.
import json, os, subprocess, numpy as np
WORK = os.environ.get('IOT_WORK') or os.getcwd()
APP = os.environ['IOT_APP']
SR = 44100
beats = {b['id']: b for b in json.load(open(os.path.join(WORK, 'beats.json')))}
words = json.load(open(os.path.join(WORK, 'vo', 'words.json')))
CAP = {
 'b01': 'Off is not asleep.', 'b02': 'Three questions about the off switch.',
 'b03': 'Off is a decision made by software.', 'b04': 'A phone is a crowd of chips.',
 'b05': 'Lights out, not everyone gone.', 'b06': 'Dead feels empty.',
 'b07': 'The power reserve.', 'b08': 'A dead phone telling you what it can do.',
 'b09': 'Up to five hours, no unlock.', 'b10': 'No notification. Just a buzz.',
 'b11': 'Every peek costs a little.', 'b12': 'Off and dead are not the same.',
 'b13': 'The score so far.', 'b14': 'Findable, even powered off.',
 'b15': 'Strangers help, without knowing it.', 'b16': 'Anonymous and encrypted.',
 'b17': 'Send Last Location.', 'b18': 'Pixel phones do it too.',
 'b19': 'Settings worth checking tonight.', 'b20': 'Built for the worst moment.',
 'b21': 'Three kinds of off.', 'b22': 'Finally, honestly off.',
 'b23': 'It just turns down.',
}
def load(p):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, dtype=np.float32)
t = 0.7
scenes, vo, cues = [], [], {}
os.makedirs(os.path.join(WORK, 'audio'), exist_ok=True)
for bid in sorted(beats):
    b = beats[bid]
    src = os.path.join(WORK, 'vo', bid + '.mp3')
    wav = os.path.join(WORK, 'audio', bid + '.wav')
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar',str(SR),wav])
    x = load(wav)
    th = 0.012 * np.max(np.abs(x)); idx = np.where(np.abs(x) > th)[0]
    lead = max(0, idx[0] - int(0.02*SR)) / SR
    tail = (idx[-1] + int(0.06*SR)) / SR
    d = tail - lead
    sid = b['scene']
    sd = round(d + (2.2 if sid == 'outro' else 0.9), 2)
    scenes.append({'id': sid, 'beat': bid, 't': round(t, 2), 'dur': sd, 'chapter': b['chapter'], 'caption': CAP[bid]})
    vo.append({'id': bid, 't': round(t + 0.35, 2), 'dur': round(d, 2), 'file': 'vo/%s.wav' % bid})
    cues[sid] = [[w['text'], round(0.35 + w['start'] - lead, 2)] for w in words.get(bid, []) if w.get('type') == 'word']
    t += sd
tl = {'fps': 30, 'dur': round(t + 0.4, 2), 'scenes': scenes, 'vo': vo}
json.dump(tl, open(os.path.join(APP, 'public', 'timeline.json'), 'w'), indent=1)
json.dump(cues, open(os.path.join(APP, 'public', 'cues.json'), 'w'))
print('dur', tl['dur'], 'scenes', len(scenes))
for s in scenes: print(s['id'], s['t'], s['dur'])
