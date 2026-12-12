"""Too Hot? You're OUT -- heat group chat: builds data/chat_heat/rounds.json.

Data: World Bank Climate Change Knowledge Portal (CCKP), CRU 0.5-degree, climatology of annual mean
surface air temperature (tas), 1991-2020, aggregated to countries. Read 12 Dec 2026 from the CCKP
download wizard's API (cru-x0.5_climatology_tas_climatology_annual_1991-2020_mean_historical_cru_ts4.10_mean
/global_countries) and saved to data/chat_heat/cckp_tas_1991_2020.csv.
Twist: WMO World Weather & Climate Extremes Archive (records table of 25 Jul 2025).
Country list: the 193 UN members in data/chat_rich/base.csv.
"""
import csv, json

BASE = "data/chat_rich/base.csv"
OUT = "data/chat_heat"
tas = {r["iso3"]: float(r["tas_c"]) for r in csv.DictReader(open(f"{OUT}/cckp_tas_1991_2020.csv")) if r["tas_c"] not in ("", "None")}
base = list(csv.DictReader(open(BASE)))
name = {b["iso3"]: b["name"] for b in base}
cca2 = {b["iso3"]: b["cca2"] for b in base}
ALL = [b["iso3"] for b in base]
assert len(ALL) == 193 and all(i in tas for i in ALL)

alive = list(ALL)
rounds = []


def rec(rule, out, detail=None):
    global alive
    before = len(alive)
    alive = [i for i in alive if i not in out]
    rounds.append(dict(rule=rule, out=sorted(out, key=lambda i: tas[i]), before=before, after=len(alive),
                       detail=detail or {}))


for th in (5, 10, 16, 24, 26.5):
    rec(f"Below {th}°C", [i for i in alive if tas[i] < th])
top = sorted(alive, key=lambda i: -tas[i])
rec("Only the 10 hottest stay", top[10:])
rec("Below 29°C", [i for i in alive if tas[i] < 29])
fin = sorted(alive, key=lambda i: -tas[i])
rounds.append(dict(rule="FINAL: hottest average wins", out=fin[1:], before=len(fin), after=1,
                   detail={i: tas[i] for i in top[:10]}))

# WMO official records (deg C, place, date)
legends = [["USA", 56.7, "Furnace Creek", "10 Jul 1913"], ["TUN", 55.0, "Kebili", "7 Jul 1931"],
           ["ISR", 54.0, "Tirat Tsvi", "21 Jun 1942"], ["KWT", 53.9, "Mitribah", "21 Jul 2016"],
           ["PAK", 53.7, "Turbat", "28 May 2017"], ["AUS", 50.7, "Oodnadatta", "2 Jan 1960"],
           ["ARG", 48.9, "Rivadavia", "11 Dec 1905"], ["ITA", 48.8, "Siracusa", "11 Aug 2021"]]

json.dump(dict(temp={i: tas[i] for i in ALL}, name=name, cca2=cca2, rounds=rounds, winner=fin[0],
               legends=[dict(iso=a, rec=b, place=c, date=d) for a, b, c, d in legends]),
          open(f"{OUT}/rounds.json", "w"), indent=1, ensure_ascii=False)

for k, r in enumerate(rounds):
    print(f"{k} {r['rule']}: {r['before']} -> {r['after']} (out {len(r['out'])})")
print("winner", name[fin[0]], tas[fin[0]], "runner-up", name[fin[1]], tas[fin[1]])
