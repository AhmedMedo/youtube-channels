"""Richer-than-your-neighbours chat episode: builds data/chat_rich/rounds.json.
GDP per capita: World Bank NY.GDP.PCAP.CD, latest year 2019-2024 (fetched 6 Dec 2026, WDI last updated 2026-11-11).
Land neighbours: mledoze/countries borders (Sri Lanka's IND entry dropped: no land border)."""
import pandas as pd, json
m = pd.read_csv('data/chat_rich/base.csv').set_index('iso3')
nb = {i: (m.loc[i, 'nb'].split() if isinstance(m.loc[i, 'nb'], str) else []) for i in m.index}
nb['LKA'] = []; nb['IND'] = [n for n in nb['IND'] if n != 'LKA']
gd = m.gdppc.to_dict(); name = m.name.to_dict()
WORLD = 13717
alive = set(m.index); rounds = []
def rec(rule, out, detail=None, lonely=()):
    global alive
    before = len(alive); alive -= set(out) | set(lonely)
    rounds.append(dict(rule=rule, out=sorted(out, key=lambda i: name[i]), lonely=sorted(lonely, key=lambda i: name[i]),
                       before=before, after=len(alive), detail=detail or {}))
def nbs(i): return [n for n in nb[i] if n in alive]
rec('No numbers posted', [i for i in alive if pd.isna(gd[i])])
rec('No land neighbours', [i for i in alive if not nbs(i)])
for k in range(3):
    for kind in ('rich', 'poor'):
        out = [i for i in alive if nbs(i) and ((kind == 'rich' and gd[i] > max(gd[n] for n in nbs(i))) or (kind == 'poor' and gd[i] < min(gd[n] for n in nbs(i))))]
        det = {i: [[n, gd[n]] for n in nbs(i)] for i in out}
        tmp = alive - set(out)
        lonely = [i for i in tmp if not [n for n in nb[i] if n in tmp]]
        rec(f'{"Richer" if kind=="rich" else "Poorer"} than ALL your neighbours', out, det, lonely)
rec('Under $5,000 per person', [i for i in alive if gd[i] < 5000])
rec('Over $40,000 per person', [i for i in alive if gd[i] > 40000])
rec('Over $20,000 per person', [i for i in alive if gd[i] > 20000])
rec('Under $8,000 per person', [i for i in alive if gd[i] < 8000])
fin = sorted(alive, key=lambda i: abs(gd[i] - WORLD))
rounds.append(dict(rule='FINAL: closest to the world average wins', out=fin[1:], lonely=[], before=len(alive), after=1,
                   detail={i: abs(gd[i] - WORLD) for i in fin}))
json.dump(dict(world=WORLD, gdp={i: gd[i] for i in m.index}, year={i: (None if pd.isna(m.loc[i,'year']) else int(m.loc[i,'year'])) for i in m.index},
               name=name, cca2=m.cca2.to_dict(), nb=nb, rounds=rounds), open('data/chat_rich/rounds.json', 'w'), indent=1)
for r in rounds:
    print(f"{r['rule']}: {r['before']} -> {r['after']} | out {len(r['out'])} lonely {[name[i] for i in r['lonely']]}")
    print('   ', ', '.join(f"{name[i]} {int(gd[i]) if pd.notna(gd[i]) else ''}" for i in r['out'][:40]))
print('winner', name[fin[0]], gd[fin[0]], [(name[i], gd[i], abs(gd[i]-WORLD)) for i in fin[:4]])
