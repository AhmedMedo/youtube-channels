"""Too Short? You're OUT -- height group chat: builds data/chat_height/rounds.json.

Data: NCD-RisC (NCD Risk Factor Collaboration), "A century of trends in adult human height",
eLife 2016. Mean height at age 18 of people born in 1996 (so measured around 2014), men and
women, 200 countries. File: data/chat_height/ncdrisc_height_1996.csv (the NCD-RisC country
download, mirrored on GitHub; spot-checked against the paper's headline figures: Dutch men
182.5 cm, Latvian women 169.8 cm, Guatemalan women 149.4 cm, Timor-Leste men 159.8 cm).
Score = average of men and women (one number per country).
UN members with no NCD-RisC estimate: Liechtenstein, Monaco, San Marino, South Sudan -> round 1.
"""
import csv, json

OUT = "data/chat_height"
base = list(csv.DictReader(open("data/chat_rich/base.csv")))
name = {b["iso3"]: b["name"] for b in base}
cca2 = {b["iso3"]: b["cca2"] for b in base}
ALL = [b["iso3"] for b in base]
assert len(ALL) == 193

men, wom = {}, {}
for r in csv.DictReader(open(f"{OUT}/ncdrisc_height_1996.csv")):
    (men if r["Sex"] == "Men" else wom)[r["ISO"]] = float(r["Mean height (cm)"])
h = {i: (men[i] + wom[i]) / 2 for i in ALL if i in men and i in wom}
nodata = [i for i in ALL if i not in h]
assert len(nodata) == 4, nodata

alive = list(ALL)
rounds = []


def rec(rule, out, detail=None):
    global alive
    before = len(alive)
    alive = [i for i in alive if i not in out]
    rounds.append(dict(rule=rule, out=sorted(out, key=lambda i: h.get(i, 0)), before=before,
                       after=len(alive), detail=detail or {}))


rec("No height data? Out.", nodata)
for th in (158, 162, 165, 168, 171, 174, 175.5):
    rec(f"Under {th} cm? Out.", [i for i in alive if h[i] < th])
fin = sorted(alive, key=lambda i: -h[i])
rounds.append(dict(rule="FINAL: tallest wins", out=fin[1:], before=len(fin), after=1,
                   detail={i: h[i] for i in fin}))

top_m = sorted(men, key=lambda i: -men[i])
top_w = sorted(wom, key=lambda i: -wom[i])
json.dump(dict(h={i: round(v, 2) for i, v in h.items()}, men={i: round(men[i], 1) for i in ALL if i in men},
               women={i: round(wom[i], 1) for i in ALL if i in wom}, name=name, cca2=cca2, rounds=rounds,
               winner=fin[0], nodata=nodata,
               top_men=[(i, round(men[i], 1)) for i in top_m[:5] if i in name],
               top_women=[(i, round(wom[i], 1)) for i in top_w[:5] if i in name]),
          open(f"{OUT}/rounds.json", "w"), indent=1, ensure_ascii=False)

for k, r in enumerate(rounds):
    print(f"{k} {r['rule']}: {r['before']} -> {r['after']} (out {len(r['out'])}) first {[ (name[i],h.get(i)) for i in r['out'][:3]]} last {[(name[i],round(h.get(i,0),2)) for i in r['out'][-4:]]}")
print("final", [(name[i], round(h[i], 3), men[i], wom[i]) for i in fin])
