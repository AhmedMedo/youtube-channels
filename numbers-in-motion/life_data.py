"""Nobody Dies Before 75 — life-expectancy group chat: builds data/chat_life/rounds.json.

Data: World Bank SP.DYN.LE00.IN (life expectancy at birth, years), 1960 and 2024, fetched 9 Dec 2026.
Country list: the 193 UN members used by the previous episode (data/chat_rich/base.csv), which also
carries the land-neighbour list used by the callback round.
"""
import csv, json, urllib.request

BASE = "data/chat_rich/base.csv"
OUT = "data/chat_life"
IND = "SP.DYN.LE00.IN"


def wb(ind):
    u = (f"https://api.worldbank.org/v2/country/all/indicator/{ind}"
         f"?format=json&per_page=20000&date=1960:2024")
    return json.load(urllib.request.urlopen(u))[1]


rows = wb(IND)
cur, old = {}, {}
for r in rows:
    if r["value"] is None:
        continue
    iso, y = r["countryiso3code"], int(r["date"])
    if y == 2024:
        cur[iso] = round(r["value"], 1)
    if y == 1960:
        old[iso] = round(r["value"], 1)
WORLD = next(round(r["value"], 1) for r in rows
             if r["countryiso3code"] == "WLD" and int(r["date"]) == 2024)
WORLD_OLD = next(round(r["value"], 1) for r in rows
                 if r["countryiso3code"] == "WLD" and int(r["date"]) == 1960)

base = list(csv.DictReader(open(BASE)))
name = {b["iso3"]: b["name"] for b in base}
cca2 = {b["iso3"]: b["cca2"] for b in base}
nb = {b["iso3"]: (b["nb"].split() if b["nb"] else []) for b in base}
ALIVE0 = [b["iso3"] for b in base]
missing = [i for i in ALIVE0 if i not in cur]
assert not missing, missing
assert len(ALIVE0) == 193

alive = list(ALIVE0)
rounds = []


def rec(rule, out, detail=None):
    global alive
    before = len(alive)
    alive = [i for i in alive if i not in out]
    rounds.append(dict(rule=rule, out=sorted(out, key=lambda i: name[i]), lonely=[],
                       before=before, after=len(alive), detail=detail or {}))


def nbs(i):
    return [n for n in nb[i] if n in alive]


# 1-2: the bar starts low
rec("Nobody under 60", [i for i in alive if cur[i] < 60])
rec("Nobody under 65", [i for i in alive if cur[i] < 65])

# 3: callback to the neighbours episode
out = [i for i in alive if nbs(i) and cur[i] < min(cur[n] for n in nbs(i))]
rec("Shorter-lived than ALL your neighbours", out,
    {i: [[n, cur[n]] for n in nbs(i)] for i in out})

# 4-7: the bar climbs
rec("Nobody under 70", [i for i in alive if cur[i] < 70])
rec("Nobody under 75", [i for i in alive if cur[i] < 75])
rec("Nobody under 80", [i for i in alive if cur[i] < 80])
rec("Nobody under 84", [i for i in alive if cur[i] < 84])

# FINAL: most years gained since 1960 (countries with no 1960 figure cannot win)
gain = {i: round(cur[i] - old[i], 1) for i in ALIVE0 if i in old}
noold = [i for i in alive if i not in gain]
fin = sorted([i for i in alive if i in gain], key=lambda i: -gain[i]) + noold
detail = {i: gain.get(i, 0.0) for i in fin}
rounds.append(dict(rule="FINAL: most years gained since 1960 wins", out=fin[1:], lonely=[],
                   before=len(fin), after=1, detail=detail))

json.dump(dict(world=round(WORLD - WORLD_OLD, 1), world_now=WORLD,
               le={i: cur[i] for i in ALIVE0}, le1960={i: old.get(i) for i in ALIVE0},
               year={i: 2024 for i in ALIVE0}, name=name, cca2=cca2, nb=nb, rounds=rounds),
          open(f"{OUT}/rounds.json", "w"), indent=1)

for k, r in enumerate(rounds):
    print(f"{k:2d} {r['rule']}: {r['before']} -> {r['after']}  (out {len(r['out'])})")
    print("     ", ", ".join(f"{name[i]} {cur[i]}" for i in r["out"][:14]))
print()
print(f"world 1960 {WORLD_OLD} -> 2024 {WORLD} (gain {round(WORLD-WORLD_OLD,1)})")
print("no 1960 figure:", [name[i] for i in noold])
print("finalists:", ", ".join(f"{name[i]} {old[i]}->{cur[i]} +{detail[i]}" for i in fin[:10]))
