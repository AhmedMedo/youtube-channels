# Ep7 timeline: same rules as Ep6 (real clip durations, 0.9s pad, outro +2.2s, voice at scene start + 0.35s).
# Word cues: inside each clip, pauses (silence >= 0.16s) split the line into spoken runs; words are matched to runs
# by punctuation, then spread across their run by share of characters. No transcription, no credits.
import json, os, re, subprocess, numpy as np
WORK = os.environ.get('IOT_WORK', '/mnt/project-files/iot-ep7')
APP = os.environ['IOT_APP']
SR = 44100
beats = json.load(open(os.path.join(WORK, 'beats.json')))
CAP = {
 'b01': 'Every photo can carry where it was taken.', 'b02': 'How much does one photo give away?',
 'b03': 'A label inside the file.', 'b04': 'Not a city. A point on the map.',
 'b05': 'Swipe up. See a map?', 'b06': 'Photos > Collections > Map.',
 'b07': 'Where the pins pile up.', 'b08': 'December 2012. Vice.',
 'b09': 'The coordinates were still inside.', 'b10': 'One photo. One pin.',
 'b11': 'Recipients may be able to see it.', 'b12': 'Share > Options > Location off.',
 'b13': 'Google Photos: off by default.', 'b14': 'Downloaded? It keeps the original.',
 'b15': "Camera-added location can't be removed.", 'b16': 'More > Adjust Location > No Location.',
 'b17': 'Camera > Never.', 'b18': 'Android: camera settings.',
 'b19': 'The price of turning it off.', 'b20': 'Landmarks still talk.',
 'b21': 'Swipe up before you send.', 'b22': 'Take the pin out first.',
}
def load(p):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, dtype=np.float32)

def runs(x, lead, tail):
    """Spoken runs (start,end) in seconds relative to lead, split at pauses >= 0.16s."""
    hop = int(0.01*SR)
    env = np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0, len(x)-hop, hop)])
    th = 0.06 * env.max()
    on = env > th
    out, s, gap = [], None, 0
    for i, v in enumerate(on):
        t = i * 0.01
        if v:
            if s is None: s = t
            gap = 0; e = t + 0.01
        elif s is not None:
            gap += 1
            if gap >= 16: out.append([s, e]); s = None
    if s is not None: out.append([s, e])
    return [[max(0, a - lead), max(0, b - lead)] for a, b in out]

def word_times(text, x, lead, d):
    words = re.sub(r'\[[^\]]*\]', ' ', text).split()
    # phrases split at punctuation
    phr, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r'[.,:;?!]$', w): phr.append(cur); cur = []
    if cur: phr.append(cur)
    rs = runs(x, lead, d)
    out = []
    if len(rs) >= len(phr):
        # merge extra runs into the phrase groups greedily by length share
        while len(rs) > len(phr):
            gaps = [rs[i+1][0] - rs[i][1] for i in range(len(rs)-1)]
            i = int(np.argmin(gaps)); rs[i] = [rs[i][0], rs[i+1][1]]; del rs[i+1]
        for ws, (a, b) in zip(phr, rs):
            tot = sum(len(w)+1 for w in ws); acc = 0
            for w in ws:
                out.append([w, round(0.35 + a + (b-a)*acc/tot, 2)]); acc += len(w)+1
    else:
        tot = sum(len(w)+1 for w in words); acc = 0
        for w in words:
            out.append([w, round(0.35 + d*0.96*acc/tot, 2)]); acc += len(w)+1
    return out

t = 0.5
scenes, vo, cues = [], [], {}
os.makedirs(os.path.join(WORK, 'audio'), exist_ok=True)
for b in beats:
    bid = b['id']
    src = os.path.join(WORK, 'vo', bid + '.mp3')
    wav = os.path.join(WORK, 'audio', bid + '.wav')
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar',str(SR),wav])
    x = load(wav)
    th = 0.012 * np.max(np.abs(x)); idx = np.where(np.abs(x) > th)[0]
    lead = max(0, idx[0] - int(0.02*SR)) / SR
    tail = (idx[-1] + int(0.06*SR)) / SR
    d = tail - lead
    sid = b['scene']
    sd = round(d + (2.2 if sid == 'e7_outro' else 0.9), 2)
    scenes.append({'id': sid, 'beat': bid, 't': round(t, 2), 'dur': sd, 'chapter': b['chapter'], 'caption': CAP[bid]})
    vo.append({'id': bid, 't': round(t + 0.35, 2), 'dur': round(d, 2), 'file': 'vo/%s.wav' % bid})
    cues[sid] = word_times(b['text'], x, lead, d)
    t += sd
tl = {'fps': 30, 'dur': round(t + 0.4, 2), 'scenes': scenes, 'vo': vo}
json.dump(tl, open(os.path.join(APP, 'public', 'timeline.json'), 'w'), indent=1)
json.dump(cues, open(os.path.join(APP, 'public', 'cues.json'), 'w'))
json.dump(cues, open(os.path.join(WORK, 'cues_ep7.json'), 'w'))
json.dump(tl, open(os.path.join(WORK, 'timeline_ep7.json'), 'w'), indent=1)
print('dur', tl['dur'], 'scenes', len(scenes))
for s in scenes: print(s['id'], s['t'], s['dur'])
