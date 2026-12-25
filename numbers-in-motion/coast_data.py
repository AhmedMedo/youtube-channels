"""No Beach? You're OUT -- coastline group chat (Only 1 Survives, 26 Dec 2026): builds data/chat_coast/rounds.json.

One bar: length of coastline. It grows every round. Below the bar = out. Exactly on the bar = stays.

Data: CIA World Factbook, "Coastline" field, last edition before the CIA closed the Factbook on 4 Feb 2026, read from the
public-domain JSON copy github.com/factbook/factbook.json (25 Dec 2026) -> data/chat_coast/factbook_coastline.csv.
All 193 values were compared with a second copy of the field (citypopulation.de, Factbook of May 2020);
only Australia, France, Malta and Morocco differ, and only Morocco would change round.
- One source for every country, because coastline length depends on how finely it is measured.
- Norway: the Factbook prints 25,148 km for mainland + fjords and 58,133 km for its islands separately. Every other country's
  figure has its islands in it, so both are added: 83,281 km (the usual Factbook total). Malta the same: 196.8 + 56 (Gozo).
- France 4,853 km includes its overseas regions. Morocco 2,945 km is the last edition's figure (1,835 km in older editions).
- India: the Factbook says 7,000 km; India's own newer, finer survey says 11,098 km.
- The Caspian counts as a lake in the Factbook, so Kazakhstan, Azerbaijan and Turkmenistan are landlocked (0 km).
"""
import csv, json

OUT = "data/chat_coast"
base = list(csv.DictReader(open("data/chat_rich/base.csv")))
name = {b["iso3"]: b["name"] for b in base}
cca2 = {b["iso3"]: b["cca2"] for b in base}
ALL = [b["iso3"] for b in base]
km = {r["iso3"]: float(r["coast_km"]) for r in csv.DictReader(open(f"{OUT}/factbook_coastline.csv"))}
assert len(ALL) == 193 and set(km) == set(ALL)

BARS = [0.1, 100, 500, 1000, 2500, 5000, 7000, 10000, 15000, 20000, 40000]
alive, rounds = list(ALL), []
for th in BARS:
    out = sorted([i for i in alive if km[i] < th], key=lambda i: km[i])
    before = len(alive)
    alive = [i for i in alive if i not in out]
    rounds.append(dict(bar=0 if th < 1 else th, out=out, before=before, after=len(alive),
                       closest_out=[(i, km[i], th - km[i]) for i in out[::-1][:4]],
                       closest_in=[(i, km[i], km[i] - th) for i in sorted(alive, key=lambda i: km[i])[:4]]))
fin = sorted(alive, key=lambda i: -km[i])
rounds.append(dict(rule="FINAL: longest coastline wins", out=fin[1:], before=len(fin), after=1, detail={i: km[i] for i in fin}))
team = ["NOR", "IDN", "RUS"]
tsum = sum(km[i] for i in team)
assert fin == ["CAN", "NOR", "IDN"] and tsum < km["CAN"]
json.dump(dict(h=km, name=name, cca2=cca2, rounds=rounds, winner=fin[0], team=team, team_sum=tsum),
          open(f"{OUT}/rounds.json", "w"), indent=1, ensure_ascii=False)
for k, r in enumerate(rounds[:-1]):
    print(f"R{k+1} <{r['bar']:,} km: {r['before']}->{r['after']} out {len(r['out'])}")
    print("   just out:", [(name[i], v, f"short by {d:,.1f}") for i, v, d in r["closest_out"]])
    print("   just in :", [(name[i], v, f"ahead by {d:,.1f}") for i, v, d in r["closest_in"]])
print("FINAL", [(name[i], km[i]) for i in fin], "| team", team, f"{tsum:,.0f}", "Canada ahead by", f"{km['CAN']-tsum:,.0f}", "Australia", km["AUS"])
