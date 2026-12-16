"""Most Visited? You're OUT -- tourism group chat: builds data/chat_tour/rounds.json.

Data: international tourist arrivals (overnight visitors), 2019 -- the last full year before
the pandemic closed borders, and the last year with near-universal reporting.
  - Primary: UNWTO series as published by Our World in Data, grapher
    `international-tourist-trips` (in_tour_arrivals_trips_total_overnight_vis_tourists),
    downloaded 16 Dec 2026 -> data/chat_tour/owid_arrivals.csv
  - Gap fill: World Bank ST.INT.ARVL, 2019, for the 18 UN members missing from that series
    -> data/chat_tour/wb_arrivals_2019.csv
  - 24 UN members report no arrivals at all in either series; they open the game as round 1.
Country list: the 193 UN members in data/chat_rich/base.csv (name, cca2, population).
Bonus board: arrivals per resident (2019 arrivals / 2024 population).
"""
import csv, json

OUT = "data/chat_tour"
base = list(csv.DictReader(open("data/chat_rich/base.csv")))
name = {b["iso3"]: b["name"] for b in base}
cca2 = {b["iso3"]: b["cca2"] for b in base}
pop = {b["iso3"]: float(b["pop"]) for b in base if b["pop"]}
ALL = [b["iso3"] for b in base]
assert len(ALL) == 193

arr, src = {}, {}
for r in csv.DictReader(open(f"{OUT}/owid_arrivals.csv")):
    if r["year"] == "2019" and r["arrivals"]:
        arr[r["iso3"]] = float(r["arrivals"]) / 1e6
        src[r["iso3"]] = "UNWTO via OWID"
for r in csv.DictReader(open(f"{OUT}/wb_arrivals_2019.csv")):
    i = r["iso3"]
    if i in ALL and i not in arr and r["arrivals"]:
        arr[i] = float(r["arrivals"]) / 1e6
        src[i] = "World Bank ST.INT.ARVL"

nodata = [i for i in ALL if i not in arr]
assert len(nodata) == 24, len(nodata)

alive = list(ALL)
rounds = []


def rec(rule, out, detail=None):
    global alive
    before = len(alive)
    alive = [i for i in alive if i not in out]
    rounds.append(dict(rule=rule, out=sorted(out, key=lambda i: arr.get(i, 0)), before=before,
                       after=len(alive), detail=detail or {}))


rec("No arrivals data? Out.", nodata)
for th in (1, 3, 8, 15, 20, 30):
    rec(f"Below {th}M tourists? Out.", [i for i in alive if arr[i] < th])
top = sorted(alive, key=lambda i: -arr[i])
rec("Only the top 6 stay", top[6:])
fin = sorted(alive, key=lambda i: -arr[i])
rounds.append(dict(rule="FINAL: most tourists wins", out=fin[1:], before=len(fin), after=1,
                   detail={i: arr[i] for i in top[:10]}))

# bonus board: tourists per resident (2019 arrivals / latest population)
per = sorted(((i, arr[i] * 1e6 / pop[i]) for i in ALL if i in arr and i in pop), key=lambda kv: -kv[1])
bonus = [dict(iso=i, per=round(v, 2), arr=round(arr[i], 2), pop=round(pop[i] / 1e6, 2)) for i, v in per[:8]]

json.dump(dict(arr={i: round(v, 2) for i, v in arr.items()}, name=name, cca2=cca2, rounds=rounds,
               winner=fin[0], bonus=bonus, nodata=nodata, src=src),
          open(f"{OUT}/rounds.json", "w"), indent=1, ensure_ascii=False)

for k, r in enumerate(rounds):
    print(f"{k} {r['rule']}: {r['before']} -> {r['after']} (out {len(r['out'])})")
print("winner", name[fin[0]], arr[fin[0]], "| runner-up", name[fin[1]], arr[fin[1]])
print("finalists", [(name[i], arr[i]) for i in fin])
print("bonus", [(name[b['iso']], b['per']) for b in bonus])
