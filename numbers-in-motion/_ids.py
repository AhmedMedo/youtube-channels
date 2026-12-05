import json
sc = json.load(open('data/chat_wc/script.json'))
for b in sc:
    if b['round'] in (1, 8, 14):
        print(b['round'], b['id'], b['kind'], '|', (b.get('screen') or '')[:50])
