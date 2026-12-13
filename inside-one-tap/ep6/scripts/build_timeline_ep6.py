# Ep6 timeline: same rules as Ep5 (real clip durations, 0.9s pad, outro +2.2s, voice at scene start + 0.35s).
# Word cues: no transcription this time; each word's time is spread across the spoken span by its share
# of the characters (tags like [whispering] removed). Close enough to sync a headline or a pop-in.
import json, os, re, subprocess, numpy as np
WORK = os.environ.get('IOT_WORK', '/mnt/project-files/iot-ep6')
APP = os.environ['IOT_APP']
SR = 44100
beats = json.load(open(os.path.join(WORK, 'beats.json')))
CAP = {
 'b01': 'Your iPhone keeps a diary of places.', 'b02': 'Who is it for? Who can read it?',
 'b03': 'Five taps deep.', 'b04': 'Quietly taking notes.',
 'b05': 'Places, how often, when, routes.', 'b06': 'Home. Work. Saturdays.',
 'b07': 'Memories and predicted routes.', 'b08': 'Why charging slows down at home.',
 'b09': 'That data stays on the phone.', 'b10': 'Synced, end-to-end encrypted.',
 'b11': 'Apple carries the box, not the key.', 'b12': 'Every signed-in device.',
 'b13': 'Including the ones you forgot.', 'b14': 'You can turn it off.',
 'b15': 'Routing and Traffic.', 'b16': 'Your phone is one of the cars.',
 'b17': 'Location-based suggestions.', 'b18': 'Google Maps Timeline.',
 'b19': 'Saved on the device. Auto-delete.', 'b20': 'The rule.',
 'b21': 'Check your signed-in devices.', 'b22': 'It already knows.',
}
def load(p):
    raw = subprocess.check_output(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, dtype=np.float32)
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
    sd = round(d + (2.2 if sid == 'e6_outro' else 0.9), 2)
    scenes.append({'id': sid, 'beat': bid, 't': round(t, 2), 'dur': sd, 'chapter': b['chapter'], 'caption': CAP[bid]})
    vo.append({'id': bid, 't': round(t + 0.35, 2), 'dur': round(d, 2), 'file': 'vo/%s.wav' % bid})
    words = re.sub(r'\[[^\]]*\]', ' ', b['text']).split()
    total = sum(len(w) + 1 for w in words)
    acc, cl = 0, []
    for w in words:
        cl.append([w, round(0.35 + d * 0.96 * acc / total, 2)])
        acc += len(w) + 1
    cues[sid] = cl
    t += sd
tl = {'fps': 30, 'dur': round(t + 0.4, 2), 'scenes': scenes, 'vo': vo}
json.dump(tl, open(os.path.join(APP, 'public', 'timeline.json'), 'w'), indent=1)
json.dump(cues, open(os.path.join(APP, 'public', 'cues.json'), 'w'))
print('dur', tl['dur'], 'scenes', len(scenes))
for s in scenes: print(s['id'], s['t'], s['dur'])
