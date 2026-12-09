import json, os, subprocess, sys
beats = {b['id']: b for b in json.load(open('beats.json'))}
CLIPS = 'clips'
MAP = [  # beat, scene id, chapter, caption
 ('b01','hook','01 · THE TAP','You tap delete. The photo vanishes.'),
 ('b02','addr','02 · THE ADDRESS','A file is an address, not a thing.'),
 ('b03','bin','03 · THE BIN','Thirty days of gone that is not gone.'),
 ('b04','free','04 · FREE','Free is not empty.'),
 ('b05','key','05 · THE KEY','The key is the eraser.'),
 ('b06','copy','06 · THE COPY','It was never only here.'),
 ('b07','backup','07 · THE BACKUP','The copy you forgot about.'),
 ('b08','msg','08 · THE MESSAGE','Two sides, two outcomes.'),
 ('b09','recv','09 · THE RULE','Delete works on your copy.'),
 ('b10','outro','10 · END','Gone from your eyes. Not from everywhere.'),
]
def dur(bid):
    p = os.path.join(CLIPS, bid + '.wav')
    if os.path.exists(p):
        return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
    p2 = os.path.join(CLIPS, bid + '.mp3')
    if os.path.exists(p2):
        return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p2]))
    w = len(beats[bid]['text'].split())
    return round(w / 2.35 + 0.6, 2)
t = 0.7
scenes, vo = [], []
for i, (bid, sid, chap, cap) in enumerate(MAP):
    d = dur(bid)
    sd = round(d + (2.2 if sid == 'outro' else 0.9), 2)
    scenes.append({'id': sid, 'beat': bid, 't': round(t, 2), 'dur': sd, 'chapter': chap, 'caption': cap})
    vo.append({'id': bid, 't': round(t + 0.35, 2), 'dur': round(d, 2), 'file': 'vo/%s.wav' % bid})
    t += sd
tl = {'fps': 30, 'dur': round(t + 0.4, 2), 'scenes': scenes, 'vo': vo}
json.dump(tl, open('remotion_iot/public/timeline.json', 'w'), indent=1)
print('dur', tl['dur'], 'scenes', len(scenes))
for s in scenes: print(s['id'], s['t'], s['dur'])
